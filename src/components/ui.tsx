import type { ReactNode } from "react";
import type { EventStatus, WorkflowStatus } from "../types";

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
