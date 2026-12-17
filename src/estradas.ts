// estradas.ts — core of ARA 1073 Road Guardian (Guardião de Estradas).
//
// Scores road-segment risk from indicators YOU supply (curves,
// potholes, visibility, shoulder, signage, traffic flow): a 0–100
// risk score and level per segment, the dominant risk factors,
// suggested preventive actions, and an intervention priority queue
// weighted by exposure (traffic and length). It inspects nothing by
// itself: no cameras, no sensors, no official road data.

export class ErroEstradas extends Error {}

export type Nivel = "low" | "moderate" | "high" | "critical";
export type Fator = "curves" | "potholes" | "visibility" | "shoulder" | "signage" | "traffic";
export type Acao =
  | "fix_potholes" | "curve_treatment" | "clear_visibility"
  | "widen_shoulder" | "improve_signage" | "traffic_management"
  | "immediate_inspection" | "routine_monitoring";
export type Urgencia = "immediate" | "short" | "planned" | "routine";

export interface TrechoEntrada {
  id: string;
  name: string;
  lengthKm: number;
  curvesPerKm: number;
  potholesPerKm: number;
  visibilityM: number;
  shoulderWidthM: number;
  signageScore: number; // 0 (none/broken) .. 100 (complete, legible)
  trafficPerDay: number;
}

export interface TrechoAnalisado {
  id: string;
  name: string;
  lengthKm: number;
  trafficPerDay: number;
  factorRisk: Record<Fator, number>; // each 0..100, higher = riskier
  riskScore: number; // weighted, 0..100
  level: Nivel;
  dominantFactors: Fator[];
  actions: Acao[];
  priorityScore: number;
  urgency: Urgencia;
}

export interface Analise {
  segments: TrechoAnalisado[];
  priorityQueue: { rank: number; id: string; name: string; riskScore: number; priorityScore: number; level: Nivel; urgency: Urgencia; actions: Acao[] }[];
  summary: {
    referenceDate: string;
    segmentCount: number;
    totalLengthKm: number;
    lengthWeightedRisk: number;
    levels: Record<Nivel, number>;
    worstSegmentId: string;
    safestSegmentId: string;
    recommendations: string[];
  };
}

// Weights sum to 1. Geometry and surface dominate; exposure matters
// through the priority queue, not only through the raw score.
export const PESOS: Record<Fator, number> = {
  curves: 0.20, potholes: 0.20, visibility: 0.18,
  shoulder: 0.14, signage: 0.14, traffic: 0.14,
};
export const FATORES: Fator[] = ["curves", "potholes", "visibility", "shoulder", "signage", "traffic"];

const clamp100 = (v: number) => Math.min(100, Math.max(0, v));
const round1 = (v: number) => Math.round(v * 10) / 10;

export function riscoFatores(t: TrechoEntrada): Record<Fator, number> {
  return {
    // 6+ curves/km saturates; a straight segment scores 0.
    curves: round1(clamp100((t.curvesPerKm / 6) * 100)),
    // 8+ potholes/km saturates.
    potholes: round1(clamp100((t.potholesPerKm / 8) * 100)),
    // 300 m+ of sight distance is safe; 50 m or less saturates.
    visibility: round1(clamp100(((300 - t.visibilityM) / 250) * 100)),
    // 3 m+ shoulder is safe; no shoulder saturates.
    shoulder: round1(clamp100(((3 - t.shoulderWidthM) / 3) * 100)),
    signage: round1(clamp100(100 - t.signageScore)),
    // 20k vehicles/day saturates the flow factor.
    traffic: round1(clamp100((t.trafficPerDay / 20000) * 100)),
  };
}

export function nivelDe(riskScore: number): Nivel {
  if (riskScore >= 65) return "critical";
  if (riskScore >= 45) return "high";
  if (riskScore >= 25) return "moderate";
  return "low";
}

const ACAO_DO_FATOR: Record<Fator, Acao> = {
  curves: "curve_treatment",
  potholes: "fix_potholes",
  visibility: "clear_visibility",
  shoulder: "widen_shoulder",
  signage: "improve_signage",
  traffic: "traffic_management",
};

function urgenciaDe(level: Nivel): Urgencia {
  return level === "critical" ? "immediate"
    : level === "high" ? "short"
    : level === "moderate" ? "planned" : "routine";
}

function num(v: unknown, campo: string, id: string, min: number, max = Infinity): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max)
    throw new ErroEstradas(`segment ${id}: ${campo} must be a number between ${min} and ${max === Infinity ? "∞" : max}`);
  return v;
}

function validar(bruto: unknown, i: number): TrechoEntrada {
  if (typeof bruto !== "object" || bruto === null)
    throw new ErroEstradas(`segment #${i + 1} must be an object`);
  const t = bruto as Record<string, unknown>;
  const id = typeof t.id === "string" && t.id.trim() ? t.id.trim() : `S${i + 1}`;
  const name = typeof t.name === "string" && t.name.trim() ? t.name.trim() : id;
  return {
    id, name,
    lengthKm: num(t.lengthKm, "lengthKm", id, 0.01, 10000),
    curvesPerKm: num(t.curvesPerKm, "curvesPerKm", id, 0, 100),
    potholesPerKm: num(t.potholesPerKm, "potholesPerKm", id, 0, 1000),
    visibilityM: num(t.visibilityM, "visibilityM", id, 0, 100000),
    shoulderWidthM: num(t.shoulderWidthM, "shoulderWidthM", id, 0, 50),
    signageScore: num(t.signageScore, "signageScore", id, 0, 100),
    trafficPerDay: num(t.trafficPerDay, "trafficPerDay", id, 0, 10000000),
  };
}

export function analisar(entrada: unknown, referenceDate = "2026-12-17"): Analise {
  const lista = Array.isArray(entrada)
    ? entrada
    : (entrada as { segments?: unknown; trechos?: unknown })?.segments
      ?? (entrada as { trechos?: unknown })?.trechos;
  if (!Array.isArray(lista) || lista.length === 0)
    throw new ErroEstradas('expected a non-empty array of segments, or {"segments":[...]}');
  if (lista.length > 500) throw new ErroEstradas("at most 500 segments per analysis");

  const segments: TrechoAnalisado[] = lista.map((bruto, i) => {
    const t = validar(bruto, i);
    const factorRisk = riscoFatores(t);
    const riskScore = round1(FATORES.reduce((s, f) => s + factorRisk[f] * PESOS[f], 0));
    const level = nivelDe(riskScore);
    const ordenados = [...FATORES].sort((a, b) => factorRisk[b] - factorRisk[a]);
    let dominantFactors = ordenados.filter((f) => factorRisk[f] >= 60).slice(0, 3);
    if (dominantFactors.length === 0 && riskScore >= 25 && factorRisk[ordenados[0]] >= 40)
      dominantFactors = [ordenados[0]];
    const actions: Acao[] = dominantFactors.map((f) => ACAO_DO_FATOR[f]);
    if (level === "critical") actions.unshift("immediate_inspection");
    if (actions.length === 0) actions.push("routine_monitoring");
    // Exposure: busier and longer segments jump the queue at equal risk.
    const exposure = (0.7 + 0.3 * Math.min(1, t.trafficPerDay / 15000))
      * Math.min(1.5, 0.8 + t.lengthKm / 20);
    return {
      id: t.id, name: t.name, lengthKm: t.lengthKm, trafficPerDay: t.trafficPerDay,
      factorRisk, riskScore, level, dominantFactors, actions,
      priorityScore: round1(riskScore * exposure), urgency: urgenciaDe(level),
    };
  });

  const fila = [...segments].sort((a, b) =>
    b.priorityScore - a.priorityScore || b.riskScore - a.riskScore || a.id.localeCompare(b.id));
  const priorityQueue = fila.map((s, i) => ({
    rank: i + 1, id: s.id, name: s.name, riskScore: s.riskScore,
    priorityScore: s.priorityScore, level: s.level, urgency: s.urgency, actions: s.actions,
  }));

  const totalLengthKm = round1(segments.reduce((s, x) => s + x.lengthKm, 0));
  const lengthWeightedRisk = round1(
    segments.reduce((s, x) => s + x.riskScore * x.lengthKm, 0) / totalLengthKm);
  const levels: Record<Nivel, number> = { low: 0, moderate: 0, high: 0, critical: 0 };
  for (const s of segments) levels[s.level]++;
  const pior = fila[0];
  const seguro = [...segments].sort((a, b) => a.riskScore - b.riskScore || a.id.localeCompare(b.id))[0];

  const recommendations: string[] = [];
  if (levels.critical > 0) recommendations.push("rec_critical");
  if (segments.some((s) => s.factorRisk.potholes >= 70)) recommendations.push("rec_potholes");
  if (segments.some((s) => s.factorRisk.signage >= 70)) recommendations.push("rec_signage");
  if (segments.some((s) => s.factorRisk.visibility >= 70)) recommendations.push("rec_visibility");
  if (recommendations.length === 0) recommendations.push("rec_routine");

  return {
    segments, priorityQueue,
    summary: {
      referenceDate, segmentCount: segments.length, totalLengthKm,
      lengthWeightedRisk, levels,
      worstSegmentId: pior.id, safestSegmentId: seguro.id, recommendations,
    },
  };
}
