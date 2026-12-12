#!/usr/bin/env bash
# Publica a versão pública do Observatório VIA no Cloudflare Pages.
# Barreira: só publica se a varredura provar que nenhum registro não revisado está no bundle.
# Requer wrangler autenticado (wrangler login, ou CLOUDFLARE_API_TOKEN e CLOUDFLARE_ACCOUNT_ID no ambiente).
# Uso (dentro de app/): bash scripts/deploy-pages.sh [nome-do-projeto]   (padrão: via-observatorio)
set -euo pipefail
cd "$(dirname "$0")/.."
PROJETO="${1:-via-observatorio}"
rm -rf dist
VITE_PUBLIC_ONLY=true npm run build
node scripts/check-bundle.mjs dist   # sai com erro se algo não revisado estiver no bundle
npx wrangler pages deploy dist --project-name "$PROJETO" --branch main --commit-dirty=true
