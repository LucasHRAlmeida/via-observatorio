# via-observatorio

Destino para consolidar os materiais que sustentarão um deploy futuro, ligado ou não ao site atual. Por ora, sede para trabalho assíncrono de consolidação e de conteúdos.

## VIA Observatório (app)

O app web fica em `app/` (React 18 + Vite 5 + TypeScript + CSS puro, sem biblioteca de UI). Ele é uma lente sobre a assimetria entre plataformas e usuários: cada registro traz data, fonte e rótulo.

### Princípios de proveniência

- **Fonte única de dados:** os JSON de `dados/`, montados em build pelo plugin `via-feed` (`app/vite.config.ts`). A interface não contém fatos próprios: números do painel (plataformas, registros, revisados, fontes) são calculados a partir do feed carregado.
- **Validação:** `npm run validate` confere o feed contra `app/schema/via-feed.schema.json` (Ajv). Registros revisados exigem `reviewedBy` e `reviewedAt`.
- **Rótulos:** toda citação começa com `SÍNTESE:`, `CITAÇÃO:` ou `EXEMPLO DIDÁTICO:`. Registro não revisado aparece marcado "não revisado". Referência sem fonte cadastrada aparece como "fonte a confirmar".
- **Modo público:** com `VITE_PUBLIC_ONLY=true`, registros não revisados ficam fora do bundle e o aviso informa quantos aguardam revisão. O exemplo didático não entra no app.
- Esta mudança de interface **não altera nenhum dado** em `dados/`.

### Interface

- Painel de números, busca (sem diferenciar acentos), filtros por tipo e por plataforma, contador de resultados anunciado a leitores de tela.
- Acessibilidade: link "ir para os registros", foco visível, rótulos em todos os campos, alvos de toque de 44 px, datas em `<time>`, respeito a `prefers-reduced-motion`.
- Responsivo e leve: CSS puro, sem dependências novas, impressão sem os controles.

### Comandos

```bash
cd app
npm ci
npm run validate   # schema do feed
npm run typecheck  # tsc --noEmit
npm run build      # validate + typecheck + vite build
npx vite           # servidor local
```

Não há script de lint nem de testes automatizados no `package.json` atual; a barreira de qualidade é validação de schema, checagem de tipos e build. O script `dev` não existe no `package.json`; use `npx vite` dentro de `app/`.

### Layout

A interface segue o mockup "VIA HUB — nova hierarquia" (Claude, 12/12/2026): topo navy, herói com gradiente radial e mosaico de pedras, painel de destaques que sobe sobre o herói (card largo da tese em pilha e cards de acervo, rótulos, portão humano e participação), faixa de tese e método, lista compacta de plataformas, registros em cards e rodapé navy. Inter e Newsreader são servidas pelo próprio app (`app/src/fonts/`, licença SIL OFL 1.1), sem chamada ao Google. Texto editorial fixo fica em `app/src/lib/conteudo.ts`; fatos sobre plataformas vêm só de `dados/`.

### Publicar (Cloudflare Pages)

```bash
cd app
bash scripts/deploy-pages.sh            # build público + varredura de trechos + wrangler pages deploy
```

O script recusa publicar se a varredura (`scripts/check-bundle.mjs dist`) achar qualquer trecho não revisado no bundle. Exige `wrangler` autenticado na máquina (`wrangler login`, ou `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`). Alternativa sem token na máquina: projeto Pages ligado a este repositório, com raiz `app`, comando `npm ci && VITE_PUBLIC_ONLY=true npm run build && node scripts/check-bundle.mjs dist` e saída `dist`.

### Estrutura

| Pasta | Conteúdo |
|---|---|
| `app/` | app React + Vite, schema e scripts |
| `dados/` | feeds JSON (fonte do app) |
| `fontes/`, `proveniencia/` | materiais de origem e manifestos de deploy |
| `docs/`, `artefatos/`, `observatorio/`, `redoma/`, `tarefas/` | documentação e trabalho em andamento |

Documento de trabalho da Iniciativa VIA; não é assessoria jurídica.
