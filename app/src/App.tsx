import { useMemo, useState } from "react";
import { evidence, platforms, sources, PUBLIC_ONLY, pendingReview } from "./lib/feed";

export default function App() {
  const [kind, setKind] = useState("todos");
  const kinds = useMemo(() => ["todos", ...new Set(evidence.map(e => e.kind))], []);
  const rows = evidence.filter(e => kind === "todos" || e.kind === kind);

  return (
    <main>
      <header>
        <a className="voltar" href="https://iniciativa-via.com/via-hub/">← Voltar ao VIA Hub</a>
        <h1>VIA Observatório</h1>
        <p className="lede">Lente sobre a assimetria entre plataformas e usuários. Cada registro traz data, fonte e rótulo.</p>
        {PUBLIC_ONLY && pendingReview > 0 && (
          <p className="aviso">{evidence.length === 0 ? "Nenhuma evidência revisada ainda." : `${evidence.length} evidência(s) revisada(s).`} {pendingReview} registro(s) aguardam revisão do responsável e não aparecem nesta versão pública.</p>
        )}
      </header>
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
      <footer>
        <p>Passagens de documentos de terceiros são citadas para estudo e crítica, com indicação de autor e origem (Lei 9.610/1998, art. 46, III). Marcas pertencem aos seus titulares; não há afiliação. Leis e decisões judiciais não são objeto de proteção autoral (art. 8º, IV). Autoria e responsabilidade: Iniciativa VIA. Documento de trabalho; não é assessoria jurídica.</p>
      </footer>
    </main>
  );
}
