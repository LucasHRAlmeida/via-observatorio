# TAREFA — Observatório VIA v1 (página única, pronta hoje)

```
DISPATCHED_AT:  2026-11-28 14:00 BRT
HUMAN_GATE:     Dr Lucas HR — merge no via-hub = publicação
CHECK_AT:       2026-11-28 20:00 BRT
CHECK_SIGNAL:   PR em rascunho no LucasHRAlmeida/via-hub, branch observatorio-v1, com observatorio/index.html, manifest.webmanifest e sw.js
ON_TTL:         sem PR no prazo → Codex (GPT CLI) assume a parte faltante a partir do que estiver em ~/work/observatorio-v1/
```

## Distribuição

| Parte | TASK_OWNER | Entrega |
|---|---|---|
| `observatorio/index.html` (HTML + CSS, autossuficiente) | Gemini CLI na VM | arquivo em `~/work/observatorio-v1/` |
| `manifest.webmanifest` + `sw.js` (offline-first) e conferência das citações de LGPD na fonte primária (planalto.gov.br) | Perplexity Pro (acionado pelo titular, conector GitHub) | código e fontes no comentário da issue |
| Integração, revisão cega em 4 eixos (completude, legibilidade, harmonia visual, alinhamento), auditoria de DOM com Playwright, PR em rascunho | Codex (GPT CLI) | PR + relatório `REVISAO.md` |
| Orquestração, julgamento final, DEVOLUÇÃO em via-marketing/ciclos | Claude | — |

## Conteúdo (fonte: este repo; nada de fora)

1. **O que é** — `docs/definicao.md`: o Observatório é uma lente sobre a assimetria plataforma↔usuário. Selo visível: "definição em ratificação".
2. **Quatro eixos** — modelos; dark patterns; perfilamento (cadeia coleta → circulação → enriquecimento → inferência → reempacotamento → consequência); soberania algorítmica/informacional.
3. **Quatro vetores** (HIDDEN_DRIFTS do `estatuto-originario`): inversão de custódia, fechamento epistêmico, sequestro de WANTING, lock-in/fragmentação. Um parágrafo cada, sem copiar o código React.
4. **Registros** — cards a partir de `fontes/registros/` e `fontes/dossies/`, cada um com data, eixo e rótulo (VERIFICADO/INFERIDO/PROPOSTO/LACUNA). Esquema de card: `dados/via_feed_exemplo.json`.
5. **Método** — protocolo de evidência: data, fonte, rótulo; nenhuma acusação sem prova; nenhum dado pessoal.
6. **Portas** — links para `/via-hub/soberania-informacional/` (Soberania cognitiva, Autonomia operacional) e de volta ao VIA Hub.

## Regras duras

- Público: sem e-mail, CRM, nome de máquina, caminho de disco, ID de conversa, print de terceiro. Na dúvida, fica fora e vira LACUNA no relatório.
- Empresa citada só com fato datado e rótulo; nunca atribuir ilicitude.
- Paleta `#0C3E67`, `#19A6C9`, `#2EAF53`, branco; fonte Inter (com fallback do sistema). Português do Brasil. Mobile primeiro; sem overflow horizontal em 360 px.
- Sem CDN obrigatória: a página abre offline depois da primeira visita.
- Estrutura e navegação seguem `via-hub/soberania-informacional/index.html` e `estrutura.css` (retorno explícito ao VIA Hub).
- Nada é mergeado nem publicado sem o titular.
