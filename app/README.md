# VIA Observatório — app (React + Vite)

Aplicação React 18 + Vite 5 + TypeScript. Os dados vêm exclusivamente de `../dados/*.json`; o exemplo didático é validado, mas não entra no feed público.

## Desenvolvimento

Dentro de `app/`:

```bash
npm ci
npm run validate
npm run typecheck
npm run build
```

## Produção — Cloudflare Worker

```bash
npm run deploy:worker
```

O script:

1. remove o build anterior;
2. executa `VITE_PUBLIC_ONLY=true npm run build`;
3. executa `node scripts/check-bundle.mjs dist`;
4. só se as barreiras passarem, executa `wrangler deploy --config wrangler.toml`.

O Worker independente `via-observatorio` serve os arquivos de `dist/` por Static Assets. A configuração de domínio personalizado é deliberadamente separada do deploy inicial. O Worker `no-corte` e seu domínio não são alterados.

A versão pública exclui registros não revisados, fontes citadas exclusivamente por eles e notas internas no próprio build. O gate é uma verificação técnica complementar; não substitui revisão editorial humana.
