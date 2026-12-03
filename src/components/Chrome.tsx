import { useEffect, type KeyboardEvent } from "react";
import { VIEWS, useNav } from "../nav";
import type { ViewId } from "../types";
import { ClockLine } from "./Clocks";

const TITLES: Record<ViewId, string> = {
  summary: "Lily and Brant's Excellent Adventure",
  brant: "Brant · ADFW 2026",
  lily: "Lily · ADFW 2026",
  timeline: "Timeline · ADFW 2026",
  dossiers: "Dossiers · ADFW 2026",
  explore: "Activities & Sites · ADFW 2026",
  checklist: "Checklist · ADFW 2026",
};

export function Chrome() {
  const { view, go } = useNav();

  useEffect(() => {
    document.title = TITLES[view];
  }, [view]);

  useEffect(() => {
    const scroller = document.getElementById("section-tabs");
    const button = document.getElementById(`tab-${view}`);
    if (!scroller || !button) return;
    const left = button.offsetLeft - (scroller.clientWidth - button.clientWidth) / 2;
    scroller.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [view]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % VIEWS.length;
    if (event.key === "ArrowLeft") next = (index - 1 + VIEWS.length) % VIEWS.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = VIEWS.length - 1;
    const id = VIEWS[next].id;
    go(id);
    document.getElementById(`tab-${id}`)?.focus();
  };

  return (
    <header className="topbar">
      <nav id="section-tabs" className="tabs" role="tablist" aria-label="Itinerary sections">
        {VIEWS.map((item, index) => {
          const selected = view === item.id;
          return (
            <button
              key={item.id}
              id={`tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => go(item.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="brand-row">
        <a className="brand" href="#summary" onClick={(event) => { event.preventDefault(); go("summary"); }}>
          <svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
            <rect width="64" height="64" rx="14" fill="#1c1916" />
            <path d="M8 44c8-16 16-22 24-22s16 6 24 22" fill="none" stroke="#c6a36a" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M16 42c6-9 11-13 16-13s10 4 16 13" fill="none" stroke="#f6f1e7" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="32" cy="18" r="3.2" fill="#c6a36a" />
          </svg>
          <span>
            <span className="brand-name">Lily and Brant's Excellent Adventure</span>
            <span className="brand-kicker">ADFW 2026</span>
          </span>
        </a>
        <p className="brand-dates">Dec 5 – Dec 12, 2026</p>
      </div>
      {view !== "summary" && <ClockLine />}
    </header>
  );
}
