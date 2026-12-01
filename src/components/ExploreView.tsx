import { useEffect, useMemo, useState } from "react";
import { asset } from "../assets";
import {
  CATEGORY_LABEL,
  KNOW,
  SITES,
  SITE_FILTERS,
  TIPS,
  type SiteCategory,
} from "../explore";
import { imageById } from "../images";
import { loadExplore, saveExplore } from "../storage";

type Filter = "all" | SiteCategory;

export function ExploreView() {
  const [filter, setFilter] = useState<Filter>("all");
  const [saved, setSaved] = useState<string[]>(() => loadExplore(SITES.map((site) => site.id)));

  useEffect(() => {
    saveExplore(saved);
  }, [saved]);

  const savedSet = useMemo(() => new Set(saved), [saved]);
  const shownSites =
    filter === "all" ? SITES : filter === "practical" ? [] : SITES.filter((site) => site.category === filter);
  const showTips = filter === "practical";

  const toggle = (id: string) => {
    setSaved((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="kicker">For Lily · Dec 6–12</p>
        <h1>Activities & Sites</h1>
        <p>
          A guide for Lily's week in Abu Dhabi, from Sunday's landing through Saturday's flight home. The useful
          city hours are Monday to Thursday, Dec 7–10, while ADFW has Brant in sessions on Al Maryah. Thursday
          afternoon through Saturday morning is the desert, at Al Wathba.
        </p>
        <p className="sub">
          Star anything that sounds right. Interested places stay in this browser
          {saved.length > 0 ? ` · ${saved.length} saved` : ""}.
        </p>
      </header>

      <div className="segmented explore-filters" role="group" aria-label="Filter places">
        {SITE_FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={filter === item.id ? "on" : ""}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {shownSites.length > 0 && (
        <div className="site-grid">
          {shownSites.map((site) => {
            const image = site.image ? imageById(site.image) : undefined;
            const interested = savedSet.has(site.id);
            return (
              <article key={site.id} id={site.id} className={interested ? "site-card is-saved" : "site-card"}>
                {image ? (
                  <img className={`cover-${site.image}`} src={asset(image.file)} alt={image.alt} width={image.width} height={image.height} />
                ) : (
                  <div className="site-plate" aria-hidden="true">
                    <svg viewBox="0 0 320 180">
                      <rect width="320" height="180" fill="#1c1916" />
                      {Array.from({ length: 18 }, (_, index) => (
                        <circle
                          key={index}
                          cx={28 + (index % 6) * 52}
                          cy={36 + Math.floor(index / 6) * 48}
                          r={index % 4 === 0 ? 3.2 : 1.6}
                          fill="#e7d3a8"
                          opacity={0.35 + (index % 5) * 0.12}
                        />
                      ))}
                      <path d="M40 130c70-46 150-46 240 0" fill="none" stroke="#c6a36a" strokeWidth="1.2" />
                    </svg>
                    <span>Saadiyat Cultural District</span>
                  </div>
                )}
                <div className="site-body">
                  <p className="kicker">{CATEGORY_LABEL[site.category]}</p>
                  <h2>{site.title}</h2>
                  <p className="site-where">{site.area}</p>
                  <p className="site-when">{site.when}</p>
                  <p>{site.summary}</p>
                  <div className="site-actions">
                    {site.links.map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    ))}
                    <button
                      type="button"
                      className={interested ? "interest on" : "interest"}
                      aria-pressed={interested}
                      onClick={() => toggle(site.id)}
                    >
                      <Star filled={interested} />
                      {interested ? "Saved" : "Interested"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {showTips && (
        <section className="tip-grid" aria-label="Practical tips">
          {TIPS.map((tip) => (
            <article key={tip.id} id={tip.id}>
              <h2>{tip.title}</h2>
              <p>{tip.summary}</p>
            </article>
          ))}
        </section>
      )}

      <section className="know" aria-label="Good to know">
        <h2>Good to know</h2>
        <div>
          {KNOW.map((item) => (
            <article key={item.id}>
              <p className="kicker">{item.kicker}</p>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <details className="credits">
        <summary>Photograph credits</summary>
        <ul>
          {creditList().map((image) => (
            <li key={image.id}>
              <a href={image.href} target="_blank" rel="noreferrer">
                {image.alt}
              </a>
              <span>
                {" "}
                · {image.credit} · {image.license}. {image.note}
              </span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

function creditList() {
  const ids = [...new Set(SITES.map((site) => site.image).filter((id): id is string => Boolean(id)))];
  return ids.map((id) => imageById(id)!);
}

function Star({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M10 2.4 12.2 7.6 17.8 8.1 13.6 11.8 14.8 17.3 10 14.5 5.2 17.3 6.4 11.8 2.2 8.1 7.8 7.6 10 2.4Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
