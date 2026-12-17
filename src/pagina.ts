// pagina.ts — trilingual road-risk page (EN default, PT, ES).
// Hero component: the segment × factor risk matrix. Every UI string
// comes from DICIONARIOS; all three languages share the exact same
// key set (enforced by tests/i18n.test.ts). Preference is saved in
// localStorage; English is the default with no saved choice.

export const DICIONARIOS = {
  en: {
    title: "Road Guardian",
    subtitle: "Risk matrix for road segments: curves, potholes and visibility scored, interventions queued by priority.",
    badge: "Prevention patrol · local only",
    matrix: "Risk matrix — segment × factor",
    matrixHint: "Each cell is a factor risk from 0 (safe) to 100 (severe). The last column is the weighted segment score.",
    ranking: "Intervention priority queue",
    summary: "Network summary",
    weightedRisk: "Length-weighted risk",
    totalLength: "Total length",
    segmentCount: "Segments watched",
    criticalCount: "Critical segments",
    worst: "Highest priority",
    safest: "Safest segment",
    segment: "Segment",
    risk: "Risk",
    level: "Level",
    priority: "Priority",
    dominant: "Dominant factors",
    actions: "Preventive actions",
    loadDemo: "Reload demo segments",
    analyzeTitle: "Score your own segment",
    analyzeHint: "Type indicators from your own survey; nothing leaves this machine.",
    fName: "Name", fLength: "Length (km)", fCurves: "Curves per km",
    fPotholes: "Potholes per km", fVisibility: "Visibility (m)",
    fShoulder: "Shoulder width (m)", fSignage: "Signage score (0–100)",
    fTraffic: "Vehicles per day",
    analyze: "Score segment",
    result: "Result",
    error: "Could not score. Check the values and try again.",
    loading: "Loading demo segments…",
    factor_curves: "Curves", factor_potholes: "Potholes", factor_visibility: "Visibility",
    factor_shoulder: "Shoulder", factor_signage: "Signage", factor_traffic: "Traffic flow",
    level_low: "Low", level_moderate: "Moderate", level_high: "High", level_critical: "Critical",
    action_fix_potholes: "Patch and resurface pothole stretches",
    action_curve_treatment: "Treat curves: chevrons, guardrail, speed review",
    action_clear_visibility: "Clear sight lines: vegetation and obstacles",
    action_widen_shoulder: "Widen or pave the shoulder",
    action_improve_signage: "Restore and upgrade signage",
    action_traffic_management: "Manage flow: peak spreading, overtaking control",
    action_immediate_inspection: "Immediate on-site inspection",
    action_routine_monitoring: "Keep routine monitoring",
    urgency_immediate: "Immediate · ≤7 days", urgency_short: "Short term · ≤30 days",
    urgency_planned: "Planned · ≤90 days", urgency_routine: "Routine",
    rec_critical: "Handle critical segments first, starting at the top of the queue.",
    rec_potholes: "A resurfacing crew should sweep the worst pothole segments.",
    rec_signage: "Signage restoration is cheap and overdue on some segments.",
    rec_visibility: "Clear sight lines where visibility risk is severe.",
    rec_routine: "No severe factor: keep routine monitoring.",
    recommendations: "Recommended next steps",
    limits: "Honest limits: this guardian only reasons over indicators you provide. It is prevention support and does not replace road inspection, engineering assessment or the official road authority; demo segments are fictional.",
    footer: "ARA 1073 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
    score: "points", km: "km", perDay: "veh/day",
  },
  pt: {
    title: "Guardião de Estradas",
    subtitle: "Matriz de risco por trecho: curvas, buracos e visibilidade pontuados, intervenções enfileiradas por prioridade.",
    badge: "Patrulha de prevenção · só local",
    matrix: "Matriz de risco — trecho × fator",
    matrixHint: "Cada célula é o risco de um fator, de 0 (seguro) a 100 (grave). A última coluna é a pontuação ponderada do trecho.",
    ranking: "Fila de priorização de intervenções",
    summary: "Resumo da malha",
    weightedRisk: "Risco ponderado pela extensão",
    totalLength: "Extensão total",
    segmentCount: "Trechos vigiados",
    criticalCount: "Trechos críticos",
    worst: "Maior prioridade",
    safest: "Trecho mais seguro",
    segment: "Trecho",
    risk: "Risco",
    level: "Nível",
    priority: "Prioridade",
    dominant: "Fatores dominantes",
    actions: "Ações preventivas",
    loadDemo: "Recarregar trechos da demo",
    analyzeTitle: "Pontue seu próprio trecho",
    analyzeHint: "Digite indicadores do seu levantamento; nada sai desta máquina.",
    fName: "Nome", fLength: "Extensão (km)", fCurves: "Curvas por km",
    fPotholes: "Buracos por km", fVisibility: "Visibilidade (m)",
    fShoulder: "Largura do acostamento (m)", fSignage: "Nota da sinalização (0–100)",
    fTraffic: "Veículos por dia",
    analyze: "Pontuar trecho",
    result: "Resultado",
    error: "Não foi possível pontuar. Confira os valores e tente de novo.",
    loading: "Carregando trechos da demo…",
    factor_curves: "Curvas", factor_potholes: "Buracos", factor_visibility: "Visibilidade",
    factor_shoulder: "Acostamento", factor_signage: "Sinalização", factor_traffic: "Fluxo de tráfego",
    level_low: "Baixo", level_moderate: "Moderado", level_high: "Alto", level_critical: "Crítico",
    action_fix_potholes: "Tapar buracos e recapear os trechos piores",
    action_curve_treatment: "Tratar curvas: placas, defensas, revisão de velocidade",
    action_clear_visibility: "Limpar a visada: vegetação e obstáculos",
    action_widen_shoulder: "Alargar ou pavimentar o acostamento",
    action_improve_signage: "Restaurar e melhorar a sinalização",
    action_traffic_management: "Gerir o fluxo: picos, controle de ultrapassagem",
    action_immediate_inspection: "Inspeção imediata no local",
    action_routine_monitoring: "Manter monitoramento de rotina",
    urgency_immediate: "Imediato · ≤7 dias", urgency_short: "Curto prazo · ≤30 dias",
    urgency_planned: "Planejado · ≤90 dias", urgency_routine: "Rotina",
    rec_critical: "Trate os trechos críticos primeiro, do topo da fila para baixo.",
    rec_potholes: "Uma equipe de recapeamento deve varrer os piores buracos.",
    rec_signage: "Restaurar a sinalização é barato e está atrasado em trechos.",
    rec_visibility: "Limpe a visada onde o risco de visibilidade é grave.",
    rec_routine: "Nenhum fator grave: mantenha o monitoramento de rotina.",
    recommendations: "Próximos passos recomendados",
    limits: "Limites honestos: este guardião só raciocina sobre indicadores que você fornece. É apoio à prevenção e não substitui inspeção viária, avaliação de engenharia nem o órgão rodoviário oficial; os trechos da demo são fictícios.",
    footer: "ARA 1073 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
    score: "pontos", km: "km", perDay: "veíc/dia",
  },
  es: {
    title: "Guardián de Carreteras",
    subtitle: "Matriz de riesgo por tramo: curvas, baches y visibilidad puntuados, intervenciones en cola por prioridad.",
    badge: "Patrulla de prevención · solo local",
    matrix: "Matriz de riesgo — tramo × factor",
    matrixHint: "Cada celda es el riesgo de un factor, de 0 (seguro) a 100 (grave). La última columna es la puntuación ponderada del tramo.",
    ranking: "Cola de priorización de intervenciones",
    summary: "Resumen de la red",
    weightedRisk: "Riesgo ponderado por extensión",
    totalLength: "Extensión total",
    segmentCount: "Tramos vigilados",
    criticalCount: "Tramos críticos",
    worst: "Mayor prioridad",
    safest: "Tramo más seguro",
    segment: "Tramo",
    risk: "Riesgo",
    level: "Nivel",
    priority: "Prioridad",
    dominant: "Factores dominantes",
    actions: "Acciones preventivas",
    loadDemo: "Recargar tramos de la demo",
    analyzeTitle: "Puntúa tu propio tramo",
    analyzeHint: "Escribe indicadores de tu propio relevamiento; nada sale de esta máquina.",
    fName: "Nombre", fLength: "Extensión (km)", fCurves: "Curvas por km",
    fPotholes: "Baches por km", fVisibility: "Visibilidad (m)",
    fShoulder: "Ancho de la banquina (m)", fSignage: "Nota de la señalización (0–100)",
    fTraffic: "Vehículos por día",
    analyze: "Puntuar tramo",
    result: "Resultado",
    error: "No se pudo puntuar. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando tramos de la demo…",
    factor_curves: "Curvas", factor_potholes: "Baches", factor_visibility: "Visibilidad",
    factor_shoulder: "Banquina", factor_signage: "Señalización", factor_traffic: "Flujo de tráfico",
    level_low: "Bajo", level_moderate: "Moderado", level_high: "Alto", level_critical: "Crítico",
    action_fix_potholes: "Tapar baches y repavimentar los peores tramos",
    action_curve_treatment: "Tratar curvas: señales, defensas, revisión de velocidad",
    action_clear_visibility: "Despejar la visual: vegetación y obstáculos",
    action_widen_shoulder: "Ensanchar o pavimentar la banquina",
    action_improve_signage: "Restaurar y mejorar la señalización",
    action_traffic_management: "Gestionar el flujo: picos, control de adelantamiento",
    action_immediate_inspection: "Inspección inmediata en el lugar",
    action_routine_monitoring: "Mantener monitoreo de rutina",
    urgency_immediate: "Inmediato · ≤7 días", urgency_short: "Corto plazo · ≤30 días",
    urgency_planned: "Planificado · ≤90 días", urgency_routine: "Rutina",
    rec_critical: "Atiende primero los tramos críticos, desde el tope de la cola.",
    rec_potholes: "Un equipo de repavimentación debe barrer los peores baches.",
    rec_signage: "Restaurar la señalización es barato y está atrasado en tramos.",
    rec_visibility: "Despeja la visual donde el riesgo de visibilidad es grave.",
    rec_routine: "Ningún factor grave: mantén el monitoreo de rutina.",
    recommendations: "Próximos pasos recomendados",
    limits: "Límites honestos: este guardián solo razona sobre indicadores que tú aportas. Es apoyo a la prevención y no reemplaza la inspección vial, la evaluación de ingeniería ni al organismo vial oficial; los tramos de la demo son ficticios.",
    footer: "ARA 1073 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
    score: "puntos", km: "km", perDay: "veh/día",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1073 · Road Guardian</title>
<style>
:root{--bg:#120a0e;--panel:rgba(43,22,31,.72);--panel2:rgba(58,28,40,.6);--line:#4a2735;--red:#ff5a5a;--red2:#c92a3a;--text:#ffe4e6;--muted:#c9a3ad;--orange:#fb923c;--yellow:#facc15;--green:#4ade80}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 88% -10%,#3d1420 0,transparent 60%),radial-gradient(700px 420px at -10% 35%,#2a1018 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;min-width:min(100%,340px);flex:1}
.road{flex:0 0 58px;height:84px;position:relative;overflow:hidden;border-radius:10px;background:linear-gradient(180deg,#2b1620,#170b10);border:1px solid var(--line)}
.road:before{content:"";position:absolute;left:50%;top:0;bottom:0;width:5px;transform:translateX(-50%);background:repeating-linear-gradient(180deg,var(--red) 0 12px,transparent 12px 24px);box-shadow:0 0 18px rgba(255,90,90,.7)}
.road:after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,90,90,.14) 50%,transparent 70%)}
h1{margin:0;font-size:clamp(28px,5vw,44px);letter-spacing:-.02em}h1 .n{color:var(--red)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--red);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--red);color:#2b060b}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:24px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:38px;font-weight:800;color:var(--red);line-height:1;overflow-wrap:anywhere}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2{font-size:20px;margin:26px 0 6px}.hint{color:var(--muted);font-size:13.5px;margin:0 0 12px;line-height:1.5}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px;backdrop-filter:blur(8px)}
.matrixwrap{overflow-x:auto}
table.matrix{border-collapse:separate;border-spacing:5px;width:100%;min-width:640px}
table.matrix th{color:var(--muted);font-size:12px;font-weight:700;text-align:center;padding:4px 2px}
table.matrix th.seg,table.matrix td.seg{text-align:left;min-width:150px}
td.seg .id{color:var(--red);font-weight:800;font-size:11.5px;letter-spacing:.1em}
td.seg .name{font-weight:700;overflow-wrap:anywhere}
td.seg .meta{color:var(--muted);font-size:11.5px}
td.cell{text-align:center;border-radius:12px;padding:10px 4px;font-weight:800;font-size:15px;min-width:74px}
td.total{text-align:center;border-radius:12px;padding:8px 4px;background:#1c0e14;border:1px solid var(--line);min-width:92px}
td.total .big{font-size:24px;font-weight:850;line-height:1}
.badge{display:inline-block;padding:2px 9px;border-radius:999px;font-size:11.5px;font-weight:700;border:1px solid var(--line)}
.b-low{color:var(--green)}.b-moderate{color:var(--yellow)}.b-high{color:var(--orange)}.b-critical{color:var(--red)}
.queue{display:flex;flex-direction:column;gap:9px}
.qrow{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-left:5px solid var(--yellow);border-radius:14px;padding:11px 15px}
.qrow.critical{border-left-color:var(--red)}.qrow.high{border-left-color:var(--orange)}.qrow.low{border-left-color:var(--green)}
.qrow .rank{font-size:22px;font-weight:850;color:var(--red)}
.qrow .who{font-weight:750}.qrow .det{color:var(--muted);font-size:12.5px;flex-basis:100%;line-height:1.55;overflow-wrap:anywhere}
.recs{color:var(--muted);line-height:1.7;margin:8px 0 0;padding-left:20px}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input{background:#1c0e14;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.btn{margin-top:14px;border:0;border-radius:999px;padding:11px 22px;font-weight:800;font-size:15px;cursor:pointer;background:linear-gradient(90deg,var(--red2),var(--red));color:#fff}
.btn.ghost{background:transparent;border:1px solid var(--line);color:var(--red)}
#result{margin-top:16px}
.limits{color:var(--muted);font-size:13px;line-height:1.6;border:1px dashed var(--line);border-radius:16px;padding:14px 16px;margin-top:26px}
footer{color:var(--muted);font-size:12.5px;margin-top:18px}
@media (max-width:560px){.stat .v{font-size:30px}td.cell{min-width:62px;font-size:13.5px}}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand">
    <div class="road" aria-hidden="true"></div>
    <div>
      <h1><span class="n">ARA 1073</span> · <span data-i18n="title"></span></h1>
      <p class="sub" data-i18n="subtitle"></p>
      <span class="pill" data-i18n="badge"></span>
    </div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="stats" id="stats"></section>

<h2 data-i18n="matrix"></h2>
<p class="hint" data-i18n="matrixHint"></p>
<section class="panel matrixwrap"><div id="matrix"></div></section>

<h2 data-i18n="ranking"></h2>
<section class="queue" id="queue"></section>

<h2 data-i18n="recommendations"></h2>
<section class="panel"><ul class="recs" id="recs"></ul></section>

<h2 data-i18n="analyzeTitle"></h2>
<p class="hint" data-i18n="analyzeHint"></p>
<section class="panel">
  <form id="form">
    <label><span data-i18n="fName"></span><input id="f-name" value="My segment"></label>
    <label><span data-i18n="fLength"></span><input id="f-length" type="number" step="any" value="6"></label>
    <label><span data-i18n="fCurves"></span><input id="f-curves" type="number" step="any" value="3.5"></label>
    <label><span data-i18n="fPotholes"></span><input id="f-potholes" type="number" step="any" value="4"></label>
    <label><span data-i18n="fVisibility"></span><input id="f-visibility" type="number" step="any" value="120"></label>
    <label><span data-i18n="fShoulder"></span><input id="f-shoulder" type="number" step="any" value="0.8"></label>
    <label><span data-i18n="fSignage"></span><input id="f-signage" type="number" step="any" value="45"></label>
    <label><span data-i18n="fTraffic"></span><input id="f-traffic" type="number" step="any" value="8000"></label>
  </form>
  <button class="btn" id="analyze-btn" type="button" data-i18n="analyze"></button>
  <button class="btn ghost" id="demo-btn" type="button" data-i18n="loadDemo"></button>
  <div id="result"></div>
</section>

<p class="limits" data-i18n="limits"></p>
<footer data-i18n="footer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var FACTORS = ["curves","potholes","visibility","shoulder","signage","traffic"];
var lang = localStorage.getItem("ara1073-lang") || "en";
if (!I18N[lang]) lang = "en";
var lastData = null, lastResult = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function cellColor(v){
  if (v >= 75) return "background:rgba(255,90,90,.88);color:#2b060b";
  if (v >= 55) return "background:rgba(251,146,60,.82);color:#2b1406";
  if (v >= 35) return "background:rgba(250,204,21,.75);color:#2b2106";
  if (v >= 18) return "background:rgba(74,222,128,.45);color:#eafff1";
  return "background:rgba(74,222,128,.18);color:#b7f4c9";
}
function render(data){
  lastData = data;
  var s = data.summary;
  var stats = [
    [s.lengthWeightedRisk + "/100", t("weightedRisk")],
    [s.totalLengthKm + " " + t("km"), t("totalLength")],
    [s.segmentCount, t("segmentCount")],
    [s.levels.critical, t("criticalCount")],
    [s.worstSegmentId, t("worst")],
    [s.safestSegmentId, t("safest")]
  ];
  document.getElementById("stats").innerHTML = stats.map(function(x){
    return '<div class="stat"><div class="v">' + esc(x[0]) + '</div><div class="k">' + esc(x[1]) + "</div></div>";
  }).join("");
  var head = '<tr><th class="seg">' + esc(t("segment")) + "</th>" +
    FACTORS.map(function(f){ return "<th>" + esc(t("factor_" + f)) + "</th>"; }).join("") +
    "<th>" + esc(t("risk")) + "</th></tr>";
  var rows = data.segments.map(function(seg){
    var cells = FACTORS.map(function(f){
      var v = seg.factorRisk[f];
      return '<td class="cell" style="' + cellColor(v) + '">' + v + "</td>";
    }).join("");
    return '<tr><td class="seg"><div class="id">' + esc(seg.id) + '</div><div class="name">' + esc(seg.name) +
      '</div><div class="meta">' + seg.lengthKm + " " + esc(t("km")) + " · " + seg.trafficPerDay + " " + esc(t("perDay")) + "</div></td>" +
      cells +
      '<td class="total"><div class="big">' + seg.riskScore + '</div><span class="badge b-' + seg.level + '">' + esc(t("level_" + seg.level)) + "</span></td></tr>";
  }).join("");
  document.getElementById("matrix").innerHTML = '<table class="matrix">' + head + rows + "</table>";
  document.getElementById("queue").innerHTML = data.priorityQueue.map(function(q){
    var seg = data.segments.filter(function(x){ return x.id === q.id; })[0];
    return '<div class="qrow ' + q.level + '"><span class="rank">#' + q.rank + '</span>' +
      '<span class="who">' + esc(q.id) + " · " + esc(q.name) + "</span>" +
      '<span class="badge b-' + q.level + '">' + esc(t("level_" + q.level)) + "</span>" +
      "<span>" + esc(t("risk")) + " <b>" + q.riskScore + "</b> · " + esc(t("priority")) + " <b>" + q.priorityScore + "</b></span>" +
      '<span class="badge">' + esc(t("urgency_" + q.urgency)) + "</span>" +
      '<span class="det">' + esc(t("dominant")) + ": " +
        (seg.dominantFactors.map(function(f){ return esc(t("factor_" + f)); }).join(", ") || "—") +
        "<br>" + esc(t("actions")) + ": " +
        q.actions.map(function(a){ return esc(t("action_" + a)); }).join(" · ") + "</span></div>";
  }).join("");
  document.getElementById("recs").innerHTML = s.recommendations.map(function(r){
    return "<li>" + esc(t(r)) + "</li>";
  }).join("");
}
function renderResult(seg){
  lastResult = seg;
  if (!seg) { document.getElementById("result").innerHTML = ""; return; }
  document.getElementById("result").innerHTML =
    '<div class="qrow ' + seg.level + '"><span class="who">' + esc(t("result")) + ": " + esc(seg.name) + "</span>" +
    '<span class="badge b-' + seg.level + '">' + esc(t("level_" + seg.level)) + "</span>" +
    "<span>" + esc(t("risk")) + " <b>" + seg.riskScore + "</b> " + esc(t("score")) +
    " · " + esc(t("priority")) + " <b>" + seg.priorityScore + "</b></span>" +
    '<span class="badge">' + esc(t("urgency_" + seg.urgency)) + "</span>" +
    '<span class="det">' + esc(t("dominant")) + ": " +
      (seg.dominantFactors.map(function(f){ return esc(t("factor_" + f)); }).join(", ") || "—") +
      "<br>" + esc(t("actions")) + ": " +
      seg.actions.map(function(a){ return esc(t("action_" + a)); }).join(" · ") + "</span></div>";
}
function applyLang(next){
  lang = I18N[next] ? next : "en";
  localStorage.setItem("ara1073-lang", lang);
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1073 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){
    b.classList.toggle("on", b.getAttribute("data-lang") === lang);
  });
  if (lastData) render(lastData);
  if (lastResult) renderResult(lastResult);
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ applyLang(b.getAttribute("data-lang")); });
});
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(render)
    .catch(function(){ document.getElementById("matrix").textContent = t("error"); });
}
document.getElementById("demo-btn").addEventListener("click", loadDemo);
document.getElementById("analyze-btn").addEventListener("click", function(){
  function num(id){ return Number(document.getElementById(id).value); }
  var seg = { id: "U1", name: document.getElementById("f-name").value || "U1",
    lengthKm: num("f-length"), curvesPerKm: num("f-curves"), potholesPerKm: num("f-potholes"),
    visibilityM: num("f-visibility"), shoulderWidthM: num("f-shoulder"),
    signageScore: num("f-signage"), trafficPerDay: num("f-traffic") };
  fetch("/api/analyze", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ segments: [seg] }) })
    .then(function(r){ if (!r.ok) throw new Error("bad"); return r.json(); })
    .then(function(d){ renderResult(d.segments[0]); })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
applyLang(lang);
document.getElementById("matrix").textContent = t("loading");
loadDemo();
</script>
</body>
</html>
`;
}
