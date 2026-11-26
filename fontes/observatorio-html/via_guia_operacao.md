# VIA — Observatório de Privacidade e Soberania

## O que foi entregue
HTML autossuficiente, sem dependências, fontes remotas, cookies, analytics ou persistência automática. Dados e interface ficam na memória da aba. O painel é uma proposta inspirada na Sala VIA; não declara vínculo com a ANPD ou serviço já existente no site.

## Usar
Abra o HTML em navegador atualizado. Consulte os registros e suas fontes primárias, filtre por plataforma/natureza/matéria e abra [REALIDADE OCULTA]. Exporte JSON antes de fechar ou substituir a base. O dossiê é arquivo local: nada é enviado à autoridade. Impressão usa CSS próprio.

## Cobertura
20 cartões: 3 serviços com análise documental e 17 serviços de 14 grupos tecnológicos. Google, Meta/WhatsApp, Apple, Microsoft/LinkedIn, Amazon/AWS, ByteDance/TikTok, X, OpenAI, Anthropic, NVIDIA, Samsung, Alibaba Cloud, Tencent Cloud e Baidu. Não é catálogo universal; políticas de produtos e DPAs podem faltar. Baidu: site de investidores, não buscador/apps. Tencent: busca retornou suplemento coreano; análise brasileira pendente. Links de proteção podem ser portais, suplementos ou DPAs, explicitamente nomeados.

## Tempo real
Implementado: atualização imediata da triagem após adição/importação e consultas periódicas opcionais a um feed JSON configurado. Não implementado: crawler de políticas, captura de tráfego, análise de consentimento, coleta de screenshots, vigilância cross-site ou verificador de legalidade. Base inicial coletada em 10/10/2026. Relógio de consulta não significa fonte atualizada.

Para conectar: hospede um JSON do mesmo esquema exportado pelo painel em endpoint HTTPS sem parâmetros/credenciais; forneça CORS compatível com a origem do dashboard. Prefira servir o dashboard por HTTPS em vez de file://. O fetch não envia a base, usa credentials: omit e no-referrer. O servidor ainda vê a conexão/IP. Políticas externas não são consultadas automaticamente. Intervalo mínimo: 60 segundos. Timeout: 15 segundos. Resposta aceita até 5 MB após leitura; para produção o servidor deve limitar tamanho e servir com controle de acesso adequado. Falhas preservam a base anterior. Importação substitui toda a base e marca registros como não revisados. O campo reviewed recebido não é aceito como verificação independente.

O JSON didático demonstra o esquema, não traz uma infração real. Não o importe sem exportar antes a base atual. Para um feed real, parta da exportação completa do dashboard, altere registros com fontes e mantenha IDs únicos. Fontes externas recebem o mesmo tratamento de conteúdo não confiável; URLs permitem apenas HTTP/HTTPS e os textos são escapados.

## Próximas etapas de produção
1. Coletor backend com limites por domínio, respeito às condições de acesso e parâmetros de região/idioma.
2. Preservação de HTML bruto/capturas, URL final, horário verificável, versão, HTTP, hashes e integridade do armazenamento. Hash isolado não autentica publicação.
3. Extração com confiança, registro de truncamentos, diffs e revisão humana antes de publicação de imputações.
4. Separar evento técnico observado, declaração empresarial, hipótese e ato oficial; não tratar existência de SDK como prova de venda.
5. Conferir art. 3º da LGPD, mecanismos de transferência e jurisdição consumerista. Coleta direta exterior não é necessariamente transferência internacional (Resolução 19/2024).
6. Registrar contraprovas e evolução processual. Medida histórica não equivale a decisão vigente. Cláusulas CDC não geram competência ANPD automática.
7. Em ambiente de produção: CSP com scripts externos e hashes/nonces em vez de unsafe-inline, endpoint allowlist explícita, autenticação segura, logs minimizados, acesso por perfil e revisão de segurança/acessibilidade. O HTML atual restringe recursos, mas não é infraestrutura de produção auditada.

## Limites probatórios
Trechos da base resultam de pesquisa/extração automática, por vezes truncada. Não houve inspeção de rede, cadastro, compra, envio de biometria ou teste com menor. PDFs anteriores e este dashboard são sínteses, não cópias autenticadas das páginas. A base inicial não demonstra infrações consumadas; há cláusulas potencialmente incompatíveis e indícios condicionais. O contador de infrações demonstradas permanece zero por desenho: dados novos exigem conclusão humana fora do protótipo.

## Privacidade do próprio painel
Sem armazenamento local automático. Dados públicos adicionados e textos comparados ficam na aba; fechamento apaga estado não exportado. Links externos geram conexão ao destino. Feed requer autorização explícita e pode ser parado. Não insira documentos, selfies, senhas, tokens ou dados pessoais. Nenhuma coleta de fingerprint é executada pelo laboratório didático. Exemplos de perfis são fictícios.

## Base e fontes
As fontes estão vinculadas em cada cartão e registro do HTML, incluindo normas, páginas oficiais de plataformas, atos ANPD, FTC e MDN. O site VIA fundamenta a inspiração editorial de autonomia e atenção; o programa de privacidade/soberania é proposta deste artefato, não posição previamente atribuída ao site.
