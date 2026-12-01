import { useState } from "react";
import { asset } from "../assets";
import { HOTELS, PHOTOS, SPEAKING, photoById } from "../data";
import { useNav } from "../nav";
import type { ViewId } from "../types";
import { ClockBoard } from "./Clocks";
import { TileArt } from "./TileArt";
import { Arrow, StatusBadge } from "./ui";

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
    kicker: "City stay · 4 nights",
    title: "Four Seasons Hotel Abu Dhabi at Al Maryah Island",
    meta: "Sun Dec 6 – Thu Dec 10 · suite confirmation pending",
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
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">Brant Arseneau & Lily Marie Arseneau</p>
          <h1>ADFW 2026 · Abu Dhabi Itinerary</h1>
          <p className="lede">Dec 5 – Dec 12, 2026</p>
          <p className="sub">
            Abu Dhabi Finance Week runs Monday, Dec 7 through Thursday, Dec 10 on Al Maryah Island. The days on
            either side cover the flights, the city hotel, and two nights in the desert.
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
          <strong>Lily · EY 4 / EY 3</strong>
          <span>Brant · Pending</span>
        </article>
        <article>
          <p>Hotels</p>
          <strong>Four Seasons · Al Wathba</strong>
          <span>Dec 6–10 suite pending · Dec 10–12 desert</span>
        </article>
      </section>

      <section className="tiles" aria-label="Places and flights">
        {TILES.map((tile) => (
          <DestinationTile key={tile.id} tile={tile} />
        ))}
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
                <StatusBadge status={slot.status} />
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
