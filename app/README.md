# VIA Observatório — app (React + Vite)

Os dados vêm de `../dados/*.json` (fonte única do repositório). O exemplo didático (`via_feed_exemplo.json`) é validado pelo schema, mas não entra no app.

Comandos, dentro de `app/`:

- `npm ci`
- `npm run validate` — confere os JSON contra `schema/via-feed.schema.json` e as referências cruzadas.
- `npm run build` — validação, verificação de tipos e build para `dist/`.

Publicação (Cloudflare Pages): diretório raiz `app`, comando `npm run build`, saída `dist`. `VITE_PUBLIC_ONLY=true` em produção: o filtro é aplicado no build (`scripts/build-feed.mjs`, via plugin em `vite.config.ts`), então evidências não revisadas, as fontes citadas só por elas e as plataformas sem evidência revisada não entram no bundle e `false` nos previews, protegidos por Cloudflare Access.

Prova antes de publicar: `VITE_PUBLIC_ONLY=true npm run build && node scripts/check-bundle.mjs dist` deve encerrar com zero trechos não revisados encontrados.
