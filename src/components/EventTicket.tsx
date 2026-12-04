import { useEffect, useRef, useState } from "react";
import { ADFW_TICKET } from "../data";
import { useNav } from "../nav";
import { BadgeRow } from "./ui";

function TicketId({ id }: { id: string }) {
  const codeRef = useRef<HTMLElement>(null);
  const [notice, setNotice] = useState<"idle" | "copied" | "selected">("idle");

  useEffect(() => {
    if (notice === "idle") return;
    const timer = window.setTimeout(() => setNotice("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const copy = async () => {
    const node = codeRef.current;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText(id);
      setNotice("copied");
    } catch {
      if (!node) return;
      const range = document.createRange();
      range.selectNodeContents(node);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setNotice("selected");
    }
  };

  const label = notice === "copied" ? "Copied" : notice === "selected" ? "Selected" : "Copy";

  return (
    <div className="ticket-id-line">
      <code ref={codeRef} className="ticket-id">
        {id}
      </code>
      <button type="button" className="btn btn-ghost ticket-copy" aria-live="polite" onClick={copy}>
        {label}
      </button>
    </div>
  );
}

function TicketBody({ noteId, showOpen }: { noteId: string; showOpen: boolean }) {
  const { go } = useNav();

  return (
    <>
      <a
        className="btn ticket-download"
        href={ADFW_TICKET.download}
        target="_blank"
        rel="noreferrer"
        aria-describedby={noteId}
      >
        Download ticket & QR code
      </a>
      <div className="ticket-main">
        <p className="ticket-type">{ADFW_TICKET.type}</p>
        <div className="ticket-field">
          <p className="kicker">Ticket ID</p>
          <TicketId id={ADFW_TICKET.id} />
        </div>
        <div className="ticket-field">
          <p className="kicker">Venue</p>
          <a className="ticket-venue" href={ADFW_TICKET.map} target="_blank" rel="noreferrer">
            {ADFW_TICKET.venue}
            <span>Map</span>
          </a>
        </div>
      </div>
      <p className="hint ticket-note" id={noteId}>
        If the download link errors, open it from the confirmation email or contact {ADFW_TICKET.help}.
      </p>
      {showOpen && (
        <button type="button" className="btn btn-text ticket-open" onClick={() => go("brant", "brant-ticket")}>
          Open on Brant's page
        </button>
      )}
    </>
  );
}

export function EventTicket({ placement }: { placement: "card" | "glance" }) {
  if (placement === "glance") {
    return (
      <section className="glance" id="ticket-glance" aria-label="Brant's ADFW ticket">
        <div className="section-head">
          <p className="kicker">Event ticket</p>
          <h2>Brant's ADFW ticket</h2>
        </div>
        <div className="ticket-panel">
          <BadgeRow mark="speaker" status="confirmed" />
          <TicketBody noteId="ticket-note-glance" showOpen />
        </div>
      </section>
    );
  }

  return (
    <section className="card ticket-card" id="brant-ticket">
      <div className="section-head">
        <p className="kicker">Show at the door</p>
        <h2>{ADFW_TICKET.event}</h2>
        <BadgeRow mark="speaker" status="confirmed" />
      </div>
      <TicketBody noteId="ticket-note-card" showOpen={false} />
    </section>
  );
}
