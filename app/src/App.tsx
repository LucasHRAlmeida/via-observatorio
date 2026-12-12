import { useMemo, useState } from "react";
import { evidence, platforms, sources, PUBLIC_ONLY, pendingReview } from "./lib/feed";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function App() {
  const [kind, setKind] = useState("todos");
  const [platform, setPlatform] = useState("todas");
  const [query, setQuery] = useState("");

  const kinds = useMemo(() => ["todos", ...Array.from(new Set(evidence.map((e) => e.kind as string)))], []);
  const q = norm(query.trim());

  const rows = useMemo(
    () =>
      evidence.filter((e) => {
        if (kind !== "todos" && e.kind !== kind) return false;
        if (platform !== "todas" && e.platform !== platform) return false;
        if (!q) return true;
        return norm([e.id, e.title, e.domain, e.quote, e.norm, e.limit, e.next].join(" ")).includes(q);
      }),
    [kind, platform, q]
  );

  const reviewed = evidence.filter((e) => e.reviewed).length;
  const visiblePlatforms = platforms.filter((p) => platform === "todas" || p.id === platform);
  const filtering = kind !== "todos" || platform !== "todas" || q !== "";
  const clear = () => { setKind("todos"); setPlatform("todas"); setQuery(""); };

  return (
    <>
      <a className="skip" href="#registros">Ir para os registros</a>
      <main>
        <header className="hero">
          <a className="voltar" href="https://iniciativa-via.com/via-hub/">← Voltar ao VIA Hub</a>
          <p className="eyebrow">Iniciativa VIA · Observatório</p>
          <h1>VIA Observatório</h1>
          <p className="lede">Lente sobre a assimetria entre plataformas e usuários. Cada registro traz data, fonte e rótulo.</p>

          <dl className="stats" aria-label="Números do acervo, calculados a partir dos dados carregados">
            <div><dt>Plataformas</dt><dd>{platforms.length}</dd></div>
            <div><dt>Registros</dt><dd>{evidence.length}</dd></div>
            <div><dt>Revisados</dt><dd>{reviewed}</dd></div>
            <div><dt>Fontes</dt><dd>{Object.keys(sources).length}</dd></div>
          </dl>

          {PUBLIC_ONLY && pendingReview > 0 && (
            <p className="aviso" role="note">
              {evidence.length === 0 ? "Nenhuma evidência revisada ainda." : `${evidence.length} evidência(s) revisada(s).`}{" "}
              {pendingReview} registro(s) aguardam revisão do responsável e não aparecem nesta versão pública.
            </p>
          )}
        </header>

        <form className="filtros" role="search" aria-label="Filtrar registros" onSubmit={(e) => e.preventDefault()}>
          <label>
            <span>Buscar</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="título, domínio, norma…" />
          </label>
          <label>
            <span>Tipo</span>
            <select value={kind} onChange={(e) => setKind(e.target.value)}>
              {kinds.map((k) => <option key={k}>{k}</option>)}
            </select>
          </label>
          <label>
            <span>Plataforma</span>
            <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
              <option value="todas">todas</option>
              {platforms.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </label>
          {filtering && <button type="button" className="limpar" onClick={clear}>Limpar filtros</button>}
        </form>

        <p className="contagem" role="status" aria-live="polite">
          {rows.length} de {evidence.length} registro(s) exibido(s).
        </p>

        <div id="registros">
          {visiblePlatforms.map((p) => {
            const ev = rows.filter((e) => e.platform === p.id);
            if (filtering && ev.length === 0) return null;
            return (
              <section key={p.id} aria-labelledby={`h-${p.id}`}>
                <h2 id={`h-${p.id}`}>{p.name} <small className="status">[{p.status}]</small></h2>
                <p className="escopo">{p.scope}</p>
                {p.note && <p className="nota">{p.note}</p>}
                {ev.length === 0 && <p className="vazio">Nenhum registro para esta plataforma{PUBLIC_ONLY ? " na versão pública" : ""}.</p>}
                {ev.map((e) => (
                  <article key={e.id}>
                    <h3>
                      <span className="id">{e.id}</span> {e.title}{" "}
                      {!e.reviewed && <mark>não revisado</mark>}
                    </h3>
                    <p className="meta">
                      <b>{e.kind}</b>
                      {e.domain ? <> · {e.domain}</> : null}
                      {e.norm ? <> · {e.norm}</> : null}
                      {" · "}
                      {e.collectedAt === "não coletado" ? "não coletado" : <>coletado em <time dateTime={e.collectedAt}>{e.collectedAt}</time></>}
                    </p>
                    <p className="quote">{e.quote}</p>
                    <p><i>Limite:</i> {e.limit}</p>
                    <p><i>Próximo passo:</i> {e.next}</p>
                    {e.reviewed && e.reviewedBy && (
                      <p className="rev">Revisado por {e.reviewedBy}{e.reviewedAt ? <> em <time dateTime={e.reviewedAt}>{e.reviewedAt}</time></> : null}.</p>
                    )}
                    <ul className="refs">
                      {e.refs.map((r: string) => (
                        <li key={r}>
                          {sources[r]
                            ? <a href={sources[r].url} rel="noopener noreferrer">{sources[r].title}</a>
                            : <span>fonte a confirmar: {r}</span>}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </section>
            );
          })}
        </div>

        <footer>
          <p>Passagens de documentos de terceiros são citadas para estudo e crítica, com indicação de autor e origem (Lei 9.610/1998, art. 46, III). Marcas pertencem aos seus titulares; não há afiliação. Leis e decisões judiciais não são objeto de proteção autoral (art. 8º, IV). Autoria e responsabilidade: Iniciativa VIA. Documento de trabalho; não é assessoria jurídica.</p>
        </footer>
      </main>
    </>
  );
}
