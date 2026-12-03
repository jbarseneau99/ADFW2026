import { DAY_IDS, DAYS, LILY_DEFAULTS } from "./data";
import type { LilyItem, WorkflowStatus } from "./types";

export const LILY_KEY = "adfw2026.lily.v1";
export const CHECK_KEY = "adfw2026.checklist.v1";

const LILY_KIND = "adfw2026-lily-schedule";
const DEFAULT_IDS = new Set(LILY_DEFAULTS.map((item) => item.id));
const LOCKED = new Map(LILY_DEFAULTS.filter((item) => item.locked).map((item) => [item.id, item]));

/** Earlier published copy of an editable default. An untouched saved row takes the new copy. */
const REPLACED_DEFAULTS: Record<string, { time: string; title: string; note: string; location: string }> = {
  "lily-dec6-arrive": {
    time: "7:40 PM GST",
    title: "Arrive Abu Dhabi on EY 4",
    note: "Nonstop from JFK into AUH Terminal A. The Speakers' Welcome at Zayed National Museum is earlier the same day, 9:00 AM – 12:00 PM GST, before this landing.",
    location: "AUH Terminal A",
  },
  "lily-dec6-hotel": {
    time: "Evening",
    title: "City hotel with Brant",
    note: "Four Seasons Hotel Abu Dhabi at Al Maryah Island, through Thursday morning. Suite confirmation is still pending.",
    location: "Al Maryah Island",
  },
};
const WORKFLOW = new Set<WorkflowStatus>(["pending", "in-progress", "done"]);

export interface LilyState {
  items: LilyItem[];
  dismissed: string[];
}

export function freshLily(): LilyState {
  return {
    items: LILY_DEFAULTS.map((item) => ({ ...item })),
    dismissed: [],
  };
}

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Private mode or a full disk should not break the page. */
  }
}

function clip(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function clipBlock(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, max);
}

function blockedId(id: string): boolean {
  return id === "__proto__" || id === "constructor" || id === "prototype";
}

function sanitizeItem(entry: unknown): LilyItem | null {
  if (!entry || typeof entry !== "object") return null;
  const record = entry as Record<string, unknown>;
  const id = typeof record.id === "string" ? record.id.trim().slice(0, 80) : "";
  const day = typeof record.day === "string" ? record.day : "";
  if (!id || blockedId(id) || !DAY_IDS.has(day)) return null;
  const title = clip(record.title, 140);
  if (!title) return null;
  return {
    id,
    day,
    time: clip(record.time, 40),
    title,
    note: clipBlock(record.note, 400),
    location: clip(record.location, 80),
    locked: false,
    done: Boolean(record.done),
  };
}

function orderItems(items: LilyItem[]): LilyItem[] {
  const grouped = new Map<string, LilyItem[]>();
  for (const item of items) {
    const list = grouped.get(item.day) ?? [];
    list.push(item);
    grouped.set(item.day, list);
  }
  const ordered: LilyItem[] = [];
  for (const day of DAYS) {
    ordered.push(...(grouped.get(day.id) ?? []));
  }
  return ordered;
}

export function normalizeLily(raw: unknown): LilyState | null {
  if (!raw || typeof raw !== "object") return null;
  const record = raw as Record<string, unknown>;
  if (record.version !== 1 || record.kind !== LILY_KIND || !Array.isArray(record.items)) return null;

  const dismissed = Array.isArray(record.dismissed)
    ? record.dismissed.filter(
        (id): id is string => typeof id === "string" && DEFAULT_IDS.has(id) && !LOCKED.has(id),
      )
    : [];
  const dismissedSet = new Set(dismissed);
  const items: LilyItem[] = [];
  const seen = new Set<string>();

  for (const entry of record.items) {
    const item = sanitizeItem(entry);
    if (!item || seen.has(item.id)) continue;
    if (items.length >= 80 && !LOCKED.has(item.id)) continue;
    seen.add(item.id);
    const locked = LOCKED.get(item.id);
    if (locked) {
      const previous = REPLACED_DEFAULTS[item.id];
      const note = previous && item.note === previous.note ? locked.note : item.note;
      items.push({ ...locked, note, done: item.done });
      continue;
    }
    const base = LILY_DEFAULTS.find((candidate) => candidate.id === item.id);
    if (base) {
      const previous = REPLACED_DEFAULTS[item.id];
      const stillOriginal =
        previous !== undefined &&
        item.time === previous.time &&
        item.title === previous.title &&
        item.note === previous.note &&
        item.location === previous.location;
      if (stillOriginal) {
        items.push({ ...base, done: item.done });
        continue;
      }
      items.push({
        ...base,
        time: item.time || base.time,
        title: item.title,
        note: item.note,
        location: item.location || base.location,
        done: item.done,
        locked: false,
      });
      continue;
    }
    items.push(item);
  }

  for (const preset of LILY_DEFAULTS) {
    if (seen.has(preset.id) || dismissedSet.has(preset.id)) continue;
    items.push({ ...preset });
  }

  return { items: orderItems(items), dismissed };
}

export function serializeLily(state: LilyState): string {
  return JSON.stringify(
    {
      version: 1,
      kind: LILY_KIND,
      items: state.items,
      dismissed: state.dismissed,
    },
    null,
    2,
  );
}

export function loadLily(): LilyState {
  const raw = readStorage(LILY_KEY);
  if (!raw) return freshLily();
  try {
    return normalizeLily(JSON.parse(raw)) ?? freshLily();
  } catch {
    return freshLily();
  }
}

export function saveLily(state: LilyState): void {
  writeStorage(LILY_KEY, serializeLily(state));
}

export function loadChecklist(knownIds: string[]): Record<string, WorkflowStatus> {
  const raw = readStorage(CHECK_KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as { version?: number; overrides?: Record<string, unknown> };
    if (!parsed || parsed.version !== 1 || !parsed.overrides || typeof parsed.overrides !== "object") return {};
    const known = new Set(knownIds);
    const overrides: Record<string, WorkflowStatus> = {};
    for (const [id, status] of Object.entries(parsed.overrides)) {
      if (known.has(id) && typeof status === "string" && WORKFLOW.has(status as WorkflowStatus)) {
        overrides[id] = status as WorkflowStatus;
      }
    }
    return overrides;
  } catch {
    return {};
  }
}

export function saveChecklist(overrides: Record<string, WorkflowStatus>): void {
  writeStorage(CHECK_KEY, JSON.stringify({ version: 1, overrides }));
}

const EXPLORE_KEY = "adfw2026.explore.v1";

export function loadExplore(knownIds: string[]): string[] {
  const raw = readStorage(EXPLORE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as { version?: number; saved?: unknown };
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.saved)) return [];
    const known = new Set(knownIds);
    return parsed.saved.filter((id): id is string => typeof id === "string" && known.has(id));
  } catch {
    return [];
  }
}

export function saveExplore(saved: string[]): void {
  writeStorage(EXPLORE_KEY, JSON.stringify({ version: 1, saved }));
}
