// Worker independente do Observatório VIA.
// Não alterar nem reutilizar o Worker no-corte (experimentox.iniciativa-via.com).
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
