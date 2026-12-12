// Texto editorial fixo do app. Fatos sobre plataformas NÃO entram aqui: vêm só de ../dados.
// Origem: método, princípios e leituras do index.html da raiz (PR #8, 12/12/2026).
// Naturezas: os nomes vêm de fontes/registros/EXTRACAO_Observatorio-Nexo-Meta_2026-10-22.md (l. 59);
// as descrições são definição de trabalho de 12/12/2026, porque o HTML v0.2 não está no repositório.

export const KINDS = [
  { nome: "Cláusula documental", desc: "Trecho do documento da empresa, citado com data, que pode conflitar com a norma." },
  { nome: "Contraprova", desc: "O que depõe a favor da empresa. Fica à vista, como o resto." },
  { nome: "Indício condicionado", desc: "Aponta um problema só se uma condição se confirmar." },
  { nome: "Lacuna documental", desc: "O que falta: no documento da empresa ou na fonte primária que permitiria afirmar." },
  { nome: "Precedente oficial", desc: "Decisão, acordo ou nota de autoridade pública. É histórico e não equivale ao status atual." },
];

export const PRINCIPIOS = [
  { t: "Registro com prova anterior.", d: "Data e fonte antes da disputa, não depois. Sem proveniência, não entra como fato." },
  { t: "Verdade no rótulo.", d: "Fato verificado, relato e inferência têm rótulos próprios e nunca se misturam." },
  { t: "Humano no portão.", d: "Nada é publicado ou alegado sem uma pessoa nomeada que decide e assina." },
];

export const METODO = [
  { t: "Registrar antes.", d: "Data, fuso, plataforma, conta, plano e o que foi prometido." },
  { t: "Capturar a prova.", d: "Tela, texto integral da resposta, código de erro, saldo de cota." },
  { t: "Separar.", d: "Fato verificado, relato do titular e inferência, em três rótulos." },
  { t: "Custodiar.", d: "Guardar no acervo com proveniência: fonte, quem registrou, quando." },
  { t: "Decidir com nome.", d: "Uma pessoa responsável decide publicar, alegar ou arquivar." },
  { t: "Revisitar.", d: "Um delta novo não apaga o anterior. Sobrescrever é o gesto que o Observatório denuncia." },
];

export const DELTA_PASSOS = [
  "Escreva em voz própria, com data, hora e fuso: quem, quando, onde.",
  "Diga o plano contratado, o que foi prometido e o que aconteceu.",
  "Anexe a prova, ou declare sem constrangimento: sem prova anexada.",
  "Rotule: fato verificado, relato ou inferência.",
  "O canal de envio ainda será aberto. Até lá, guarde o registro com a prova; nada é publicado antes da revisão.",
];

export const DELTA_MODELO =
  "Eu, [nome], em [data, hora e fuso], no plano [plano], observei [fato]. Fonte: [prova]. Rótulo: [fato, relato ou inferência].";

export const LEITURAS = [
  { t: "OpenAI · Data Controls FAQ", url: "https://help.openai.com/en/articles/7730893-data-controls-faq" },
  { t: "Google · Gemini Apps Privacy Hub", url: "https://support.google.com/gemini/answer/13594961" },
  { t: "Anthropic · Privacy Policy", url: "https://www.anthropic.com/legal/privacy" },
  { t: "Meta · Privacy Policy", url: "https://www.facebook.com/privacy/policy" },
  { t: "WhatsApp · Privacy Policy", url: "https://www.whatsapp.com/legal/privacy-policy" },
];
