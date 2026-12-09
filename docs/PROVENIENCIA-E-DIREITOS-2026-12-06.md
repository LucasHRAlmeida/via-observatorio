# Proveniência, direitos autorais e licenças — PR #2 (rascunho)

**Estado: RASCUNHO, PROPOSTO.** Não é parecer jurídico. Aplica-se a `docs/DD-microsoft-brasil-2026-12-05.md` e a `observatorio/index.html`. Responsável humano (Human Gate): Dr Lucas HR Almeida.

QUEM FALA: Perplexity (orquestração), por ordem do HUMAN_GATE, 06/12/2026. Estas notas organizam o regime provável de cada classe de material. Elas não substituem a leitura das licenças de cada fonte nem consulta a advogado.

## 1. Proveniência

| Etapa | O que consta | Estado |
|---|---|---|
| Revisão original | Feita em sessão anterior, com conectores jurídicos e skills de compliance. As citações numeradas vieram sem URL | LACUNA (G-URL) |
| Transcrição para o DD | Peça depositada em 05–06/12/2026 pelo PR #2, commit `176a887`, gerada em tarefa da Perplexity (link no corpo do PR) | VERIFICADO no PR |
| Revisão automática | Codex, 06/12/2026 02:48Z, sem achados | VERIFICADO; não equivale a revisão jurídica ou de fonte |
| Revisão adversarial | Parcial, Perplexity, 06/12/2026, comentário no PR #2. Não reverificou citações | VERIFICADO; incompleta |
| Modelo, versão e sessão da revisão original | Não registrados | LACUNA (G-AUTORIA) |
| Integridade | Sem hash dos arquivos. Proposta: gravar `sha256` de `docs/DD-…md` e de `observatorio/index.html` no commit de merge | PROPOSTO |

Saída de modelo não é evidência primária. A autoria intelectual e a responsabilidade são do titular.

## 2. Regime por classe de material

| Classe | Regime provável | Regra de uso proposta |
|---|---|---|
| Leis, decretos, regulamentos, decisões judiciais e atos oficiais brasileiros (LGPD, CDC, Res. CD/ANPD 19/2024, decisão na ACP 5009507-78.2018.4.03.6100) | Não são objeto de proteção autoral (Lei 9.610/1998, art. 8º, IV) | Citar livremente, com URL oficial e data de acesso |
| Termos e documentação da Microsoft (Contrato de Serviços, Termos de Venda, licença OEM, declaração de privacidade, páginas de diagnóstico, ofertas e Copilot) | Obra de terceiro, presumivelmente protegida. Os Termos de Uso da empresa afirmam que o conteúdo dos serviços é de sua propriedade e restringem cópia e redistribuição | Apenas passagens curtas, para estudo e crítica, na medida justificada, com nome do autor e origem (Lei 9.610/1998, art. 46, III). Não copiar documentos inteiros nem espelhá-los no repositório. Capturas de tela integrais ficam em custódia privada |
| Notícias e imprensa (TRF3, 08/10/2024; matérias que embasam MS-H01) | Protegidas, quando forem obra do veículo | Mesma regra de citação; preferir a decisão judicial à notícia, como o A11 já faz |
| Normas americanas (15 U.S.C. § 45; Cal. Civ. Code § 1798.120; 18 U.S.C. § 2713) via Midpage | Status autoral do texto e do agregador não verificado aqui | Citar a fonte oficial como primária; usar o agregador só como localizador (G-MIDPAGE) |
| Levantamentos próprios (`dados/microsoft_registros_para_mesclar.json`; "IA, LGPD e Dados — Análise Crítica") | Do titular | Definir licença (ver 3) |
| Código do HTML | Inline, sem rede e sem biblioteca de terceiros no PR | Sem dependência a licenciar neste PR |
| Estatuto original (`react` e `@babel/standalone`, sem versão fixa) | Licenças não conferidas aqui | Fora deste PR; conferir ao integrar (G-DEPS) |
| Marcas (Microsoft, Windows, Copilot, Xbox, Bing, Edge, OneDrive) | De seus titulares | Uso nominativo, sem sugerir afiliação. Incluir aviso no rodapé |
| Dados pessoais e contas (Gmail, Outlook, OneDrive) | Fora do corpo público | Não transcrever conteúdo de contas; generalizar a seção 3 do DD antes de qualquer abertura |

## 3. Licença do repositório

Não verifiquei se existe arquivo `LICENSE`. Recomendação ao HUMAN_GATE: sem licença explícita, o padrão é todos os direitos reservados, o que impede reuso mesmo de peças destinadas a abrir. Proposta para decidir, por tipo: código (por exemplo MIT ou Apache-2.0) e texto (por exemplo CC BY 4.0), com exclusão expressa das passagens de terceiros citadas, que mantêm o regime da seção 2 (G-LIC).

## 4. Rodapé sugerido (HTML e DD)

> Passagens de documentos de terceiros são citadas para estudo e crítica, com indicação de autor e origem (Lei 9.610/1998, art. 46, III). Marcas pertencem aos seus titulares; não há afiliação. Leis e decisões judiciais não são objeto de proteção autoral (art. 8º, IV). Autoria e responsabilidade: Iniciativa VIA. Documento de trabalho; não é assessoria jurídica.

## 5. Lacunas novas

| Código | Lacuna | Próximo passo |
|---|---|---|
| G-AUTORIA | Modelo, versão e sessão da revisão original | Registrar na seção 1 do DD |
| G-LIC | Licença do repositório não definida | Decisão do titular |
| G-CITA | Extensão das passagens citadas não medida | Contar palavras citadas por fonte e conferir a proporcionalidade |
| G-MIDPAGE | Termos de uso do agregador e fonte oficial equivalente | Trocar para a fonte oficial |
| G-DEPS | Licenças de `react` e `@babel/standalone` no estatuto | Conferir ao integrar |

## 6. Fontes desta nota (consultadas em 06/12/2026)

- Lei 9.610/1998, arts. 8º e 46: https://www.planalto.gov.br/ccivil_03/leis/l9610.htm
- Microsoft Terms of Use: https://www.microsoft.com/en-us/legal/terms-of-use
- Microsoft Services Agreement: https://www.microsoft.com/en/servicesagreement/

Limite: li trechos retornados por busca, não as páginas integrais. Os termos da empresa mudam sem aviso; reconferir antes de qualquer publicação.
