import { useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from "react";
import { asset } from "../assets";
import { DAYS, dayById } from "../data";
import { imageById } from "../images";
import { useNav } from "../nav";
import {
  CHART_WIDTH,
  PLOT_LAYOUT,
  PLOTS,
  WHO_LABEL,
  placePlots,
  zoneBands,
  type Plot,
  type Who,
} from "../plots";
import { useNarrowViewport } from "../viewport";
import { SpeakerBadge, StatusBadge } from "./ui";

type Filter = "all" | Who;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "brant", label: "Brant" },
  { id: "lily", label: "Lily" },
  { id: "joint", label: "Joint" },
];

const PLACED = placePlots();
const ZONES = zoneBands();

export function TimelineView() {
  const { go, anchor } = useNav();
  const narrow = useNarrowViewport();
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, left: 0, id: -1, moved: false });
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState(() =>
    anchor && PLOTS.some((plot) => plot.id === anchor) ? anchor : "brant-welcome",
  );
  const [hover, setHover] = useState<string | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const visible = useMemo(
    () => PLACED.filter((item) => filter === "all" || item.plot.who === filter),
    [filter],
  );
  const activeId = hover && visible.some((item) => item.plot.id === hover) ? hover : selected;
  const active = PLOTS.find((plot) => plot.id === activeId) ?? visible[0]?.plot ?? null;

  useEffect(() => {
    if (!visible.some((item) => item.plot.id === selected)) {
      setSelected(visible[0]?.plot.id ?? "");
    }
  }, [visible, selected]);

  useEffect(() => {
    if (!anchor || !PLOTS.some((plot) => plot.id === anchor)) return;
    setSelected(anchor);
    const card = document.getElementById(`plot-${anchor}`);
    const el = scroller.current;
    if (!card || !el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const left = card.offsetLeft - (el.clientWidth - card.clientWidth) / 2;
    el.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
  }, [anchor]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const sync = () => {
      const max = el.scrollWidth - el.clientWidth;
      setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2 });
    };
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", sync);
      observer.disconnect();
    };
  }, []);

  const nudge = (direction: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.current?.scrollBy({
      left: direction * PLOT_LAYOUT.dayWidth,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const el = scroller.current;
    if (!el) return;
    drag.current = { x: event.clientX, left: el.scrollLeft, id: event.pointerId, moved: false };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (state.id !== event.pointerId) return;
    const dx = event.clientX - state.x;
    if (Math.abs(dx) < 6) return;
    state.moved = true;
    const el = scroller.current;
    if (!el) return;
    if (!el.hasPointerCapture(event.pointerId)) el.setPointerCapture(event.pointerId);
    el.scrollLeft = state.left - dx;
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (drag.current.id !== event.pointerId) return;
    drag.current = { ...drag.current, id: -1 };
  };

  const onClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!drag.current.moved) return;
    drag.current.moved = false;
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="kicker">Sat Dec 5 – Sat Dec 12</p>
        <h1>Plotted timeline</h1>
        <p>
          The week as a chart. Travel at the edges, Abu Dhabi and ADFW through the middle, Al Wathba once Thursday
          turns toward the desert. Sunday night, Dec 6, is still an open hotel night before Monday's Four Seasons
          check-in. Monday morning has a confirmed coffee at the ADGM Speakers Lounge. Brant, Lily, and the joint
          milestones each keep their own color.
        </p>
      </header>

      <div className="plot-tools">
        <div className="segmented" role="group" aria-label="Filter milestones">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={filter === item.id ? "on" : ""}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              <i className={item.id === "all" ? "swatch swatch-all" : `swatch swatch-${item.id}`} aria-hidden="true" />
              {item.label}
            </button>
          ))}
        </div>
        <p className="plot-legend">
          <span><i className="swatch swatch-brant" aria-hidden="true" /> Brant</span>
          <span><i className="swatch swatch-lily" aria-hidden="true" /> Lily</span>
          <span><i className="swatch swatch-joint" aria-hidden="true" /> Joint</span>
        </p>
      </div>

      {narrow && !edges.end && <p className="scroll-cue">Swipe sideways for the rest of the week.</p>}
      <div className="plot-stage">
        <button type="button" className="plot-arrow" aria-label="Scroll timeline left" onClick={() => nudge(-1)} disabled={edges.start}>
          <Caret direction="left" />
        </button>
        <div
          className={`plot-scroll${edges.start ? "" : " can-scroll-start"}${edges.end ? "" : " can-scroll-end"}`}
          ref={scroller}
          tabIndex={0}
          aria-label="Horizontal timeline from December 5 to December 12. Drag, swipe, or use the arrow buttons."
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={onClickCapture}
        >
          <div className="plot-chart" style={{ width: CHART_WIDTH, height: PLOT_LAYOUT.chartHeight }}>
            {ZONES.map((zone) => (
              <div key={zone.id} className={`zone zone-${zone.id}`} style={{ left: zone.x, width: zone.width }}>
                <span>{zone.label}</span>
              </div>
            ))}
            <svg className="plot-svg" viewBox={`0 0 ${CHART_WIDTH} ${PLOT_LAYOUT.chartHeight}`} aria-hidden="true">
              <line className="axis" x1={20} x2={CHART_WIDTH - 20} y1={PLOT_LAYOUT.axisY} y2={PLOT_LAYOUT.axisY} />
              {DAYS.map((day, index) => {
                const x = PLOT_LAYOUT.pad + (index + 0.5) * PLOT_LAYOUT.dayWidth;
                return (
                  <line key={day.id} className="tick" x1={x} x2={x} y1={PLOT_LAYOUT.axisY - 7} y2={PLOT_LAYOUT.axisY + 7} />
                );
              })}
              {visible.map((item) => {
                const hot = item.plot.id === activeId;
                const top =
                  item.plot.side === "above"
                    ? PLOT_LAYOUT.aboveTop + PLOT_LAYOUT.cardHeight
                    : PLOT_LAYOUT.belowTop;
                const anchorX = item.cardLeft + PLOT_LAYOUT.cardWidth / 2;
                return (
                  <g key={item.plot.id} className={hot ? "stem is-hot" : "stem"}>
                    <line x1={item.x} y1={PLOT_LAYOUT.axisY} x2={anchorX} y2={top} />
                  </g>
                );
              })}
            </svg>
            {visible.map((item) => (
              <PlotCard
                key={item.plot.id}
                plot={item.plot}
                left={item.cardLeft}
                hot={item.plot.id === activeId}
                onSelect={() => setSelected(item.plot.id)}
                onHover={(on) => setHover(on ? item.plot.id : null)}
              />
            ))}
            {visible.map((item) => (
              <div
                key={`${item.plot.id}-node`}
                className={`node node-${item.plot.who}${item.plot.mark === "speaker" ? " is-speaker" : ""}${item.plot.id === activeId ? " is-hot" : ""}`}
                style={{ left: item.x, top: PLOT_LAYOUT.axisY }}
                aria-hidden="true"
                onClick={() => setSelected(item.plot.id)}
                onMouseEnter={() => setHover(item.plot.id)}
                onMouseLeave={() => setHover(null)}
              />
            ))}
            <div className="plot-days">
              {DAYS.map((day, index) => (
                <div key={day.id} style={{ left: PLOT_LAYOUT.pad + index * PLOT_LAYOUT.dayWidth, width: PLOT_LAYOUT.dayWidth }}>
                  <span>{day.short}</span>
                  <strong>{day.number}</strong>
                </div>
              ))}
            </div>
            {visible.length === 0 && <p className="plot-empty">Nothing in this filter.</p>}
          </div>
        </div>
        <button type="button" className="plot-arrow" aria-label="Scroll timeline right" onClick={() => nudge(1)} disabled={edges.end}>
          <Caret direction="right" />
        </button>
      </div>

      <Detail plot={active} onExplore={(id) => go("explore", id)} onDossier={(id) => go("dossiers", id)} />
    </div>
  );
}

function PlotCard({
  plot,
  left,
  hot,
  onSelect,
  onHover,
}: {
  plot: Plot;
  left: number;
  hot: boolean;
  onSelect: () => void;
  onHover: (on: boolean) => void;
}) {
  const day = dayById(plot.day);
  const image = plot.image ? imageById(plot.image) : undefined;
  const top = plot.side === "above" ? PLOT_LAYOUT.aboveTop : PLOT_LAYOUT.belowTop;
  return (
    <button
      type="button"
      id={`plot-${plot.id}`}
      className={`plot-card who-${plot.who}${hot ? " is-hot" : ""}${plot.status === "pending" ? " is-pending" : ""}${plot.mark === "speaker" ? " is-speaker" : ""}`}
      style={{ left, top, width: PLOT_LAYOUT.cardWidth, height: PLOT_LAYOUT.cardHeight }}
      aria-pressed={hot}
      onClick={onSelect}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onFocus={() => onHover(true)}
      onBlur={() => onHover(false)}
    >
      {plot.mark === "speaker" && <SpeakerBadge kind="speaker" compact />}
      <span className="plot-media">
        {image ? (
          <img src={asset(image.file)} alt="" width={image.width} height={image.height} draggable={false} />
        ) : plot.quote ? (
          <q>{plot.quote}</q>
        ) : (
          <span className="plot-num">{day?.number}</span>
        )}
      </span>
      <span className="plot-kicker">{WHO_LABEL[plot.who]} · {day?.short}</span>
      <strong>{plot.title}</strong>
      <em>{plot.time}</em>
    </button>
  );
}

function Detail({
  plot,
  onExplore,
  onDossier,
}: {
  plot: Plot | null;
  onExplore: (id: string) => void;
  onDossier: (id: string) => void;
}) {
  if (!plot) {
    return (
      <section className="plot-detail is-empty" aria-live="polite">
        <p>Choose a point on the chart.</p>
      </section>
    );
  }
  const day = dayById(plot.day);
  const image = plot.image ? imageById(plot.image) : undefined;
  return (
    <section className={image ? "plot-detail" : "plot-detail is-text"} aria-live="polite">
      {image && (
        <img src={asset(image.file)} alt={image.alt} width={image.width} height={image.height} />
      )}
      <div>
        <p className="kicker">{day?.weekday} {day?.dateLabel} · {WHO_LABEL[plot.who]}</p>
        <h2>{plot.title}</h2>
        <p className="plot-meta">
          <span className={`who who-${plot.who}`}>{WHO_LABEL[plot.who]}</span>
          {plot.mark === "speaker" && <SpeakerBadge kind="speaker" />}
          <StatusBadge status={plot.status} />
        </p>
        <p className="plot-facts">
          <span>{plot.time}</span>
          <span>{plot.location}</span>
        </p>
        <p>{plot.note}</p>
        {plot.exploreId && (
          <button type="button" className="btn btn-ghost" onClick={() => onExplore(plot.exploreId!)}>
            See it in Activities & Sites
          </button>
        )}
        {plot.dossierId && (
          <button type="button" className="btn btn-ghost" onClick={() => onDossier(plot.dossierId!)}>
            Open the dossier
          </button>
        )}
      </div>
    </section>
  );
}

function Caret({ direction }: { direction: "left" | "right" }) {
  const points = direction === "left" ? "M13 4 L6 11 L13 18" : "M7 4 L14 11 L7 18";
  return (
    <svg viewBox="0 0 20 22" aria-hidden="true">
      <path d={points} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
