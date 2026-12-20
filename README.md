# VIA Observatório

Aplicação pública independente da Iniciativa VIA, dedicada à documentação da assimetria entre plataformas e usuários. O Observatório não é a Imprensa: mantém acervo, proveniência, revisão e histórico de evidências próprios.

## Arquitetura

- **Frontend:** React 18 + Vite 5 + TypeScript + CSS próprio, sem biblioteca visual adicional.
- **Dados:** JSON em `dados/`, única fonte factual do aplicativo; o plugin `via-feed` monta o feed durante o build.
- **Produção:** Cloudflare Worker independente chamado `via-observatorio`, com Static Assets servidos por `ASSETS.fetch()`.
- **Separação operacional:** o Worker `no-corte` (associado a `experimentox.iniciativa-via.com`) permanece intacto. Não reutilizar seu script, bindings, domínio ou deployment para publicar o Observatório.
- **Revisão:** a versão pública é compilada com `VITE_PUBLIC_ONLY=true`; registros não revisados, fontes citadas exclusivamente por eles e notas internas não devem entrar no bundle público.

## Desenvolvimento e validação

Dentro de `app/`:

```bash
npm ci
npm run validate
npm run typecheck
npm run build
node scripts/check-bundle.mjs dist
```

A verificação de bundle deve encerrar com código zero. Ela procura trechos de registros não revisados e fontes exclusivas desses registros, além de confirmar a presença dos registros revisados.

## Publicação no Worker

O comando de produção executa build público, varredura de conteúdo e deploy somente depois da aprovação das duas barreiras:

```bash
cd app
npm run deploy:worker
```

A configuração está em `app/wrangler.toml`; o Worker usa `app/worker.js` e publica os arquivos de `app/dist/` como Static Assets. Requer Wrangler autenticado na conta Cloudflare correta. A publicação inicial habilita o endpoint `workers.dev`; domínio personalizado deve ser associado em etapa separada, após confirmação do hostname. Este commit não executa deploy nem altera DNS/domínios.

## Interface

A identidade visual mantém o sistema VIA — navy, teal/ciano, gelo e acentos minerais — com tipografia Inter + Newsreader servida localmente, mosaico geométrico e hierarquia editorial. O refinamento de produção prioriza contraste, ritmo, responsividade, foco visível, leitura de evidências e redução de ruído visual. Não há fontes ou bibliotecas externas carregadas em runtime.

## Governança editorial

- Fonte e data acompanham cada registro.
- Fato, relato e inferência permanecem rotulados separadamente.
- Revisão pública exige responsável e data.
- Publicação é decisão humana; o filtro de build não substitui revisão editorial.
- O conteúdo de `dados/` não foi alterado nesta atualização de interface e infraestrutura.

Documento de trabalho da Iniciativa VIA; não é assessoria jurídica.
