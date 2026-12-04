import { useRef, type ReactNode } from "react";
import { DOSSIERS, type Dossier, type DossierBlock, type DossierSource } from "../dossiers";
import { useNav } from "../nav";
import { scrollClass, useScrollEdges } from "../viewport";
import { StatusBadge } from "./ui";

export function DossiersView() {
  const { go } = useNav();

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="kicker">Pre-meeting briefs</p>
        <h1>Dossiers</h1>
        <p>
          Full notes for confirmed meetings. Monday's coffee is on Brant's day and the timeline, and both of those
          entries open this brief.
        </p>
      </header>

      <section className="speaking-block" aria-label="Dossier list">
        <div className="section-head">
          <p className="kicker">Confirmed</p>
          <h2>Meetings with a brief</h2>
        </div>
        <ol className="speaking-list">
          {DOSSIERS.map((dossier) => (
            <li key={dossier.id}>
              <button type="button" onClick={() => go("dossiers", dossier.id)}>
                <span className="when">
                  {dossier.whenLabel}
                  <small>{dossier.timeLabel}</small>
                </span>
                <span className="what">
                  <strong>{dossier.shortTitle}</strong>
                  <em>{dossier.whereLabel}</em>
                </span>
                <StatusBadge status={dossier.status} />
              </button>
            </li>
          ))}
        </ol>
      </section>

      {DOSSIERS.map((dossier) => (
        <DossierArticle key={dossier.id} dossier={dossier} />
      ))}
    </div>
  );
}

function DossierArticle({ dossier }: { dossier: Dossier }) {
  const { go } = useNav();

  return (
    <article className="stack" id={dossier.id}>
      <header className="card dossier-hero">
        <div className="section-head">
          <p className="kicker">Meeting dossier · {dossier.whenLabel}</p>
          <h2>{dossier.title}</h2>
          <StatusBadge status={dossier.status} />
        </div>
        <p className="prose">{dossier.summary}</p>
        <p className="place">
          {dossier.timeLabel} · {dossier.whereLabel}
        </p>
        <div className="dossier-actions">
          <button type="button" className="btn btn-ghost" onClick={() => go("brant", dossier.scheduleEventId)}>
            Show it on Monday
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => go("timeline", dossier.timelinePlotId)}>
            Show it on the timeline
          </button>
        </div>
        <nav className="dossier-nav" aria-label={`${dossier.shortTitle} sections`}>
          {dossier.sections.map((section) => (
            <button key={section.id} type="button" onClick={() => go("dossiers", section.id)}>
              {section.nav}
            </button>
          ))}
        </nav>
      </header>

      {dossier.sections.map((section) => (
        <section key={section.id} id={section.id} className="card dossier-section">
          <h3>{section.title}</h3>
          {section.blocks.map((block, index) => (
            <Block key={`${section.id}-${index}`} block={block} sources={dossier.sources} />
          ))}
        </section>
      ))}
    </article>
  );
}

function Block({ block, sources }: { block: DossierBlock; sources: DossierSource[] }) {
  if (block.type === "p") return <p className="prose">{block.text}</p>;
  if (block.type === "h") return <h4 className="dossier-subhead">{block.text}</h4>;
  if (block.type === "ul") {
    return (
      <ul className="dossier-list">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if (block.type === "ol") {
    return (
      <ol className="dossier-list dossier-ol">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    );
  }
  if (block.type === "facts") {
    return (
      <dl className="fact-list">
        {block.items.map((item) => (
          <div key={item.term}>
            <dt>{item.term}</dt>
            <dd>{item.detail}</dd>
          </div>
        ))}
      </dl>
    );
  }
  if (block.type === "callout") {
    return (
      <aside className={`callout callout-${block.tone}`}>
        <p className="callout-label">{block.tone === "warning" ? "Warning" : "Note"}</p>
        {block.title && <strong>{block.title}</strong>}
        <p>{block.text}</p>
      </aside>
    );
  }
  if (block.type === "table") {
    return (
      <figure className="table-figure">
        <figcaption>{block.caption}</figcaption>
        <TableScroll>
          <table className="dossier-table">
            <thead>
              <tr>
                {block.columns.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${block.columns[index]}`} data-label={block.columns[index]}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </TableScroll>
        {block.note && <p className="table-note">{block.note}</p>}
      </figure>
    );
  }
  if (block.type === "agenda") {
    return (
      <ol className="agenda">
        {block.items.map((item) => (
          <li key={item.time}>
            <span>{item.time}</span>
            <div>
              <strong>{item.title}</strong>
              <p>{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    );
  }
  return <SourceList sources={sources} />;
}

function TableScroll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const edges = useScrollEdges(ref);
  return (
    <div className="table-block">
      {!edges.end && <p className="scroll-cue">Swipe sideways to see the rest of this table.</p>}
      <div
        ref={ref}
        className={`table-scroll${scrollClass(edges)}`}
        tabIndex={0}
        role="region"
        aria-label="Swipe sideways if this table is wider than the screen"
      >
        {children}
      </div>
    </div>
  );
}

function SourceList({ sources }: { sources: DossierSource[] }): ReactNode {
  return (
    <ul className="source-list">
      {sources.map((source) => (
        <li key={source.href}>
          <a href={source.href} target="_blank" rel="noreferrer">
            {source.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
