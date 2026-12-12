# Inventário — Meta / WhatsApp na relação com a Iniciativa VIA (cliente: Dr Lucas HR Almeida)

**Versão 0**, 05–06/11/2026, por volta das 23:10 BRT. Redige: Claude (Opus 5.5), Projeto Operação sine-cera, Missão REDOMA, a pedido do titular.
Repo privado. Nada foi publicado, enviado ou protocolado.

Este inventário complementa três documentos, sem substituí-los:
- `DOSSIE_META_NEXO_2026-10-20_v1.0.md`, relato de 20/10;
- `Dossie_Governanca_Meta_Business_Agent_VIA.docx`, checklist LGPD de 21/10;
- `inventario_v0.md` do Dura lex (03/11), que deixou a Meta fora do escopo (§6).

A versão 1.1 do dossiê de 20/10 continua pendente. Este arquivo é a peça de prova que ela vai citar.

## Método

Cada item tem seis campos: prática alegada; fato observável, com fonte; o que não se demonstra; rótulo; norma possivelmente atingida.

Rótulos:
- **DOCUMENTADA**: em peça com hash, citada abaixo.
- **RELATADA**: dita pelo titular, sem peça.
- **PÚBLICA**: post no X, com link.
- **INFERÊNCIA**: conclusão desta instância, sem fato direto.

O campo "norma" é sempre INFERÊNCIA de enquadramento. Nesta versão, nenhum artigo de lei foi lido na fonte primária: os artigos vêm da memória de treino e de inventários anteriores. Conferir antes de qualquer uso externo.

### Fontes

| Chave | Peça | Hash / local |
|---|---|---|
| S1 | Export do chat "WhatsApp Support", 30/07/2026 a 09/10/2026, 22:22 (`_chat.txt`, 557 linhas, citado como S1:linha) | Dropbox `/02_Admin_Juridico/Caso Meta/WhatsApp Chat - WhatsApp Support (1)/_chat.txt`. SHA-256 do texto extraído pelo conector: `2bedee34495113e3a4bafb63f518eecb12efae740aeeabb614f771bfc02c4df6`. Não é o hash do arquivo original. |
| S2 | Transcrição e 18 capturas do chat "WhatsApp Support", 05/11/2026, 22:31–22:59 BRT, ticket 1639444171309211 | `2026-11-05-whatsapp-support/TRANSCRICAO.md` e `MANIFESTO-prints.sha256` (hash das cópias) |
| S3 | Export "business-ai-information-report" do painel de IA da conta (settings.txt + 32 conversas do agente), lido por esta instância em 29/10 | Dropbox Vestíbulo `…/Claude Pro/business-ai-information-report/`. SHA-256 de settings.txt: `ff1f655a712e2a66e89d742898c56194dc46995b0955d5082e53fe6574846b96`. Ver via-camara#85. |
| S4 | `[Ev1] Assinatura MetaONE 2025.png` | Dropbox `/02_Admin_Juridico/Caso Meta/`. SHA-256 dos bytes baixados: `5b8fea5272d700e9e47ecb574f29b874bfa0ec1dd76720b89f23c8a1a3e95830` |
| S5 | Dossiê de governança de 21/10, tabela "Fatos documentados" F1–F7 (fontes e confiabilidade atribuídas por aquele dossiê) | Dropbox `[0P] DENÚNCIA META/Dossie_Governanca_Meta_Business_Agent_VIA.docx` |
| S6 | Inventário do Dura lex de 03/11, §6 (posts do X) | Dropbox `/Sirius-handoff-2026-11-03/inventario_v0.md` |

---

## 1 ATENDIMENTO

**W-01**
- **Prática alegada:** a resposta de IA é apresentada sem rótulo, no meio de uma conversa que se declara humana.
- **Fato observável** (S2, itens 1 e 2 de "O que as capturas mostram"):
  - De 22:31 a 22:33, a interface rotula 4 mensagens com `AI✨`.
  - Depois do aviso de transferência (22:33), nenhuma mensagem tem rótulo.
  - Entre elas estão dois avisos-padrão que dizem, eles próprios, que "algumas das nossas respostas são geradas por IA": 22:36 em português e 22:39 em inglês. Cada um chega no mesmo minuto em que o titular manda mídia (áudio, depois .zip).
  - O de 22:39 chega no mesmo minuto de "Sim, sou uma pessoa real Sou Chandra Shekar, do Suporte Técnico do Agente Comercial da Meta".
- **Não se demonstra:**
  - que o atendente nomeado seja uma IA;
  - quem escreveu cada mensagem sem rótulo.

  O fato é outro: o cliente não tem como distinguir, mensagem a mensagem, o que é automático. E a interface tem o rótulo, mas não o aplica.
- **Rótulo:** DOCUMENTADA.
- **Norma:** CDC, art. 6º, III, e art. 31 (informação clara sobre o serviço); LGPD, art. 6º, VI (transparência), e art. 20 (revisão de decisões automatizadas). INFERÊNCIA.

**W-02**
- **Prática alegada:** o registro que o cliente consegue exportar apaga a autoria por IA.
- **Fato observável:** o export S1 tem 104 linhas do Support e nenhuma marca de IA por mensagem (contagem de "✨" = 0). Só traz o banner geral "As mensagens podem ser geradas por IA…", repetido 7 vezes, uma por abertura de ticket (S1:13, 53, 142, 233, 236, 312, 347). Na interface, o mesmo canal mostra `AI✨` em cada mensagem automática (S2).
- **Não se demonstra:** que o export de 05/11 tenha o mesmo formato. Esse arquivo não está em nenhuma fonte aqui. Por isso, a afirmação vale para S1.
- **Rótulo:** DOCUMENTADA (S1); INFERÊNCIA para os demais exports.
- **Norma:** LGPD, art. 9º, e art. 18, II (acesso aos dados em forma que permita entendê-los); art. 20, §1º (critérios da decisão automatizada). INFERÊNCIA.

**W-03**
- **Prática alegada:** a transferência para um humano não muda o resultado.
- **Fato observável:**
  - Três transferências para a "equipe especializada": 02/08, ticket 1612672717138735 (S1:169); 16/09, ticket 3778772842262203 (S1:256); 05/11, ticket 1639444171309211 (S2, 22:33).
  - A de 02/08 terminou em resposta-padrão de "Grace Denise" (04/08 e 06/08), que pediu o número e o relato já enviados (S1:180–183) e encerrou dizendo que não pode restaurar (S1:223–228).
  - A de 16/09 terminou em roteiro de redefinição de PIN de confirmação em duas etapas, sem relação com o caso, e o ticket foi fechado (S1:276–310).
  - A de 05/11 terminou de novo pedindo o número da conta (S2, 22:46 e 22:49).
- **Não se demonstra:** a fila interna, os SLAs e o critério de roteamento.
- **Rótulo:** DOCUMENTADA.
- **Norma:** CDC, art. 20 (vício do serviço), e art. 6º, III; Decreto nº 7.962/2013, art. 4º, V (atendimento eletrônico adequado e eficaz na contratação a distância). INFERÊNCIA, em especial a aplicação do Decreto 7.962 a assinatura comprada pela App Store.

**W-04**
- **Prática alegada:** o bot recusa explicitamente o humano e encerra com mensagem-padrão.
- **Fato observável** (09/10):
  - O titular pede revisão humana (S1:330) e o bot responde: "I understand that you're looking for a human agent […]. However, I'm the best way to assist you" (S1:374).
  - Depois, "Thank you for contacting WhatsApp Support, we have provided all available resources at this time" aparece **9 vezes**, de 18:02 a 20:52. Uma delas responde a "com quem eu falo?" (S1:387–393) e outra a "#HUMAN-GATED" (S1:405–408).
  - Ticket 2919279891769615.
- **Não se demonstra:** se havia humano disponível naquele horário.
- **Rótulo:** DOCUMENTADA.
- **Norma:** CDC, art. 6º, III, e art. 39, V (vantagem manifestamente excessiva, se a assinatura vende suporte prioritário); LGPD, art. 20. INFERÊNCIA.

**W-05**
- **Prática alegada:** oito tickets em três meses, sem continuidade nem resolução.
- **Fato observável:** os oito tickets e as datas de abertura:
  - 1559240982528648 (30/07)
  - 905429608753951 (30/07)
  - 2500275270453190 (02/08)
  - 1612672717138735 (02/08)
  - 3778772842262203 (16/09)
  - 1763327624880329 (07/10)
  - 2919279891769615 (09/10)
  - 1639444171309211 (05/11)

  Os sete primeiros vêm de S1 e o último de S2. Cada abertura reinicia o roteiro: saudação, banner, pedido de detalhes.
  Nomes de atendente declarados: "Anna" (S1:2), "Maria" (S1:106), "Grace Denise" (S1:180) e "Chandra Shekar" (S2).
- **Não se demonstra:** que os tickets formem um só caso dentro do sistema da Meta.
- **Rótulo:** DOCUMENTADA.
- **Norma:** CDC, art. 20. INFERÊNCIA.

**W-06**
- **Prática alegada:** o canal pede dado pessoal e nega ao cliente a informação sobre onde e por quem o dado é tratado.
- **Fato observável** (S2):
  - Pede o número de telefone da conta (22:46 e 22:49).
  - O titular pergunta "de onde é prestado o suporte?", explicando que "o conteúdo envolve transferência de dados". Resposta: "Não posso compartilhar informações pessoais ou de localização por aqui" (22:54).
  - O pedido de "alguma forma de identificação da funcionária" (22:48) recebeu "não sou uma IA, sou uma pessoa real", duas vezes.
  - Em 30/07, o canal de privacidade indicado foi um formulário para "países que estão fora dos EUA ou da UE", sem menção à LGPD, à ANPD ou a um encarregado para o Brasil (S1:20–26).
- **Não se demonstra:**
  - o local de prestação do serviço;
  - que haja transferência internacional sem salvaguarda. Não informar não é o mesmo que não ter contrato.
- **Rótulo:** DOCUMENTADA.
- **Norma:** LGPD, art. 9º, V (informação sobre compartilhamento), art. 33 (transferência internacional), art. 41 (encarregado) e art. 18, VII. INFERÊNCIA.

**W-07**
- **Prática alegada:** o suporte nega que o recurso de IA esteja disponível para a conta, quando a própria conta o teve.
- **Fato observável:**
  - Em 06/08: "a Business AI está atualmente disponível apenas para um número limitado de negócios em alguns países […] lista de espera" (S1:226).
  - Em 05/11, com `AI✨`: "a funcionalidade de IA pode não estar disponível para sua conta ou região" (S2, 22:33).
  - O painel de IA da mesma conta exportou configuração e 32 conversas do agente (S3, 29/10).
  - O titular declara ter sido beta tester (S1:190).
- **Não se demonstra:** o estado atual de elegibilidade da conta. O agente pode ter existido em 29/10 e estar indisponível em 05/11.
- **Rótulo:** DOCUMENTADA (as duas respostas e o export); INFERÊNCIA (a contradição como prática).
- **Norma:** CDC, art. 6º, III. INFERÊNCIA.

**W-08**
- **Prática alegada:** contradição dentro do mesmo minuto.
- **Fato observável:** às 22:33 de 05/11, uma mensagem com `AI✨` diz "não posso transferir você para a equipe novamente". A mensagem seguinte, sem rótulo, diz "Seu tíquete […] foi transferido para essa equipe" (S2). Em 09/10, o bot diz ao mesmo tempo que entende ser o titular assinante Meta One Essential e que "só responde sobre WhatsApp" (S1:349, 359, 364–367).
- **Não se demonstra:** a causa.
- **Rótulo:** DOCUMENTADA.
- **Norma:** CDC, art. 6º, III. INFERÊNCIA.

## 2 ASSINATURA

**W-09**
- **Prática alegada:** cobrança de assinatura paga (Meta Verified, depois Meta One) sem entrega dos benefícios: canal verificado, selo, mensagens de transmissão e suporte.
- **Fato observável:**
  - O próprio suporte identifica o titular como assinante: "Você é um assinante do Meta One Essential" (07/10, S1:314); "As a Meta One Essential subscriber, you should already have access to these benefits" (09/10, S1:361); e o mesmo para "verified channels benefit" (S1:366).
  - Em 16/09, o titular diz que o Meta Verified for Business foi pago pela Apple e não ativa (S1:239, 257–258).
  - Em 05/11, ele relata não ter obtido nenhum dos benefícios (S2, 22:54).
- **Não se demonstra:**
  - os valores, as datas de cobrança e o recibo Apple de 2026;
  - se Meta Verified (setembro) e Meta One (outubro) são um contrato ou dois.

  **Atenção:** a peça S4, chamada "[Ev1] Assinatura MetaONE 2025", mostra outra coisa: "Meta Verified para empresas — Você cancelou sua assinatura. Sua assinatura expirou em 30/11/2025. Renovar: R$ 54,90/mês". Ela prova uma assinatura de 2025 cancelada, não a de 2026. Se for apresentada como prova da Meta One, abre espaço para contraprova. Renomear ou anotar.
- **Rótulo:** DOCUMENTADA (o reconhecimento pela Meta); RELATADA (a não entrega dos benefícios e a cobrança de 2026).
- **Norma:** CDC, art. 20 e art. 35 (descumprimento de oferta), e art. 30. INFERÊNCIA.

**W-10**
- **Prática alegada:** atendimento humano tratado como serviço "Premium", à parte.
- **Fato observável:**
  - Saudação de 30/07: "Olá! Seja bem-vindo ao Suporte Premium do WhatsApp! Meu nome é Anna!" (S1:2), seguida de fechamento-padrão em menos de 10 minutos (S1:3–6).
  - Post do titular sobre atendimento humano a R$ 110: <https://x.com/lucashrall/status/2117219763063497197>. Conteúdo segundo S6; o post não foi relido aqui.
- **Não se demonstra:** a oferta comercial da Meta com esse preço. Não há captura nem página oficial.
- **Rótulo:** DOCUMENTADA (a saudação); PÚBLICA (o post).
- **Norma:** CDC, art. 39, I, se o atendimento básico depender de compra adicional. INFERÊNCIA.

## 3 DADOS E CONTA

**W-11**
- **Prática alegada:** a conta Business anterior foi sobrescrita no fluxo de reentrada, com perda de histórico, notas de contato, do usuário @drlucashr, da idade da conta e do agente.
- **Fato observável:**
  - A atendente "Maria" afirma em 02/08: "posso confirmar que sua conta foi registrada recentemente" (S1:137).
  - Relato do titular sobre o mecanismo: deslogado, sem reentrada com o mesmo número; seguiu o fluxo e perdeu tudo (S1:141).
  - Resposta em 06/08: "o WhatsApp não armazena o histórico de conversas, notas de contacto ou dados de backup nos seus servidores" (S1:225).
- **Não se demonstra:**
  - se houve exclusão, desativação seguida de novo registro, ou falha de migração;
  - que a Meta guarde o histórico das conversas comuns. Pela política citada em S1:225 e na análise colada pelo titular (S1:437), não guarda. A exceção possível são os fluxos que passaram pelo agente de IA (S5, F3).
- **Rótulo:** DOCUMENTADA (a confirmação de registro recente e a resposta-padrão); RELATADA (o mecanismo e a perda).
- **Norma:** LGPD, art. 18, I e II (confirmação e acesso aos dados sobre a conta anterior e ao log do evento), e art. 19. INFERÊNCIA.

**W-12**
- **Prática alegada:** export incompleto, e exclusão de dados no servidor e no aparelho.
- **Fato observável:**
  - Relato em 05/11: "notei que o Export está incompleto" / "foi deletado não apenas dos servidores mas do meu dispositivo também" (S2, 22:40–22:41).
  - Dado lateral: a pasta S1 foi gravada no Dropbox em 29/10, mas o texto termina em 09/10.
- **Não se demonstra:**
  - o que falta no export;
  - se havia mensagens entre 10/10 e 29/10 nesse chat;
  - quem ou o que apagou.

  O export de 05/11, enviado ao suporte às 22:39 em arquivo de 272 KB, não está aqui.
- **Rótulo:** RELATADA.
- **Norma:** LGPD, art. 18, II, e art. 46. INFERÊNCIA, condicionada à peça.

**W-13**
- **Prática alegada:** a coleta para treinar IA continua com o agente pausado.
- **Fato observável:** S5, F3, segundo a Central de Ajuda do WhatsApp, com confiabilidade alta atribuída por aquele dossiê: "mesmo com o agente silenciado, a coleta só cessa com a exclusão do agente". A issue via-camara#82 traz o mesmo alerta, com link para faq.whatsapp.com/1153795669452207.
- **Não se demonstra:** a página não foi relida nesta versão.
- **Rótulo:** DOCUMENTADA, por fonte secundária a reconferir.
- **Norma:** LGPD, art. 6º, I e III (finalidade e necessidade), e art. 11, se houver dado de saúde. INFERÊNCIA.

**W-14**
- **Prática alegada:** os novos termos comerciais transferem ao cliente o risco por erros da IA.
- **Fato observável:** S5, F6. Fonte: CIO.com, confiabilidade moderada. Vigência prevista: 30/10/2026.
- **Não se demonstra:** o texto final dos termos não foi lido.
- **Rótulo:** RELATADA, por imprensa.
- **Norma:** CDC, art. 25 e art. 51, I (cláusula que exonera o fornecedor), se o cliente for consumidor no caso. INFERÊNCIA.

**W-15**
- **Prática alegada:** a Meta afirmou ter guardado a configuração e o conhecimento do agente, e depois declarou o agente indisponível para a conta.
- **Fato observável:**
  - Tela do próprio WhatsApp, em print enviado ao suporte em 02/08 (`NEXO-ANTIGO-reconstrucao-v0.md`, fonte P 053/082): "Seu agente de IA parou de responder devido a um problema recente. As configurações da IA e o conhecimento foram salvos e você pode reiniciar as respostas da IA. Redefinir IA". Em seguida, na mesma conta: "O Meta Business Agent ainda não está disponível para sua conta".
  - Em 06/08, o suporte escreveu: "o WhatsApp não armazena o histórico de conversas, notas de contacto […]" (S1:225).
- **Não se demonstra:** se "configurações e conhecimento" ainda existem nos servidores, nem por que o recurso ficou indisponível.
- **Rótulo:** DOCUMENTADA (as duas telas, por OCR de print; conferir no original).
- **Norma:** LGPD, art. 18, I e II (confirmar e dar acesso ao que foi "salvo"), e art. 6º, VI; CDC, art. 6º, III. INFERÊNCIA.

**W-16**
- **Prática alegada:** conteúdo que o titular não inseriu apareceu na base do agente: "Protocolo Experimento X", um item em mandarim no catálogo, instruções de anúncios da Meta.
- **Fato observável:**
  - Relato do titular no chat do Nexo (18/10, 23:53; 19/10, 01:14).
  - O próprio agente declara que a primeira menção a "Experimento X" na conversa partiu dele (19/10, 00:09).
  - Em 11/10, o agente diz ter excluído um "produto residual em chinês" do catálogo.
  - Fonte: chat N, ver `NEXO-ANTIGO-reconstrucao-v0.md` §5.
- **Não se demonstra:** a origem desses conteúdos. Declaração do agente não é log: ele já atribuiu a si capacidades inexistentes (A, 30/07).
- **Rótulo:** RELATADA (titular) + declaração do agente; sem peça do painel.
- **Norma:** LGPD, art. 6º, VII, e art. 46 (segurança); art. 37 (registro das operações). INFERÊNCIA, condicionada a log.

## 4 PÚBLICAS (X), segundo S6, não relidas aqui

- Assistente sem rótulo de IA e "tentativa de contato" de madrugada: <https://x.com/lucashrall/status/2117207076023697605>.
- Perda do Nexo e das comunidades: <https://x.com/lucashrall/status/2117213446882078764>.
- Conversa de 05/11 publicizada, com marcação de @Muse, @WhatsApp e Zuckerberg, segundo o titular (S2, 22:59). Link: LACUNA.

---

## 5 CONTEXTO: a Meta no Brasil, para não misturar com a relação de cliente

O dossiê de 17/10 (Projeto sine-cera, `DOSSIE-Meta-eleicoes-soberania-2026-10-17-v0.1.md`) trata da disputa no TSE sobre alcance, anúncios e a Meta AI na eleição. É contexto de soberania informacional. Não serve de prova dos itens W-01 a W-14, e vice-versa. Juntar os dois enfraquece os dois.

Marco legal de IA (PL 2338/2023): as manchetes de 2026 lidas nesta versão apontam votação adiada e perda de força no ano eleitoral. Não localizei aprovação. Estado atual: LACUNA, a confirmar na Câmara. Por isso, nenhum item acima se apoia em dever legal específico de rotular IA. O apoio é o dever geral de informação (CDC, LGPD).

## 6 RISCOS DE CONTRAPROVA

Conhecidos, para tratar antes de qualquer uso externo:
1. **S4 com nome errado.** Ver W-09.
2. **Tom no fio S1.** Há mensagens fragmentadas, palavrão e ameaça, e em 09/10 um modelo em inglês com colchetes por preencher (S1:168, 249, 330–344). A análise colada pelo titular em S1:461 já registra isso. Não absolve a Meta, mas será usado.
3. **Pedido de conteúdo × pedido de registro.** Pedir de volta "o chat" esbarra na arquitetura declarada (S1:225). Pedir logs de registro, exclusão, cobrança e os fluxos do agente de IA não esbarra.
4. **"Pessoa real".** A afirmação de que o atendente de 05/11 é IA não está provada. A acusação que se sustenta é a de W-01 e W-02: opacidade sobre o que é automático.

## 7 LACUNAS

1. **Export de 05/11 (272 KB).** Depositar em `[0P] DENÚNCIA META` para medir W-02 e W-12.
2. **Recibos Apple de 2026.** Valor, data e produto (Meta Verified ou Meta One).
3. **Áudio de 0:24 enviado às 22:36.** Conteúdo.
4. **Fonte primária das normas citadas.** LGPD, CDC, Decreto 7.962/2013, Res. CD/ANPD nº 19/2024.
5. **Texto vigente dos termos comerciais do agente** (W-14) e da página de coleta com o agente pausado (W-13).
6. **Links dos posts de 05/11 no X.**
7. **Fotos anexadas em S1.** Cerca de 110; não lidas.

## 8 PRÓXIMO PASSO (HUMAN_GATE)

- Titular: depositar o export de 05/11 e os recibos Apple.
- Instância seguinte: ler as normas na fonte e fechar a v1.1 do dossiê de 20/10, citando este inventário.
- Pedido formal de acesso pelo art. 18 da LGPD, com o escopo da §6, item 3: só depois do manifesto de custódia, na ordem já declarada pelo Chefe (memória REDOMA).
