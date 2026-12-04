import { useEffect, useState } from "react";
import { asset } from "../assets";
import { BRANT_DAYS, DAYS, HOTELS, SPEAKING, photoById } from "../data";
import { useNav } from "../nav";
import { EventTicket } from "./EventTicket";
import { BadgeRow, Route, ScrollRow, SpeakerBadge, StatusBadge } from "./ui";

function dayForAnchor(anchor: string) {
  return BRANT_DAYS.find(
    (item) => item.id === anchor || `brant-${item.id}` === anchor || item.events.some((event) => event.id === anchor),
  );
}

function initialOpenDays(): Set<string> {
  const open = new Set<string>(["2026-12-06", "2026-12-07"]);
  const raw = window.location.hash.replace(/^#/, "");
  const [view, anchor] = raw.split("/");
  if (view !== "brant" || !anchor) return open;
  const day = dayForAnchor(anchor);
  if (day) open.add(day.id);
  return open;
}

export function BrantView() {
  const { go, anchor } = useNav();
  const [open, setOpen] = useState<Set<string>>(initialOpenDays);
  const allOpen = open.size === BRANT_DAYS.length;

  const toggle = (id: string) => {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const setAll = (value: boolean) => {
    setOpen(value ? new Set(BRANT_DAYS.map((day) => day.id)) : new Set());
  };

  useEffect(() => {
    if (!anchor) return;
    const day = dayForAnchor(anchor);
    if (!day) return;
    setOpen((current) => (current.has(day.id) ? current : new Set(current).add(day.id)));
  }, [anchor]);

  const cityPhoto = photoById("hotel");
  const desertPhoto = photoById("desert");
  const museumPhoto = photoById("adfw");

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="kicker">Traveler</p>
        <h1>J. Brant Arseneau</h1>
        <SpeakerBadge kind="profile" />
      </header>

      <EventTicket placement="card" />

      <div className="page-intro">
        <p>
          Speaking schedule, the confirmed Four Seasons stay, Monday's coffee at ADGM, and the Toronto–Abu Dhabi
          flights. Outbound EY 22 is confirmed. The return on Saturday, Dec 12 is still to book.
        </p>
      </div>

      <section className="card" id="brant-flights">
        <div className="section-head">
          <p className="kicker">Outbound · confirmed</p>
          <h2>Etihad EY 22 · Airbus A380-800</h2>
          <StatusBadge status="confirmed" />
        </div>
        <Route
          flight="EY 22"
          meta="Nonstop · 12h 55m"
          depart={{ code: "YYZ", place: "Terminal 1", when: "Sat Dec 5 · 2:25 PM EST" }}
          arrive={{ code: "AUH", place: "Terminal A", when: "Sun Dec 6 · 12:20 PM GST" }}
        />
        <ul className="fact-row">
          <li>Business Value</li>
          <li>Priority Access included</li>
          <li>2 × 32 kg checked bags</li>
          <li>12 kg cabin bag</li>
          <li>Seat not yet selected</li>
        </ul>
        <div className="section-head spaced">
          <p className="kicker">Return · still to book</p>
          <h2>Abu Dhabi to Toronto</h2>
          <StatusBadge status="pending" />
        </div>
        <Route
          pending
          flight="Pending"
          meta="Sat Dec 12"
          depart={{ code: "AUH", place: "Abu Dhabi", when: "Sat Dec 12 · still open" }}
          arrive={{ code: "YYZ", place: "Toronto Pearson", when: "Same morning as Lily" }}
        />
        <p className="prose">
          Abu Dhabi is nine hours ahead of Toronto in December, so a Saturday afternoon departure lands Sunday at
          12:20 PM GST. That is after the Speakers' Welcome, which ends at noon. The return from Abu Dhabi on
          Saturday, Dec 12 is not booked yet. The plan is still to leave alongside Lily, whose EY 3 departs AUH
          Terminal A at 9:25 AM GST.
        </p>
      </section>

      <section className="card stay-card" id="stay-city">
        <img src={asset(cityPhoto.file)} alt={cityPhoto.alt} width={cityPhoto.width} height={cityPhoto.height} />
        <div>
          <div className="section-head">
            <p className="kicker">City hotel · {HOTELS.city.nights}</p>
            <h2>{HOTELS.city.name}</h2>
            <StatusBadge status={HOTELS.city.status} />
          </div>
          <p className="prose">
            {HOTELS.city.dates}. {HOTELS.city.detail}
          </p>
        </div>
      </section>

      <section className="card stay-card" id="stay-desert">
        <img src={asset(desertPhoto.file)} alt={desertPhoto.alt} width={desertPhoto.width} height={desertPhoto.height} />
        <div>
          <div className="section-head">
            <p className="kicker">Desert stay · {HOTELS.desert.nights}</p>
            <h2>{HOTELS.desert.name}</h2>
            <StatusBadge status={HOTELS.desert.status} />
          </div>
          <p className="prose">
            {HOTELS.desert.dates}. {HOTELS.desert.detail}
          </p>
        </div>
      </section>

      <section className="card" id="speaking">
        <div className="section-head">
          <p className="kicker">Speaking</p>
          <h2>Three confirmed sessions</h2>
        </div>
        <img className="inline-photo" src={asset(museumPhoto.file)} alt={museumPhoto.alt} width={museumPhoto.width} height={museumPhoto.height} />
        <ol className="session-list">
          {SPEAKING.map((slot) => (
            <li key={slot.id}>
              <div>
                <p className="when-line">
                  {slot.when}
                  <span>{slot.time}</span>
                </p>
                <h3>{slot.title}</h3>
                {slot.quote && <p className="quote">{slot.quote}</p>}
                <p className="place">{slot.place}</p>
              </div>
              <BadgeRow mark={slot.mark} status={slot.status} />
            </li>
          ))}
        </ol>
        <p className="prose">
          EY 22 lands at AUH Terminal A at 12:20 PM GST on Sunday, after the Speakers' Welcome ends at noon.
        </p>
      </section>

      <section className="card" id="credentials">
        <div className="section-head">
          <p className="kicker">Credentials</p>
          <h2>Permit and event access</h2>
        </div>
        <ul className="cred-list">
          <li>
            <StatusBadge status="confirmed" />
            <div>
              <strong>UAE Speaker Permit</strong>
              <p>Verified.</p>
            </div>
          </li>
          <li>
            <StatusBadge status="confirmed" />
            <div>
              <strong>ADFW Executive ticket</strong>
              <p>Download and QR code are in the ticket card at the top of this page.</p>
            </div>
          </li>
          <li>
            <StatusBadge status="in-progress" />
            <div>
              <strong>Speaker bio and headshot</strong>
              <p>Confirmation is still in progress.</p>
            </div>
          </li>
        </ul>
      </section>

      <section id="brant-days">
        <div className="section-head row-head">
          <div>
            <p className="kicker">Day by day</p>
            <h2>Saturday, Dec 5 through Saturday, Dec 12</h2>
          </div>
          <button type="button" className="btn btn-ghost" onClick={() => setAll(!allOpen)}>
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>
        <ScrollRow className="day-jump" label="Jump to a day">
          {DAYS.map((day) => (
            <button
              key={day.id}
              type="button"
              onClick={() => {
                setOpen((current) => new Set(current).add(day.id));
                document.getElementById(`brant-${day.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              <span>{day.short}</span>
              {day.number}
            </button>
          ))}
        </ScrollRow>
        <div className="day-list">
          {BRANT_DAYS.map((day) => {
            const meta = DAYS.find((entry) => entry.id === day.id)!;
            const isOpen = open.has(day.id);
            return (
              <article key={day.id} className="day-card" id={`brant-${day.id}`}>
                <button
                  type="button"
                  className="day-head"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${day.id}`}
                  onClick={() => toggle(day.id)}
                >
                  <span className="day-date">
                    <small>{meta.weekday}</small>
                    {meta.dateLabel}
                  </span>
                  <span className="day-copy">
                    <strong>{day.title}</strong>
                    <span>{day.summary}</span>
                  </span>
                  <StatusBadge status={day.status} />
                  <span className={isOpen ? "chevron open" : "chevron"} aria-hidden="true" />
                </button>
                <div className={isOpen ? "drawer open" : "drawer"} inert={!isOpen}>
                  <div className="drawer-inner" id={`panel-${day.id}`}>
                    <ul className="event-list">
                      {day.events.map((event) => (
                        <li key={event.id} id={event.id}>
                          <span className="event-time">{event.time}</span>
                          <div>
                            <div className="event-title">
                              <strong>{event.title}</strong>
                              <BadgeRow mark={event.mark} status={event.status} />
                            </div>
                            <p>{event.detail}</p>
                            <p className="place">{event.location}</p>
                            {event.dossierId && (
                              <button
                                type="button"
                                className="btn btn-text event-link"
                                onClick={() => go("dossiers", event.dossierId)}
                              >
                                Open the dossier
                              </button>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
