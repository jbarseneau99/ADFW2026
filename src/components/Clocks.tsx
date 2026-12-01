import { useEffect, useState } from "react";
import { easternLabel, formatZone, hourGap, offsetMinutes, tripPhase } from "../time";

export function useNow(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export function useClockModel(now: Date) {
  const dubai = formatZone(now, "Asia/Dubai");
  const eastern = formatZone(now, "America/New_York");
  const dubaiOffset = offsetMinutes("Asia/Dubai", now);
  const easternOffset = offsetMinutes("America/New_York", now);
  const gap = hourGap(easternOffset, dubaiOffset);
  const et = easternLabel(easternOffset);
  const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const showLocal = localZone !== "Asia/Dubai" && localZone !== "America/New_York" && localZone !== "America/Toronto";
  const local = showLocal ? formatZone(now, localZone) : null;
  return { dubai, eastern, gap, et, local, localZone, phase: tripPhase(now) };
}

export function ClockLine() {
  const model = useClockModel(useNow());
  return (
    <p className="clock-line">
      <span>Abu Dhabi {model.dubai.time} GST</span>
      <span aria-hidden="true">·</span>
      <span>
        New York {model.eastern.time} {model.et}
      </span>
      <span aria-hidden="true">·</span>
      <span>Abu Dhabi is {model.gap}h ahead</span>
    </p>
  );
}

export function ClockBoard() {
  const model = useClockModel(useNow());
  return (
    <div className="clock-board">
      <div className="clock-grid">
        <article className="clock-card">
          <p>Abu Dhabi</p>
          <strong>{model.dubai.time}</strong>
          <span>
            {model.dubai.day} · GST
          </span>
        </article>
        <article className="clock-card">
          <p>New York & Toronto</p>
          <strong>{model.eastern.time}</strong>
          <span>
            {model.eastern.day} · {model.et}
          </span>
        </article>
        {model.local && (
          <article className="clock-card">
            <p>Your time</p>
            <strong>{model.local.time}</strong>
            <span>{model.localZone.replace(/_/g, " ")}</span>
          </article>
        )}
      </div>
      <p className="clock-note">
        Abu Dhabi is {model.gap} hours ahead of New York right now. During Dec 5–12, New York and Toronto are on
        Eastern Standard Time (UTC−5). Abu Dhabi stays on Gulf Standard Time (UTC+4).
      </p>
      <p className="countdown">
        <strong>{model.phase.label}</strong>
        <span>{model.phase.detail}</span>
      </p>
    </div>
  );
}
