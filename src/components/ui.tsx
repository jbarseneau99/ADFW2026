import { useRef, type ReactNode } from "react";
import type { EventStatus, LoopStatus, SpeakerMark, WorkflowStatus } from "../types";
import { scrollClass, useScrollEdges } from "../viewport";

const LABELS: Record<EventStatus | WorkflowStatus, string> = {
  confirmed: "Confirmed",
  pending: "Pending",
  scheduled: "Scheduled",
  "in-progress": "In Progress",
  done: "Done",
};

export function StatusBadge({ status }: { status: EventStatus | WorkflowStatus }) {
  return <span className={`badge badge-${status}`}>{LABELS[status]}</span>;
}

const LOOP_LABEL: Record<LoopStatus, string> = {
  open: "Open",
  "in-progress": "In Progress",
  waiting: "Waiting",
};

export function LoopBadge({ status }: { status: LoopStatus }) {
  return <span className={`badge badge-${status}`}>{LOOP_LABEL[status]}</span>;
}

const SPEAKER_LABEL: Record<SpeakerMark | "profile", string> = {
  speaker: "Speaker",
  invite: "Speaker Invite",
  profile: "ADFW 2026 Speaker",
};

function MicIcon() {
  return (
    <svg className="speaker-mic" viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 1.15a2.35 2.35 0 0 0-2.35 2.35v3.25a2.35 2.35 0 0 0 4.7 0V3.5A2.35 2.35 0 0 0 8 1.15Z"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        d="M4.15 7.05a3.85 3.85 0 0 0 7.7 0M8 10.9v2.35M6.05 13.55h3.9"
      />
    </svg>
  );
}

export function SpeakerBadge({
  kind,
  compact = false,
}: {
  kind: SpeakerMark | "profile";
  compact?: boolean;
}) {
  return (
    <span className={`speaker-pill speaker-${kind}${compact ? " is-compact" : ""}`}>
      <MicIcon />
      {SPEAKER_LABEL[kind]}
    </span>
  );
}

export function BadgeRow({
  mark,
  status,
}: {
  mark?: SpeakerMark;
  status: EventStatus | WorkflowStatus;
}) {
  return (
    <span className="badge-row">
      {mark && <SpeakerBadge kind={mark} />}
      <StatusBadge status={status} />
    </span>
  );
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (id: T) => void;
}) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          className={value === option.id ? "on" : ""}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Route({
  flight,
  meta,
  pending,
  depart,
  arrive,
}: {
  flight: string;
  meta: string;
  pending?: boolean;
  depart: { code: string; place: string; when: string };
  arrive: { code: string; place: string; when: string };
}) {
  return (
    <div className={pending ? "route route-pending" : "route"}>
      <div className="route-end">
        <strong>{depart.code}</strong>
        <span>{depart.place}</span>
        <em>{depart.when}</em>
      </div>
      <div className="route-line">
        <span>{flight}</span>
        <i aria-hidden="true" />
        <small>{meta}</small>
      </div>
      <div className="route-end route-end-right">
        <strong>{arrive.code}</strong>
        <span>{arrive.place}</span>
        <em>{arrive.when}</em>
      </div>
    </div>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h10M11 6l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ScrollRow({
  className,
  label,
  children,
}: {
  className: string;
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const edges = useScrollEdges(ref);
  return (
    <div ref={ref} className={`${className}${scrollClass(edges)}`} role="group" aria-label={label}>
      {children}
    </div>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}
