// Prova de que nada não revisado vai ao público. Uso:
//   node scripts/check-bundle.mjs           -> confere o módulo gerado para o modo público
//   node scripts/check-bundle.mjs dist      -> confere também os arquivos de um build já feito
// Procura, no texto gerado, o id, o título e a citação de cada evidência não revisada
// e as fontes citadas só por elas. Qualquer achado encerra com erro.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { resolve, join } from "node:path";
import { buildFeed, feedModule, EXEMPLO } from "./build-feed.mjs";

const here = resolve(import.meta.dirname, "..");
const dados = resolve(here, "../dados");

const raw = readdirSync(dados).filter(f => f.endsWith(".json") && f !== EXEMPLO)
  .map(f => JSON.parse(readFileSync(resolve(dados, f), "utf8")));
const all = raw.flatMap(f => f.evidence ?? []);
const unreviewed = all.filter(e => e.reviewed !== true);
const reviewed = all.filter(e => e.reviewed === true);
const reviewedRefs = new Set(reviewed.flatMap(e => e.refs ?? []));
const secretSources = Object.assign({}, ...raw.map(f => f.sources ?? {}));
const needles = [
  ...unreviewed.flatMap(e => [e.id, e.title, e.quote].filter(Boolean).map(s => String(s).slice(0, 60))),
  ...Object.entries(secretSources).filter(([k]) => !reviewedRefs.has(k)).map(([, s]) => s.url).filter(Boolean),
  ...raw.map(f => f._nota).filter(Boolean).map(s => String(s).slice(0, 60)),
];

function scan(label, text) {
  const hits = needles.filter(n => text.includes(n) || text.includes(JSON.stringify(n).slice(1, -1)));
  const kept = reviewed.filter(e => !text.includes(e.id)).map(e => e.id);
  console.log(`${label}: ${hits.length} trecho(s) não revisado(s) encontrado(s); ${reviewed.length - kept.length}/${reviewed.length} revisada(s) presentes`);
  for (const h of hits) console.log("  VAZOU:", h);
  for (const k of kept) console.log("  FALTA revisada:", k);
  return hits.length === 0 && kept.length === 0;
}

console.log(`dados: ${all.length} evidência(s), ${reviewed.length} revisada(s), ${unreviewed.length} não revisada(s); ${needles.length} trecho(s) procurados`);
let ok = scan("módulo público", feedModule(buildFeed(dados, true).feed));
const priv = feedModule(buildFeed(dados, false).feed);
console.log(`controle (modo privado): ${needles.filter(n => priv.includes(n) || priv.includes(JSON.stringify(n).slice(1, -1))).length} trecho(s) encontrados (esperado: todos, menos a \`_nota\` interna, que nunca é exportada)`);

const distArg = process.argv[2];
if (distArg) {
  const dist = resolve(here, distArg);
  const walk = d => readdirSync(d).flatMap(f => statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]);
  const text = walk(dist).map(f => readFileSync(f, "utf8")).join("\n");
  ok = scan(`build em ${distArg}`, text) && ok;
}
process.exit(ok ? 0 : 1);
