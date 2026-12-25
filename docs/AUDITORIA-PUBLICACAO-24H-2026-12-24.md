# Auditoria de publicação — Observatório VIA

Data: 24/12/2026. Estado: documento interno de auditoria assistida por IA, não revisão humana. Escopo: inspeção parcial e identificada do repositório e reconferência focalizada de fontes públicas. Não é certificação de conformidade, parecer jurídico, validação completa do corpus ou promessa de trabalho assíncrono.

## 1. Resultado executivo

O obstáculo identificado não é ausência total de pesquisa: é a separação entre acervo, páginas editoriais legadas e fonte factual do aplicativo React. Publicar com responsabilidade exige converter achados selecionados em registros rastreáveis, validar a seleção pública e executar o build e o deploy. Não é necessário fechar toda questão histórica para publicar uma primeira versão com lacunas explícitas. Não há demonstração nesta rodada de que as 14 empresas pratiquem uma operação ilegal comum.

## 2. Arquivos efetivamente inspecionados

- README.md: arquitetura React/Vite, fonte factual em dados/, revisão pública e Worker independente.
- dados/: listagem com microsoft_registros_para_mesclar.json e via_feed_exemplo.json.
- dados/via_feed_exemplo.json: declara expressamente dados fictícios e reviewed:false.
- dados/microsoft_registros_para_mesclar.json: seis registros, MS-H01 e MS-01 a MS-05, todos reviewed:true, com reviewedBy atribuído a revisão documental de instância Claude por ordem do titular. Não houve reconferência das seis fontes nesta rodada.
- docs/: listagem e leitura parcial de PAUTA-14-PLATAFORMAS-2026-12-12.md; a ferramenta truncou o texto durante a seção Anthropic. Não se presume leitura do restante.
- observatorio/empresas/: listagem das 14 empresas e leitura de meta.html, que se declara rascunho privado, noindex,nofollow e com fontes pendentes.
- app/package.json, app/vite.config.ts e app/scripts/build-feed.mjs: leitura integral retornada pela ferramenta.
- app/scripts/: listagem. Os scripts de validação, varredura de bundle e deploy ainda não foram auditados nesta rodada.
- fontes/: listagem de subpastas; não equivale a leitura dos dossiês.

Não foram executados npm ci, validate, typecheck, build, check-bundle ou deploy. Não foram inspecionadas todas as branches, issues, anexos ou arquivos. Não afirmar auditoria integral.

## 3. Achados técnicos e editoriais

### P0 — Conteúdo fora do caminho de publicação

O plugin via-feed lê ../dados/*.json. build-feed.mjs exclui via_feed_exemplo.json e, em modo público, mantém apenas evidências reviewed === true, suas fontes e plataformas utilizadas. Na listagem inspecionada, apenas o JSON Microsoft fornece registros não didáticos. Os dossiês em docs/ e artefatos/ não são automaticamente incorporados ao feed. Isto decorre da leitura de configuração e código, não de um build executado. A inclusão no JSON tampouco garante exibição: os componentes ainda precisam ser auditados.

### P0 — Revisão automática não é revisão humana

O README exige responsável e data para revisão pública, mas o código filtra apenas o booleano reviewed. Os seis registros Microsoft declaram revisão por uma instância de IA. Verificar se há aprovação humana efetiva registrada antes de atribuir esse significado ao campo. Não apagar o histórico nem alterar silenciosamente as revisões anteriores. Adicionar, após concordância editorial, distinção entre sourceCheckedByAI, humanApprovedBy, approvedAt e publicEligible, ou equivalentes compatíveis com o schema.

### P0 — Corrigir o próprio material produzido por IA

A pauta anterior é índice de pistas, não prova das suas próprias afirmações. Cada linha marcada VERIFICADO precisa conservar fonte recuperável, localização, data, escopo e limites. A revisão atual reconfirmou fontes selecionadas, não toda a pauta. Não reaproveitar como fato a alegação de multa europeia de EUR 1,91 bilhão ao TikTok feita em conversa anterior: a fonte oficial consultada nesta rodada documenta conclusão preliminar em 06/02/2026, não essa multa. Também não usar relatos noticiosos como estimativa de incidência ou prova de causalidade clínica.

### P1 — Arquiteturas paralelas

Existem app/, observatorio/ e artefatos/. Definir a rota canônica e a relação entre app e acervo antes de investir em outro HTML isolado. O README aponta o Worker via-observatorio como produção independente. Não alterar Worker no-corte, DNS ou domínios sem autorização específica.

## 4. Fontes reconferidas nesta rodada

### META-CADE-2026 — ato de apuração, não julgamento final de mérito

Fonte: Cade, 11/12/2026, processo 08700.012397/2025-63.
https://www.gov.br/cade/pt-br/assuntos/noticias/cade-instaura-processo-administrativo-contra-a-meta-por-restricoes-a-oferta-de-servicos-de-inteligencia-artificial-no-whatsapp

Sustenta: instauração de processo contra WhatsApp LLC e Facebook Serviços Online do Brasil Ltda.; indícios de abuso de posição dominante, restrição de acesso a concorrentes de IA e favorecimento da própria atuação; medida preventiva confirmada pelo Tribunal; auto de infração por descumprimento da cautelar. A fonte diz que a decisão final do mérito caberá ao Tribunal após a instrução. Não sustenta condenação definitiva pela conduta concorrencial, infração LGPD neste chat ou intenção psicológica de dirigentes.

### META-ANPD-2024 — retomada condicionada

Fonte: ANPD, 30/08/2024.
https://www.gov.br/anpd/pt-br/assuntos/noticias/meta-cumpre-exigencias-da-anpd-e-podera-retomar-com-restricoes-o-uso-de-dados-pessoais-para-treinamento-de-inteligencia-artificial

Sustenta: suspensão da proibição anterior, plano de conformidade, transparência, simplificação da oposição e compromisso de não usar dados de contas de menores de 18 anos até decisão definitiva. Deve acompanhar a notícia da cautelar de julho para não omitir o desenvolvimento posterior. Não certifica conformidade permanente ou destino de uma conversa particular.

### TIKTOK-UE-2026 — design e risco

Fonte: Comissão Europeia, 06/02/2026.
https://digital-strategy.ec.europa.eu/en/news/commission-preliminarily-finds-tiktoks-addictive-design-breach-digital-services-act

Sustenta: conclusão preliminar sobre design viciante, incluindo rolagem infinita, autoplay, notificações e recomendação personalizada; insuficiências preliminares na avaliação e mitigação de riscos. A fonte declara que as conclusões não antecipam o resultado da investigação. Não sustenta transposição automática ao Brasil ou multa final.

### ANPD-MONITORAMENTO-2026 — controles sistêmicos

Fonte: ANPD, 21/08/2026.
https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-avalia-como-plataformas-digitais-atuam-para-prevenir-conteudos-criminosos-e-proteger-criancas-e-mulheres-na-internet

Sustenta: abertura de monitoramento sistêmico de plataformas, lojas e IA generativa, com foco nas proteções descritas no ato. O grupo de IA inclui Copilot, Claude, DeepSeek, Gemini, ChatGPT, Meta AI e Perplexity. Não é condenação coletiva nem conclusão geral sobre todos os riscos de IA.

## 5. Inferências admissíveis

Tese editorial a testar: incentivos, desenho de interface e fragmentação de governança podem externalizar custos cognitivos e operacionais para usuários. Essa tese requer evidência de mecanismos concretos; não exige atribuir personalidade clínica ou malícia a pessoas.

Cada inferência deve declarar: premissas e fontes; encadeamento; explicações alternativas; evidência que a enfraqueceria; confiança qualitativa; alcance temporal, territorial e por produto. Ilegalidade deve indicar norma, conduta, aplicabilidade e estado processual. Adjetivo editorial não substitui esses elementos. Falta de resposta ou documento não prova automaticamente dolo. Tampouco o reconhecimento de causas organizacionais exonera os responsáveis.

## 6. Plano operacional de 24 horas — estimativa, não execução em segundo plano

0–3 h: fixar snapshot de trabalho; completar inventário de dossiês, páginas e fontes; identificar rota canônica; auditar schema e critérios públicos; registrar contradições sem apagamento.

3–9 h: verificar fontes primárias dos achados de maior relevância; priorizar Brasil, atos regulatórios, decisões e políticas por produto. Ler também recursos, acordos, revogações e respostas das empresas. Para cada uma das 14 empresas, publicar apenas o sustentado e marcar o restante como pesquisa aberta.

9–14 h: estruturar JSON de evidências candidatas, com reviewed:false até aprovação editorial; integrar fontes ao feed; manter originais privados e derivados públicos separados. Não enviar corpus privado a modelos externos.

14–19 h: integrar interface no React existente: páginas por empresa, cronologia, filtros por tipo e estado da evidência, fontes e limitações próximas das afirmações, acessibilidade e exportação. Não criar números ou escalas visuais que simulem precisão inexistente.

19–23 h: executar instalação, validate, typecheck, build público, varredura do bundle; testar links, ausência de rascunhos e dados privados, celular e teclado. Registrar comandos, resultados e ambiente. Falha bloqueante impede deploy.

23–24 h: aprovação do pacote público e do destino; deploy em etapa confirmada; teste de fumaça e plano de rollback. Ausência de credenciais, aprovação, resposta externa ou build válido vira impedimento explícito, não sucesso presumido.

## 7. Hugging Face: busca realizada, sem implantação

Foi consultado o catálogo indexado do conector para modelos multilíngues de embeddings com ONNX/Transformers.js. Foram retornados candidatos Bekko e Colibri. Isso é descoberta, não validação independente nem prova de adequação ao corpus. Não adotar automaticamente afirmações de licença, desempenho ou tamanho produzidas pelo resumo do catálogo.

Para a primeira publicação, busca textual determinística basta como fallback. Embeddings locais podem ser opção posterior ou opcional: pesos e runtime versionados, licença lida, artefatos ONNX confirmados, teste em português, orçamento de download e memória em celular e inspeção de rede. O modelo deve auxiliar recuperação, nunca decidir veracidade, acusação ou aprovação editorial. Inferência local não elimina requisições para baixar pesos; hospedar ativos localmente ou informar os destinos. Nenhum modelo foi incorporado, executado ou recebido como fonte factual nesta rodada.

## 8. Critério de pronto

Uma versão inicial pode ser publicável sem encerrar todas as investigações, desde que apresente só afirmações sustentadas e aprovadas, exponha lacunas, preserve contrapontos e não exponha dados privados. Esta rodada entregou diagnóstico e reconferência focalizada, não site publicado nem pesquisa exaustiva. A aprovação deste documento não autoriza deploy, DNS, despesas, envio de acervo privado ou alteração dos registros já revisados.
