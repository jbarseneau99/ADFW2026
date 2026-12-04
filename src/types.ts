export type ViewId = "summary" | "brant" | "lily" | "timeline" | "dossiers" | "aaron" | "explore" | "checklist";

export type EventStatus = "confirmed" | "pending" | "scheduled" | "in-progress";

/** On-stage panel, or the speakers' welcome rather than a panel slot. */
export type SpeakerMark = "speaker" | "invite";

export type WorkflowStatus = "pending" | "in-progress" | "done";

/** Open loop on the Aaron tab. Waiting is a hold, quieter than in progress. */
export type LoopStatus = "open" | "in-progress" | "waiting";

export type Category = "travel" | "hotel" | "adfw" | "desert";

export interface LilyItem {
  id: string;
  day: string;
  time: string;
  title: string;
  note: string;
  location: string;
  locked: boolean;
  done: boolean;
}

export interface AgendaEvent {
  id: string;
  time: string;
  title: string;
  detail: string;
  location: string;
  status: EventStatus;
  mark?: SpeakerMark;
  /** Dossier id, opened from the Dossiers tab. */
  dossierId?: string;
}

export interface AgendaDay {
  id: string;
  title: string;
  summary: string;
  status: EventStatus;
  events: AgendaEvent[];
}

export interface CheckItem {
  id: string;
  title: string;
  detail: string;
  category: Category;
  status: WorkflowStatus;
}

export interface SpeakingSlot {
  id: string;
  when: string;
  time: string;
  title: string;
  quote?: string;
  place: string;
  status: EventStatus;
  mark: SpeakerMark;
}
