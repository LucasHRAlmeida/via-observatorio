# via-observatorio

Destino para consolidar os materiais que sustentarão um deploy futuro, ligado ou não ao site atual. Por ora, sede para trabalho assíncrono se consolidação se conteúdos.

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
npm run dev        # servidor local (vite)
```

Não há script de lint nem de testes automatizados no `package.json` atual; a barreira de qualidade é validação de schema, checagem de tipos e build. O script `dev` não existe no `package.json`; use `npx vite` dentro de `app/`.

### Estrutura

| Pasta | Conteúdo |
|---|---|
| `app/` | app React + Vite, schema e scripts |
| `dados/` | feeds JSON (fonte do app) |
| `fontes/`, `proveniencia/` | materiais de origem e manifestos de deploy |
| `docs/`, `artefatos/`, `observatorio/`, `redoma/`, `tarefas/` | documentação e trabalho em andamento |

Documento de trabalho da Iniciativa VIA; não é assessoria jurídica.
