# Dossie de Proveniencia e Auditoria Publica — Iniciativa VIA

Build estatico soberano em **Cloudflare Worker + Assets estaticos (+ R2 opcional)** para publicacao de evidencias verificaveis com cadeia de custodia SHA-256, filtro por entidade/categoria, verificador criptografico 100% client-side (Web Crypto API) e exportacao imprimivel (`@media print`) para imprensa e anexos processuais.

## Estrutura do pacote

- `worker.js` — Cloudflare Worker com rotas limpas (`/`, `/evidencias`, `/verificador`, `/metodologia`, `/api/manifest.json`, `/manifest.sha256`), headers de seguranca restritivos (CSP, `Referrer-Policy: no-referrer`, zero rastreadores) e suporte opcional a anexos em R2 (`/anexos/<arquivo>`).
- `wrangler.toml` — Configuracao pronta para deploy na Cloudflare (custo zero no plano Free).
- `public/index.html` — Interface unica (HTML + CSS + JS inline, sem dependencias externas), ja preenchida com as metricas verificadas das 3 camadas de `experimentox.iniciativa-via.com` (`/`, `/linha/`, `/carroceiro/`).
- `public/data/evidencias.json` — Manifesto estruturado (schema 1.0.0).
- `public/data/manifest.sha256` — Checksums compativeis com `sha256sum -c`.
- `scripts/gerar_manifesto_sha256.py` — Script Python 3 sem dependencias para ingerir localmente seu acervo de 89 dias (JSONL do X, prints, PDFs, `/parsimony`) e gerar os hashes SHA-256 reais sem subir nada para terceiros.

## Como ingerir seu acervo real de 89 dias e publicar

1. Descompacte o pacote e coloque seus arquivos (prints, JSONL, PDFs, HTML de `/parsimony`) numa pasta local, por exemplo `./meu_acervo/`.
   *(Opcional: para qualquer arquivo `foo.png`, crie `foo.png.meta.json` com `entidade`, `categoria`, `titulo`, `resumo_factual`, `texto_verbatim` e `url_origem`.)*
2. Gere os hashes SHA-256 reais localmente:
   ```bash
   python3 scripts/gerar_manifesto_sha256.py ./meu_acervo
   ```
3. *(Opcional — se quiser servir os prints/arquivos publicamente via R2)* Crie o bucket e suba os anexos:
   ```bash
   npx wrangler r2 bucket create via-dossie-evidencias
   # Descomente o bloco [[r2_buckets]] em wrangler.toml e suba os arquivos desejados
   ```
4. Teste localmente antes de publicar:
   ```bash
   npx wrangler dev
   ```
5. Publique na sua conta Cloudflare:
   ```bash
   npx wrangler deploy
   ```
