import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { readFileSync, readdirSync } from "node:fs";

const schema = JSON.parse(readFileSync("schema/via-feed.schema.json", "utf8"));
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);

let failed = false;
const err = (f, m) => { console.error(`✗ ${f}: ${m}`); failed = true; };
const seen = new Set();

for (const f of readdirSync("src/data").filter(n => n.endsWith(".json"))) {
  const d = JSON.parse(readFileSync(`src/data/${f}`, "utf8"));
  if (!validate(d)) { validate.errors.forEach(e => err(f, `${e.instancePath} ${e.message}`)); continue; }
  const pids = new Set(d.platforms.map(p => p.id));
  for (const p of d.platforms) p.links.forEach(l => !d.sources[l.source] && err(f, `link→fonte inexistente: ${l.source}`));
  for (const e of d.evidence) {
    if (seen.has(e.id)) err(f, `id duplicado: ${e.id}`);
    seen.add(e.id);
    if (!pids.has(e.platform)) err(f, `${e.id}: plataforma inexistente (${e.platform})`);
    e.refs.forEach(r => !d.sources[r] && err(f, `${e.id}: ref inexistente (${r})`));
    if (e.collectedAt === "não coletado" && e.kind !== "Lacuna documental") err(f, `${e.id}: sem coleta`);
  }
}
if (failed) process.exit(1);
console.log("✓ dados válidos");
