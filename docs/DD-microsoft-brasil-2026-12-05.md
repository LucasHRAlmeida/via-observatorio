# Due diligence documental — políticas e termos da Microsoft no Brasil

**Estado: RASCUNHO PARA REVISÃO ADVERSARIAL.** Não ratificado. Não é parecer jurídico, nem representação à ANPD, nem imputação de infração.
**Data da revisão:** 5 de dezembro de 2026 · **Responsável humano (Human Gate):** Dr Lucas HR · **Repositório:** `via-observatorio` (privado)
**Natureza das fontes:** documentos públicos da empresa, normas brasileiras, texto legal americano (via Midpage), decisão judicial e levantamentos próprios anteriores.

> Aviso de proveniência. Esta peça transcreve, em formato de due diligence, a revisão feita em sessão anterior com acesso a conectores jurídicos e a skills de compliance. As citações numeradas daquela revisão não vieram acompanhadas de URL nesta cópia. Por isso a seção 3 separa o que tem URL conferível do que exige que o revisor adversarial complete localização e data de acesso. Nada aqui foi reverificado no momento do depósito.

---

## 1. Escopo e perguntas

**Objeto.** Políticas e termos aplicáveis a pessoa localizada no Brasil: Política de Privacidade geral, Contrato de Serviços, Termos de Venda da Store, licença do Windows 11 OEM, documentação de diagnóstico, ofertas personalizadas e ID de publicidade do Windows, documentação do Copilot para pessoas físicas, termos empresariais de privacidade e segurança.

**Perguntas de diligência**

1. Os textos, lidos literalmente, são compatíveis com a LGPD e o CDC?
2. Onde há importação de arquitetura contratual estrangeira, e ela afasta a lei brasileira?
3. Quais fluxos configuram transferência internacional e qual o mecanismo documentado?
4. O que está provado, o que é inferência e o que falta?

**Fora do escopo.** Comportamento técnico efetivo, interface apresentada numa conta concreta, registro de escolha, tráfego de rede, resposta da empresa, produtos não listados acima.

## 2. Metodologia e régua

Quatro perguntas para cada tratamento: base legal; o que foi informado e escolhido; transferência internacional e mecanismo; tentativa contratual de reduzir direito indisponível.

Rótulos: **VERIFICADO** (trecho lido na fonte citada), **INFERIDO** (liga dois verificados), **PROPOSTO**, **LACUNA**. Política publicada, interface de consentimento e comportamento técnico são três objetos distintos; só o primeiro foi examinado.

**Régua LGPD:** art. 3º (alcance territorial), 5º, XII, 6º, 7º, 8º, § 4º ("autorizações genéricas ... serão nulas"), 9º, 11, 18, 33, 41; Resolução CD/ANPD nº 19/2024.
**Régua CDC:** arts. 6º, III e IV, 14, 24, 25, 31, 46, 47, 51 (incl. VII), 54, § 4º.

## 3. Fontes e confiabilidade

| Tipo | Item | Localização | Confiabilidade |
|---|---|---|---|
| Norma | LGPD, Lei 13.709/2018 | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm | Alta; art. 20 convive com duas redações no compilado |
| Norma | CDC, Lei 8.078/1990 | Planalto — **URL e data de acesso a completar pelo revisor** | Alta |
| Norma | Resolução CD/ANPD nº 19/2024 | ANPD — **URL e data a completar** | Alta |
| Norma EUA | 15 U.S.C. § 45(a)(1) | https://app.midpage.ai/laws/uscode/t15/ch2/schI/s45-0cd1e9 | Alta para o texto; não define consentimento |
| Norma EUA | Cal. Civ. Code § 1798.120 | https://app.midpage.ai/laws/ca-codes/civ/div3/pt4/t1_81_5/s1798_120-f3b1c4 | Alta |
| Norma EUA | 18 U.S.C. § 2713 | https://app.midpage.ai/laws/uscode/t18/ptI/ch121/s2713-13f1e0 | Alta |
| Empresa | Declaração de privacidade (pt-BR) | https://www.microsoft.com/pt-br/privacy/privacystatement | Média: página extensa, extração truncada em parte |
| Empresa | Contrato de Serviços (vigência 30/09/2026), Termos de Venda da Store (jun/2026), licença Windows 11 OEM (abr/2024), páginas de diagnóstico, ofertas personalizadas, Copilot, termos empresariais | **URLs e datas de acesso a completar** | Média; ver limites |
| Judicial | Decisão na ACP 5009507-78.2018.4.03.6100, assinada em 18/03/2021, que transcreve o TAC de 15/05/2020 | **Inteiro teor a localizar e anexar** | Alta para o que transcreve; extração do PDF com quebras |
| Notícia de tribunal | TRF3, 08/10/2024, transação com a União | **URL a completar** | Média |
| Levantamento próprio | `dados/microsoft_registros_para_mesclar.json` (13/10/2026) | neste repositório | Seis registros, todos `reviewed: false` |
| Levantamento próprio | "IA, LGPD e Dados — Análise Crítica" (OneDrive) | acervo do titular | Insumo argumentativo, não evidência primária |

Superfícies consultadas em busca de levantamentos prévios: GitHub (útil), OneDrive (útil), Google Drive (sem achado Microsoft), Gmail (sem achado), Outlook pessoal (apenas notificações contratuais da empresa), Outlook institucional (sem retorno). Nada foi alterado em contas.

## 4. Achados

Cada achado traz fonte literal, norma de confronto, juízo e limite.

### A1. Consentimento agregado ao aceite

- **Contrato de Serviços, seção 1:** "Se o processamento se basear no consentimento e até a extensão permitida por lei, ao concordar com estes Termos, você consente com a coleta, o uso e a divulgação do Seu Conteúdo e dos Dados, pela Microsoft, conforme descrito na Política de Privacidade." Segue-se: "Em alguns casos, forneceremos uma notificação separada e solicitaremos seu consentimento".
- **Confronto:** LGPD arts. 5º, XII, 8º e 9º.
- **Juízo:** risco relevante e dependente do fluxo concreto. A condição "até a extensão permitida por lei" e a previsão de consentimento separado pesam a favor da empresa.
- **Limite:** o fluxo real de obtenção de consentimento não foi observado.

### A2. Store: o uso como concordância expressa

- **Termos de Venda, seção 21:** "Ao usar a Store, você concorda expressamente com a coleta, o uso e a divulgação de Seu Conteúdo e Dados pela Microsoft, conforme descrito na Política de Privacidade."
- **Confronto:** LGPD art. 8º, § 4º.
- **Juízo:** tensão forte; insuficiente como consentimento geral para finalidades opcionais. Tratamento necessário à compra pode apoiar-se em contrato ou obrigação legal.
- **Limite:** sem tela, finalidade e registro de escolha.

### A3. Windows OEM

- **Licença, seção 3:** a Microsoft "poderá coletar, usar e divulgar as informações conforme descrito na Política de Privacidade da Microsoft [...] e conforme possa estar descrito na interface do usuário associada aos recursos do software."
- **Juízo:** o PDF não separa operações necessárias de opcionais nem indica base legal por operação. A verificação decisiva está na interface a que o próprio contrato remete.
- **Limite:** estado inicial das escolhas no equipamento brasileiro não demonstrado.

### A4. Diagnóstico obrigatório reutilizado em ofertas (achado central)

- **Resumo de coleta (Windows 11 e Windows 10 1903+):** "Usuários consumidores não podem desativar os serviços essenciais."
- **Página de ofertas personalizadas:** "Quando as Ofertas personalizadas estão ativadas, o Windows pode usar os dados de diagnóstico obrigatórios para personalizar as ofertas." Combinação declarada com atividade web autorizada no Edge, uso de Bing, Microsoft 365, Xbox e sites Microsoft, histórico de assinaturas e compras, e dados de sites de terceiros.
- **Exemplo oficial:** "se você estiver ficando sem espaço no disco rígido, o Windows poderá recomendar que você experimente o OneDrive ou compre hardware para adicionar mais armazenamento."
- **Exclusões declaradas:** conteúdo de despejos de memória, fala, digitação e escrita à tinta ficam fora da personalização.
- **Confronto:** LGPD arts. 6º (finalidade, necessidade), 7º, 9º, § 3º; relaciona-se a `MS-03` do JSON.
- **Juízo (INFERIDO):** a reutilização comercial é confirmada pelo próprio texto da empresa. Sua licitude depende de base própria e de escolha válida. "Obrigatório" é rótulo técnico-comercial, não categoria jurídica que dispense o art. 7º.
- **Não sustentado:** que a empresa provoque a escassez de disco para vender armazenamento. A evidência mostra relação entre condição técnica e oferta.
- **Limite:** não se sabe se a opção vem pré-ativada, induzida ou reativada após atualização.

### A5. Perfilamento e fragmentação de controles

- **Política geral:** "Combinamos dados coletados de contextos diferentes ou obtidos de terceiros". Admite aquisição de dados de agentes de dados.
- **Windows:** desativar a ID de anúncio não controla outros métodos de publicidade por interesse, como cookies e métodos de terceiros.
- **Observação:** cookie de opt-out de anúncios personalizados com validade de cinco anos na política geral e seis meses na página de recusa de compartilhamento. Não é contradição provada; pode tratar de mecanismos distintos. Exige explicação de escopo.
- **Confronto:** LGPD arts. 6º e 9º; CDC arts. 6º, III e 46.
- **Juízo:** vários controles não são ilícitos; o risco é a expectativa de que um botão interrompa toda a personalização.

### A6. Copilot: treinamento, memória e publicidade

- **Aplicativo atualizado, contas pessoais:** "Prompts, responses, and your file contents when using the Microsoft Copilot app aren't used to train foundation models."
- **Experiência anterior (antes de ago/2026):** FAQ lista usuários no Brasil entre os excluídos do treinamento descrito.
- **Publicidade:** "Personalized ads might use your chat history, saved memories, and other Microsoft data you've chosen to share". Desligar memória não apaga memórias salvas; desligar experiências compartilhadas não controla anúncios personalizados.
- **Juízo:** a generalização "o Copilot treina com tudo no Brasil" não se sustenta. A exclusão de treinamento não resolve perfilamento, retenção nem revisão de segurança. Se memória ou histórico revelarem dado sensível, aplica-se o art. 11.

### A7. Lei aplicável e foro

| Instrumento | Texto | Juízo |
|---|---|---|
| Contrato de Serviços, 10.h | "a legislação da República Federativa do Brasil regerá a interpretação destes Termos"; foro do domicílio do consumidor; 6.c reconhece responsabilidade conforme o CDC | Salvaguarda brasileira expressa; refuta substituição geral por Washington |
| Store, 30.a | "A lei do Estado de Washington rege a interpretação destes Termos de Venda e alegações de sua violação"; "As leis do país para o qual direcionamos a Store e os Serviços regem todas as outras alegações (incluindo proteção do cliente, concorrência desleal e alegações de delito)" | Importação parcial expressa, com reserva de proteção local; a compartimentação de pretensões é o ponto a testar |
| Windows OEM, seções 12 e 13 | Arbitragem americana destacada; remissão à lei do país de residência; preservação de direitos locais obrigatórios | Arbitragem delimitada a residentes nos EUA, confirmada em página jurídica da empresa; presença de "AAA" ou "FAA" no PDF em português não prova aplicação ao consumidor brasileiro. CDC art. 51, VII veda arbitragem compulsória |

Não se encontrou na Store imposição de foro de Washington ao consumidor brasileiro. Lei aplicável, entidade contratante e foro não devem ser confundidos.

### A8. Limitação de responsabilidade

- **Store:** "Você assume todo o risco quanto à qualidade e ao desempenho deles"; reparação direta limitada a um mês de serviço ou US$ 100 em certas situações.
- **Windows OEM:** teto atrelado ao valor pago, ou US$ 50 em software gratuito, com ressalvas locais.
- **Confronto:** CDC arts. 14, 24, 25, 51 e 54, § 4º.
- **Juízo:** na medida em que usadas para afastar garantia legal ou reparação por defeito, são incompatíveis com o CDC. As ressalvas legais impedem ler a exclusão como absoluta; resta o problema de compreensão (arts. 46 e 47). O Contrato de Serviços tem redação brasileira específica; a adaptação nos demais instrumentos é desigual.

### A9. Transferência internacional

- **Política:** "Transferimos dados pessoais do país de origem para outros países, inclusive aqueles que podem não oferecer o mesmo nível de proteção". Cita cláusulas-padrão da Comissão Europeia como exemplo.
- **Régua:** a Resolução 19/2024 exige hipótese legal de tratamento (arts. 7º ou 11) e mecanismo válido de transferência. Coleta internacional direta não é, por si, transferência (art. 6º da Resolução), mas continua sujeita à LGPD pelos critérios do art. 3º. Consentimento para uma finalidade não equivale ao consentimento específico e destacado do art. 33, VIII.
- **Juízo:** a transferência é prática global declarada; o mecanismo brasileiro por produto não está individualizado. Cláusulas europeias não demonstram regularidade brasileira. Referência às cláusulas brasileiras em contrato público de outro produto (GDK) não prova o mecanismo de Windows, Store ou Copilot.
- **Armazenamento no Brasil:** compromissos de residência em repouso para certos dados do Office 365 não equivalem a isolamento de processamento. Recursos de busca/grounding declaram saída do limite geográfico e inaplicabilidade do DPA àquele componente.

### A10. Normas americanas: o que confirmam

- **FTC Act § 45(a)(1):** declara ilícitas "unfair or deceptive acts or practices in or affecting commerce". Não cria opt-in nem substitui a LGPD.
- **Cal. Civ. Code § 1798.120:** direito de optar por não venda ou compartilhamento. A empresa declara ter criado a configuração de compartilhamento publicitário em resposta a leis da Califórnia e de outros estados; isso mostra influência normativa americana na interface, não fundamento suficiente no Brasil.
- **18 U.S.C. § 2713:** obrigações de preservação e divulgação alcançam registros sob posse, custódia ou controle do provedor, "regardless of whether such communication, record, or other information is located within or outside of the United States." Indica exposição jurisdicional potencial; não prova entrega de dados brasileiros nem prevalência sobre o direito brasileiro.

### A11. TAC (2020) e transação (2024)

- Decisão assinada em 18/03/2021 transcreve o TAC de 15/05/2020: modificação da interface de instalação para brasileiros, com escolha "de forma livre, informada e inequívoca" e esclarecimento da coleta. Escopo: versões consumidoras individuais do Windows 10; excluídas versões corporativas, Windows 10 Mobile e IoT Core.
- Pagamento de R$ 2,5 milhões "sem reconhecer responsabilidade ou culpa", com comprovante de depósito juntado. **Não é multa nem condenação.**
- A notícia do TRF3 de 08/10/2024 trata de transação distinta, com a União, que cita o TAC como antecedente.
- **Conflito entre fontes:** a notícia fala em "Windows 10 e versões posteriores"; a decisão explicita versões do Windows 10. A extensão ao Windows 11 não pode ser afirmada sem o instrumento integral e o Anexo 1.
- **Efeito sobre o repositório:** corrige e aprofunda o cartão `MS-H01` do JSON, que se apoiava em imprensa. Não altera o JSON; a correção fica aqui, rastreável.

## 5. Matriz conclusiva

| Questão | Resultado |
|---|---|
| Conformidade integral demonstrada com LGPD e CDC? | Não. Declarações gerais e ressalvas não demonstram validade de cada consentimento, necessidade de cada tratamento nem eficácia dos controles |
| Tensões no próprio texto? | Sim: aceitação por uso, consentimento agregado, finalidades amplas, limites de indenização, regimes superpostos |
| Infração operacional atual provada em conta brasileira? | Não por esta revisão |
| Importação de arquitetura contratual estrangeira? | Sim, em instrumentos específicos, sobretudo Termos de Venda da Store |
| Essa importação afasta LGPD ou CDC? | Não |
| "Copilot usa tudo para treinar IA" é sustentável? | Não |
| Cumprimento atual do TAC | Nem comprovado nem refutado |

**Contador de infrações demonstradas por este documento: 0.** Herdado da regra do guia de operação; conclusão sobre infração é ato humano fora deste texto.

## 6. Lacunas nomeadas

| Código | Lacuna | Próxima prova |
|---|---|---|
| G-TAC | Termo integral e anexo de interface não lidos | Obter instrumento e Anexo 1; delimitar Windows 11 |
| G-WIN11 | Tela de instalação do Windows 11 no Brasil não capturada | Captura datada com versão e configuração inicial |
| G-OFERTAS | Estado inicial e indução da opção de ofertas personalizadas | Teste em instalação limpa, sem inspeção de dados de terceiros |
| G-TRANSF | Mecanismo de transferência por produto | Pedido por produto: exportador, importador, países, categorias, finalidade, retenção, mecanismo |
| G-ANPD | Fonte primária de sanções ANPD | Consultar lista oficial, datar |
| G-NORMA | Artigos citados sem conferência datada no Planalto (issue #1 do repo) | Reler e gravar data |
| G-URL | Citações da revisão original sem URL e data de acesso nesta cópia | Revisor completar a seção 3 |

## 7. Pedido proporcional à empresa (proposta, não enviado)

Resposta por produto e finalidade contendo: base legal de coleta, personalização, publicidade, combinação e IA; demonstração do consentimento quando for a base; categorias e origem de dados e inferências; retenção e efeito de desligar cada controle; mecanismo e documentação das transferências; controlador, operador e suboperadores; esclarecimento da coexistência entre a cláusula brasileira do Contrato de Serviços e Washington nos Termos de Venda; comprovação das medidas atuais do TAC. Apoio: direitos de acesso e informação da LGPD e transparência da Resolução 19/2024. Envio é Human Gate.

## 8. Roteiro para o revisor adversarial

O revisor deve tentar derrubar, com fonte, ao menos estes pontos:

1. Cada citação literal da seção 4 corresponde ao texto vigente na data da consulta? Citações com divergência de versão devem ser corrigidas, não harmonizadas.
2. A5 e A4 confundem política publicada com prática? Há alguma exigência de opt-in prévio documentada que torne A4 inócuo?
3. A7: a reserva "todas as outras alegações (incluindo proteção do cliente...)" neutraliza o risco de compartimentação? A leitura "tensão" é excessiva?
4. A8: a ressalva de lei local salva as cláusulas? Há ônus de demonstrar aplicação concreta do teto?
5. A9: a leitura da Resolução 19/2024 (arts. 6º e 17) está correta e atualizada? Existe mecanismo brasileiro publicado para os produtos citados?
6. A11: a distinção entre TAC 2020 e transação 2024 e a ausência de reconhecimento de culpa estão fielmente transcritas?
7. A6: documentação do Copilot muda por versão e conta; o texto citado se aplica a conta pessoal no Brasil na data?
8. Verificar se algum verbo da seção 5 supera a evidência (por exemplo "incompatível", "insuficiente").

Resultado esperado do revisor: lista de achados mantidos, rebaixados ou derrubados, cada um com fonte e data.

## 9. Limites gerais

Extração parcial em páginas extensas; PDF judicial com quebras; texto empresarial muda sem aviso; nenhuma observação de interface ou tráfego; nenhuma resposta da empresa; levantamentos anteriores do titular são insumo argumentativo; política publicada não equivale a prática.
