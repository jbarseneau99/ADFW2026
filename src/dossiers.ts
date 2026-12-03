import type { EventStatus } from "./types";

export interface DossierSource {
  label: string;
  href: string;
}

export interface DossierSection {
  id: string;
  nav: string;
  title: string;
  blocks: DossierBlock[];
}

export type DossierBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "facts"; items: { term: string; detail: string }[] }
  | { type: "callout"; tone: "warning" | "info"; title?: string; text: string }
  | { type: "table"; caption: string; columns: string[]; rows: string[][]; note?: string }
  | { type: "agenda"; items: { time: string; title: string; detail: string }[] }
  | { type: "sources" };

export interface Dossier {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  whenLabel: string;
  timeLabel: string;
  whereLabel: string;
  status: EventStatus;
  scheduleEventId: string;
  timelinePlotId: string;
  sections: DossierSection[];
  sources: DossierSource[];
}

export const DOSSIERS: Dossier[] = [
  {
    id: "julien-pageaud",
    title: "Julien Pageaud & Sparkle Ventures — ADFW 2026 Dossier",
    shortTitle: "Julien Pageaud & Sparkle Ventures",
    summary:
      "Pre-meeting brief for coffee on Mon Dec 7, 2026 at 10:00 AM GST (Abu Dhabi). Credible finance and defense background, but the space-tech portfolio he cites is not publicly verifiable and the firm's disclosed track record is Web3.",
    whenLabel: "Mon Dec 7",
    timeLabel: "10:00 AM GST",
    whereLabel: "Speakers Lounge, ADGM",
    status: "confirmed",
    scheduleEventId: "brant-2026-12-07",
    timelinePlotId: "brant-julien",
    sources: [
      { label: "Sparkle Ventures", href: "https://sparkle.vc/" },
      { label: "Sparkle Ventures on LinkedIn", href: "https://www.linkedin.com/company/sparkle-ventures/" },
      { label: "Julien Pageaud on LinkedIn", href: "https://linkedin.com/in/julien-pageaud-5ba56b10" },
      {
        label: "Gaebler — Sparkle Ventures",
        href: "https://www.gaebler.com/VC-Investors-9B32FCB4-9609-46DF-8FFA-379329B7C78A-Sparkle-Ventures",
      },
      {
        label: "RootData — Sparkle Ventures",
        href: "http://www.rootdata.com/investors/detail/Sparkle%20Ventures?k=NjU4",
      },
      {
        label: "Chainwire — LBank Labs invests in Sparkle Ventures (Jun 1, 2023)",
        href: "https://chainwire.org/2023/06/01/lbank-labs-invests-in-sparkle-ventures-to-ignite-innovation-in-web3/",
      },
      {
        label: "Startupticker — Freename seed round (Sep 12, 2023)",
        href: "https://www.startupticker.ch/en/news/freename-ag-closes-seed-round-with-2-5-million",
      },
      {
        label: "MBZUAI Palmside Chat on LinkedIn (May 29, 2025)",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7333791460011540482",
      },
      {
        label: "MBZUAI Incubation and Entrepreneurship Center",
        href: "https://mbzuai.ac.ae/innovation-partnerships/incubation-entrepreneurship-center",
      },
      { label: "EuroQuity — Sparkle Ventures", href: "https://www.euroquity.com/en/investor/sparkle-ventures" },
      {
        label: "Alion — United States space investors (Nov 2026)",
        href: "https://alion.io/startup-investors/united-states/space",
      },
      { label: "NewSpace.im — funding", href: "https://www.newspace.im/funding" },
    ],
    sections: [
      {
        id: "julien-snapshot",
        nav: "Snapshot",
        title: "Meeting Snapshot",
        blocks: [
          {
            type: "facts",
            items: [
              { term: "When", detail: "Monday, Dec 7, 2026 · 10:00 AM GST (Abu Dhabi)" },
              {
                term: "Where",
                detail: "Speakers Lounge, ADGM (Brant has access; Julien suggested ADGM, Brant confirmed Dec 3)",
              },
              { term: "Format", detail: "Coffee; plan for 30–45 minutes" },
              {
                term: "Who",
                detail: "Julien Pageaud (julien@sparkle.vc), General Partner / Managing Partner, Sparkle Ventures",
              },
              {
                term: "Introduced by",
                detail:
                  "Aaron Burnett (Mach33 Founder & Group CEO), after an intro call that Julien's emails date to around Tue Nov 10, 2026, 9 AM ET",
              },
              {
                term: "Julien's stated agenda",
                detail:
                  "Co-investment, shared research and deal flow, and connecting Mach33 companies with Gulf and European investors (Nov 3 email)",
              },
            ],
          },
        ],
      },
      {
        id: "julien-take",
        nav: "Executive take",
        title: "Executive Take",
        blocks: [
          {
            type: "callout",
            tone: "warning",
            title: "Bottom line",
            text: "Take the meeting, but treat the four space names as a claim to verify, not a fact. No public source found links Sparkle to SpaceX, Impulse Space, Starcloud or Loft Orbital. Ask how he holds each position, and in which vehicle.",
          },
          {
            type: "ul",
            items: [
              "Who he is: Abu Dhabi-based ex-banker (Barclays, Goldman Sachs, Nomura) and former defense R&D engineer (Safran), running a very small Luxembourg-registered fund manager and advisor.",
              "What he pitches: a bridge between US deep tech and Gulf strategic capital, plus European space and defense programs, framed as complementary to Mach33's research.",
              "What he could bring to Mach33 and Expansion One: Gulf and European LP introductions, co-investment access, and placement of Mach33-covered companies. Mach33 could bring research depth, which he praised on the intro call.",
              "What to probe: the space portfolio, the real Gulf LP relationships, what \"scaling onto a larger platform\" means, and whether he is raising capital himself.",
            ],
          },
        ],
      },
      {
        id: "julien-profile",
        nav: "Profile",
        title: "Julien Pageaud — Profile & Positioning",
        blocks: [
          {
            type: "p",
            text: "Career arc from public profiles (LinkedIn data via search aggregator; years only, so dates are approximate). His own description in the Nov 16 email: \"a dual career spanning Aerospace/Defense and Banking/Innovation.\"",
          },
          {
            type: "table",
            caption: "Career",
            columns: ["Years", "Role", "Organization", "Note"],
            rows: [
              [
                "2000–2003",
                "Physicist; computer vision R&D engineer",
                "TotalEnergies; Safran",
                "Guidance-head R&D for the AASM air-to-ground missile",
              ],
              ["2004–2006", "Associate", "BNP Paribas", "Banking entry after ESSEC MSc Finance"],
              ["2007–2014", "Director", "Barclays Investment Bank", "Seven years"],
              ["2015–2017", "Executive Director", "Goldman Sachs", "Two years"],
              [
                "2017–2021",
                "Strategic Investments and Tech Lead",
                "Nomura (later Laser Digital / Nomura Digital)",
                "A 2023 press release calls him former head of strategic investments and tech lead there",
              ],
              [
                "2022–present",
                "Founder, Managing Partner / General Partner",
                "Sparkle Ventures",
                "Founding year given as 2021 or 2022 depending on source",
              ],
              [
                "Jan 2024–present",
                "Advisor / mentor, Incubation and Entrepreneurship Center",
                "MBZUAI, Abu Dhabi",
                "Listed as General Partner, Sparkle Ventures, on MBZUAI's mentor page",
              ],
            ],
          },
          {
            type: "ul",
            items: [
              "Education: Engineer's degree, Arts et Métiers (1999–2002); MAS Quantum Physics, Université Paris-Est Marne-la-Vallée (2001–02); MSc Finance, ESSEC (2003–04)",
              "Based in: Abu Dhabi, UAE (LinkedIn)",
              "Public voice: MBZUAI 'Palmside Chat Quick Bytes' interview, May 2025: Internet vs. AI revolution, UAE as global AI hub, value capture in the AI era. Argues UAE and Europe could form a 'third global bloc'.",
              "Board seats: None found beyond his Sparkle role (Crunchbase) and the MBZUAI advisory role.",
            ],
          },
          { type: "h", text: "From the Nov 3 – Dec 2 email thread" },
          {
            type: "ul",
            items: [
              "Nov 3: cold outreach to Aaron after the Seattle Space Superiority Summit. Cites offices in New York, Abu Dhabi and Luxembourg, and 'Gulf sovereign and strategic capital and European space and defence programmes.'",
              "Nov 3: says 'Since 2025, we have invested in SpaceX, Impulse Space, Starcloud and Loft Orbital.' Proposes co-investment, shared research and deal flow, and connecting Mach33 companies with Gulf and European investors.",
              "Nov 16 (after the intro call): says the call validated his understanding of Aaron's 'recent success and the quality of your research.' Says he is 'currently scaling my business onto a larger platform.' Attached a one-page positioning summary and asked to meet 'Jo' in Abu Dhabi.",
              "Dec 2–3: Aaron looped Brant in; Brant confirmed he is in Abu Dhabi Sunday through Saturday; Julien proposed Monday 10 AM at ADGM.",
            ],
          },
          {
            type: "callout",
            tone: "info",
            text: "The Nov 16 one-page positioning summary could not be retrieved: the Nov 16 message is not in Brant's mailbox (only quoted in later replies, no attachments visible), and no Fireflies recording of Aaron's intro call exists. Ask Aaron to forward the PDF and his call notes before Monday. Everything above on that call comes from Julien's own emails.",
          },
        ],
      },
      {
        id: "julien-firm",
        nav: "Sparkle",
        title: "Sparkle Ventures — Firm & Portfolio",
        blocks: [
          {
            type: "ul",
            items: [
              "Structure: Sparkle Ventures GP, a Luxembourg S.à r.l. registered with the CSSF (from Julien's email signature; not independently checked against the CSSF register)",
              "Self-description (site): 'A cross-border boutique operating at the intersection of US technology and Middle Eastern strategic capital … both a fund manager and a specialized advisor' (sparkle.vc)",
              "Self-description (LinkedIn): 'Merchant bank dedicated to Deep Tech.' Eight verticals: Physical AI, dual-use defense, space, energy and fusion, semiconductors, biotech, cybersecurity, industrial climate tech. Invests in US growth and late-stage companies (Series B onward) and channels deals to Gulf institutional capital, especially ADIO clusters.",
              "Offices: Luxembourg (HQ) and Abu Dhabi stated by Julien and listed on public profiles. Paris appears on LinkedIn and EuroQuity. New York is stated by Julien but no public confirmation was found.",
              "Team: Julien Pageaud (GP). Thibaut Chessé (research partner, formerly Tezos tech adoption). Victoria Reullin (COO & global strategist, per RootData). LinkedIn shows 1 to 6 employees depending on the snapshot.",
              "Fund size / AUM: Not public. Gaebler lists 'Funds Raised: Unknown'; no fund closings recorded.",
              "History: Started as a Web3 fund manager 'in conjunction with Animoca Brands' (2023 press). LBank Labs invested in the manager in 2023. LinkedIn says that since 2025 it invests in Space Tech, AI and Robotics, and Defense and Resilience.",
              "Crunchbase: 18 recorded investments; stage listed as seed and early-stage; description still reads Web3 and tokens; 1–10 employees.",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            text: "Every disclosed investment found is crypto, Web3, gaming or AI infrastructure. The last disclosed round is July 2025 (Freename). The space and defense positioning is new and has no public deal record yet.",
          },
          { type: "h", text: "Space names Julien cited" },
          {
            type: "table",
            caption: "Verification of the four space names",
            columns: ["Company", "Focus", "Sparkle stake publicly verified?", "Public investors seen", "Mach33 overlap"],
            rows: [
              [
                "SpaceX",
                "Launch, Starlink, AI compute",
                "No",
                "Space Capital, Earthrise, Future Ventures, Space.VC and others",
                "Heavy: GigaModel V2, Starship compute and orbital data center research",
              ],
              [
                "Impulse Space",
                "In-space mobility",
                "No",
                "137 Ventures, Banner VC ($500M Series D, June 2026), RTX Ventures",
                "No Impulse report found; Mach33 published a Portal Space report in the same segment",
              ],
              [
                "Starcloud",
                "Orbital data centers",
                "No",
                "Benchmark, EQT Ventures ($170M Series A, Mar 2026); Soma, NFX, Harpoon",
                "Strong: news coverage and orbital data center research series",
              ],
              [
                "Loft Orbital",
                "Satellite-as-a-service",
                "No",
                "Space.VC, Gaingels, BlackRock",
                "None found in Mach33 research",
              ],
            ],
            note: "'Not verified' means absent from the databases and press searched, not proof he is not an investor. Late-stage SpaceX exposure in particular is often held through SPVs or secondary vehicles that do not appear in public lists.",
          },
          { type: "h", text: "Disclosed portfolio (Web3 era)" },
          {
            type: "table",
            caption: "Disclosed portfolio",
            columns: ["Company", "Focus", "Round", "Sources"],
            rows: [
              ["Kiln", "Institutional staking infrastructure", "2022 (Gaebler); named in 2023 press", "Gaebler, Chainwire"],
              ["Freename", "Web3 domains (lead in seed)", "Seed 2023; Series A Jul 2025", "Startupticker, Crunchbase, Gaebler"],
              ["Absolute Labs", "Web3 CRM and engagement", "Seed Apr 2023", "Crunchbase, Gaebler"],
              ["Polyhedra", "Zero-knowledge infrastructure", "Named in 2023 press", "Chainwire"],
              ["Helika", "Web3 gaming analytics", "Seed 2023; Series A 2024", "Gaebler"],
              ["NFTPort", "NFT infrastructure and APIs", "Series A Jun 2022", "Gaebler"],
              ["Immortal Game", "Chess platform", "Series A Sep 2022", "Gaebler"],
              ["Katara", "Web3", "Seed Aug 2024", "Gaebler"],
              ["Naoma", "Not confirmed", "Seed Feb 2026 (latest recorded)", "Gaebler"],
              [
                "Also listed",
                "Cometh, ChainOpera, Almanak, Lighthouse Labs and others",
                "Various",
                "RootData, CoinQm",
              ],
            ],
            note: "Round amounts on third-party sites are for the entire raise, not Sparkle's check. Sparkle's own checks and ownership are undisclosed.",
          },
        ],
      },
      {
        id: "julien-fit",
        nav: "Fit & questions",
        title: "Strategic Fit, Diligence Questions & Watch-outs",
        blocks: [
          { type: "h", text: "Fit" },
          {
            type: "ul",
            items: [
              "Gulf and European LP access: Plausibly real: Abu Dhabi base, MBZUAI role, ADIO-focused positioning. Names and commitments are not public.",
              "Co-investment in Expansion One: Could suit a $150M Series A–C space fund if Sparkle brings sovereign or strategic capital. Needs proof of closed deals.",
              "Research for deal flow: He values Mach33's research. Clarify what he wants access to and on what terms.",
            ],
          },
          { type: "h", text: "Watch" },
          {
            type: "ul",
            items: [
              "Track record mismatch: Crypto-era portfolio versus space and defense claims.",
              "Tiny platform: 1 to 6 staff; fund size and AUM not public.",
              "Inconsistent descriptions: Offices, founding year and mandate (seed Web3 versus Series B+ deep tech) vary by source.",
            ],
          },
          { type: "h", text: "Diligence questions" },
          {
            type: "ol",
            items: [
              "SpaceX, Impulse Space, Starcloud, Loft Orbital: direct equity, SPV units, secondary, or fund-of-funds? Which vehicle, which round, whose capital?",
              "Whose money is it: Sparkle's own fund, a named SPV with outside LPs, or a placement fee arrangement?",
              "Gulf sovereign and strategic capital: which institutions has Sparkle actually placed with, and how recently? Any referenceable LP?",
              "European space and defense programs: which programs, and what is Sparkle's role?",
              "'Scaling onto a larger platform': merging into or joining a bigger firm, raising a new fund, or a new partnership? Who is the platform and what is Mach33's role in it?",
              "Regulatory perimeter: what is the CSSF registration scope (AIFM, adviser, placement agent), and what applies to Gulf placements?",
              "Economics: carry, fees or retainers expected from Mach33 or its companies for introductions?",
              "Exclusivity or conflicts with other space funds.",
            ],
          },
        ],
      },
      {
        id: "julien-agenda",
        nav: "Agenda",
        title: "Suggested Coffee Agenda & Questions",
        blocks: [
          { type: "h", text: "Agenda" },
          {
            type: "agenda",
            items: [
              {
                time: "0–5 min",
                title: "Rapport and context",
                detail: "Briefly cover Brant's role; ask how the Nov call with Aaron went from his side",
              },
              {
                time: "5–15 min",
                title: "His story and the platform",
                detail: "Understand the pivot from Web3 to space and defense, and the 'larger platform'",
              },
              {
                time: "15–30 min",
                title: "The space book and Gulf capital",
                detail: "Get specifics on holdings, vehicles and LPs",
              },
              {
                time: "30–40 min",
                title: "Mach33 and Expansion One fit",
                detail: "Test co-investment and introductions without committing",
              },
              {
                time: "40–45 min",
                title: "Next steps",
                detail: "Ask for the one-pager, a data point on each holding, and one named LP intro",
              },
            ],
          },
          { type: "h", text: "Questions" },
          {
            type: "ol",
            items: [
              "You described a dual career in aerospace/defense and banking. What made you move from Web3 funds to deep tech and space in 2025?",
              "Walk me through how Sparkle holds SpaceX, Impulse, Starcloud and Loft Orbital. What was the entry round and vehicle for each?",
              "What does 'scaling onto a larger platform' mean in practice, and where does that leave Sparkle's independence?",
              "Which Gulf institutions have you introduced companies to, and what came of it? Can any of them speak for you?",
              "What does a typical Sparkle placement look like: who pays, and how are you compensated?",
              "On the European side, which space and defense programs are you close to, and who is your counterpart there?",
              "Where do you see the gap in Gulf investors' access to US space growth deals, and how would Expansion One fit?",
              "What would you want from Mach33 beyond research: deal flow sharing, co-underwriting, or LP introductions?",
              "Is Sparkle raising a fund now? Who are your anchor LPs?",
              "What is one concrete thing you could do for Mach33 before year-end?",
            ],
          },
        ],
      },
      {
        id: "julien-sources",
        nav: "Sources",
        title: "Verification Status & Sources",
        blocks: [
          {
            type: "facts",
            items: [
              { term: "Meeting time, place, introducer", detail: "Confirmed (Gmail thread, Dec 2–3)" },
              {
                term: "Julien's role, CSSF line, claimed offices and four space investments",
                detail: "Self-reported in his emails; not independently verified",
              },
              { term: "Career history and education", detail: "Public LinkedIn data; dates approximate" },
              { term: "Firm focus and Web3 portfolio", detail: "Corroborated by multiple public databases and press" },
              {
                term: "Space investments in SpaceX, Impulse, Starcloud, Loft Orbital",
                detail: "Unverified; no public source found",
              },
              { term: "Fund size, AUM, LP base", detail: "Not public" },
              {
                term: "Nov 16 one-pager; Aaron's intro call notes",
                detail: "Not retrieved; no attachment in mailbox, no Fireflies recording",
              },
              { term: "Internal Mach33 and Drive notes on Sparkle", detail: "None found" },
            ],
          },
          { type: "h", text: "Sources" },
          { type: "sources" },
        ],
      },
    ],
  },
];
