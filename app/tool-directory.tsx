"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, CheckCircle, MagnifyingGlass, PuzzlePiece, Sparkle, SquaresFour, Star, X } from "@phosphor-icons/react";
import { catalog, workAreas } from "./data";

type View = "Todas" | "Nuevas" | "Recomendadas" | "Plugins WordPress";

export function ToolDirectory() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("Todas");
  const [view, setView] = useState<View>("Todas");
  const areas = ["Todas", ...Object.keys(workAreas)];

  const visibleTools = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("es");
    return catalog
      .filter((tool) => {
        const isWordPressPlugin = tool.category === "WordPress" && tool.type === "Plugin";
        return view === "Plugins WordPress" ? isWordPressPlugin : !isWordPressPlugin;
      })
      .filter((tool) => area === "Todas" || workAreas[area]?.includes(tool.category))
      .filter((tool) => view === "Todas" || view === "Plugins WordPress" || (view === "Nuevas" ? tool.isNew : tool.recommended))
      .filter((tool) => !normalized || [tool.name, tool.use, tool.type, tool.category, tool.alternativeTo ?? ""].some((value) => value.toLocaleLowerCase("es").includes(normalized)))
      .sort((a, b) => Number(Boolean(b.recommended)) - Number(Boolean(a.recommended)) || Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || b.rating! - a.rating!);
  }, [area, query, view]);

  const clearFilters = () => { setQuery(""); setArea("Todas"); setView("Todas"); };
  const newCount = catalog.filter((tool) => tool.isNew).length;
  const recommendedCount = catalog.filter((tool) => tool.recommended).length;
  const pluginCount = catalog.filter((tool) => tool.category === "WordPress" && tool.type === "Plugin").length;

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Ir al inicio"><span className="brand-mark"><SquaresFour weight="fill" /></span>toolstack</a>
        <span className="local-badge"><span />Radar local · ago 2026</span>
      </header>
      <section className="hero radar-hero" id="inicio">
        <div className="eyebrow"><Sparkle weight="fill" /> RADAR DE HERRAMIENTAS</div>
        <h1>Tu stack, siempre<br /><em>un paso adelante.</em></h1>
        <p>Compara lo que ya usas con alternativas actuales. Descubre qué vale la pena probar y cuál recomendamos para cada trabajo.</p>
        <div className="metrics" aria-label="Resumen del radar"><div><strong>{catalog.length}</strong><span>Evaluadas</span></div><div><strong>+{newCount}</strong><span>Nuevas</span></div><div><strong>{recommendedCount}</strong><span>Recomendadas</span></div></div>
      </section>
      <section className="purpose-strip" aria-label="Cómo leer el radar">
        <div><span className="legend new-legend">NUEVO</span><p>Alternativa encontrada en esta revisión.</p></div>
        <div><span className="legend recommended-legend"><CheckCircle weight="fill" /> RECOMENDADO</span><p>La opción preferida para tu flujo actual.</p></div>
        <div><span className="stars mini"><Star weight="fill" /><Star weight="fill" /><Star weight="fill" /><Star weight="fill" /><Star weight="fill" /></span><p>Valoración editorial según ajuste, madurez y utilidad.</p></div>
      </section>
      <section className="directory" aria-labelledby="directory-title">
        <div className="section-heading"><div><span className="section-kicker">DECIDE MEJOR</span><h2 id="directory-title">Explora tu radar</h2></div><p>{visibleTools.length} de {catalog.length} herramientas</p></div>
        <div className="view-tabs" aria-label="Vista del radar">
          {(["Todas", "Nuevas", "Recomendadas", "Plugins WordPress"] as View[]).map((item) => <button key={item} className={view === item ? "active" : ""} onClick={() => { setView(item); if (item === "Plugins WordPress") setArea("Todas"); }}>{item === "Nuevas" && <Sparkle weight="fill" />}{item === "Recomendadas" && <CheckCircle weight="fill" />}{item === "Plugins WordPress" && <PuzzlePiece weight="fill" />}{item}{item === "Plugins WordPress" && <span className="tab-count">{pluginCount}</span>}</button>)}
        </div>
        <div className="search-wrap"><MagnifyingGlass aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar herramienta, tarea o alternativa..." aria-label="Buscar herramientas" />{query ? <button className="clear-search" onClick={() => setQuery("")} aria-label="Limpiar búsqueda"><X /></button> : <kbd>/</kbd>}</div>
        {view === "Plugins WordPress" ? <div className="tab-intro"><PuzzlePiece weight="fill" /><p><strong>Ecosistema de plugins WordPress</strong><span>Plugins actuales y alternativas evaluadas en un espacio independiente.</span></p></div> : <div className="filters" aria-label="Filtrar por área de trabajo">{areas.map((item) => <button key={item} className={item === area ? "active" : ""} onClick={() => setArea(item)}>{item}</button>)}</div>}
        {visibleTools.length ? <div className="grid">{visibleTools.map((tool) => {
          const content = <><div className="card-top"><span className="tool-icon" style={{ "--tool-color": tool.color } as React.CSSProperties}>{tool.mark}</span><div className="badges">{tool.isNew && <span className="badge badge-new">NUEVO</span>}{tool.recommended && <span className="badge badge-rec"><CheckCircle weight="fill" /> RECOMENDADO</span>}</div></div><div className="card-body"><span className="category">{tool.category}</span><h3>{tool.name}</h3>{tool.alternativeTo && <p className="alternative">Alternativa a <strong>{tool.alternativeTo}</strong></p>}<p>{tool.use}</p></div><div className="card-footer"><span className="stars" aria-label={`${tool.rating} de 5 estrellas`}>{[1,2,3,4,5].map((star) => <Star key={star} weight={star <= tool.rating! ? "fill" : "regular"} />)}</span><span className="score">{tool.rating}.0</span>{tool.url && <ArrowUpRight className="external" aria-hidden="true" />}</div></>;
          return tool.url ? <a className="tool-card linked" href={tool.url} target="_blank" rel="noreferrer" key={tool.name} aria-label={`${tool.name}, ${tool.rating} de 5 estrellas, abrir sitio web`}>{content}</a> : <article className="tool-card" key={tool.name}>{content}</article>;
        })}</div> : <div className="empty-state"><span>⌕</span><h3>No hay coincidencias en este radar</h3><p>Cambia el área, la vista o el término de búsqueda.</p><button onClick={clearFilters}>Ver todas las herramientas</button></div>}
      </section>
      <footer><a className="brand footer-brand" href="#inicio"><span className="brand-mark"><SquaresFour weight="fill" /></span>toolstack</a><p>Un radar vivo para decidir qué conservar, probar o reemplazar.</p><span>Próxima revisión · nov 2026</span></footer>
    </main>
  );
}
