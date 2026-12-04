import type { LoopStatus } from "./types";

export interface AaronLoop {
  id: string;
  title: string;
  status: LoopStatus;
  context: string;
  when?: string;
  /** Quieter hold. Still open, but not the thing to chase first. */
  quiet?: boolean;
}

export interface AaronSection {
  id: string;
  kicker: string;
  title: string;
  items: AaronLoop[];
}

/**
 * Open loops only. Completed work stays off this list.
 * Wording is generic on purpose: this page is public.
 */
export const AARON_SECTIONS: AaronSection[] = [
  {
    id: "owe-aaron",
    kicker: "With me",
    title: "Things I owe Aaron",
    items: [
      {
        id: "falconnect-paid",
        title: "Confirm the Falconnect concierge payment has landed",
        status: "in-progress",
        context: "I requested the invoice and have it. Aaron said he is checking whether the wire has landed.",
      },
      {
        id: "connect-brad",
        title: "Connect Aaron with Brad if the payment is not already sent",
        status: "open",
        context: "This may already be moot if the wire is in motion.",
      },
      {
        id: "confirm-arrival",
        title: "Confirm travel and arrival with Aaron",
        status: "open",
        context: "Arrival is booked. This is just the confirmation to him.",
        when: "Sun Dec 6",
      },
      {
        id: "invite-meetings",
        title: "Invite Aaron to the relevant meetings and the Friday desert dinner",
        status: "open",
        context: "Only if that has not already happened off this page.",
        when: "Fri Dec 11",
      },
    ],
  },
  {
    id: "aaron-owes",
    kicker: "With Aaron",
    title: "Things Aaron owes me",
    items: [
      {
        id: "introductions",
        title: "Introductions and meeting facilitation",
        status: "in-progress",
        context: "He has the target list and is arranging meetings and roundtable overlaps.",
      },
      {
        id: "wire-received",
        title: "Confirm the concierge wire has been received",
        status: "waiting",
        context: "In progress on his side. He said he would check.",
      },
      {
        id: "welcome-pack",
        title: "Send the Falconnect welcome pack",
        status: "open",
        context: "If it has not already been sent off this page.",
      },
      {
        id: "deck-agreement",
        title: "Send the ATS Equities deck and the concierge agreement",
        status: "open",
        context: "The capital-advisory deck and the written service agreement. I already have the invoice.",
      },
      {
        id: "dinner-names",
        title: "A first pass at Friday dinner guests, and any Sunday hospitality update",
        status: "open",
        context: "Guest names for the desert dinner, plus whatever is new on Sunday hospitality.",
        when: "Sun Dec 6 · Fri Dec 11",
      },
      {
        id: "speakers-support",
        title: "Confirm whether speakers support still needs anything",
        status: "waiting",
        context: "After the permit. Nothing else to chase until he says so.",
        quiet: true,
      },
    ],
  },
];
