import { useMemo, useState } from "react";
import { evidence, platforms, sources } from "./lib/feed";

export default function App() {
  const [kind, setKind] = useState("todos");
  const kinds = useMemo(() => ["todos", ...new Set(evidence.map(e => e.kind))], []);
  const rows = evidence.filter(e => kind === "todos" || e.kind === kind);

  return (
    <main>
      <h1>VIA Observatório</h1>
      <select value={kind} onChange={e => setKind(e.target.value)}>
        {kinds.map(k => <option key={k}>{k}</option>)}
      </select>
      {platforms.map(p => {
        const ev = rows.filter(e => e.platform === p.id);
        return (
          <section key={p.id}>
            <h2>{p.name} <small>[{p.status}]</small></h2>
            <p>{p.scope}</p>
            {ev.map(e => (
              <article key={e.id}>
                <h3>{e.id} · {e.title} {!e.reviewed && <mark>não revisado</mark>}</h3>
                <p><b>{e.kind}</b> · {e.norm}</p>
                <p>{e.quote}</p>
                <p><i>Limite:</i> {e.limit}</p>
                <p><i>Próximo passo:</i> {e.next}</p>
                <ul>{e.refs.map((r: string) => (
                  <li key={r}><a href={sources[r].url} rel="noopener noreferrer">{sources[r].title}</a></li>
                ))}</ul>
              </article>
            ))}
          </section>
        );
      })}
    </main>
  );
}
