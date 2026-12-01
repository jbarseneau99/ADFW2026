import { useMemo, useState } from "react";
import { CHECKLIST } from "../data";
import { useChecklist } from "../state";
import type { Category, WorkflowStatus } from "../types";
import { Segmented, StatusBadge } from "./ui";

const STATUS_FILTERS: { id: "all" | WorkflowStatus; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "in-progress", label: "In Progress" },
  { id: "done", label: "Done" },
];

const CATEGORY_FILTERS: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "travel", label: "Travel" },
  { id: "hotel", label: "Hotel" },
  { id: "adfw", label: "ADFW" },
  { id: "desert", label: "Desert" },
];

const CATEGORY_LABEL: Record<Category, string> = {
  travel: "Travel",
  hotel: "Hotel",
  adfw: "ADFW",
  desert: "Desert",
};

export function ChecklistView() {
  const checklist = useChecklist();
  const [status, setStatus] = useState<(typeof STATUS_FILTERS)[number]["id"]>("all");
  const [category, setCategory] = useState<(typeof CATEGORY_FILTERS)[number]["id"]>("all");
  const [confirmReset, setConfirmReset] = useState(false);

  const visible = useMemo(
    () =>
      CHECKLIST.filter((item) => {
        const shown = checklist.statusOf(item.id);
        if (status !== "all" && shown !== status) return false;
        if (category !== "all" && item.category !== category) return false;
        return true;
      }),
    [checklist, status, category],
  );

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="kicker">Running list</p>
        <h1>Checklist</h1>
        <p>
          {checklist.doneCount} of {checklist.total} done. Checking an item marks it done. Unchecking restores its
          original status. The ticks stay in this browser.
        </p>
        <progress value={checklist.doneCount} max={checklist.total} aria-label="Checklist progress" />
      </header>

      <div className="filters">
        <div>
          <p className="kicker">Status</p>
          <Segmented label="Status" value={status} options={STATUS_FILTERS} onChange={setStatus} />
        </div>
        <div>
          <p className="kicker">Category</p>
          <Segmented label="Category" value={category} options={CATEGORY_FILTERS} onChange={setCategory} />
        </div>
      </div>

      <div className="toolbar">
        {confirmReset ? (
          <span className="confirm">
            Restore the original checklist?
            <button
              type="button"
              className="btn"
              onClick={() => {
                checklist.reset();
                setConfirmReset(false);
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

      {visible.length === 0 ? (
        <p className="empty card">Nothing in this view. Try another filter.</p>
      ) : (
        <ul className="check-list">
          {visible.map((item) => {
            const shown = checklist.statusOf(item.id);
            return (
              <li key={item.id} className={shown === "done" ? "is-done" : ""}>
                <label>
                  <input
                    type="checkbox"
                    checked={shown === "done"}
                    onChange={() => checklist.toggle(item.id)}
                  />
                  <span>
                    <span className="check-title">{item.title}</span>
                    <span className="check-detail">{item.detail}</span>
                  </span>
                </label>
                <span className="check-meta">
                  <span className={`cat cat-${item.category}`}>{CATEGORY_LABEL[item.category]}</span>
                  <StatusBadge status={shown} />
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
