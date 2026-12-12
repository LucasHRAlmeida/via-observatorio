# Pauta das 14 plataformas (issue #3): mapa de evidências, rodada 1

**Estado: NÃO REVISADO.** Todos os registros abaixo entram como não revisados (`reviewed: false`) até a revisão humana do titular (Human Gate). As 14 páginas editoriais seguem em pesquisa pendente.

- Coleta: instância Claude (Opus 5.5) do canal observatório-via, com três subagentes de pesquisa em paralelo (lotes A, B e C), consolidação e conferência por amostra pela instância principal.
- Data de acesso de todas as fontes: **2026-12-12**. Quando a ferramenta de leitura serviu cópia armazenada, a data da cópia aparece entre parênteses.
- Método: só fonte primária (página oficial da empresa, regulador, tribunal, diário oficial, artigo científico, instituto de pesquisa). Imprensa só como pista, rotulada RELATO.
- Rótulos: **VERIFICADO** (lido na própria fonte nesta rodada) · **INFERIDO** · **RELATO** (fonte secundária, falta a primária) · **LACUNA**.
- Conferência por amostra: três achados dos lotes foram relidos na fonte pela instância principal (multa da ANPD ao TikTok, TCC do CADE com a Apple, anúncio de termos da Anthropic). Os três conferiram.
- Conflito de interesse declarado: a instância que consolidou este mapa é um produto da Anthropic, uma das 14 empresas.
- Sem parecer jurídico. Pergunta não equivale a achado. Nenhuma linha atribui intenção nem infração sem decisão.
- Local deste arquivo: `docs/`, de propósito, fora de `dados/`, para não entrar no bundle do app (ver o P1 do Codex no PR #4).

Colunas pedidas na issue: `empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso`.

---

## 1. Meta (Facebook, Instagram, WhatsApp)

| empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso |
|---|---|---|---|---|---|---|---|---|
| Meta | Mecanismo de atenção: o que a Comissão Europeia constatou sobre o design | A Comissão Europeia concluiu, **em caráter preliminar**, que Meta não avaliou adequadamente os riscos do design de Instagram e Facebook (rolagem infinita, autoplay, notificações push, recomendação altamente personalizada) à saúde física e mental, inclusive de menores, e que as mitigações não foram eficazes. | VERIFICADO. Comissão Europeia, "Commission preliminarily finds the addictive design of Instagram and Facebook in breach of the Digital Services Act", 10/07/2026 (cópia de 22/09/2026): https://digital-strategy.ec.europa.eu/en/news/commission-preliminarily-finds-addictive-design-instagram-and-facebook-breach-digital-services-act | Constatação preliminar, sem decisão final nem multa. Meta: "We do not agree with these preliminary findings", citando contas para adolescentes e controles parentais (RELATO, Il Sole 24 Ore English, 10/07/2026: https://en.ilsole24ore.com/art/meta-responds-to-eu-survey-findings-measures-adopted-to-protect-adolescents-AJYEyJF). | Não (UE). Análogo ao ECA Digital. | alta quanto ao estado preliminar | Decisão final; texto integral das constatações; resposta formal da Meta em fonte própria. | 2026-12-12 |
| Meta | Mecanismo de ranking declarado | A própria Meta descreve o ranking do feed como previsões sobre o post, características do conteúdo e atributos das pessoas e de suas interações, para mostrar o que a pessoa tem mais probabilidade de engajar. | VERIFICADO (declaração corporativa). Meta Transparency Center, "Our approach to explaining ranking", atualizado em 31/12/2023: https://transparency.meta.com/features/explaining-ranking/ | A página não nomeia métricas como tempo de exibição e não lista os controles (feed cronológico, "ver menos"); diz que os controles "may not be available on all devices or to everyone". | Sim (aplica-se ao usuário no Brasil, sem seção própria) | média | Ler os system cards de Feed e Reels; verificar quais controles existem no Brasil hoje. | 2026-12-12 |
| Meta | Evidência independente: o que muda sem o algoritmo | Experimento com usuários reais em 2020: trocar o feed algorítmico pelo cronológico **reduziu substancialmente o tempo na plataforma e a atividade**, mas não mudou de forma significativa polarização nem atitudes em três meses. | VERIFICADO. Guess, A. M. et al., "How do social media feed algorithms affect attitudes and behavior in an election campaign?", *Science* 381(6656):398-404, 28/07/2023, DOI 10.1126/science.abp9364: https://collaborate.princeton.edu/en/publications/how-do-social-media-feed-algorithms-affect-attitudes-and-behavior/ | Estudo feito em colaboração com a Meta, nos EUA, em período eleitoral; o feed cronológico também aumentou a exposição a conteúdo não confiável. | Não (EUA) | alta | Não mede "captura em segundos". Replicação no Brasil. | 2026-12-12 |
| Meta | Uso de dados de brasileiros para treinar IA | Julho/2024: a ANPD suspendeu cautelarmente o tratamento de dados pessoais para treinar a IA da Meta (multa diária de R$ 50 mil), segundo análises secundárias, por base legal inadequada, falta de transparência e risco a crianças e adolescentes. Agosto/2024: a ANPD aprovou um plano de conformidade e liberou o uso com restrições: aviso por e-mail e no app, direito de oposição por formulário simplificado (também para não usuários), início 30 dias após os avisos, e nenhum uso de dados de contas de menores de 18 anos até decisão definitiva no processo de fiscalização. | Julho/2024: RELATO. Future of Privacy Forum, 02/07/2024, que aponta o Despacho Decisório nº 20/2024 e o Voto 11/2024 da ANPD: https://fpf.org/blog/processing-of-personal-data-for-ai-training-in-brazil-takeaways-from-anpds-preliminary-decisions-in-the-meta-case/ · Agosto/2024: VERIFICADO. ANPD, notícia oficial de 30/08/2024 sobre o Despacho Decisório nº 33/2024/PR/ANPD: https://www.gov.br/anpd/pt-br/assuntos/noticias/meta-cumpre-exigencias-da-anpd-e-podera-retomar-com-restricoes-o-uso-de-dados-pessoais-para-treinamento-de-inteligencia-artificial | Medida cautelar e plano de conformidade não equivalem a sanção. Idec criticou a liberação como "análise insuficiente" (RELATO). Divergência registrada: a reportagem da Aos Fatos (https://www.aosfatos.org/noticias/meta-anpd-dados-treinar-ia/) cita uso só de dados públicos e suspensão para contas de crianças e adolescentes; a notícia oficial não menciona a restrição a dados públicos e fala em "menores de dezoito anos". | Sim | média | Ler no DOU o Despacho 20/2024 e o Voto 11/2024 (in.gov.br não respondeu; o PDF do voto em gov.br veio só com metadados) e o texto integral do Despacho 33/2024. Estado atual do processo de fiscalização. | 2026-12-12 |
| Meta | Política de privacidade vigente | Não foi possível ler a política em facebook.com nesta rodada. | LACUNA. https://www.facebook.com/privacy/policy/ recusou leitura automatizada (robots). | n/a | Sim | baixa | Ler a política e a Central de Privacidade sobre IA generativa no navegador do titular ou por cópia que ele salve. | 2026-12-12 |
| Meta | Eleições 2026 (dossiê v0.1, seção 1) | O TSE (min. Bellizze, 15/10/2026, referendado em 16/10) determinou que a Meta não reduza o alcance de Lula e Flávio sem ordem judicial ou hipótese legal. | RELATO. O Tempo, 16/10/2026: https://www.otempo.com.br/eleicoes/2026/2026/10/16/tse-referenda-liminar-de-bellizze-e-manda-meta-dar-tratamento-igualitario-a-flavio-bolsonaro-e-lula · CNN Brasil: https://www.cnnbrasil.com.br/eleicoes/tse-proibe-meta-de-limitar-alcance-de-conteudo-politico-de-flavio-e-lula/ | A própria decisão, segundo a nota da Meta citada no dossiê, não afirma manipulação nesta fase. | Sim | média | A decisão no site do TSE segue não lida (pendência já listada no dossiê, seção 5). | 2026-12-12 |

**Comparação com o dossiê Meta v0.1 (`fontes/dossies/DOSSIE_Meta-eleicoes-soberania_2026-10-17_v0.1.md`)**

- O dossiê trata de eleições e soberania, não do loop de atenção. Nada nele é refutado por esta rodada; as linhas acima complementam.
- O que o dossiê marcava como VERIFICADO na seção 1 foi lido na imprensa (O Globo, GZH). Pelo critério desta pauta, isso é RELATO até a decisão do TSE ser lida na fonte. A pendência da seção 5 continua aberta.
- Para a pergunta da issue sobre "captura de atenção", a base primária agora é: constatação preliminar da Comissão Europeia (10/07/2026), descrição corporativa do ranking, experimento de *Science* 2023 e o ECA Digital (ver seção 15).
- "Captura em segundos" continua sem fonte nem método. Não pode entrar como fato.

---

## 2. OpenAI

| empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso |
|---|---|---|---|---|---|---|---|---|
| OpenAI | O que diz o Charter | O Charter diz: "Our primary fiduciary duty is to humanity" e promete usar a influência sobre a AGI "for the benefit of all". | VERIFICADO. OpenAI Charter (sem data na página; © 2015-2026): https://www.openai.com/charter | Uma frase de carta pública não define, sozinha, um dever jurídico exigível. | Sim (texto global) | alta | Data de redação e eventuais revisões do Charter. | 2026-12-12 |
| OpenAI | Estrutura vigente: quem controla | A OpenAI Foundation (sem fins lucrativos) nomeia e pode destituir todos os diretores da OpenAI Group PBC, detém cerca de 26% do capital; Microsoft cerca de 27%; o restante, funcionários e investidores. O Comitê de Segurança fica na Foundation. | VERIFICADO. OpenAI, "Our structure" (versão bg-BG; sem data; referência à atualização de 28/10/2025): https://openai.com/bg-BG/our-structure/ | Governança declarada não demonstra execução. | Sim (estrutura global) | alta | Ler a versão em inglês (a URL canônica falhou nesta rodada). | 2026-12-12 |
| OpenAI | O "dever" tem efeito jurídico? | A procuradora-geral de Delaware não se opôs à recapitalização (28/10/2025) com condições: a Foundation mantém o controle; em segurança, diretores da PBC devem considerar só a missão, não o interesse financeiro dos acionistas; o comitê de segurança pode exigir mitigação e até barrar lançamentos. | VERIFICADO. Delaware Department of Justice, "AG Jennings completes review of OpenAI recapitalization", 28/10/2025 (cópia de 11/12/2026): https://news.delaware.gov/2025/10/28/ag-jennings-completes-review-of-openai-recapitalization/ · Pista: MOU com a procuradoria da Califórnia, 27/10/2025 (PDF em oag.ca.gov, não lido). | Isto ancora a missão em condições de governança acompanhadas por procuradorias; não transforma o Charter em direito exigível pelo usuário. | Não (EUA) | alta | Ler o MOU da Califórnia. Parecer jurídico está fora do escopo. | 2026-12-12 |
| OpenAI | Acesso grátis e pago ("Paywall of Knowledge") | Há plano gratuito. O ChatGPT Go (US$ 8/mês nos EUA, preço local em alguns países) dá 10× mais mensagens, uploads e imagens que o grátis, mas não inclui os modelos de raciocínio mais profundos nem os limites do Plus. | VERIFICADO. OpenAI, "Introducing ChatGPT Go", 16/01/2026 (cópia de 11/12/2026): https://openai.com/index/introducing-chatgpt-go | A diferença entre níveis é de volume e de capacidade, não de bloqueio total. Isso pesa contra a leitura literal de "todo conhecimento atrás de paywall", mas não responde quem fica sem quais recursos. | Sim (Go disponível onde há ChatGPT, segundo a página; Brasil não nomeado) | média | A página de preços (chatgpt.com/pricing) recusou leitura nesta rodada. Preço do Go em reais. | 2026-12-12 |
| OpenAI | Publicidade no plano grátis | Desde 09/02/2026 há anúncios para adultos logados nos planos Free e Go; o Brasil está entre os países lançados até 11/08/2026. A empresa declara que anúncios não influenciam respostas, que anunciantes não veem conversas e que não há anúncios para menores. É possível evitar anúncios pagando ou aceitando menos mensagens grátis. | VERIFICADO (declaração corporativa). OpenAI, "Testing ads in ChatGPT", 09/02/2026 com atualizações até 11/08/2026 (cópia de 11/12/2026): https://openai.com/index/testing-ads-in-chatgpt/ | As garantias são da empresa; não há auditoria independente lida. | Sim | média | Verificação independente das garantias; como o "previsto menor de 18" é inferido. | 2026-12-12 |
| OpenAI | Uso de conversas para treino | O ChatGPT de consumidor treina com conversas por padrão, com opção de saída ("do not train on my content"); Chat Temporário não treina; planos Business, Enterprise e API não treinam por padrão. | VERIFICADO. OpenAI, "How your data is used to improve model performance", atualizado em 13/03/2026 (cópia de 12/12/2026): https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/ | Assimetria: o padrão protege o cliente empresarial e não o consumidor individual. Isso é desenho declarado, não infração. | Sim | alta | n/a | 2026-12-12 |
| OpenAI | Política de privacidade para o Brasil | A versão pt-BR (atualizada em 28/07/2026, segundo a página lida) informa treino com conteúdo e opção de saída, e transferência aos EUA "de acordo com mecanismos de transferência legalmente válidos". | VERIFICADO com ressalva. https://openai.com/pt-BR/policies/br-privacy-policy/ (cópia de 27/11/2026) | A leitura não encontrou menção à LGPD nem à ANPD nessa URL; pode ter servido a política geral. | Sim | baixa | Reler a URL e confirmar se há seção Brasil, base legal e encarregado. | 2026-12-12 |
| OpenAI | Ato de regulador | O Garante italiano multou a OpenAI em €15 mi (provv. 755, 02/11/2024): base legal para treino, transparência, verificação de idade, notificação de incidente. O Tribunal de Roma **anulou integralmente** a decisão em 18/03/2026. | VERIFICADO. Garante, docweb 10085432 (a página registra a remoção temporária após a sentença): https://www.garanteprivacy.it/home/docweb/-/docweb-display/print/10085432 · Data da sentença: RELATO do escritório que representou a OpenAI (WSGR): https://www.wsgr.com/en/insights/openai-prevails-in-landmark-italian-ai-and-gdpr-enforcement-case.html | A anulação não declara que as condutas foram corretas; a sentença lida por terceiros trata da competência (autoridade líder na UE). | Não (UE) | média | Ler a sentença (PDF listado na busca: dei.web.uniroma1.it). | 2026-12-12 |

**Leitura do confronto "dever fiduciário com a humanidade" × "Paywall of Knowledge"**

- Sustentado: há compromisso público escrito (Charter) e há condições de governança acompanhadas por procuradorias (Delaware, Califórnia).
- Sustentado: o acesso é escalonado por volume e capacidade, com plano gratuito agora financiado em parte por anúncios.
- Não sustentado: "traição" ou violação fiduciária. Nenhuma fonte lida declara isso.
- Pergunta editorial possível, sem atribuir intenção: "Quando o modelo mais capaz custa assinatura e o gratuito traz anúncios, que parte do 'benefício de todos' chega a quem não paga?"
- O rascunho "The Paywall of Knowledge" (Human Gate) não foi acessado.

---

## 3. Google

| empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso |
|---|---|---|---|---|---|---|---|---|
| Google | Política e IA | A versão pt-BR de 01/10/2026 menciona usar "fontes de acesso público" para "ajudar a treinar os modelos de IA do Google". | VERIFICADO (lote A). https://policies.google.com/privacy/archive/20261001?hl=pt-BR | É versão arquivada; há versão mais nova. Sem seção Brasil, sem LGPD nem encarregado. | Sim | média | Versão vigente hoje para o Brasil. | 2026-12-12 |
| Google | IA generativa e controlador | A versão de 12/10/2026 (gl=uk) cita "interações com modelos e tecnologias de IA, por exemplo, os apps do Gemini" para melhorar modelos. | VERIFICADO no texto; INFERIDO para o Brasil (lote A). https://policies.google.com/privacy/archive/20261012?gl=uk&hl=pt-BR | Parâmetro do Reino Unido; pode não ser a variante brasileira. Leitura parcial. | Incerto | baixa | Comparar com a variante sem gl. | 2026-12-12 |
| Google | Regulador na UE | Comissão Europeia multou o Google em €890 mi por violar o DMA (autopreferência no Search e anti-steering no Play). | VERIFICADO (lote A). 23/07/2026 (cópia de 06/12/2026): https://digital-markets-act.ec.europa.eu/commission-fines-google-eur890-million-breaches-digital-markets-act-2026-07-23_en | Recurso não informado na página. | Não | alta | Estado de recurso. | 2026-12-12 |
| Google | EUA e Brasil | DOJ: remédios no caso da busca (02/09/2025) e do ad tech (16/09/2026). ANPD: fiscalização-monitoramento **preventiva** da Google Brasil/YouTube e de outras dez plataformas com base no ECA Digital (Despacho Decisório nº 6/2026/CMP/CGM/SFI, 21/08/2026). | VERIFICADO (lote A). https://www.justice.gov/opa/pr/department-justice-wins-significant-remedies-against-google · https://www.justice.gov/opa/pr/department-justice-again-wins-substantial-relief-against-google · https://www.gov.br/anpd/pt-br/assuntos/noticias/processo-01-sei_00261-005031_2026_23.pdf/@@display-file/file | Comunicados do DOJ são a voz da parte autora. O ato da ANPD é "preventivo e orientativo", não sanção. | Sim (ANPD) | alta | Apelação no D.C. Circuit; resultado da monitoração da ANPD. | 2026-12-12 |

## 4. Apple

| empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso |
|---|---|---|---|---|---|---|---|---|
| Apple | Política vigente | A política pt-BR (30/07/2025) diz que "dados pessoais privados não são usados para treinar nossos modelos de IA de base", oferece opt-out do Apple Intelligence e informa armazenamento em geral nos EUA. | VERIFICADO (lote A). https://www.apple.com/legal/privacy/pdfs/apple-privacy-policy-br.pdf | Declaração corporativa; não cita LGPD nem ANPD. | Sim | alta | Versão posterior ao PDF, se houver. | 2026-12-12 |
| Apple | Reguladores | CADE: Termo de Compromisso de Cessação assinado em 23/12/2025 (publicado em 05/01/2026): lojas e pagamentos alternativos e direcionamento para fora do app, 105 dias para implementar, 3 anos, multa de até R$ 150 mi. Comissão Europeia: multa de €500 mi por anti-steering no DMA (23/04/2025). | VERIFICADO (lote A; CADE reconferido pela instância principal). https://www.gov.br/cade/en/matters/news/cade-signs-a-cease-and-desist-agreement-with-apple · https://digital-markets-act.ec.europa.eu/commission-finds-apple-and-meta-breach-digital-markets-act-2025-04-23_en | TCC não é condenação. | Sim (CADE) | alta | Cumprimento do TCC; recurso contra a CE. | 2026-12-12 |
| Apple | Evidência independente | Após o App Tracking Transparency, o número de bibliotecas de rastreamento em 1.759 apps "roughly stayed the same"; persiste risco de fingerprinting. | VERIFICADO (lote A). Kollnig et al., arXiv 2204.03556, 2022: https://arxiv.org/abs/2204.03556v2 | Amostra do Reino Unido, 2021-22. | Não | média | Confirmar a revisão por pares (DOI ACM sugere FAccT 2022: INFERIDO). | 2026-12-12 |

## 5. Microsoft / LinkedIn

A revisão das lacunas G-URL, G-TAC, G-WIN11, G-OFERTAS, G-TRANSF, G-ANPD e G-NORMA do `docs/DD-microsoft-brasil-2026-12-05.md` está com outra frente deste canal (revisão das 6 evidências Microsoft). Aqui só o mínimo comparável.

| empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso |
|---|---|---|---|---|---|---|---|---|
| Microsoft | Declaração de privacidade | A versão pt-BR (setembro/2026) diz que a Microsoft "poderá utilizar os seus dados para desenvolver e treinar os nossos modelos de IA"; oferece opt-out de anúncios personalizados. | VERIFICADO (lote A; cópia de 22/09/2026). https://www.microsoft.com/pt-BR/privacy/privacystatement | Pode haver versão posterior. | Sim | média | Escopo do treino de IA por produto e opt-out. | 2026-12-12 |
| Microsoft | Canal LGPD | Página de contato LGPD com encarregado nomeado e controladora brasileira identificada; contato por formulário; atualização de dezembro/2025. | VERIFICADO (lote A; cópia de 23/09/2026). https://www.microsoft.com/pt-br/privacy/br-contact-us-notice | Não nomeia a ANPD. | Sim | alta | n/a | 2026-12-12 |
| LinkedIn | Regulador | A DPC irlandesa multou a LinkedIn Ireland em €310 mi (decisão de 22/10/2024) por base legal inválida para análise comportamental e publicidade direcionada. A LinkedIn Brasil está na mesma fiscalização preventiva da ANPD de 21/08/2026 (ver Google). | VERIFICADO (lote A). https://www.dataprotection.ie/en/news-media/press-releases/irish-data-protection-commission-fines-linkedin-ireland-eu310-million | Recurso não informado. | Parcial | alta | Política do LinkedIn (robots). | 2026-12-12 |

## 6. Amazon / AWS

| empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso |
|---|---|---|---|---|---|---|---|---|
| AWS | Aviso de privacidade | O aviso pt-BR de 18/05/2026 tem seção Brasil com encarregado e direito de reclamar à ANPD; não menciona IA. | VERIFICADO (lote A; cópia de 10/12/2026). https://d1.awsstatic.com/onedam/marketing-channels/website/public/legal/privacy/AWS_Privacy_Notice_05.18.26_PT_BR.pdf | Em discrepância, prevalece o inglês. | Sim | alta | Não cobre varejo nem Alexa. | 2026-12-12 |
| Amazon varejo | Política Amazon.com.br | Não lida. | LACUNA (robots). | n/a | Sim | baixa | Data, IA/Alexa, encarregado. | 2026-12-12 |
| Amazon | Regulador (EUA) | FTC obteve acordo de US$ 2,5 bi no caso Prime (25/09/2025): inscrição sem consentimento e cancelamento dificultado, segundo a FTC. | VERIFICADO (lote A). https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-secures-historic-25-billion-settlement-against-amazon | Acordo sem admissão de culpa. | Não | alta | Homologação. | 2026-12-12 |
| Amazon | Evidência independente | Interações com o Echo/Alexa parecem alimentar perfis publicitários (lances até 30× maiores em 6 de 9 personas). | VERIFICADO (lote A). Iqbal et al., ACM IMC '23: https://homes.cs.washington.edu/~franzi/pdf/alexa-echos-imc2023.pdf | Medição nos EUA, 2021-22. | Não | média | Replicação no Brasil. | 2026-12-12 |

## 7. ByteDance / TikTok

| empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso |
|---|---|---|---|---|---|---|---|---|
| TikTok | Regulador no Brasil | A ANPD multou a ByteDance em R$ 153,7 mi em processo sancionador (DOU de 25/08/2026) por tratar dados de crianças e adolescentes sem hipótese legal válida (feed sem cadastro e cadastro de menores) e não demonstrar conformidade; mandou eliminar os dados. Cabe recurso ao Conselho Diretor. | VERIFICADO (lote B; reconferido pela instância principal). Agência Gov/EBC: https://agenciagov.ebc.com.br/noticias/202608/anpd-multa-tiktok-em-r-153-7-milhoes-por-falhas-na-protecao-de-dados-de-criancas-e-adolescentes · Relatório de Instrução nº 2/2026/CGS/SFI: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/decisoes-em-processos-sancionadores/relatorio-de-instrucao-pub-no-2-2026-cgs-sfi-1.pdf/@@display-file/file | Na mesma edição, o Conselho Diretor aprovou o plano de conformidade da empresa. | Sim | alta | Recurso e resultado; Despacho Decisório nº 27/2026 não lido. | 2026-12-12 |
| TikTok | Transferência à China | DPC irlandesa multou o TikTok em €530 mi (02/05/2025) por transferências à China e transparência. | VERIFICADO (lote B). https://www.dataprotection.ie/news-media/latest-news/irish-data-protection-commission-fines-tiktok-eu530-million-and-orders-corrective-measures-following | O TikTok contesta; DPC considerou o Project Clover. | Não | alta | Recurso; suspensão em vigor. | 2026-12-12 |
| TikTok | Design viciante | Comissão Europeia concluiu **preliminarmente** que rolagem infinita, autoplay, push e recomendação personalizada violam o DSA (06/02/2026). | VERIFICADO (lote B). https://digital-strategy.ec.europa.eu/en/news/commission-preliminarily-finds-tiktoks-addictive-design-breach-digital-services-act | "Do not prejudge the outcome". | Não | alta | Decisão final. | 2026-12-12 |
| TikTok | Evidência independente | Revisão sistemática (26 estudos) associa uso frequente a mais ansiedade e depressão, sobretudo abaixo de 24 anos. | VERIFICADO (lote B). Jain et al., *J Prim Care Community Health* 2025, DOI 10.1177/21501319251327303: https://pmc.ncbi.nlm.nih.gov/articles/PMC11924099 | Maioria transversal: associação, não causa. | Indireto | média | Política de privacidade para o Brasil não lida (LACUNA). | 2026-12-12 |

## 8. X (inclui Grok)

| empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso |
|---|---|---|---|---|---|---|---|---|
| X | Dados para IA | O X pode compartilhar com a xAI posts públicos, metadados, perfil e interações com o Grok para treinar modelos; há opção de saída nas configurações; contas protegidas ficam fora. | VERIFICADO (declaração corporativa, lote B). "About Grok": https://help.x.com/using-x/about-grok | Padrão ligado (INFERIDO); feedback pode levar a conversa ao treino. | Sim | média | Política integral x.com/privacy não lida. | 2026-12-12 |
| X/Grok | Política do Grok | x.ai/legal/privacy-policy redireciona para a política da "SpaceX Super Intelligence LLC" (27/10/2026), sem seção Brasil. | VERIFICADO (lote B). https://spacexsi.com/legal/privacy-policy | Reestruturação societária vista só no redirecionamento. | Sim | média | Fonte societária. | 2026-12-12 |
| X | Brasil | MPF, ANPD e Senacon emitiram determinações coordenadas sobre o Grok (11/02/2026); a Nota Técnica nº 1/2026 da ANPD registra testes em que o Grok sexualizou fotos reais. | VERIFICADO (lote B). https://www.mpf.mp.br/o-mpf/unidades/pr-sp/noticias/mpf-anpd-e-senacon-determinam-que-x-implemente-de-forma-imediata-medidas-para-corrigir-falhas-no-grok · https://www.gov.br/anpd/pt-br/centrais-de-conteudo/documentos-tecnicos-orientativos/nota-tecnica-no-1-2026-fis-cgf-anpd.pdf/@@download/file | Medidas cautelares, sem sanção. | Sim | alta | Cumprimento; processo da ANPD sobre treino (00261.005116/2024-40). | 2026-12-12 |
| X | UE | Comissão Europeia aplicou ao X a primeira decisão de descumprimento do DSA, multa de €120 mi (05/12/2025); DPC abriu inquérito sobre treino do Grok com posts da UE (11/04/2025). | VERIFICADO (lote B). https://digital-strategy.ec.europa.eu/en/news/commission-fines-x-eu120-million-under-digital-services-act · https://www.dataprotection.ie/en/news-media/latest-news/data-protection-commission-announces-commencement-inquiry-x-internet-unlimited-company-xiuc | Recurso não informado. | Não | alta | Resultado do inquérito. | 2026-12-12 |

## 9. Anthropic (conflito de interesse declarado)

| empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso |
|---|---|---|---|---|---|---|---|---|
| Anthropic | Mudança de 2025 | Em 28/08/2025, conversas e sessões de código dos planos Free, Pro e Max passaram a poder ser usadas para treino; retenção de 5 anos para quem permite, 30 dias para quem não permite; escolha até 08/10/2025; planos comerciais e API fora. | VERIFICADO (lote B; reconferido pela instância principal). https://www.anthropic.com/news/updates-to-our-consumer-terms | A página não diz qual era o padrão do botão. | Sim | média | Padrão do botão em fonte primária. | 2026-12-12 |
| Anthropic | Política vigente | Política vigente (10/12/2026, lida por URL com parâmetro de idioma) fala em uso para treino por padrão "unless you opt out"; seção 11 para residentes no Brasil (direitos LGPD, cláusulas-padrão aprovadas pela ANPD, reclamação à ANPD). | VERIFICADO com ressalva (lote B). https://www.anthropic.com/legal/privacy?lang=fr | Tensão entre "choose to allow" (2025) e "by default... unless you opt out" (2026), a conferir na versão canônica. | Sim | média | Versão canônica; ato de autoridade brasileira (nenhum encontrado). | 2026-12-12 |
| Anthropic | Tribunal | Aprovação final, em 20/07/2026, de acordo coletivo de US$ 1,5 bi em Bartz v. Anthropic (livros de LibGen e PiLiMi), com destruição dos arquivos. | VERIFICADO (lote B). Order Granting Final Approval, n. 3:24-cv-05417-AMO, doc. 680: https://assets-us-01.kc-usercontent.com/1eeb16db-4934-006e-40a6-38fa91285ebb/36cce252-a32c-4cbb-a624-31dd8ac9574c/2026-07-20%20Order%20Granting%20Final%20_dckt%20680_0_.pdf | Acordo sem declaração de infração. | Não | alta | Decisão de jun/2025 sobre uso legítimo não lida. | 2026-12-12 |

## 10. NVIDIA

| empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso |
|---|---|---|---|---|---|---|---|---|
| NVIDIA | Política ao consumidor | Política pt-BR em vigor desde 22/09/2025: no GeForce NOW com anúncios, idade, idioma, país e IP vão a provedores de publicidade; dados em geral nos EUA; sem seção Brasil. | VERIFICADO (lote B). https://www.nvidia.com/pt-br/about-nvidia/privacy-policy/ | Não menciona LGPD nem ANPD. | Sim (quem usa conta NVIDIA, GeForce NOW, NVIDIA app) | média | Telemetria do NVIDIA app e treino de modelos. | 2026-12-12 |
| NVIDIA | Regulador (China) | A SAMR indicou, em investigação preliminar, violação da Lei Antimonopólio ligada à compra da Mellanox e abriu investigação adicional (15/09/2025). | VERIFICADO (lote B). https://www.samr.gov.cn/xw/zj/art/2025/art_66b8363c3a194ba0a394a843d6cf3fd1.html | Preliminar, sem multa. Concorrência, não dados do usuário. | Não | alta | CADE, FTC, DOJ não pesquisados. | 2026-12-12 |

## 11. Samsung

| empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso |
|---|---|---|---|---|---|---|---|---|
| Samsung | Política BR | Política pt-BR (vigência desde 17/09/2020) prevê transferência aos EUA e à Coreia do Sul por cláusulas-padrão; anúncios por interesse com consentimento; encarregado e portal de privacidade; não cita IA. | VERIFICADO (lote C). https://www.samsung.com/br/privacy/policy | Data da última alteração só nos metadados (20/12/2024). | Sim | alta | Complemento de dispositivo móvel e política de cookies. | 2026-12-12 |
| Samsung | Galaxy AI | A Samsung declara modelo híbrido, opção de desativar o processamento online e que dados pessoais não treinam IA. | VERIFICADO como declaração (lote C). Samsung Newsroom Brasil, 16/09/2025: https://news.samsung.com/br/sua-privacidade-protegida-como-o-galaxy-ai-coloca-voce-no-controle-dos-seus-dados | As notas de rodapé dizem que recursos "locais" exigem conexão ou login. Sem auditoria independente. | Sim | média | Auditoria independente. | 2026-12-12 |
| Samsung | Regulador | Multa da PIPC coreana (28/06/2023) por segurança em vazamentos. | RELATO (lote C). Asia Economy: https://view.asiae.co.kr/en/article/2023062813591777075 | Valores divergentes no próprio texto. | Indireto | média | Primária da PIPC; nenhum ato brasileiro encontrado. | 2026-12-12 |

## 12. Alibaba Cloud

| empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso |
|---|---|---|---|---|---|---|---|---|
| Alibaba Cloud | Política | Política internacional (30/08/2024): processadora do conteúdo do cliente; transferências a EUA, Singapura e China; sem menção à LGPD. Região Brasil (São Paulo) desde 27/08/2026. | VERIFICADO (lote C). https://www.alibabacloud.com/help/en/legal/latest/alibaba-cloud-international-website-privacy-policy-20231207 · https://www.alibabacloud.com/en/press-room/alibaba-cloud-launch-first-cloud-region-in-brazil | Lista órgãos de queixa de outros países, não do Brasil. | Sim | alta | Versão Brasil/LGPD; entidade contratante. | 2026-12-12 |
| Alibaba Cloud | IA | Model Studio declara "will never use your data for model training"; guarda dados de chamadas para cumprir leis, sem prazo. | VERIFICADO como declaração (lote C). https://help.aliyun.com/en/model-studio/privacy-notice | Não diz a região de armazenamento. | Provável | média | Service Agreement. | 2026-12-12 |
| Alibaba Cloud | Regulador | MIIT suspendeu parceria de ameaças com a Alibaba Cloud em 2021 (Log4j2). | RELATO (lote C). https://www.aljazeera.com/economy/2021/12/22/chinese-regulators-suspend-partnership-with-alibaba-cloud | Segurança, não privacidade. | Não | média | Aviso primário do MIIT. | 2026-12-12 |

## 13. Tencent Cloud

| empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso |
|---|---|---|---|---|---|---|---|---|
| Tencent Cloud | Política | Política atualizada em 27/07/2026; transferências a Singapura, Hong Kong, China e EUA; seção Brasil sobre consentimento; região em São Paulo. | VERIFICADO parcial (lote C). https://www.tencentcloud.com/document/product/301/17345 · https://www.tencentcloud.com/pt/global-infrastructure | IA não aparece no corpo; há "AI Service Terms" não lidos. | Sim | média | AI Service Terms; seção Brasil literal. | 2026-12-12 |
| Tencent (WeChat) | Queixa | A noyb apresentou queixa à autoridade holandesa contra a entidade europeia do WeChat por transferência à China. | VERIFICADO como queixa (lote C). https://noyb.eu/sites/default/files/2025-01/WeChat_complaint_redacted_FIN%20EN.pdf | Queixa não é decisão. | Indireto | média | Andamento; data exata. | 2026-12-12 |
| Tencent (WeChat) | Evidência independente | O Citizen Lab apontou fragilidades criptográficas no protocolo MMTLS do WeChat, sem quebra completa. | VERIFICADO (lote C). https://citizenlab.ca/2024/10/should-we-chat-too-security-analysis-of-wechats-mmtls-encryption-protocol/ | Nenhum ataque completo. | Baixa | alta | Resposta da Tencent no apêndice. | 2026-12-12 |

## 14. Baidu

| empresa | pergunta | afirmação possível | evidência primária | contraponto | Brasil? | confiança | lacuna | data de acesso |
|---|---|---|---|---|---|---|---|---|
| Baidu | Política | Declaração genérica no site de relações com investidores, sem data, sem IA e sem direitos de acesso descritos. | VERIFICADO (lote C). https://baidu.gcs-web.com/baidu-statement-privacy-protection | Não é a política dos produtos em chinês. | Baixa | baixa | Política dos produtos e do Ernie Bot. | 2026-12-12 |
| Baidu | Evidência independente | Citizen Lab (2016): Baidu Browser enviava GPS, buscas e URLs sem cifra; SDK em 22.548 apps. | VERIFICADO (lote C). https://citizenlab.ca/2016/02/privacy-security-issues-baidu-browser/ | Histórico; parte corrigida. | Histórica | alta para a época | Vínculo atual com o Brasil. | 2026-12-12 |
| Baidu | Tribunal (China) | Ação civil pública de Jiangsu (2018), retirada após remoção das funções. | RELATO (lote C). https://www.chinadaily.com.cn/a/201803/15/WS5aaa1535a3106e7dcc141dda.html | Sem sentença. | Não | média | Primária da corte. Relevância atual baixa no Brasil: LACUNA. | 2026-12-12 |

---

## 15. Norma brasileira transversal

| norma | o que importa para a pauta | evidência primária | data de acesso |
|---|---|---|---|
| Lei 15.211/2025 (ECA Digital), em vigor desde 17/03/2026 | Exige desenho e configuração padrão que evitem uso compulsivo (art. 8º, IV); limites padrão a recursos que prolongam o uso, com exemplo de "reprodução automática de mídia" (art. 17, § 4º, II); controle e opção de desativar "sistemas de recomendação personalizados" (art. 17, § 4º, V); veda perfilamento para publicidade a menores (arts. 22 e 26). Fiscalização por autoridade administrativa autônoma (art. 34). Não cita rolagem infinita. | VERIFICADO (cópia de 11/12/2026). https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/Lei/L15211.htm | 2026-12-12 |

---

## 16. Fechamento pedido pela issue

**Achados sustentados**
- Meta e TikTok: constatações **preliminares** da Comissão Europeia de que o design (rolagem infinita, autoplay, push, recomendação personalizada) viola o DSA.
- Meta: o feed cronológico reduz tempo e atividade (*Science*, 2023).
- TikTok: multa da ANPD de R$ 153,7 mi por dados de crianças e adolescentes (agosto/2026, recorrível).
- OpenAI: Charter com "primary fiduciary duty is to humanity"; controle da Foundation sobre a PBC; condições de Delaware; treino por padrão no consumidor e não no cliente empresarial; anúncios no Free e no Go, inclusive no Brasil.
- Apple: TCC no CADE (dezembro/2025).
- X: medidas coordenadas de MPF, ANPD e Senacon sobre o Grok (fevereiro/2026); multa final do DSA de €120 mi.
- Anthropic: treino com conversas de consumidor desde 2025, com retenção de 5 anos para quem permite.
- ECA Digital em vigor desde 17/03/2026, com regras sobre autoplay e recomendação.

**Achados rebaixados ou refutados**
- "Meta e TikTok foram condenados por design viciante na UE": rebaixado a constatação preliminar.
- "Captura em segundos": sem fonte nem método.
- "OpenAI pôs todo o conhecimento atrás de paywall": não sustentado; há plano gratuito, e a diferença é de volume e capacidade.
- "O Garante condenou a OpenAI": a decisão foi anulada em 18/03/2026.
- "A ANPD multou o X pelo Grok": só medidas cautelares.
- "A China multou a NVIDIA": só constatação preliminar.
- "TikTok causa depressão": associação, não causa.

**Fatos que não podem entrar nas páginas ainda**
- Decisão do TSE sobre a Meta (só imprensa).
- Despachos da ANPD 20/2024 e 33/2024 lidos no DOU.
- Política de privacidade da Meta, do TikTok para o Brasil, do varejo Amazon e do LinkedIn (sites recusaram leitura).
- Recursos e estados finais: multas da DPC, multas do DMA, TCC da Apple, multa da ANPD ao TikTok.
- Padrão do botão de treino da Anthropic em 2025 e a conciliação com a política vigente.
- Página de preços do ChatGPT (recusou leitura).

**Fontes recomendadas por página dedicada**
- Meta: Comissão Europeia 10/07/2026; Transparency Center; Guess et al. 2023; ANPD 2024 no DOU; decisão do TSE.
- OpenAI: Charter; Our structure; Delaware AG; MOU da Califórnia; Introducing ChatGPT Go; Testing ads; política de dados para treino; sentença do Tribunal de Roma.
- Google: CE (DMA) 23/07/2026; DOJ (busca e ad tech); despacho da ANPD de 21/08/2026; histórico de versões da política.
- Apple: PDF da política pt-BR; CADE; CE 23/04/2025; Kollnig et al.
- Microsoft/LinkedIn: privacystatement pt-BR; página LGPD; DPC 2024; a revisão do DD-microsoft da outra frente.
- Amazon/AWS: aviso AWS pt-BR; FTC Prime; Iqbal et al. IMC '23.
- TikTok: ANPD 2026; DPC 2025; CE 06/02/2026; Jain et al. 2025.
- X: About Grok; política SpaceXSI; MPF e Nota Técnica ANPD; CE dez/2025; DPC abr/2025.
- Anthropic: anúncio de 28/08/2025; política canônica; Bartz doc. 680.
- NVIDIA: política pt-BR; SAMR 15/09/2025.
- Samsung: política BR; Newsroom BR 16/09/2025; primária da PIPC.
- Alibaba Cloud: política internacional; aviso do Model Studio; comunicado da região Brasil.
- Tencent Cloud: política; AI Service Terms; Citizen Lab 2024; queixa da noyb.
- Baidu: Citizen Lab 2016; política em chinês a localizar.

## 17. URLs que recusaram leitura nesta rodada

facebook.com/privacy/policy · in.gov.br (DOU, robots ilegível) · chatgpt.com/pricing · openai.com/our-structure (versão em inglês) · br.linkedin.com/legal/privacy-policy · amazon.com.br (política) · tiktok.com/legal/privacy-policy-eea · justice.gov (brief de apelação).
