import { useEffect, useState } from "react";
import { asset } from "../assets";
import { DAYS, HOTELS, LILY_BADGES, photoById } from "../data";
import { useLily } from "../state";
import type { LilyItem } from "../types";
import { Field, Route, StatusBadge } from "./ui";

const EMPTY_FORM = { time: "", title: "", note: "", location: "" };

export function LilyView() {
  const lily = useLily();
  const [message, setMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState(EMPTY_FORM);
  const [adding, setAdding] = useState<string | null>(null);
  const [addForm, setAddForm] = useState(EMPTY_FORM);
  const [addError, setAddError] = useState("");
  const flightPhoto = photoById("flight");

  useEffect(() => {
    if (!message) return;
    const id = window.setTimeout(() => setMessage(null), 4500);
    return () => window.clearTimeout(id);
  }, [message]);

  const startEdit = (item: LilyItem) => {
    setAdding(null);
    setEditing(item.id);
    setDraft({ time: item.time, title: item.title, note: item.note, location: item.location });
  };

  const saveEdit = (item: LilyItem) => {
    if (!item.locked && !draft.title.trim()) return;
    lily.updateItem(item.id, draft);
    setEditing(null);
  };

  const addItem = (day: string) => {
    if (!addForm.title.trim()) {
      setAddError("Add a title first.");
      return;
    }
    lily.addItem(day, addForm);
    setAddForm(EMPTY_FORM);
    setAddError("");
    setAdding(null);
    setMessage("Added to this day. It is saved in this browser.");
  };

  const onImport = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    if (text.length > 200000) {
      setMessage("That file is too large.");
      return;
    }
    const result = lily.importJson(text);
    setEditing(null);
    setAdding(null);
    setMessage(result.ok ? "Imported Lily's schedule." : result.error);
  };

  const download = () => {
    const blob = new Blob([lily.exportJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "lily-adfw2026-schedule.json";
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Exported a JSON file of this schedule.");
  };

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="kicker">Traveler</p>
        <h1>Lily Marie Arseneau</h1>
        <p>
          Confirmed Etihad flights, the same two hotels as Brant, and a day-by-day plan you can edit in this
          browser.
        </p>
      </header>

      <section className="card" id="flights">
        <img className="inline-photo" src={asset(flightPhoto.file)} alt={flightPhoto.alt} width={flightPhoto.width} height={flightPhoto.height} />
        <div className="section-head">
          <p className="kicker">Outbound · confirmed</p>
          <h2>Etihad EY 4 · Airbus A350-1000</h2>
          <StatusBadge status="confirmed" />
        </div>
        <Route
          flight="EY 4"
          meta="Nonstop · 12h 40m"
          depart={{ code: "JFK", place: "Terminal 4", when: "Sat Dec 5 · 10:00 PM EST" }}
          arrive={{ code: "AUH", place: "Terminal A", when: "Sun Dec 6 · 7:40 PM GST" }}
        />
        <div className="section-head spaced">
          <p className="kicker">Return · confirmed</p>
          <h2>Etihad EY 3 · Airbus A350-1000</h2>
          <StatusBadge status="confirmed" />
        </div>
        <Route
          flight="EY 3"
          meta="Nonstop · 14h 35m"
          depart={{ code: "AUH", place: "Terminal A · preclearance", when: "Sat Dec 12 · 9:25 AM GST" }}
          arrive={{ code: "JFK", place: "Terminal 4", when: "Sat Dec 12 · 3:00 PM EST" }}
        />
        <ul className="fact-row">
          <li>Economy Comfort, both legs</li>
          <li>2 × 23 kg checked bags</li>
          <li>7 kg carry-on</li>
          <li>Standard seat selection included · seats still open</li>
        </ul>
        <p className="prose">
          The return uses U.S. customs preclearance at AUH Terminal A, so allow time before the 9:25 AM GST
          departure. Abu Dhabi is nine hours ahead of New York in December, which is why EY 3 still lands at JFK
          the same calendar day.
        </p>
      </section>

      <section className="card" id="lily-hotels">
        <div className="section-head">
          <p className="kicker">Hotels</p>
          <h2>Staying with Brant</h2>
        </div>
        <div className="split-notes">
          <article>
            <h3>{HOTELS.city.name}</h3>
            <p>
              {HOTELS.city.dates} · {HOTELS.city.nights}. {HOTELS.city.summary}
            </p>
          </article>
          <article>
            <h3>{HOTELS.desert.name}</h3>
            <p>
              {HOTELS.desert.dates} · {HOTELS.desert.nights}. {HOTELS.desert.summary}
            </p>
          </article>
        </div>
      </section>

      <section className="card" id="lily-access">
        <div className="section-head">
          <p className="kicker">ADFW access</p>
          <h2>Guest pass still pending</h2>
          <StatusBadge status="pending" />
        </div>
        <p className="prose">
          The speaker guest pass, and access to the Sunday Dec 6 Speakers' Welcome, are not confirmed yet. Lily
          lands at 7:40 PM GST that Sunday, after the 9:00 AM museum tour.
        </p>
      </section>

      <section id="lily-days">
        <div className="section-head row-head">
          <div>
            <p className="kicker">Her week</p>
            <h2>Saturday, Dec 5 through Saturday, Dec 12</h2>
          </div>
        </div>
        <div className="toolbar">
          <button type="button" className="btn" onClick={download}>
            Export JSON
          </button>
          <label className="btn btn-ghost">
            Import JSON
            <input
              type="file"
              accept="application/json,.json"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                void onImport(file);
              }}
            />
          </label>
          {confirmReset ? (
            <span className="confirm">
              Restore the original schedule?
              <button
                type="button"
                className="btn"
                onClick={() => {
                  lily.reset();
                  setEditing(null);
                  setAdding(null);
                  setConfirmReset(false);
                  setMessage("Schedule reset to the original plan.");
                }}
              >
                Reset
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
            </span>
          ) : (
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmReset(true)}>
              Reset to defaults
            </button>
          )}
        </div>
        <p className="hint">
          Confirmed flights stay locked. Everything else can be edited, checked off, or removed. Changes are saved
          in this browser. Export the JSON if you want a copy on another device.
        </p>
        {message && (
          <p className="banner" role="status">
            {message}
          </p>
        )}
        <div className="day-list">
          {DAYS.map((day) => {
            const items = lily.items.filter((item) => item.day === day.id);
            return (
              <article key={day.id} className="day-card lily-day" id={`lily-${day.id}`}>
                <header className="lily-day-head">
                  <span>
                    <small>{day.weekday}</small>
                    {day.dateLabel}
                  </span>
                  <button
                    type="button"
                    className="btn btn-text"
                    onClick={() => {
                      setEditing(null);
                      setAdding(day.id);
                      setAddForm(EMPTY_FORM);
                      setAddError("");
                    }}
                  >
                    Add a note
                  </button>
                </header>
                {items.length === 0 && <p className="empty">Nothing on this day yet.</p>}
                <ul className="lily-items">
                  {items.map((item) => {
                    const badge = item.done ? "done" : LILY_BADGES[item.id];
                    const isEditing = editing === item.id;
                    return (
                      <li key={item.id} className={item.done ? "is-done" : ""}>
                        <label className="tick">
                          <input
                            type="checkbox"
                            checked={item.done}
                            onChange={() => lily.toggleDone(item.id)}
                            aria-label={`Mark ${item.title} done`}
                          />
                        </label>
                        <div className="lily-body">
                          {isEditing ? (
                            <form
                              className="edit-form"
                              onSubmit={(event) => {
                                event.preventDefault();
                                saveEdit(item);
                              }}
                            >
                              {item.locked ? (
                                <p className="hint">Flight details stay fixed. You can add a personal note.</p>
                              ) : (
                                <div className="form-grid">
                                  <Field label="Time">
                                    <input value={draft.time} onChange={(event) => setDraft({ ...draft, time: event.target.value })} />
                                  </Field>
                                  <Field label="Place">
                                    <input value={draft.location} onChange={(event) => setDraft({ ...draft, location: event.target.value })} />
                                  </Field>
                                  <Field label="Title">
                                    <input
                                      required
                                      value={draft.title}
                                      onChange={(event) => setDraft({ ...draft, title: event.target.value })}
                                    />
                                  </Field>
                                </div>
                              )}
                              <Field label="Note">
                                <textarea
                                  rows={3}
                                  value={draft.note}
                                  onChange={(event) => setDraft({ ...draft, note: event.target.value })}
                                />
                              </Field>
                              <div className="form-actions">
                                <button type="submit" className="btn">
                                  Save
                                </button>
                                <button type="button" className="btn btn-ghost" onClick={() => setEditing(null)}>
                                  Cancel
                                </button>
                              </div>
                            </form>
                          ) : (
                            <>
                              <div className="event-title">
                                <strong>{item.title}</strong>
                                {item.locked && <span className="lock">Locked flight</span>}
                                {badge && <StatusBadge status={badge} />}
                              </div>
                              <p className="event-meta">
                                {item.time}
                                {item.location ? ` · ${item.location}` : ""}
                              </p>
                              {item.note && <p>{item.note}</p>}
                              <div className="item-actions">
                                <button type="button" className="btn btn-text" onClick={() => startEdit(item)}>
                                  Edit
                                </button>
                                {!item.locked && (
                                  <button type="button" className="btn btn-text" onClick={() => lily.deleteItem(item.id)}>
                                    Remove
                                  </button>
                                )}
                              </div>
                            </>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
                {adding === day.id && (
                  <form
                    className="edit-form add-form"
                    onSubmit={(event) => {
                      event.preventDefault();
                      addItem(day.id);
                    }}
                  >
                    <div className="form-grid">
                      <Field label="Time">
                        <input
                          value={addForm.time}
                          placeholder="Morning"
                          onChange={(event) => setAddForm({ ...addForm, time: event.target.value })}
                        />
                      </Field>
                      <Field label="Place">
                        <input
                          value={addForm.location}
                          placeholder="Al Maryah Island"
                          onChange={(event) => setAddForm({ ...addForm, location: event.target.value })}
                        />
                      </Field>
                      <Field label="Title">
                        <input
                          required
                          value={addForm.title}
                          aria-invalid={addError ? true : undefined}
                          onChange={(event) => setAddForm({ ...addForm, title: event.target.value })}
                        />
                      </Field>
                    </div>
                    <Field label="Note">
                      <textarea
                        rows={2}
                        value={addForm.note}
                        onChange={(event) => setAddForm({ ...addForm, note: event.target.value })}
                      />
                    </Field>
                    {addError && <p className="form-error">{addError}</p>}
                    <div className="form-actions">
                      <button type="submit" className="btn">
                        Add to {day.dateLabel}
                      </button>
                      <button type="button" className="btn btn-ghost" onClick={() => setAdding(null)}>
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
