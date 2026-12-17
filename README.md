# ARA 1073 · Road Guardian

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1073 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1073 logo" width="96" align="right">

> *Every curve, pothole and blind corner, scored before it hurts someone.*

**Road Guardian** (Guardião de Estradas) is a local, private agent from
the ARA family (10xx · Mundo Físico & Ambiente) that protects road
segments by prevention: it scores the risk of each segment you
describe — curves, potholes, visibility, shoulder, signage and
traffic flow — and turns the numbers into a level, the dominant risk
factors, suggested preventive actions and an intervention priority
queue. It runs only on your machine, at `127.0.0.1:10730`, with zero
dependencies and no external network.

![Risk matrix page](assets/print.png)

## What it does

- **Risk matrix (segment × factor):** each factor becomes a 0–100 risk
  (6+ curves/km, 8+ potholes/km, ≤50 m visibility, no shoulder,
  signage score 0 and 20k vehicles/day each saturate their factor),
  shown as heat cells in the web page.
- **Weighted score and level:** curves 20%, potholes 20%, visibility
  18%, shoulder 14%, signage 14%, traffic 14% → low (<25), moderate
  (<45), high (<65) or critical (≥65).
- **Dominant factors and preventive actions:** patch potholes, treat
  curves (chevrons, guardrail, speed review), clear sight lines,
  widen the shoulder, restore signage, manage flow — plus immediate
  inspection for critical segments.
- **Intervention priority queue:** risk weighted by exposure (traffic
  and length), ranked, with urgency windows (immediate ≤7 days,
  short ≤30, planned ≤90, routine).
- **Trilingual interface:** English by default, Portuguese and
  Spanish with a visible selector and a saved preference
  (localStorage); CLI reports accept `--lang en|pt|es`.

## Demo (deterministic, fictional segments)

```console
$ ./bin/ara1073 demo
ARA 1073 Road Guardian — demo (fictional segments) (2026-12-17)
Segments: 8 · Length: 74 km · Length-weighted risk: 34.2/100
Levels: low 2 · moderate 1 · high 4 · critical 1

Intervention priority queue:
  #1 R8  Cliff Edge Bend    risk  73.4  priority  65.2  critical immediate
      dominant: shoulder, visibility, curves · actions: immediate_inspection, widen_shoulder, clear_visibility, curve_treatment
  #2 R2  Serra Hairpins     risk  59.9  priority  58.1  high     short
      dominant: curves, visibility, shoulder · actions: curve_treatment, clear_visibility, widen_shoulder
  ...
Highest priority: R8 · Safest: R1
```

![Risk chart](assets/grafico.svg)

## How to run

Requires Node.js 22+ (native TypeScript type stripping; no build
step, no dependencies to install).

```bash
./bin/ara1073 demo                              # offline demo
./bin/ara1073 demo --lang pt                    # report in Portuguese
./bin/ara1073 analyze exemplo/trechos.json      # score your segments
./bin/ara1073 analyze file.json --json          # full analysis as JSON
./bin/ara1073 grafico                           # print assets/grafico.svg
./bin/ara1073 serve                             # http://127.0.0.1:10730/
./bin/ara1073 --version
make check                                      # tests + chart diff + demo + example
```

Input JSON: an array of segments, or `{"segments":[...]}`. Each
segment: `id`, `name`, `lengthKm`, `curvesPerKm`, `potholesPerKm`,
`visibilityM`, `shoulderWidthM`, `signageScore` (0–100),
`trafficPerDay`. See [exemplo/trechos.json](exemplo/trechos.json).

## Local API

| Route | What it returns |
|---|---|
| `GET /` | Trilingual risk-matrix page (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1073","porta":10730}` |
| `GET /api/demo` | The fictional demo analysis as JSON |
| `POST /api/analyze` | Analysis of the segments you POST as JSON |

The server binds only to `127.0.0.1:10730`. Nothing leaves your
machine: no account, no telemetry, no CDN, no external calls.

## Tests

```bash
node --test tests/*.test.ts   # or: make test
```

The suite covers factor saturation and weights, level bands,
dominant-factor → action mapping, exposure-weighted queue ordering,
input validation, demo/chart determinism, the HTTP contract, and the
trilingual rule (identical EN/PT/ES key sets, selector, EN default,
localStorage, three linked READMEs).

## Privacy and honest limits

- **Prevention support, not an official verdict.** This guardian only
  reasons over indicators *you* provide. It does not inspect roads,
  read cameras or sensors, or use official data, and it **does not
  replace road inspection, engineering assessment or the official
  road authority**. Treat the queue as a triage aid for your own
  surveys, not as a safety certification.
- The weights and saturation points are transparent heuristics in
  `src/estradas.ts` — adjust them to your road reality.
- Demo segments are fictional and fixed (reference date 2026-12-17);
  the demo and chart are deterministic and fully offline.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
