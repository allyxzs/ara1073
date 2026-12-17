// demo.ts — deterministic offline demo: 8 fictional road segments,
// fixed reference date. Report labels in EN (default), PT and ES.
import { analisar } from "./estradas.ts";
import type { Analise, TrechoEntrada } from "./estradas.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const TRECHOS_DEMO: TrechoEntrada[] = [
  { id: "R1", name: "Straight Plains", lengthKm: 18, curvesPerKm: 0.3, potholesPerKm: 0.4, visibilityM: 420, shoulderWidthM: 3.2, signageScore: 94, trafficPerDay: 6200 },
  { id: "R2", name: "Serra Hairpins", lengthKm: 9, curvesPerKm: 5.4, potholesPerKm: 2.1, visibilityM: 85, shoulderWidthM: 0.6, signageScore: 48, trafficPerDay: 3800 },
  { id: "R3", name: "Crater Avenue", lengthKm: 6, curvesPerKm: 0.8, potholesPerKm: 7.6, visibilityM: 260, shoulderWidthM: 1.8, signageScore: 62, trafficPerDay: 14500 },
  { id: "R4", name: "Fog Hollow", lengthKm: 11, curvesPerKm: 2.2, potholesPerKm: 1.3, visibilityM: 55, shoulderWidthM: 1.1, signageScore: 55, trafficPerDay: 5100 },
  { id: "R5", name: "Harbor Approach", lengthKm: 4, curvesPerKm: 1.0, potholesPerKm: 3.4, visibilityM: 310, shoulderWidthM: 2.4, signageScore: 78, trafficPerDay: 19800 },
  { id: "R6", name: "Old Quarry Road", lengthKm: 7, curvesPerKm: 3.1, potholesPerKm: 5.9, visibilityM: 130, shoulderWidthM: 0.2, signageScore: 31, trafficPerDay: 2600 },
  { id: "R7", name: "New Bypass", lengthKm: 14, curvesPerKm: 0.5, potholesPerKm: 0.2, visibilityM: 500, shoulderWidthM: 3.5, signageScore: 98, trafficPerDay: 11200 },
  { id: "R8", name: "Cliff Edge Bend", lengthKm: 5, curvesPerKm: 4.6, potholesPerKm: 4.8, visibilityM: 70, shoulderWidthM: 0.0, signageScore: 26, trafficPerDay: 7300 },
];

export function executarDemo(): Analise {
  return analisar(TRECHOS_DEMO, DATA_REFERENCIA);
}

export type IdiomaCli = "en" | "pt" | "es";

const ROTULOS: Record<IdiomaCli, Record<string, string>> = {
  en: {
    titulo: "demo (fictional segments)", segmentos: "Segments", extensao: "Length",
    riscoPonderado: "Length-weighted risk", niveis: "Levels", fila: "Intervention priority queue",
    risco: "risk", prioridade: "priority", fatores: "dominant", acoes: "actions",
    pior: "Highest priority", seguro: "Safest",
    nota: "Note: prevention support over indicators you supply (fictional in\nthe demo) — it does not replace road inspection or the official\nroad authority.",
  },
  pt: {
    titulo: "demo (trechos fictícios)", segmentos: "Trechos", extensao: "Extensão",
    riscoPonderado: "Risco ponderado pela extensão", niveis: "Níveis", fila: "Fila de priorização de intervenções",
    risco: "risco", prioridade: "prioridade", fatores: "dominantes", acoes: "ações",
    pior: "Maior prioridade", seguro: "Mais seguro",
    nota: "Nota: apoio à prevenção sobre indicadores que você fornece\n(fictícios na demo) — não substitui inspeção viária nem o órgão\nrodoviário oficial.",
  },
  es: {
    titulo: "demo (tramos ficticios)", segmentos: "Tramos", extensao: "Extensión",
    riscoPonderado: "Riesgo ponderado por extensión", niveis: "Niveles", fila: "Cola de priorización de intervenciones",
    risco: "riesgo", prioridade: "prioridad", fatores: "dominantes", acoes: "acciones",
    pior: "Mayor prioridad", seguro: "Más seguro",
    nota: "Nota: apoyo a la prevención sobre indicadores que tú aportas\n(ficticios en la demo) — no reemplaza la inspección vial ni al\norganismo vial oficial.",
  },
};

export function relatorioDemo(a: Analise = executarDemo(), titulo?: string, lang: IdiomaCli = "en"): string {
  const r = ROTULOS[lang];
  const s = a.summary;
  const lines = [
    `ARA 1073 Road Guardian — ${titulo ?? r.titulo} (${s.referenceDate})`,
    `${r.segmentos}: ${s.segmentCount} · ${r.extensao}: ${s.totalLengthKm} km · ${r.riscoPonderado}: ${s.lengthWeightedRisk}/100`,
    `${r.niveis}: low ${s.levels.low} · moderate ${s.levels.moderate} · high ${s.levels.high} · critical ${s.levels.critical}`,
    "",
    `${r.fila}:`,
    ...a.priorityQueue.map((q) => {
      const seg = a.segments.find((x) => x.id === q.id)!;
      return `  #${q.rank} ${q.id.padEnd(3)} ${q.name.padEnd(18)} ${r.risco} ${String(q.riskScore).padStart(5)}  ${r.prioridade} ${String(q.priorityScore).padStart(5)}  ${q.level.padEnd(8)} ${q.urgency}` +
        `\n      ${r.fatores}: ${seg.dominantFactors.join(", ") || "—"} · ${r.acoes}: ${q.actions.join(", ")}`;
    }),
    "",
    `${r.pior}: ${s.worstSegmentId} · ${r.seguro}: ${s.safestSegmentId}`,
    r.nota,
  ];
  return lines.join("\n") + "\n";
}
