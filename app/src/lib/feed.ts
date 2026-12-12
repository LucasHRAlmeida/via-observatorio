// Fonte única: os JSON de ../dados, montados em tempo de build pelo plugin `via-feed`
// (vite.config.ts). Com VITE_PUBLIC_ONLY=true, os registros não revisados ficam fora
// do bundle; a tela não precisa esconder nada. O exemplo didático não entra no app.
export { evidence, platforms, sources, PUBLIC_ONLY, pendingReview } from "virtual:via-feed";
