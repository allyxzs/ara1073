# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1073 Road Guardian (Guardião de Estradas), family
  10xx Mundo Físico & Ambiente.
- Risk score per road segment (curves, potholes, visibility,
  shoulder, signage, traffic flow) with level, dominant factors,
  suggested preventive actions and an exposure-weighted intervention
  priority queue.
- CLI: `demo`, `analyze <segments.json>`, `grafico`, `serve`,
  `--version`, with `--lang en|pt|es` for reports.
- Local API on 127.0.0.1:10730 (`/api/health`, `/api/demo`,
  `POST /api/analyze`) and a trilingual risk-matrix page (EN default,
  PT, ES) with a saved language preference.
- Deterministic demo (8 fictional segments, 2026-12-17) and chart.
