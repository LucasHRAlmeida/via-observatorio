// Monta o feed do app em tempo de build, a partir de ../dados/*.json.
// Com publicOnly, o que não foi revisado nem chega ao bundle: evidências sem
// `reviewed: true`, as fontes que só elas citam, as plataformas sem evidência
// revisada e campos internos dos arquivos (como `_nota`).
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

export const EXEMPLO = "via_feed_exemplo.json";

export function buildFeed(dadosDir, publicOnly) {
  const files = readdirSync(dadosDir).filter(f => f.endsWith(".json") && f !== EXEMPLO).sort();
  const feeds = files.map(f => JSON.parse(readFileSync(resolve(dadosDir, f), "utf8")));

  const allEvidence = feeds.flatMap(f => f.evidence ?? []);
  const evidence = allEvidence.filter(e => !publicOnly || e.reviewed === true);
  const pendingReview = allEvidence.filter(e => e.reviewed !== true).length;

  const allSources = Object.assign({}, ...feeds.map(f => f.sources ?? {}));
  const usedRefs = new Set(evidence.flatMap(e => e.refs ?? []));
  const sources = publicOnly
    ? Object.fromEntries(Object.entries(allSources).filter(([k]) => usedRefs.has(k)))
    : allSources;

  const allPlatforms = feeds.flatMap(f => f.platforms ?? []);
  const usedPlatforms = new Set(evidence.map(e => e.platform));
  const platforms = publicOnly ? allPlatforms.filter(p => usedPlatforms.has(p.id)) : allPlatforms;

  return { files, feed: { PUBLIC_ONLY: publicOnly, evidence, pendingReview, platforms, sources } };
}

export function feedModule(feed) {
  return Object.entries(feed).map(([k, v]) => `export const ${k} = ${JSON.stringify(v)};`).join("\n");
}
