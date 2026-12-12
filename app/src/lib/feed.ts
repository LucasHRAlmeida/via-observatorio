// Fonte única: os JSON de ../dados. O exemplo didático valida o schema, mas não entra no app.
const modules = import.meta.glob(["../../../dados/*.json", "!../../../dados/via_feed_exemplo.json"], { eager: true, import: "default" });
export const feeds = Object.values(modules) as any[];
export const PUBLIC_ONLY = import.meta.env.VITE_PUBLIC_ONLY === "true";

const allEvidence = feeds.flatMap(f => f.evidence);
export const evidence = allEvidence.filter(e => !PUBLIC_ONLY || e.reviewed);
export const pendingReview = allEvidence.filter(e => !e.reviewed).length;
export const platforms = feeds.flatMap(f => f.platforms);
export const sources = Object.assign({}, ...feeds.map(f => f.sources));
