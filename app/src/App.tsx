import { useMemo, useState } from "react";
import { evidence, platforms, sources, PUBLIC_ONLY, pendingReview } from "./lib/feed";
import { KINDS, METODO, PRINCIPIOS, DELTA_PASSOS, DELTA_MODELO } from "./lib/conteudo";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const fmt = (iso: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
  return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
};
const slug = (k: string) => norm(k).replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");
const kindClass = (k: string) => "k-" + slug(k);
const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;
const Seta = ({ c = "→" }: { c?: string }) => <span aria-hidden="true">{"\u00a0" + c}</span>;

// Mosaico de pedras: só decoração, como no mockup do Hub. 1 = pedra ciano.
const PEDRAS = [0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 0];
const ARCO_TOPO = [1, 1, 0, 1, 0, 1, 0, 0, 0];

export default function App() {
  const [kind, setKind] = useState("todos");
  const [platform, setPlatform] = useState("todas");
  const [query, setQuery] = useState("");

  const kinds = useMemo(() => Array.from(new Set(evidence.map((e) => e.kind as string))).sort(), []);
  const q = norm(query.trim());

  const rows = useMemo(
    () =>
      evidence.filter((e) => {
        if (kind !== "todos" && e.kind !== kind) return false;
        if (platform !== "todas" && e.platform !== platform) return false;
        if (!q) return true;
        return norm([e.id, e.title, e.domain, e.quote, e.reason, e.norm, e.limit, e.next].join(" ")).includes(q);
      }),
    [kind, platform, q]
  );

  const total = evidence.length;
  const reviewed = evidence.filter((e) => e.reviewed).length;
  const nFontes = Object.keys(sources).length;
  const porTipo = useMemo(() => {
    const m = new Map<string, number>();
    for (const e of evidence) m.set(e.kind, (m.get(e.kind) ?? 0) + 1);
    return m;
  }, []);
  const porPlataforma = (id: string) => evidence.filter((e) => e.platform === id).length;
  const ultimaRevisao = evidence.map((e) => e.reviewedAt as string | undefined).filter(Boolean).sort().pop();
  const visiblePlatforms = platforms.filter((p) => platform === "todas" || p.id === platform);
  const filtering = kind !== "todos" || platform !== "todas" || q !== "";
  const clear = () => { setKind("todos"); setPlatform("todas"); setQuery(""); };
  const irParaRegistros = () => document.getElementById("registros")?.focus();
  const filtrarTipo = (k: string) => { setKind(k); irParaRegistros(); };
  const filtrarPlataforma = (id: string) => { setPlatform(id); irParaRegistros(); };
  const universo = total + (PUBLIC_ONLY ? pendingReview : 0);
  // Leituras de referência: toda fonte citada nos registros, com link para a
  // URL oficial, agrupada pela primeira plataforma que a cita (sem repetir).
  const leiturasPorPlataforma = useMemo(() => {
    const nomePlataforma = new Map(platforms.map((p) => [p.id, p.name]));
    const vistas = new Set<string>();
    const grupos = new Map<string, { title: string; url: string }[]>();
    for (const e of evidence) {
      for (const r of e.refs ?? []) {
        if (vistas.has(r) || !sources[r]?.url) continue;
        vistas.add(r);
        const grupo = nomePlataforma.get(e.platform) ?? e.platform;
        grupos.set(grupo, [...(grupos.get(grupo) ?? []), sources[r]]);
      }
    }
    return Array.from(grupos.entries()).sort(([a], [b]) => a.localeCompare(b, "pt-BR"));
  }, []);

  return (
    <>
      <a className="skip" href="#registros">Ir para os registros</a>

      <header className="topo">
        <a className="marca" href="#inicio" aria-label="Observatório VIA, início">
          <span className="marca-selo" aria-hidden="true">V</span>
          <span><b>Iniciativa VIA</b><small>Observatório</small></span>
        </a>
        <nav aria-label="Principal">
          <a href="#destaques">Tese</a>
          <a href="#sobre">Sobre</a>
          <a href="#metodo">Método</a>
          <a href="#plataformas">Plataformas</a>
          <a href="#registros">Registros</a>
          <a href="#delta">Participar</a>
        </nav>
        <a className="hub" href="https://iniciativa-via.com/via-hub/">VIA Hub<Seta c="↗" /></a>
      </header>

      <main id="inicio">
        <section className="heroi" aria-labelledby="titulo">
          <div className="heroi-in">
            <div className="heroi-tese">
              <p className="eyebrow">Observatório de privacidade e soberania informacional</p>
              <h1 id="titulo">
                Usar é ser destilado.{" "}
                <em>A assimetria entre plataforma e usuário pode ser medida.</em>
              </h1>
              <p className="rotulo-tese"><span className="tag inf">Tese VIA · inferência</span> O acervo reúne registros datados para testá-la; nenhum deles mede ainda custo de saída ou retorno.</p>
            </div>
            <div className="heroi-apoio">
              <p>Cada registro traz data, fonte e rótulo. Fato fica separado de inferência, e nada é publicado sem uma pessoa responsável pela decisão.</p>
              <span className="fio" aria-hidden="true" />
              <div className="acoes">
                <a className="btn claro" href="#registros">Ver os registros</a>
                <a className="btn contorno" href="#metodo">Ver o método</a>
              </div>
              <a className="ouro" href="#delta">Registrar uma mudança com prova anterior<Seta /></a>
            </div>
          </div>
          <div className="pedras" aria-hidden="true">
            {PEDRAS.map((n, i) => <span key={i} className={n ? "pedra n" : "pedra"} />)}
          </div>
        </section>

        <section id="destaques" className="painel-destaques" aria-labelledby="h-destaques">
          <div className="painel">
            <p className="kicker">Em destaque</p>
            <h2 id="h-destaques" className="titulo-painel">O que o Observatório registra agora</h2>

            <div className="grade">
              <div className="pilha">
                <article className="card largo">
                  <span className="seta" aria-hidden="true">↗</span>
                  <div className="largo-texto">
                    <small className="num">01 · Tese</small>
                    <div className="chips">
                      <span className="chip ciano">Observatório VIA</span>
                      <span className="chip ambar">Inferência rotulada</span>
                    </div>
                    <h3 className="serif">Destilação por uso</h3>
                    <p className="corpo">Cada interação ensina o sistema sobre o titular, mesmo quando o titular diz não. Se o uso destila valor para a plataforma e o opt-out não devolve custódia, prova nem retorno, a questão deixa de ser retórica: é uma assimetria a medir, em custo de saída, em retorno e em desenho.</p>
                    <p className="miudo">As políticas citadas dizem o que as plataformas declaram. Não são verificação do comportamento interno.</p>
                    <div className="acoes">
                      <a className="btn claro" href="#registros">{total > 0 ? "Ler as evidências" : "Ver o estado do acervo"}</a>
                      <a className="btn contorno" href="#leituras">Fontes primárias</a>
                    </div>
                  </div>
                  <div className="arco" aria-hidden="true">
                    {ARCO_TOPO.map((n, i) => <span key={i} className={n ? "t n" : "t"} />)}
                    <span className="porta" />
                    {[0, 0, 0].map((_, i) => <span key={"b" + i} className="t" />)}
                  </div>
                </article>
              </div>

              <article className="card">
                <small className="num">02 · Acervo</small>
                <span className="chip suave">{PUBLIC_ONLY ? "Versão pública" : "Versão de trabalho"}</span>
                <h3>Números calculados dos dados</h3>
                <dl className="stats" aria-label="Números do acervo, calculados a partir dos dados carregados">
                  <div><dt>Registros</dt><dd>{total}</dd></div>
                  {PUBLIC_ONLY
                    ? <div><dt>Aguardam revisão</dt><dd>{pendingReview}</dd></div>
                    : <div><dt>Revisados</dt><dd>{reviewed}</dd></div>}
                  <div><dt>Plataformas</dt><dd>{platforms.length}</dd></div>
                  <div><dt>Fontes</dt><dd>{nFontes}</dd></div>
                </dl>
                {PUBLIC_ONLY && pendingReview > 0 && (
                  <p className="aviso" role="note">{pendingReview === 1 ? "1 registro aguarda revisão e não entra" : `${pendingReview} registros aguardam revisão e não entram`} nesta versão.</p>
                )}
                <a className="link-forte" href="#registros">Abrir os registros<Seta /></a>
              </article>

              <article className="card">
                <small className="num">03 · Rótulos</small>
                <span className="chip suave">Verdade no rótulo</span>
                <h3>Cinco naturezas de evidência</h3>
                <ul className="legenda">
                  {KINDS.map((k) => {
                    const n = porTipo.get(k.nome) ?? 0;
                    return (
                      <li key={k.nome}>
                        <button type="button" className={"tipo " + kindClass(k.nome)} onClick={() => filtrarTipo(k.nome)} disabled={!n}
                          aria-describedby={"d-" + slug(k.nome)}>
                          <span className="ponto" aria-hidden="true" />{k.nome}<b><span className="sr">, </span>{n}<span className="sr"> {n === 1 ? "registro" : "registros"}</span></b>
                        </button>
                        <small id={"d-" + slug(k.nome)}>{k.desc}</small>
                      </li>
                    );
                  })}
                </ul>
              </article>

              <article className="card">
                <small className="num">04 · Portão humano</small>
                <span className="chip verde">Revisão humana</span>
                <h3>Revisão antes, decisão humana depois</h3>
                <p className="corpo">Cada registro revisado diz quem revisou, quando e com que base. Publicar é decisão de uma pessoa responsável.</p>
                <p className="corpo">{PUBLIC_ONLY
                  ? "Registro sem revisão fica fora desta versão: o filtro é feito no build, e ele não chega ao navegador de quem visita."
                  : "Nesta versão de trabalho, registros sem revisão aparecem marcados como não revisados."}</p>
                <div className="medidor" role="img" aria-label={`${reviewed} de ${universo} registros revisados`}>
                  <span style={{ width: `${universo ? (reviewed / universo) * 100 : 0}%` }} />
                </div>
                <p className="medidor-legenda">{reviewed} de {plural(universo, "registro revisado", "registros revisados")}{ultimaRevisao ? <> · última revisão em <time dateTime={ultimaRevisao}>{fmt(ultimaRevisao)}</time></> : null}</p>
                <a className="link-forte" href="#metodo">Ver o método<Seta /></a>
              </article>

              <article className="card azulado">
                <small className="num">05 · Participar</small>
                <span className="chip branco">Aberto a quem observa</span>
                <h3>Registrar uma mudança</h3>
                <p className="corpo">Chamamos de delta uma mudança observada. Mudou uma tela, uma cota, uma política? Registre em voz própria, com data, fuso, plano e prova. Sem prova, diga que não há prova.</p>
                <p className="modelo">{DELTA_MODELO}</p>
                <a className="link-forte" href="#delta">Como registrar<Seta /></a>
              </article>
            </div>
          </div>
        </section>

        <section id="sobre" className="secao sobre" aria-labelledby="h-sobre">
          <div className="secao-in">
            <p className="kicker">Sobre o Observatório</p>
            <h2 id="h-sobre" className="serif sobre-titulo">Observar antes de alegar.</h2>
            <p className="sobre-lede">O Observatório VIA registra, com data e fonte, o que as plataformas declaram, o que autoridades decidiram e onde falta documento. Não mede intenção: mede assimetria, em prova que qualquer pessoa pode conferir.</p>
            <div className="grade sobre-grade">
              <article className="card"><small className="num">O que é</small><h3 className="serif">Um acervo, não um veredito</h3><p className="corpo">Registros datados sobre privacidade e soberania informacional, plataforma por plataforma. Cada registro traz fonte, limite e contraponto quando existe.</p></article>
              <article className="card"><small className="num">Método</small><h3 className="serif">Fonte primária primeiro</h3><p className="corpo">Política, decisão e documento oficial antes de imprensa. Relato não vira precedente, e lacuna declarada não vira afirmação.</p><a className="link-forte" href="#metodo">Ver o método<Seta /></a></article>
              <article className="card"><small className="num">Rótulos</small><h3 className="serif">Verdade no rótulo</h3><p className="corpo">Cláusula documental, precedente oficial, indício condicionado, lacuna documental e contraprova. Fato, relato e inferência nunca se misturam.</p></article>
              <article className="card"><small className="num">Limites</small><h3 className="serif">O que isto não prova</h3><p className="corpo">Política citada é o que a empresa declara, não comportamento interno verificado. Documento de trabalho; não é assessoria jurídica nem acusação de ilícito sem decisão.</p></article>
              <article className="card azulado"><small className="num">Quem assina</small><h3 className="serif">Humano no portão</h3><p className="corpo">Autoria da Iniciativa VIA, responsabilidade editorial do Dr Lucas HR Almeida. Nada é publicado sem decisão humana nomeada.</p><a className="link-forte" href="https://iniciativa-via.com/via-hub/">VIA Hub<Seta c="↗" /></a></article>
            </div>
          </div>
        </section>

        <section id="metodo" className="faixa" aria-labelledby="h-metodo">
          <div className="faixa-in">
            <div className="faixa-titulo">
              <p className="kicker">Tese e método</p>
              <h2 id="h-metodo" className="serif">A fonte não é a ferramenta.</h2>
              <p className="apoio">Observar antes de alegar. O método vale para quem registra e para quem lê.</p>
            </div>
            <div className="principios">
              {PRINCIPIOS.map((p) => (
                <div key={p.t}><h3>{p.t}</h3><p>{p.d}</p></div>
              ))}
            </div>
          </div>
          <ol className="passos">
            {METODO.map((m, i) => (
              <li key={m.t}><span className="passo-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><b>{m.t}</b> {m.d}</li>
            ))}
          </ol>
        </section>

        <section id="plataformas" className="secao" aria-labelledby="h-plataformas">
          <div className="secao-in">
            <p className="kicker">Plataformas observadas</p>
            <h2 id="h-plataformas">{PUBLIC_ONLY ? "Plataformas com evidência revisada" : "Plataformas no acervo"}</h2>
            {platforms.length === 0 ? (
              <p className="vazio-grande">Nenhuma plataforma tem evidência revisada ainda. As análises seguem no acervo privado até a revisão.</p>
            ) : (
              <ul className="lista-plataformas">
                {platforms.map((p) => (
                  <li key={p.id}>
                    <button type="button" onClick={() => filtrarPlataforma(p.id)}>
                      <b>{p.name}</b>
                      <small>{p.group} · {p.status} · {plural(porPlataforma(p.id), "registro", "registros")}</small>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section id="registros" className="secao registros" aria-labelledby="h-registros" tabIndex={-1}>
          <div className="secao-in">
            <p className="kicker">Acervo</p>
            <h2 id="h-registros">Registros</h2>

            {total === 0 ? (
              <p className="vazio-grande">Ainda não há registro revisado nesta versão. O acervo cresce à medida que cada evidência passa pela revisão.</p>
            ) : (
              <>
                <form className="filtros" role="search" aria-label="Filtrar registros" onSubmit={(e) => e.preventDefault()}>
                  <label>
                    <span>Buscar</span>
                    <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="título, norma, fonte…" />
                  </label>
                  <label>
                    <span>Tipo</span>
                    <select value={kind} onChange={(e) => setKind(e.target.value)}>
                      <option value="todos">todos</option>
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
                <p className="contagem" role="status" aria-live="polite">Exibindo {rows.length} de {plural(total, "registro", "registros")}.</p>
              </>
            )}

            {visiblePlatforms.map((p) => {
              const ev = rows.filter((e) => e.platform === p.id);
              if (ev.length === 0) return null;
              return (
                <section key={p.id} className="bloco-plataforma" aria-labelledby={`h-${p.id}`}>
                  <header>
                    <h3 id={`h-${p.id}`}>{p.name}</h3>
                    <span className="chip suave">{p.status}</span>
                  </header>
                  <p className="escopo">{p.scope}</p>
                  {p.note && <p className="nota">{p.note}</p>}
                  {p.links?.length > 0 && (
                    <p className="links-plataforma">
                      {p.links.map((l: { label: string; url: string }) => <a key={l.url} href={l.url} rel="noopener noreferrer">{l.label}<Seta c="↗" /></a>)}
                    </p>
                  )}
                  <div className="evidencias">
                    {ev.map((e) => (
                      <article key={e.id} className="evidencia" aria-labelledby={`t-${e.id}`}>
                        <div className="ev-topo">
                          <span className={"tipo-tag " + kindClass(e.kind)}><span className="ponto" aria-hidden="true" />{e.kind}</span>
                          <span className="id">{e.id}</span>
                          {!e.reviewed && <mark>não revisado</mark>}
                        </div>
                        <h4 id={`t-${e.id}`}>{e.title}</h4>
                        <p className="meta">
                          {e.domain && <span>{e.domain}</span>}
                          {e.norm && <span>{e.norm}</span>}
                          <span>{e.collectedAt === "não coletado" ? "não coletado" : <>coletado em <time dateTime={e.collectedAt}>{fmt(e.collectedAt)}</time></>}</span>
                        </p>
                        <blockquote className="quote">{e.quote}</blockquote>
                        {e.reason && <p><b>Por que importa.</b> {e.reason}</p>}
                        <p><b>Limite.</b> {e.limit}</p>
                        <p><b>Próximo passo.</b> {e.next}</p>
                        {e.counter && <p><b>Contraponto.</b> {e.counter}</p>}
                        {e.reviewed && e.reviewedBy && (
                          <p className="rev"><span aria-hidden="true">✓ </span><b>Revisão{e.reviewedAt ? <> de <time dateTime={e.reviewedAt}>{fmt(e.reviewedAt)}</time></> : null}:</b> {e.reviewedBy}</p>
                        )}
                        {e.refs?.length > 0 && (
                          <ul className="refs" aria-label="Fontes deste registro">
                            {e.refs.map((r: string) => (
                              <li key={r}>
                                {sources[r]
                                  ? <a href={sources[r].url} rel="noopener noreferrer">{sources[r].title}</a>
                                  : <span>fonte a confirmar: {r}</span>}
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </section>

        <div className="secao delta">
          <div className="secao-in duas">
            <section id="delta" className="card delta-card" aria-labelledby="h-delta">
              <p className="kicker">Participar</p>
              <h2 id="h-delta" className="serif">Como registrar uma mudança</h2>
              <ol>
                {DELTA_PASSOS.map((d) => <li key={d}>{d}</li>)}
              </ol>
              <p className="modelo-rotulo">Modelo</p>
              <p className="modelo">{DELTA_MODELO}</p>
            </section>
            <section id="leituras" className="card navy" aria-labelledby="h-leituras">
              <p className="kicker claro">Leituras de referência</p>
              <h2 id="h-leituras">O que as plataformas declaram</h2>
              <p>Todas as {nFontes} fontes citadas nos registros, com link para a URL oficial de cada uma. É o que a fonte declara, não comportamento verificado por dentro.</p>
              {leiturasPorPlataforma.map(([grupo, fontes]) => (
                <div key={grupo} className="leituras-grupo">
                  <h3>{grupo}</h3>
                  <ul>
                    {fontes.map((f) => <li key={f.url + f.title}><a href={f.url} rel="noopener noreferrer">{f.title}<Seta c="↗" /></a></li>)}
                  </ul>
                </div>
              ))}
              <p className="miudo"><span className="tag inf">Inferência VIA</span> Em todas, opt-out parcial não equivale a custódia devolvida, custo de saída zerado ou retorno ao titular.</p>
            </section>
          </div>
        </div>
      </main>

      <footer className="rodape">
        <div className="rodape-in">
          <div>
            <h2>Observatório VIA</h2>
            <p>Uma frente da Iniciativa VIA sobre a assimetria entre plataformas e usuários. Documento de trabalho; não é assessoria jurídica.</p>
            <a href="https://iniciativa-via.com/via-hub/">Voltar ao VIA Hub<Seta /></a>
          </div>
          <div>
            <h2>Uso das fontes</h2>
            <p>Passagens de documentos de terceiros são citadas para estudo e crítica, com indicação de autor e origem (Lei 9.610/1998, art. 46, III). Leis e decisões judiciais não são objeto de proteção autoral (art. 8º, IV). Marcas pertencem aos seus titulares; não há afiliação.</p>
          </div>
          <div>
            <h2>Responsabilidade</h2>
            <p>Autoria: Iniciativa VIA. Responsável editorial: Dr Lucas HR Almeida. Publicação somente por decisão humana nomeada.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
