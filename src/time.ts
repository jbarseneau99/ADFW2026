export function calendarISO(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function formatZone(date: Date, timeZone: string): { time: string; day: string } {
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
  const day = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(date);
  return { time, day };
}

export function offsetMinutes(timeZone: string, date: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(date);
  const map: Record<string, number> = {};
  for (const part of parts) {
    if (part.type !== "literal") map[part.type] = Number(part.value);
  }
  const hour = map.hour === 24 ? 0 : map.hour;
  const asUTC = Date.UTC(map.year, map.month - 1, map.day, hour, map.minute, map.second);
  return Math.round((asUTC - date.getTime()) / 60000);
}

export function easternLabel(offset: number): string {
  if (offset === -300) return "EST";
  if (offset === -240) return "EDT";
  return "ET";
}

export function hourGap(fromMinutes: number, toMinutes: number): string {
  const hours = (toMinutes - fromMinutes) / 60;
  if (Number.isInteger(hours)) return String(hours);
  return hours.toFixed(1);
}

const TRIP_START = "2026-12-05";
const TRIP_END = "2026-12-12";

function daysBetween(fromIso: string, toIso: string): number {
  const start = Date.parse(`${fromIso}T00:00:00Z`);
  const end = Date.parse(`${toIso}T00:00:00Z`);
  return Math.round((end - start) / 86400000);
}

export function tripPhase(now: Date): { label: string; detail: string } {
  const today = calendarISO(now, "Asia/Dubai");
  if (today < TRIP_START) {
    const count = daysBetween(today, TRIP_START);
    return {
      label: count === 1 ? "Departs tomorrow" : `Departs in ${count} days`,
      detail: "Saturday, Dec 5 · Abu Dhabi time",
    };
  }
  if (today > TRIP_END) {
    return { label: "Trip complete", detail: "Dec 5 – Dec 12, 2026" };
  }
  const dayNumber = daysBetween(TRIP_START, today) + 1;
  return { label: `Day ${dayNumber} of 8`, detail: "Abu Dhabi calendar" };
}
