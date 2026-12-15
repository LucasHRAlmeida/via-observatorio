# Protocolos — requerimentos de titular aos vendors

**Estado: PROPOSTO.** Nada aqui foi enviado. O envio é ato do titular (Human Gate).

## Por que protocolar

O observatório lê o que a política de cada empresa diz. Falta o terceiro objeto: o que a empresa responde quando o titular pergunta. Um relatório entregue à empresa não a obriga a responder. Um requerimento do titular obriga:

- **LGPD, art. 18, caput e § 3º:** o titular obtém do controlador, mediante requerimento expresso, confirmação de tratamento, acesso, informação sobre compartilhamento e sobre a possibilidade de não consentir.
- **Art. 18, § 5º:** sem custos para o titular.
- **Art. 19, II:** declaração clara e completa (origem, critérios, finalidade) em até 15 dias do requerimento.
- **Art. 41, § 1º:** identidade e contato do encarregado divulgados publicamente.
- **Art. 18, § 1º e fluxo da ANPD:** a petição do titular à ANPD exige o comprovante do requerimento apresentado antes ao controlador (gov.br/anpd, "Fluxo da petição do titular", lido em 14/12/2026).

O requerimento pergunta; não imputa infração. Achados das due diligences entram como perguntas, nunca como acusação, e o relatório não vai anexo enquanto não for ratificado.

## Escopo

Só o que é direito do titular sobre os próprios dados e a própria conta. Questões que não são dados do titular (cumprimento de TAC, cláusulas de foro da Store) ficam fora do requerimento e seguem na due diligence.

## Procedimento por vendor

1. Conferir, no dia do envio, o canal do encarregado na política vigente (e-mail, formulário ou ambos). Registrar a URL e a data.
2. Enviar a partir da conta em que o titular é cliente, para que a empresa o identifique sem pedir documento extra.
3. Guardar o comprovante: e-mail enviado (.eml) ou captura do formulário com o número de protocolo. Gravar sha256 em `redoma/custodia/`.
4. Anotar data de envio, canal, número de protocolo e data-limite legal da declaração de confirmação e acesso (envio + 15 dias, art. 19, II) no `REGISTRO.md` do vendor. Os demais itens têm prazo pedido, não legal.
5. Com resposta ou sem ela, o resultado vira registro no feed, com rótulo e revisão humana.
6. Sem a declaração de confirmação e acesso em 15 dias: avaliar petição à ANPD, com o comprovante. Itens além disso pendentes não são atraso legal por si; seguem o art. 18, § 4º (razões da não adoção imediata) e entram no registro como resposta parcial.

Dado pessoal (nome completo, e-mail da conta, documento) não entra no repositório: os textos usam campos entre colchetes, preenchidos na hora do envio.

## Ordem proposta

Microsoft (piloto, por já ter due diligence) → xAI/X, OpenAI e Anthropic → Meta → Google.

O post do titular no X de 14/12/2026 às 19:51 BRT (https://x.com/lucashrall/status/2132609352439652539) se dirige a xAI (Grok), OpenAI e Anthropic e data a hipótese publicamente. Os requerimentos a essas três são a contraparte formal daquele registro. O post não é citado nos requerimentos: eles só perguntam, e o post fica na custódia como registro próprio do titular.

Documento de trabalho da Iniciativa VIA; não é assessoria jurídica.
