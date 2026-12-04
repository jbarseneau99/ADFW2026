import { Chrome } from "./components/Chrome";
import { AaronView } from "./components/AaronView";
import { BrantView } from "./components/BrantView";
import { ChecklistView } from "./components/ChecklistView";
import { DossiersView } from "./components/DossiersView";
import { LilyView } from "./components/LilyView";
import { Summary } from "./components/Summary";
import { ExploreView } from "./components/ExploreView";
import { TimelineView } from "./components/TimelineView";
import { NavProvider, useNav } from "./nav";
import { ViewportSync } from "./viewport";
import { ChecklistProvider, LilyProvider } from "./state";

function Panels() {
  const { view } = useNav();
  return (
    <main id="content" className="wrap">
      <div id={`panel-${view}`} role="tabpanel" aria-labelledby={`tab-${view}`}>
        {view === "summary" && <Summary />}
        {view === "brant" && <BrantView />}
        {view === "lily" && <LilyView />}
        {view === "timeline" && <TimelineView />}
        {view === "dossiers" && <DossiersView />}
        {view === "aaron" && <AaronView />}
        {view === "explore" && <ExploreView />}
        {view === "checklist" && <ChecklistView />}
      </div>
    </main>
  );
}

function Shell() {
  return (
    <div className="page">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Chrome />
      <Panels />
      <footer className="footer wrap">
        <p>Lily and Brant's Excellent Adventure · ADFW 2026</p>
        <p>
          Notes and checklist ticks stay in this browser. Booking references, document numbers, phone numbers, and
          personal email addresses are left off this page on purpose.
        </p>
      </footer>
    </div>
  );
}

export function App() {
  return (
    <NavProvider>
      <ViewportSync />
      <LilyProvider>
        <ChecklistProvider>
          <Shell />
        </ChecklistProvider>
      </LilyProvider>
    </NavProvider>
  );
}
