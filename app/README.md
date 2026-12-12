# VIA Observatório — app (React + Vite)

Passos:
1. `npm create vite@latest . -- --template react-ts` (dentro de app/, mantendo estes arquivos)
2. `npm i ajv ajv-formats`
3. Copiar `dados/*.json` para `app/src/data/`
4. Em package.json: `"validate": "node scripts/validate-data.mjs"`, `"build": "npm run validate && tsc -b && vite build"`
5. Cloudflare: build `npm run build`, saída `dist`, raiz `app`. Variável VITE_PUBLIC_ONLY=true em produção e false em preview. Cloudflare Access nos previews.
