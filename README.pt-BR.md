# ARA 1073 · Guardião de Estradas

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1073](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1073" width="96" align="right">

> *Cada curva, buraco e ponto cego, pontuado antes de machucar alguém.*

O **Guardião de Estradas** (Road Guardian) é um agente local e
privado da família ARA (10xx · Mundo Físico & Ambiente) que protege
trechos de estrada pela prevenção: pontua o risco de cada trecho que
você descreve — curvas, buracos, visibilidade, acostamento,
sinalização e fluxo de tráfego — e transforma os números em nível,
fatores de risco dominantes, ações preventivas sugeridas e uma fila
de priorização de intervenções. Roda só na sua máquina, em
`127.0.0.1:10730`, com zero dependências e sem rede externa.

![Página da matriz de risco](assets/print.png)

## O que ele faz

- **Matriz de risco (trecho × fator):** cada fator vira um risco de
  0–100 (6+ curvas/km, 8+ buracos/km, visibilidade ≤50 m, sem
  acostamento, nota de sinalização 0 e 20 mil veículos/dia saturam
  cada fator), exibido como células de calor na página web.
- **Pontuação ponderada e nível:** curvas 20%, buracos 20%,
  visibilidade 18%, acostamento 14%, sinalização 14%, fluxo 14% →
  baixo (<25), moderado (<45), alto (<65) ou crítico (≥65).
- **Fatores dominantes e ações preventivas:** tapar buracos, tratar
  curvas (placas, defensas, revisão de velocidade), limpar a visada,
  alargar o acostamento, restaurar a sinalização, gerir o fluxo —
  mais inspeção imediata nos trechos críticos.
- **Fila de priorização de intervenções:** risco ponderado pela
  exposição (fluxo e extensão), ordenado, com janelas de urgência
  (imediato ≤7 dias, curto ≤30, planejado ≤90, rotina).
- **Interface trilíngue:** inglês por padrão, português e espanhol
  com seletor visível e preferência salva (localStorage); os
  relatórios da CLI aceitam `--lang en|pt|es`.

## Demo (determinística, trechos fictícios)

```console
$ ./bin/ara1073 demo --lang pt
ARA 1073 Road Guardian — demo (trechos fictícios) (2026-12-17)
Trechos: 8 · Extensão: 74 km · Risco ponderado pela extensão: 34.2/100
Níveis: low 2 · moderate 1 · high 4 · critical 1

Fila de priorização de intervenções:
  #1 R8  Cliff Edge Bend    risco  73.4  prioridade  65.2  critical immediate
      dominantes: shoulder, visibility, curves · ações: immediate_inspection, widen_shoulder, clear_visibility, curve_treatment
  #2 R2  Serra Hairpins     risco  59.9  prioridade  58.1  high     short
      dominantes: curves, visibility, shoulder · ações: curve_treatment, clear_visibility, widen_shoulder
  ...
Maior prioridade: R8 · Mais seguro: R1
```

![Gráfico de risco](assets/grafico.svg)

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript; sem etapa
de build, sem dependências para instalar).

```bash
./bin/ara1073 demo                              # demo offline
./bin/ara1073 demo --lang pt                    # relatório em português
./bin/ara1073 analyze exemplo/trechos.json      # pontue seus trechos
./bin/ara1073 analyze arquivo.json --json       # análise completa em JSON
./bin/ara1073 grafico                           # imprime assets/grafico.svg
./bin/ara1073 serve                             # http://127.0.0.1:10730/
./bin/ara1073 --version
make check                                      # testes + diff do gráfico + demo + exemplo
```

JSON de entrada: um array de trechos, ou `{"segments":[...]}`. Cada
trecho: `id`, `name`, `lengthKm`, `curvesPerKm`, `potholesPerKm`,
`visibilityM`, `shoulderWidthM`, `signageScore` (0–100),
`trafficPerDay`. Veja [exemplo/trechos.json](exemplo/trechos.json).

## API local

| Rota | O que retorna |
|---|---|
| `GET /` | Página trilíngue da matriz de risco (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1073","porta":10730}` |
| `GET /api/demo` | A análise fictícia da demo em JSON |
| `POST /api/analyze` | Análise dos trechos enviados em JSON |

O servidor escuta só em `127.0.0.1:10730`. Nada sai da sua máquina:
sem conta, sem telemetria, sem CDN, sem chamadas externas.

## Testes

```bash
node --test tests/*.test.ts   # ou: make test
```

A suíte cobre saturação e pesos dos fatores, faixas de nível,
mapeamento fator dominante → ação, ordenação da fila por exposição,
validação de entrada, determinismo da demo/gráfico, o contrato HTTP
e a regra trilíngue (conjuntos de chaves EN/PT/ES idênticos, seletor,
inglês padrão, localStorage, três READMEs linkados).

## Privacidade e limites honestos

- **Apoio à prevenção, não veredito oficial.** Este guardião só
  raciocina sobre indicadores que *você* fornece. Não inspeciona
  estradas, não lê câmeras nem sensores, não usa dados oficiais, e
  **não substitui inspeção viária, avaliação de engenharia nem o
  órgão rodoviário oficial**. Trate a fila como ajuda de triagem dos
  seus levantamentos, não como certificação de segurança.
- Os pesos e pontos de saturação são heurísticas transparentes em
  `src/estradas.ts` — ajuste à realidade das suas estradas.
- Os trechos da demo são fictícios e fixos (data de referência
  2026-12-17); demo e gráfico são determinísticos e totalmente
  offline.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
