import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, nivelDe, riscoFatores, ErroEstradas, PESOS, FATORES } from "../src/estradas.ts";
import { executarDemo, TRECHOS_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const seguro = { id: "OK", name: "Safe", lengthKm: 10, curvesPerKm: 0, potholesPerKm: 0, visibilityM: 400, shoulderWidthM: 3.5, signageScore: 100, trafficPerDay: 0 };
const perigoso = { id: "BAD", name: "Danger", lengthKm: 10, curvesPerKm: 6, potholesPerKm: 8, visibilityM: 40, shoulderWidthM: 0, signageScore: 0, trafficPerDay: 20000 };

test("factor risks saturate at the documented extremes", () => {
  const f = riscoFatores(perigoso);
  for (const k of FATORES) assert.equal(f[k], 100, k);
  const g = riscoFatores(seguro);
  for (const k of FATORES) assert.equal(g[k], 0, k);
});

test("weights sum to 1 and levels follow the bands", () => {
  assert.ok(Math.abs(FATORES.reduce((s, f) => s + PESOS[f], 0) - 1) < 1e-9);
  assert.equal(nivelDe(0), "low"); assert.equal(nivelDe(24.9), "low");
  assert.equal(nivelDe(25), "moderate"); assert.equal(nivelDe(45), "high");
  assert.equal(nivelDe(65), "critical"); assert.equal(nivelDe(100), "critical");
});

test("safe segment scores 0/low with routine monitoring only", () => {
  const a = analisar([seguro]);
  assert.equal(a.segments[0].riskScore, 0);
  assert.equal(a.segments[0].level, "low");
  assert.deepEqual(a.segments[0].dominantFactors, []);
  assert.deepEqual(a.segments[0].actions, ["routine_monitoring"]);
  assert.equal(a.segments[0].urgency, "routine");
});

test("dangerous segment scores 100/critical, inspection first, top of queue", () => {
  const a = analisar([seguro, perigoso]);
  const bad = a.segments[1];
  assert.equal(bad.riskScore, 100);
  assert.equal(bad.level, "critical");
  assert.equal(bad.actions[0], "immediate_inspection");
  assert.equal(bad.dominantFactors.length, 3);
  assert.equal(a.priorityQueue[0].id, "BAD");
  assert.equal(a.priorityQueue[0].urgency, "immediate");
  assert.equal(a.summary.worstSegmentId, "BAD");
  assert.equal(a.summary.safestSegmentId, "OK");
  assert.ok(a.summary.recommendations.includes("rec_critical"));
});

test("dominant factors map to preventive actions", () => {
  const a = analisar([{ ...seguro, id: "P", potholesPerKm: 8, signageScore: 10 }]);
  assert.deepEqual(a.segments[0].dominantFactors, ["potholes", "signage"]);
  assert.deepEqual(a.segments[0].actions, ["fix_potholes", "improve_signage"]);
});

test("exposure breaks ties: busier/longer segment jumps the queue", () => {
  const base = { ...seguro, curvesPerKm: 3, potholesPerKm: 4 };
  const a = analisar([
    { ...base, id: "QUIET", lengthKm: 2, trafficPerDay: 500 },
    { ...base, id: "BUSY", lengthKm: 16, trafficPerDay: 18000 },
  ]);
  assert.ok(a.segments[1].priorityScore > a.segments[0].priorityScore);
  assert.equal(a.priorityQueue[0].id, "BUSY");
});

test("summary: length-weighted risk and level counts", () => {
  const a = analisar([seguro, perigoso]);
  assert.equal(a.summary.segmentCount, 2);
  assert.equal(a.summary.totalLengthKm, 20);
  assert.equal(a.summary.lengthWeightedRisk, 50);
  assert.equal(a.summary.levels.low, 1);
  assert.equal(a.summary.levels.critical, 1);
});

test("accepts {segments:[...]} and {trechos:[...]} wrappers", () => {
  assert.equal(analisar({ segments: [seguro] }).summary.segmentCount, 1);
  assert.equal(analisar({ trechos: [seguro] }).summary.segmentCount, 1);
});

test("invalid input is rejected with ErroEstradas", () => {
  assert.throws(() => analisar([]), ErroEstradas);
  assert.throws(() => analisar({}), ErroEstradas);
  assert.throws(() => analisar([{ ...seguro, lengthKm: 0 }]), ErroEstradas);
  assert.throws(() => analisar([{ ...seguro, signageScore: 101 }]), ErroEstradas);
  assert.throws(() => analisar([{ ...seguro, visibilityM: "far" }]), ErroEstradas);
  assert.throws(() => analisar([null]), ErroEstradas);
});

test("demo is deterministic: 8 fictional segments, fixed date", () => {
  const a = executarDemo(), b = executarDemo();
  assert.deepEqual(a, b);
  assert.equal(a.summary.segmentCount, 8);
  assert.equal(a.summary.referenceDate, "2026-12-17");
  assert.equal(TRECHOS_DEMO.length, 8);
  assert.equal(a.priorityQueue.length, 8);
  assert.deepEqual(a.priorityQueue.map((q) => q.rank), [1, 2, 3, 4, 5, 6, 7, 8]);
  const sorted = [...a.priorityQueue].sort((x, y) => y.priorityScore - x.priorityScore);
  assert.deepEqual(a.priorityQueue.map((q) => q.id), sorted.map((q) => q.id));
});

test("grafico is deterministic SVG mentioning every demo segment", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  for (const t of TRECHOS_DEMO) assert.ok(svg.includes(t.id), t.id);
});
