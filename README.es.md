# ARA 1073 · Guardián de Carreteras

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo del ARA 1073](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1073" width="96" align="right">

> *Cada curva, bache y punto ciego, puntuado antes de que lastime a alguien.*

El **Guardián de Carreteras** (Road Guardian) es un agente local y
privado de la familia ARA (10xx · Mundo Físico & Ambiente) que
protege tramos de carretera mediante la prevención: puntúa el riesgo
de cada tramo que describes — curvas, baches, visibilidad, banquina,
señalización y flujo de tráfico — y convierte los números en nivel,
factores de riesgo dominantes, acciones preventivas sugeridas y una
cola de priorización de intervenciones. Funciona solo en tu máquina,
en `127.0.0.1:10730`, con cero dependencias y sin red externa.

![Página de la matriz de riesgo](assets/print.png)

## Qué hace

- **Matriz de riesgo (tramo × factor):** cada factor se convierte en
  un riesgo de 0–100 (6+ curvas/km, 8+ baches/km, visibilidad ≤50 m,
  sin banquina, nota de señalización 0 y 20 mil vehículos/día saturan
  cada factor), mostrado como celdas de calor en la página web.
- **Puntuación ponderada y nivel:** curvas 20%, baches 20%,
  visibilidad 18%, banquina 14%, señalización 14%, flujo 14% → bajo
  (<25), moderado (<45), alto (<65) o crítico (≥65).
- **Factores dominantes y acciones preventivas:** tapar baches,
  tratar curvas (señales, defensas, revisión de velocidad), despejar
  la visual, ensanchar la banquina, restaurar la señalización,
  gestionar el flujo — más inspección inmediata en tramos críticos.
- **Cola de priorización de intervenciones:** riesgo ponderado por
  exposición (flujo y extensión), ordenado, con ventanas de urgencia
  (inmediato ≤7 días, corto ≤30, planificado ≤90, rutina).
- **Interfaz trilingüe:** inglés por defecto, portugués y español con
  selector visible y preferencia guardada (localStorage); los
  informes de la CLI aceptan `--lang en|pt|es`.

## Demo (determinista, tramos ficticios)

```console
$ ./bin/ara1073 demo --lang es
ARA 1073 Road Guardian — demo (tramos ficticios) (2026-12-17)
Tramos: 8 · Extensión: 74 km · Riesgo ponderado por extensión: 34.2/100
Niveles: low 2 · moderate 1 · high 4 · critical 1

Cola de priorización de intervenciones:
  #1 R8  Cliff Edge Bend    riesgo  73.4  prioridad  65.2  critical immediate
      dominantes: shoulder, visibility, curves · acciones: immediate_inspection, widen_shoulder, clear_visibility, curve_treatment
  #2 R2  Serra Hairpins     riesgo  59.9  prioridad  58.1  high     short
      dominantes: curves, visibility, shoulder · acciones: curve_treatment, clear_visibility, widen_shoulder
  ...
Mayor prioridad: R8 · Más seguro: R1
```

![Gráfico de riesgo](assets/grafico.svg)

## Cómo ejecutar

Requiere Node.js 22+ (type stripping nativo de TypeScript; sin paso
de compilación, sin dependencias que instalar).

```bash
./bin/ara1073 demo                              # demo sin conexión
./bin/ara1073 demo --lang es                    # informe en español
./bin/ara1073 analyze ejemplo/trechos.json      # puntúa tus tramos
./bin/ara1073 analyze archivo.json --json       # análisis completo en JSON
./bin/ara1073 grafico                           # imprime assets/grafico.svg
./bin/ara1073 serve                             # http://127.0.0.1:10730/
./bin/ara1073 --version
make check                                      # pruebas + diff del gráfico + demo + ejemplo
```

JSON de entrada: un arreglo de tramos, o `{"segments":[...]}`. Cada
tramo: `id`, `name`, `lengthKm`, `curvesPerKm`, `potholesPerKm`,
`visibilityM`, `shoulderWidthM`, `signageScore` (0–100),
`trafficPerDay`. Mira [exemplo/trechos.json](exemplo/trechos.json).

## API local

| Ruta | Qué devuelve |
|---|---|
| `GET /` | Página trilingüe de la matriz de riesgo (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1073","porta":10730}` |
| `GET /api/demo` | El análisis ficticio de la demo en JSON |
| `POST /api/analyze` | Análisis de los tramos enviados en JSON |

El servidor escucha solo en `127.0.0.1:10730`. Nada sale de tu
máquina: sin cuenta, sin telemetría, sin CDN, sin llamadas externas.

## Pruebas

```bash
node --test tests/*.test.ts   # o: make test
```

La suite cubre saturación y pesos de factores, bandas de nivel,
mapeo factor dominante → acción, orden de la cola por exposición,
validación de entrada, determinismo de demo/gráfico, el contrato
HTTP y la regla trilingüe (conjuntos de claves EN/PT/ES idénticos,
selector, inglés por defecto, localStorage, tres README enlazados).

## Privacidad y límites honestos

- **Apoyo a la prevención, no veredicto oficial.** Este guardián
  solo razona sobre indicadores que *tú* aportas. No inspecciona
  carreteras, no lee cámaras ni sensores, no usa datos oficiales, y
  **no reemplaza la inspección vial, la evaluación de ingeniería ni
  al organismo vial oficial**. Trata la cola como ayuda de triaje de
  tus relevamientos, no como certificación de seguridad.
- Los pesos y puntos de saturación son heurísticas transparentes en
  `src/estradas.ts` — ajústalos a la realidad de tus carreteras.
- Los tramos de la demo son ficticios y fijos (fecha de referencia
  2026-12-17); demo y gráfico son deterministas y totalmente sin
  conexión.

## Licencia

MIT © 2026 allyxzs — mira [LICENSE](LICENSE).
