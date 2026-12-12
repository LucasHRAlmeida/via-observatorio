const modules = import.meta.glob("../data/*.json", { eager: true, import: "default" });
export const feeds = Object.values(modules) as any[];
export const PUBLIC_ONLY = import.meta.env.VITE_PUBLIC_ONLY === "true";

export const evidence = feeds.flatMap(f => f.evidence)
  .filter(e => !PUBLIC_ONLY || e.reviewed);
export const platforms = feeds.flatMap(f => f.platforms);
export const sources = Object.assign({}, ...feeds.map(f => f.sources));
