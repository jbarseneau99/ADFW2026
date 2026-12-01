import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { CHECKLIST, LILY_DEFAULTS } from "./data";
import {
  freshLily,
  loadChecklist,
  loadLily,
  normalizeLily,
  saveChecklist,
  saveLily,
  serializeLily,
  type LilyState,
} from "./storage";
import type { LilyItem, WorkflowStatus } from "./types";

interface LilyValue {
  items: LilyItem[];
  toggleDone: (id: string) => void;
  updateItem: (id: string, patch: Pick<LilyItem, "time" | "title" | "note" | "location">) => void;
  addItem: (day: string, draft: Pick<LilyItem, "time" | "title" | "note" | "location">) => void;
  deleteItem: (id: string) => void;
  reset: () => void;
  exportJson: () => string;
  importJson: (text: string) => { ok: true } | { ok: false; error: string };
}

const LilyContext = createContext<LilyValue | null>(null);

export function LilyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LilyState>(() => loadLily());

  useEffect(() => {
    saveLily(state);
  }, [state]);

  const value = useMemo<LilyValue>(() => {
    return {
      items: state.items,
      toggleDone: (id) => {
        setState((current) => ({
          ...current,
          items: current.items.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
        }));
      },
      updateItem: (id, patch) => {
        setState((current) => ({
          ...current,
          items: current.items.map((item) => {
            if (item.id !== id) return item;
            if (item.locked) return { ...item, note: patch.note };
            return {
              ...item,
              time: patch.time,
              title: patch.title.trim() || item.title,
              note: patch.note,
              location: patch.location,
            };
          }),
        }));
      },
      addItem: (day, draft) => {
        const title = draft.title.trim();
        if (!title) return;
        const item: LilyItem = {
          id: `custom-${crypto.randomUUID()}`,
          day,
          time: draft.time.trim().slice(0, 40),
          title: title.slice(0, 140),
          note: draft.note.trim().slice(0, 400),
          location: draft.location.trim().slice(0, 80),
          locked: false,
          done: false,
        };
        setState((current) => ({ ...current, items: [...current.items, item] }));
      },
      deleteItem: (id) => {
        setState((current) => {
          const target = current.items.find((item) => item.id === id);
          if (!target || target.locked) return current;
          const dismissed = LILY_DEFAULTS.some((item) => item.id === id)
            ? [...current.dismissed, id]
            : current.dismissed;
          return {
            items: current.items.filter((item) => item.id !== id),
            dismissed,
          };
        });
      },
      reset: () => setState(freshLily()),
      exportJson: () => serializeLily(state),
      importJson: (text) => {
        try {
          const parsed = normalizeLily(JSON.parse(text));
          if (!parsed) return { ok: false, error: "That file is not a schedule export from this page." };
          setState(parsed);
          return { ok: true };
        } catch {
          return { ok: false, error: "That file could not be read as JSON." };
        }
      },
    };
  }, [state]);

  return <LilyContext.Provider value={value}>{children}</LilyContext.Provider>;
}

export function useLily(): LilyValue {
  const value = useContext(LilyContext);
  if (!value) throw new Error("useLily must be used inside LilyProvider");
  return value;
}

interface CheckValue {
  statusOf: (id: string) => WorkflowStatus;
  toggle: (id: string) => void;
  reset: () => void;
  doneCount: number;
  total: number;
}

const CheckContext = createContext<CheckValue | null>(null);

export function ChecklistProvider({ children }: { children: ReactNode }) {
  const [overrides, setOverrides] = useState<Record<string, WorkflowStatus>>(() =>
    loadChecklist(CHECKLIST.map((item) => item.id)),
  );

  useEffect(() => {
    saveChecklist(overrides);
  }, [overrides]);

  const value = useMemo<CheckValue>(() => {
    const statusOf = (id: string): WorkflowStatus => {
      const base = CHECKLIST.find((item) => item.id === id);
      return overrides[id] ?? base?.status ?? "pending";
    };
    const doneCount = CHECKLIST.filter((item) => statusOf(item.id) === "done").length;
    return {
      statusOf,
      doneCount,
      total: CHECKLIST.length,
      toggle: (id) => {
        setOverrides((current) => {
          const base = CHECKLIST.find((item) => item.id === id);
          if (!base) return current;
          const shown = current[id] ?? base.status;
          const next: WorkflowStatus = shown === "done" ? (base.status === "done" ? "pending" : base.status) : "done";
          const copy = { ...current };
          if (next === base.status) delete copy[id];
          else copy[id] = next;
          return copy;
        });
      },
      reset: () => setOverrides({}),
    };
  }, [overrides]);

  return <CheckContext.Provider value={value}>{children}</CheckContext.Provider>;
}

export function useChecklist(): CheckValue {
  const value = useContext(CheckContext);
  if (!value) throw new Error("useChecklist must be used inside ChecklistProvider");
  return value;
}
