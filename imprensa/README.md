# Proposta: Observatorio em Worker atras do Cloudflare Access

**Estado: PROPOSTO.** Nada aqui foi implantado: nao ha aplicacao no Cloudflare, DNS alterado nem deploy. Responsavel humano (HUMAN_GATE): Dr Lucas HR Almeida.

QUEM FALA: Perplexity (orquestracao), 19/12/2026, por pedido do titular. Saida de modelo nao e evidencia primaria; as afirmacoes sobre o Cloudflare vem da documentacao oficial listada no fim e devem ser reconferidas no painel.

## Objetivo

Publicar o Observatorio como Worker em `imprensa.iniciativa-via.com`, com acesso por aprovacao: quem tem interesse nao entra automaticamente e precisa demonstra-lo ao titular.

## Desenho do portao

1. Aplicacao self-hosted do Access no hostname `imprensa.iniciativa-via.com`, com login por PIN de uso unico (One-time PIN).
2. Politica **Revisores**: Allow, Include = e-mails especificos, sessao mais longa.
3. Politica **Interessados**: Allow, Include = e-mails de dominios escolhidos (ou qualquer e-mail valido), Require = login method One-time PIN; em Additional settings, Purpose justification ON e Temporary authentication ON, com o e-mail do titular como aprovador. Cada aprovacao concede acesso por tempo definido, no maximo 24 h.
4. O Worker valida o JWT `Cf-Access-Jwt-Assertion` (issuer = team domain, audience = AUD tag da aplicacao). Sem isso, uma chamada direta contorna o login.
5. `workers_dev` e `preview_urls` ficam desligados: hostname nao coberto por uma aplicacao Access nao e protegido.
6. Build de imprensa com `VITE_PUBLIC_ONLY=true`: so entra registro revisado. O portao de acesso nao substitui a revisao humana nem a regra de publicacao da nota de proveniencia.

## Passos no painel (executa o titular)

1. Zero Trust > Access > Applications > Self-hosted: hostname `imprensa.iniciativa-via.com`.
2. Identity providers: habilitar One-time PIN.
3. Criar as politicas Revisores e Interessados (acima).
4. Copiar o AUD tag para `POLICY_AUD` e o team domain para `TEAM_DOMAIN` em `wrangler.jsonc`.
5. Fixar versoes de `jose` e `wrangler` (G-DEPS) e rodar o build.

## Arquivos desta pasta

- `wrangler.jsonc`: configuracao do Worker (assets de `../app/dist`, SPA, `run_worker_first`).
- `worker/index.ts`: validacao do JWT e cabecalhos (noindex, CSP, sem cache).

Nenhum arquivo de `app/`, `dados/` ou `docs/` foi alterado. A pasta fica fora do `tsconfig` do app (`include: ["src"]`).

## Trechos para o app (NAO aplicados)

Script sugerido no `app/package.json`:

```
"build:imprensa": "npm run validate && npm run typecheck && VITE_PUBLIC_ONLY=true VITE_AUDIENCE=imprensa vite build && node scripts/check-bundle.mjs dist"
```

`app/src/lib/audience.ts`:

```ts
export const AUDIENCE = (import.meta.env.VITE_AUDIENCE as string | undefined) ?? "publico";
export const IS_IMPRENSA = AUDIENCE === "imprensa";
```

Aviso de acesso por aprovacao (componente `AvisoImprensa`, inserido apos o `header.topo`): informa que o material e documento de trabalho, que nao e assessoria juridica, que citacao ou republicacao dependem de autorizacao do responsavel editorial e que a justificativa de acesso e tratada apenas para decidir o pedido.

Busca por sentido no navegador (opt-in, importacao dinamica, `env.allowRemoteModels = false`, modelos servidos de `/modelos/`): **NAO TESTADO** (G-IA). Candidato: `hotchpotch/bekko-embedding-v1-a8m` (MIT, ONNX, roda via Transformers.js). Validar o carregamento, o tipo de pooling e a qualidade em pt-BR antes de ligar. Nao instalar `@huggingface/transformers` ate decidir: a dependencia quebraria o typecheck se importada sem estar instalada.

## Criterios de aceite

- Sem login: 403, sem conteudo.
- JWT com `aud` errado: 403.
- `npm run build:imprensa` passa (validate, typecheck, vite build, check-bundle).
- Nenhum registro nao revisado no bundle; nenhum request externo ao abrir a pagina.
- Acessibilidade igual ou melhor que a do app atual.

## Lacunas

| Codigo | Lacuna | Proximo passo |
|---|---|---|
| G-AUD | AUD tag e team domain nao definidos | Titular cria a aplicacao Access e preenche |
| G-DEPS | Versoes de `jose` e `wrangler` nao fixadas | Fixar ao integrar |
| G-IA | Busca semantica nao testada | Testar em conjunto revisado do titular |
| G-LGPD | Justificativas de acesso sao dados pessoais de quem pede | Aviso de uso e retencao minima |
| G-SPAM | Porta aberta a qualquer e-mail pode gerar excesso de pedidos de aprovacao | Comecar por lista de dominios; avaliar limite de taxa |
| G-CF | Planos e limites do Access mudam | Reconferir (plano gratuito: ate 50 usuarios) |

## Fontes (documentacao do Cloudflare, consultadas em 19/12/2026)

- One-time PIN: https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/
- Temporary authentication: https://developers.cloudflare.com/cloudflare-one/access-controls/policies/temporary-auth/
- Purpose justification: https://developers.cloudflare.com/cloudflare-one/access-controls/policies/require-purpose-justification/
- Validate JWTs: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/
- Static assets e SPA: https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/

Documento de trabalho da Iniciativa VIA; nao e assessoria juridica.
