import { BRANT_DAYS, DAYS, LILY_BADGES } from "../data";
import { useLily } from "../state";
import { StatusBadge } from "./ui";

export function TimelineView() {
  const lily = useLily();

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="kicker">Dec 5 – Dec 12</p>
        <h1>Side-by-side timeline</h1>
        <p>Brant's plan on the left, Lily's on the right. Lily's column follows whatever you have saved in her schedule.</p>
      </header>
      <div className="timeline">
        {DAYS.map((day) => {
          const brant = BRANT_DAYS.find((entry) => entry.id === day.id)!;
          const lilyItems = lily.items.filter((item) => item.day === day.id);
          return (
            <article key={day.id} className="tl-day">
              <header>
                <span>{day.weekday}</span>
                <strong>{day.dateLabel}</strong>
              </header>
              <div className="tl-grid">
                <section>
                  <h2>Brant</h2>
                  <ul>
                    {brant.events.map((event) => (
                      <li key={event.id}>
                        <span>{event.time}</span>
                        <strong>{event.title}</strong>
                        <StatusBadge status={event.status} />
                      </li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h2>Lily</h2>
                  {lilyItems.length === 0 ? (
                    <p className="empty">Nothing on this day yet.</p>
                  ) : (
                    <ul>
                      {lilyItems.map((item) => (
                        <li key={item.id} className={item.done ? "is-done" : ""}>
                          <span>{item.time}</span>
                          <strong>{item.title}</strong>
                          <StatusBadge status={item.done ? "done" : (LILY_BADGES[item.id] ?? "scheduled")} />
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
