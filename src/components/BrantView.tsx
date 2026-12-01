import { useState } from "react";
import { asset } from "../assets";
import { BRANT_DAYS, DAYS, HOTELS, SPEAKING, photoById } from "../data";
import { BadgeRow, SpeakerBadge, StatusBadge } from "./ui";
import { Route } from "./ui";

export function BrantView() {
  const [open, setOpen] = useState<Set<string>>(() => new Set(["2026-12-06"]));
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

  const cityPhoto = photoById("hotel");
  const desertPhoto = photoById("desert");
  const museumPhoto = photoById("adfw");

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="kicker">Traveler</p>
        <h1>J. Brant Arseneau</h1>
        <SpeakerBadge kind="profile" />
        <p>
          Speaking schedule, both hotels, and the Toronto–Abu Dhabi flights. The return is planned for Saturday,
          Dec 12, leaving Abu Dhabi alongside Lily.
        </p>
      </header>

      <section className="card" id="brant-flights">
        <div className="section-head">
          <p className="kicker">Flights</p>
          <h2>Toronto YYZ ↔ Abu Dhabi AUH</h2>
          <StatusBadge status="pending" />
        </div>
        <Route
          pending
          flight="Pending"
          meta="Return Sat Dec 12 with Lily"
          depart={{ code: "YYZ", place: "Toronto Pearson", when: "Outbound still open" }}
          arrive={{ code: "AUH", place: "Abu Dhabi", when: "Sat Dec 12 departure" }}
        />
        <p className="prose">
          Neither direction is booked yet. Saturday, Dec 5 is held for travel from Toronto to Abu Dhabi. On
          Saturday, Dec 12 Brant leaves AUH for Toronto on the same morning Lily departs on EY 3.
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
            <StatusBadge status="in-progress" />
            <div>
              <strong>ADFW Cvent eTicket</strong>
              <p>Speaker bio and headshot confirmation are still in progress. The ticket number stays off this page.</p>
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
        <div className="day-jump" aria-label="Jump to a day">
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
        </div>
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
                        <li key={event.id}>
                          <span className="event-time">{event.time}</span>
                          <div>
                            <div className="event-title">
                              <strong>{event.title}</strong>
                              <BadgeRow mark={event.mark} status={event.status} />
                            </div>
                            <p>{event.detail}</p>
                            <p className="place">{event.location}</p>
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
