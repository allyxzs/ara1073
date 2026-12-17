// main.ts — CLI of ARA 1073 Road Guardian (Guardião de Estradas).
//
//   bin/ara1073 demo [--json] [--lang en|pt|es]
//   bin/ara1073 analyze exemplo/trechos.json [--json] [--lang en|pt|es]
//   bin/ara1073 grafico [file.svg]
//   bin/ara1073 serve [--porta 10730]
//   bin/ara1073 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroEstradas } from "./estradas.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import type { IdiomaCli } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1073 · Road Guardian ${VERSAO}
A prevention patrol for road segments — local and private.

Scores risk for road segments you describe: curves, potholes,
visibility, shoulder width, signage and traffic flow become a
0–100 risk score and level per segment, dominant factors, suggested
preventive actions and an intervention priority queue weighted by
exposure. Prevention support only: it does not replace road
inspection or the official road authority.

Usage:
  ./bin/ara1073 demo                          offline demo (fictional segments)
  ./bin/ara1073 demo --json                   the same demo as JSON
  ./bin/ara1073 demo --lang pt                demo report in Portuguese (en|pt|es)
  ./bin/ara1073 analyze exemplo/trechos.json  score segments from a JSON file
  ./bin/ara1073 analyze file.json --json      full analysis as JSON
  ./bin/ara1073 grafico                       print assets/grafico.svg
  ./bin/ara1073 grafico out.svg               write the chart to out.svg
  ./bin/ara1073 serve                         risk matrix at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1073 --version                     version
  ./bin/ara1073 help                          this help

Input JSON: an array of segments, or {"segments":[...]}. Each segment:
  id, name, lengthKm, curvesPerKm, potholesPerKm, visibilityM,
  shoulderWidthM, signageScore (0–100), trafficPerDay.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function idioma(args: string[]): IdiomaCli {
  const v = opcao(args, "--lang") ?? "en";
  if (v !== "en" && v !== "pt" && v !== "es")
    throw new ErroEstradas("--lang must be en, pt or es");
  return v;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1073 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json")
        ? JSON.stringify(demo, null, 2)
        : relatorioDemo(demo, undefined, idioma(rest)).trimEnd());
    } else if (cmd === "analyze" || cmd === "analisar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroEstradas("usage: ara1073 analyze <segments.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroEstradas(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analisar(parsed);
      console.log(rest.includes("--json")
        ? JSON.stringify(analise, null, 2)
        : relatorioDemo(analise, `analysis of ${file}`, idioma(rest)).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroEstradas("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
