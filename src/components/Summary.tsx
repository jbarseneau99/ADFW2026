import { useState } from "react";
import { asset } from "../assets";
import { DOSSIERS } from "../dossiers";
import { HOTELS, PHOTOS, SPEAKING, photoById } from "../data";
import { useNav } from "../nav";
import type { ViewId } from "../types";
import { ClockBoard } from "./Clocks";
import { EventTicket } from "./EventTicket";
import { TileArt } from "./TileArt";
import { Arrow, BadgeRow, StatusBadge } from "./ui";

interface TileModel {
  id: "hotel" | "desert" | "flight" | "adfw";
  kicker: string;
  title: string;
  meta: string;
  action: string;
  view: ViewId;
  anchor: string;
}

const TILES: TileModel[] = [
  {
    id: "hotel",
    kicker: "City stay · 3 nights",
    title: "Four Seasons Hotel Abu Dhabi at Al Maryah Island",
    meta: "Mon Dec 7 – Thu Dec 10 · Sun Dec 6 night still open",
    action: "Open Brant's stay",
    view: "brant",
    anchor: "stay-city",
  },
  {
    id: "flight",
    kicker: "Lily · Economy Comfort",
    title: "Etihad Airways",
    meta: "Airbus A350-1000 · EY 4 and EY 3 · JFK ↔ AUH",
    action: "Open Lily's flights",
    view: "lily",
    anchor: "flights",
  },
  {
    id: "desert",
    kicker: "Desert stay · 2 nights",
    title: "Al Wathba, a Luxury Collection Desert Resort & Spa",
    meta: "Thu Dec 10 – Sat Dec 12 · optional dinner Fri Dec 11",
    action: "Open the desert plan",
    view: "brant",
    anchor: "stay-desert",
  },
  {
    id: "adfw",
    kicker: "Conference & speaking",
    title: "ADFW 2026 · Al Maryah Island & Zayed National Museum",
    meta: "Welcome Sun Dec 6 · panels Tue Dec 8 and Thu Dec 10",
    action: "Open the speaking schedule",
    view: "brant",
    anchor: "speaking",
  },
];

function DestinationTile({ tile }: { tile: TileModel }) {
  const { go } = useNav();
  const photo = photoById(tile.id);
  const [failed, setFailed] = useState(false);

  return (
    <button type="button" className={`tile tile-${tile.id}`} onClick={() => go(tile.view, tile.anchor)}>
      {failed ? (
        <TileArt id={tile.id} />
      ) : (
        <img
          src={asset(photo.file)}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          onError={() => setFailed(true)}
        />
      )}
      <span className="tile-scrim" aria-hidden="true" />
      <span className="tile-chip">{photo.label}</span>
      <span className="tile-body">
        <span className="tile-kicker">{tile.kicker}</span>
        <span className="tile-title">{tile.title}</span>
        <span className="tile-meta">{tile.meta}</span>
        <span className="tile-go">
          {tile.action} <Arrow />
        </span>
      </span>
    </button>
  );
}

export function Summary() {
  const { go } = useNav();

  return (
    <div className="stack">
      <EventTicket placement="glance" />

      <section className="hero">
        <div className="hero-copy">
          <h1>Lily and Brant's Excellent Adventure</h1>
          <p className="lede">ADFW 2026</p>
          <p className="sub">
            Dec 5 – Dec 12, 2026. Abu Dhabi Finance Week runs Monday, Dec 7 through Thursday, Dec 10 on Al Maryah
            Island. The days on either side cover the flights, three confirmed nights at the city hotel, and two
            nights in the desert. Sunday night, Dec 6, still needs a room.
          </p>
        </div>
        <ClockBoard />
      </section>

      <section className="stats" aria-label="Trip at a glance">
        <article>
          <p>Travelers</p>
          <strong>Brant & Lily</strong>
          <span>Two travelers</span>
        </article>
        <article>
          <p>Days</p>
          <strong>8</strong>
          <span>Dec 5 – Dec 12</span>
        </article>
        <article>
          <p>Confirmed flights</p>
          <strong>EY 22 · EY 4 · EY 3</strong>
          <span>Brant's Dec 12 return still open</span>
        </article>
        <article>
          <p>Hotels</p>
          <strong>Four Seasons · Al Wathba</strong>
          <span>Dec 7–10 confirmed · Dec 6 night open</span>
        </article>
      </section>

      <section className="tiles" aria-label="Places and flights">
        {TILES.map((tile) => (
          <DestinationTile key={tile.id} tile={tile} />
        ))}
      </section>

      <section className="glance">
        <div className="section-head">
          <p className="kicker">Confirmed · return still open</p>
          <h2>Brant's Etihad flight</h2>
        </div>
        <button type="button" className="glance-row" onClick={() => go("brant", "brant-flights")}>
          <span>
            <strong>EY 22</strong>
            <em>Sat Dec 5 · 2:25 PM EST · YYZ Terminal 1</em>
          </span>
          <span className="glance-arrow" aria-hidden="true">
            →
          </span>
          <span>
            <strong>AUH Terminal A</strong>
            <em>Sun Dec 6 · 12:20 PM GST · A380 · Business Value · 12h 55m</em>
          </span>
        </button>
        <p className="prose">
          Nonstop from Toronto. Priority Access is included, the seat is not selected yet, and the bags are 2 × 32 kg
          checked plus a 12 kg cabin bag. The Saturday, Dec 12 flight back to Toronto is still to book.
        </p>
      </section>

      <section className="glance">
        <div className="section-head">
          <p className="kicker">Locked in</p>
          <h2>Lily's Etihad flights</h2>
        </div>
        <button type="button" className="glance-row" onClick={() => go("lily", "flights")}>
          <span>
            <strong>EY 4</strong>
            <em>Sat Dec 5 · 10:00 PM EST · JFK Terminal 4</em>
          </span>
          <span className="glance-arrow" aria-hidden="true">
            →
          </span>
          <span>
            <strong>AUH Terminal A</strong>
            <em>Sun Dec 6 · 7:40 PM GST · 12h 40m nonstop</em>
          </span>
        </button>
        <button type="button" className="glance-row" onClick={() => go("lily", "flights")}>
          <span>
            <strong>EY 3</strong>
            <em>Sat Dec 12 · 9:25 AM GST · AUH Terminal A</em>
          </span>
          <span className="glance-arrow" aria-hidden="true">
            →
          </span>
          <span>
            <strong>JFK Terminal 4</strong>
            <em>Sat Dec 12 · 3:00 PM EST · 14h 35m nonstop</em>
          </span>
        </button>
      </section>

      <section className="speaking-block">
        <div className="section-head">
          <p className="kicker">On stage</p>
          <h2>Brant's confirmed sessions</h2>
        </div>
        <ol className="speaking-list">
          {SPEAKING.map((slot) => (
            <li key={slot.id}>
              <button type="button" onClick={() => go("brant", "speaking")}>
                <span className="when">
                  {slot.when}
                  <small>{slot.time}</small>
                </span>
                <span className="what">
                  <strong>{slot.title}</strong>
                  {slot.quote && <em>{slot.quote}</em>}
                  <span>{slot.place}</span>
                </span>
                <BadgeRow mark={slot.mark} status={slot.status} />
              </button>
            </li>
          ))}
        </ol>
        <p className="prose">
          The Speakers' Welcome runs 9:00 AM – 12:00 PM GST. EY 22 lands at 12:20 PM GST, after it ends.
        </p>
      </section>

      <section className="speaking-block">
        <div className="section-head">
          <p className="kicker">Confirmed meeting</p>
          <h2>Monday coffee</h2>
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
                  <strong>Coffee with Julien Pageaud</strong>
                  <em>Sparkle Ventures · {dossier.whereLabel}</em>
                </span>
                <StatusBadge status={dossier.status} />
              </button>
            </li>
          ))}
        </ol>
      </section>

      <section className="stay-notes">
        <article>
          <p className="kicker">City</p>
          <h2>{HOTELS.city.short}</h2>
          <p>
            {HOTELS.city.dates}, {HOTELS.city.nights.toLowerCase()}. {HOTELS.city.summary}
          </p>
        </article>
        <article>
          <p className="kicker">Desert</p>
          <h2>{HOTELS.desert.short}</h2>
          <p>
            {HOTELS.desert.dates}, {HOTELS.desert.nights.toLowerCase()}. {HOTELS.desert.summary} Optional private
            dinner on Friday, Dec 11.
          </p>
        </article>
      </section>

      <details className="credits">
        <summary>Photograph credits</summary>
        <ul>
          {PHOTOS.map((photo) => (
            <li key={photo.id}>
              <a href={photo.href} target="_blank" rel="noreferrer">
                {photo.label}
              </a>
              <span>
                {" "}
                · {photo.credit} · {photo.license}. {photo.note}
              </span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
