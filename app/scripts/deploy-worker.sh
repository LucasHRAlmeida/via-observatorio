#!/usr/bin/env bash
# Produção: compila apenas registros revisados, audita o bundle e só então publica.
set -euo pipefail
cd "$(dirname "$0")/.."

rm -rf dist
VITE_PUBLIC_ONLY=true npm run build
node scripts/check-bundle.mjs dist

npx wrangler deploy --config wrangler.toml
