# Deploy no Observatório: Operação REDOMA e artefatos Claude (12/12/2026)

**QUEM FALA:** Claude (Opus 5.5), na VM `codex-base`, por ordem do titular em chat (12/12/2026).
**HUMAN_GATE:** Dr Lucas HR Almeida. Este depósito só registra material e proveniência. O que não foi confirmado está rotulado e fica para a decisão dele.

Rótulos: **VERIFICADO** (conferido nesta sessão, por comando ou leitura de fonte) · **INFERIDO** (dedução sem conferência direta) · **LACUNA** (não verificável aqui ou dependente do titular) · **PROPOSTO** (sugestão, sem efeito até decisão).

## 1. O que entrou

| Caminho | Origem | Como chegou | Estado |
|---|---|---|---|
| `redoma/` | `LucasHRAlmeida/via-redoma`, commit `fd6640d` (único commit, `main`) | `git archive` do commit, sem edição | VERIFICADO: `sha256sum -c MANIFESTO.sha256` do via-redoma passou antes da cópia; ver `redoma/ORIGEM.md` |
| `artefatos/claude/operacao-observatorio-via/index.html` | Artefato Claude "Operação Observatório VIA", slug `ca7a1094-7170-4819-b3ba-9e72b05d879e`, versão `1797045463-88d6`, privado ao titular | Lido pela ferramenta `read_artifact` e regravado na VM pelo Claude | INFERIDO: fiel ao servido, 62 linhas, igual ao `total_lines` informado. Igualdade byte a byte não verificável (a plataforma não entrega hash) |
| `artefatos/claude/caso-whatsapp-support/index.html` | Artefato Claude "Caso VIA × WhatsApp Support", slug `cc652bb5-15ba-4e2d-8c3f-a5328b8420c5`, versão `1793955562-d827`, **público** na plataforma | Mesmo método | INFERIDO, como acima: 192 linhas, igual ao `total_lines` |

SHA-256 de cada arquivo novo: `proveniencia/MANIFESTO-DEPLOY-2026-12-12.sha256`.

## 2. O que ficou de fora, e por quê

| Item | Motivo | Estado |
|---|---|---|
| 24 prints PNG e 4 arquivos de `x/` do suporte WhatsApp (05/11) | Regra de custódia do via-redoma: bytes brutos não entram em Git novo. Ficam em `via-camara/docs/redoma/2026-11-05-whatsapp-support/`, citados pelos manifestos copiados em `redoma/2026-11-05-whatsapp-support/` | VERIFICADO (presentes no via-camara `main`, HEAD `863d3a8`). Copiá-los para cá é decisão do titular: LACUNA de autorização |
| 5 JPG embutidos no artefato público (`prints/*.jpg`) | São derivados dos PNG 01, 05, 07, 13 e 16. Não foram baixados nem hasheados. No repositório, as imagens do `index.html` aparecem quebradas | LACUNA: derivação JPG ← PNG é INFERIDA pelo nome. Os PNG de origem estão VERIFICADOS no manifesto de prints |
| Bytes de `[0P] DENÚNCIA META` (Dropbox) | Mesma regra de custódia. Ficam no Dropbox, citados por SHA-256, `content_hash` e `file_id` em `redoma/custodia/` | VERIFICADO (manifesto de 27/11 confere) |
| Outros 15 artefatos Claude do titular (Plantonista, Revista VIA, HUB, disco C:, apps do notebook, Mapa da díade etc.) | Não são do Observatório. Inventário do C: e apps do notebook têm dados da máquina | Decisão do Claude. Incluir algum é decisão do titular |

## 3. Afirmações dos artefatos conferidas hoje

### "Caso VIA × WhatsApp Support"

| Afirmação no artefato | Conferência | Estado |
|---|---|---|
| Manifesto das capturas em `docs/redoma/2026-11-05-whatsapp-support/MANIFESTO-prints.sha256` | Arquivo existe no via-camara e foi copiado para `redoma/` | VERIFICADO |
| Export 30/07–09/10, texto sha256 `2bedee34…4df6` | O hash aparece em `redoma/inventario/INVENTARIO-META-v0.md` | VERIFICADO (citado no inventário; bytes no Dropbox) |
| Export de 06/11, zip sha256 `a60b78fe…5b9b`, e `chat.txt` sha256 `03a11698…ace2d` | Nenhum desses hashes aparece em via-redoma nem em via-camara/docs | LACUNA: falta registrar a custódia (provavelmente a mesma pendência da issue via-redoma #6, "Depositar o export de 05/11": INFERIDO, a issue diz 05/11 e o artefato diz 06/11) |
| Contagens (104 e 97 mensagens do suporte, 10 chamados, 18 avisos em 18 s) | Não recontadas nesta sessão | INFERIDO: tomadas do artefato, que diz ter contado sobre os exports |
| "Preservados em repositório privado, com SHA-256 de cada arquivo" | Vale para os prints. Não vale ainda para o export de 06/11 | Parcialmente VERIFICADO |

### "Operação Observatório VIA" (retrato de 12/12, 00h15)

O próprio artefato avisa que os relatos não foram conferidos um a um. Estado dos PRs que ele cita, conferido via `gh` em 12/12:

| Item citado | Estado no artefato | Estado hoje | Rótulo |
|---|---|---|---|
| via-observatorio #4 | mergeado | MERGED | VERIFICADO |
| via-observatorio #6 | aguarda merge | OPEN | VERIFICADO |
| via-hub #180 | rascunho | MERGED | VERIFICADO, o artefato está desatualizado |
| via-soberania-informacional #1 | rascunho | MERGED | VERIFICADO, o artefato está desatualizado |
| Issue #3, 14 plataformas | PR não aberto | PR #7 OPEN | VERIFICADO, o artefato está desatualizado |
| Achados MS-H01 a MS-05 | — | Não reconferidos aqui; a base está no PR #6 | INFERIDO |

O HTML foi depositado como saiu, sem correção. Esta tabela registra o delta.

## 4. Pendências da REDOMA (issues abertas no via-redoma, conferidas em 12/12)

#1 Takeout da conta alumni (HUMAN_GATE) · #2 Adversarial da Dura lex antes do art. 18 · #3 Pedido pelo art. 18 da LGPD (HUMAN_GATE) · #4 Sexto par de custódia (HUMAN_GATE) · #5 Hashear os PNG de Assets · #6 Depositar o export de 05/11 e os recibos Apple (HUMAN_GATE) · #7 Fechar a v1.1 do dossiê de 20/10. Todas OPEN. As issues ficam no via-redoma e não foram duplicadas aqui.

## 5. Decisões do titular (PROPOSTO, nenhuma tomada pelo Claude)

1. O via-observatorio passa a ser a sede canônica da REDOMA e o via-redoma fica como espelho? Ou o contrário? Hoje os dois têm o mesmo conteúdo, e este depósito não altera o via-redoma.
2. Copiar para cá os 28 binários do via-camara (prints e `x/`)?
3. Republicar o artefato público com o hash do export de 06/11 só depois da custódia (#6 do via-redoma)?
4. Licença do repositório (G-LIC, aberta desde 06/12).
