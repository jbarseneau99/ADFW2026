import { AARON_SECTIONS } from "../aaron";
import { LoopBadge } from "./ui";

export function AaronView() {
  const owed = AARON_SECTIONS[0]?.items.length ?? 0;
  const incoming = AARON_SECTIONS[1]?.items.length ?? 0;

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="kicker">Open loops</p>
        <h1>Aaron</h1>
        <p>
          What I still owe Aaron Taylor for ADFW 2026, and what he still owes me. Finished items stay off this list.
        </p>
        <p className="sub">
          {owed} still with me · {incoming} still with him
        </p>
      </header>

      {AARON_SECTIONS.map((section) => (
        <section key={section.id} className="loop-section" aria-labelledby={`${section.id}-title`}>
          <div className="section-head">
            <p className="kicker">{section.kicker}</p>
            <h2 id={`${section.id}-title`}>{section.title}</h2>
          </div>
          <ol className="loop-list">
            {section.items.map((item) => (
              <li key={item.id} className={item.quiet ? "loop-card is-quiet" : "loop-card"}>
                {item.quiet && <p className="kicker">Lower urgency</p>}
                <div className="loop-top">
                  <h3>{item.title}</h3>
                  <LoopBadge status={item.status} />
                </div>
                <p>{item.context}</p>
                {item.when && <p className="loop-when">{item.when}</p>}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
