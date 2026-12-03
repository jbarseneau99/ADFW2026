import { DAYS, type DayId } from "./data";
import type { EventStatus, SpeakerMark } from "./types";

export type Who = "brant" | "lily" | "joint";
export type Side = "above" | "below";

export interface Plot {
  id: string;
  day: DayId;
  /** 0 at the start of the day column, 1 at the end. */
  at: number;
  side: Side;
  who: Who;
  time: string;
  title: string;
  location: string;
  note: string;
  status: EventStatus;
  /** Set on the two on-stage panels so the chart can flag them. */
  mark?: SpeakerMark;
  image?: string;
  quote?: string;
  exploreId?: string;
  /** Dossier id, opened from the detail under the chart. */
  dossierId?: string;
}

export const PLOT_LAYOUT = {
  dayWidth: 304,
  pad: 36,
  cardWidth: 176,
  cardHeight: 178,
  cardGap: 16,
  aboveTop: 44,
  axisY: 272,
  belowTop: 318,
  chartHeight: 572,
} as const;

export const CHART_WIDTH = PLOT_LAYOUT.pad * 2 + DAYS.length * PLOT_LAYOUT.dayWidth;

export const WHO_LABEL: Record<Who, string> = {
  brant: "Brant",
  lily: "Lily",
  joint: "Joint",
};

export interface ZoneBand {
  id: string;
  label: string;
  x: number;
  width: number;
}

export function zoneBands(): ZoneBand[] {
  const { dayWidth, pad } = PLOT_LAYOUT;
  const at = (day: number, fraction = 0) => pad + (day + fraction) * dayWidth;
  const city = at(1, 0.5);
  const desert = at(5, 0.46);
  const ret = at(7);
  return [
    { id: "travel", label: "Travel", x: 0, width: city },
    { id: "city", label: "Abu Dhabi City & ADFW", x: city, width: desert - city },
    { id: "desert", label: "Al Wathba Desert", x: desert, width: ret - desert },
    { id: "return", label: "Return", x: ret, width: CHART_WIDTH - ret },
  ];
}

export const PLOTS: Plot[] = [
  {
    id: "brant-outbound",
    day: "2026-12-05",
    at: 0.42,
    side: "above",
    who: "brant",
    time: "2:25 PM EST",
    title: "EY 22 departs YYZ",
    location: "YYZ Terminal 1",
    note: "Etihad Airbus A380-800, Business Value, nonstop 12h 55m. Priority Access is included. The seat is not yet selected. Checked bags are 2 × 32 kg, and the cabin bag is 12 kg. Lands Sunday at 12:20 PM GST in AUH Terminal A. The return on Saturday, Dec 12 is still to book.",
    status: "confirmed",
  },
  {
    id: "lily-ey4",
    day: "2026-12-05",
    at: 0.76,
    side: "below",
    who: "lily",
    time: "10:00 PM EST",
    title: "EY 4 departs JFK",
    location: "JFK Terminal 4",
    note: "Etihad Airbus A350-1000, Economy Comfort, nonstop. Lands Sunday at 7:40 PM GST. The seat is still to be chosen. An evening Uber to Terminal 4 is still to book.",
    status: "confirmed",
    image: "flight",
  },
  {
    id: "brant-welcome",
    day: "2026-12-06",
    at: 0.24,
    side: "above",
    who: "brant",
    time: "9:00 AM – 12:00 PM GST",
    title: "Speakers' Welcome",
    location: "Zayed National Museum",
    note: "Private museum tour and speakers' welcome at Norman Foster's falcon-wing museum on Saadiyat. RSVP confirmed. EY 22 lands at 12:20 PM GST, after this session ends, so Brant misses it on this flight. Lily is still on EY 4 until 7:40 PM.",
    status: "confirmed",
    image: "museum",
    exploreId: "museum",
  },
  {
    id: "brant-lands",
    day: "2026-12-06",
    at: 0.52,
    side: "above",
    who: "brant",
    time: "12:20 PM GST",
    title: "EY 22 lands at AUH",
    location: "AUH Terminal A",
    note: "Nonstop from Toronto Pearson Terminal 1. Airbus A380-800, Business Value, 12h 55m. The Speakers' Welcome ended at noon. Sunday night at Four Seasons is not booked: the hotel had no Dec 6 availability because of the F1 Grand Prix, and Brant asked to be notified if it opens. Check-in is Monday at 3:00 PM GST.",
    status: "confirmed",
  },
  {
    id: "joint-sunday-night",
    day: "2026-12-06",
    at: 0.78,
    side: "below",
    who: "joint",
    time: "Sunday night",
    title: "Hotel still needed",
    location: "Abu Dhabi",
    note: "Sunday night, Dec 6, is not covered. Four Seasons Hotel Abu Dhabi at Al Maryah Island had no availability because of the F1 Grand Prix. Brant asked to be notified if that night opens up. Brant is on the ground from 12:20 PM GST, and Lily lands at 7:40 PM GST on EY 4. The confirmed Four Seasons check-in is Monday at 3:00 PM.",
    status: "pending",
    image: "maryah",
    exploreId: "maryah",
  },
  {
    id: "brant-adfw1",
    day: "2026-12-07",
    at: 0.42,
    side: "above",
    who: "brant",
    time: "Daytime",
    title: "ADFW opens",
    location: "Al Maryah Island",
    note: "First day of Abu Dhabi Finance Week, on the waterfront beside The Galleria. Opening sessions and investor meetings. A confirmed coffee with Julien Pageaud is at 10:00 AM GST in the ADGM Speakers Lounge. Four Seasons check-in is at 3:00 PM GST, a short walk from the sessions.",
    status: "scheduled",
    image: "galleria",
    exploreId: "maryah",
  },
  {
    id: "brant-julien",
    day: "2026-12-07",
    at: 0.22,
    side: "below",
    who: "brant",
    time: "10:00 AM GST",
    title: "Coffee with Julien",
    location: "Speakers Lounge, ADGM",
    note: "Coffee with Julien Pageaud of Sparkle Ventures, introduced by Aaron Burnett. Plan for 30–45 minutes. Brant has access to the Speakers Lounge; Julien suggested ADGM and Brant confirmed on Dec 3.",
    status: "confirmed",
    dossierId: "julien-pageaud",
  },
  {
    id: "joint-checkin",
    day: "2026-12-07",
    at: 0.64,
    side: "below",
    who: "joint",
    time: "3:00 PM GST",
    title: "Four Seasons check-in",
    location: "Al Maryah Island",
    note: "Deluxe King Room – City View at Four Seasons Hotel Abu Dhabi at Al Maryah Island. Check-in is 3:00 PM GST, and early check-in is unavailable. The stay is three nights: Monday Dec 7, Tuesday Dec 8, and Wednesday Dec 9. Check-out is Thursday Dec 10 at 12:00 noon GST. Sunday night is not part of this reservation. Lily's other daytime hours are still open.",
    status: "confirmed",
    image: "maryah",
    exploreId: "maryah",
  },
  {
    id: "joint-growth",
    day: "2026-12-08",
    at: 0.7,
    side: "above",
    who: "joint",
    time: "3:35 – 4:05 PM GST",
    title: "Growth Stage panel",
    location: "ADFW · Al Maryah Island",
    quote: "Beyond the Prototype",
    note: "Beyond the Prototype: Financing Deep Tech. Confirmed speaking slot. It is on Lily's plan as well.",
    status: "confirmed",
    mark: "speaker",
  },
  {
    id: "brant-wed",
    day: "2026-12-09",
    at: 0.56,
    side: "above",
    who: "brant",
    time: "Daytime",
    title: "ADFW Day 3",
    location: "Al Maryah Island",
    note: "Conference sessions and bilateral meetings on the island.",
    status: "scheduled",
  },
  {
    id: "lily-louvre",
    day: "2026-12-09",
    at: 0.34,
    side: "below",
    who: "lily",
    time: "Open",
    title: "Louvre Abu Dhabi",
    location: "Saadiyat Island",
    note: "On Lily's plan as optional cultural time. The hour is not set. The dome's rain of light is the reason to go, and kayaks paddle the water around the museum.",
    status: "scheduled",
    image: "louvre",
    exploreId: "louvre",
  },
  {
    id: "brant-space",
    day: "2026-12-10",
    at: 0.4,
    side: "above",
    who: "brant",
    time: "12:05 – 12:25 PM GST",
    title: "ADSFF space panel",
    location: "ADFW · Al Maryah Island",
    quote: "Sustainable View from Space",
    note: "Confirmed speaking slot. Four Seasons checkout is 12:00 noon GST, five minutes before this panel, on the same island. The drive to Al Wathba follows.",
    status: "confirmed",
    mark: "speaker",
  },
  {
    id: "joint-wathba",
    day: "2026-12-10",
    at: 0.78,
    side: "below",
    who: "joint",
    time: "Afternoon",
    title: "Transfer to Al Wathba",
    location: "Al Wathba Desert Resort",
    note: "After the noon checkout from Four Seasons. Night 1 of 2 at Al Wathba, a Luxury Collection Desert Resort & Spa. The booking is still to finish. The stay is planned whether or not Friday's dinner goes ahead.",
    status: "pending",
    image: "fossil",
    exploreId: "dunes",
  },
  {
    id: "joint-desert",
    day: "2026-12-11",
    at: 0.46,
    side: "above",
    who: "joint",
    time: "All day · evening",
    title: "Desert day & optional dinner",
    location: "Al Wathba",
    note: "Night 2 of 2. An optional private dinner for 10 may overlap the Epicon Dubai sunset session. Brant covers the rooms and, if it happens, the dinner. Guests arrange their own transport.",
    status: "pending",
    image: "flamingos",
    exploreId: "stars",
  },
  {
    id: "joint-ey3",
    day: "2026-12-12",
    at: 0.34,
    side: "below",
    who: "joint",
    time: "9:25 AM GST",
    title: "EY 3 departs AUH",
    location: "AUH Terminal A",
    note: "Lily's nonstop to JFK Terminal 4, arriving 3:00 PM EST the same day. U.S. preclearance is at Terminal A before departure. Leave Al Wathba with time to spare.",
    status: "confirmed",
    image: "flight",
  },
  {
    id: "brant-return",
    day: "2026-12-12",
    at: 0.7,
    side: "above",
    who: "brant",
    time: "Morning · still open",
    title: "Onward to Toronto",
    location: "AUH → YYZ",
    note: "Brant's flight to Toronto is not booked yet. The plan is to leave Abu Dhabi the same morning as Lily.",
    status: "pending",
  },
];

export interface PlacedPlot {
  plot: Plot;
  /** Node center, in chart pixels. */
  x: number;
  cardLeft: number;
}

export function placePlots(plots: Plot[] = PLOTS): PlacedPlot[] {
  const { dayWidth, pad, cardWidth, cardGap } = PLOT_LAYOUT;
  const dayIndex = new Map(DAYS.map((day, index) => [day.id, index]));
  const placed: PlacedPlot[] = plots.map((plot) => {
    const index = dayIndex.get(plot.day) ?? 0;
    const x = pad + (index + plot.at) * dayWidth;
    return { plot, x, cardLeft: x - cardWidth / 2 };
  });

  for (const side of ["above", "below"] as const) {
    const group = placed.filter((item) => item.plot.side === side).sort((a, b) => a.x - b.x);
    for (let index = 1; index < group.length; index += 1) {
      const min = group[index - 1].cardLeft + cardWidth + cardGap;
      if (group[index].cardLeft < min) group[index].cardLeft = min;
    }
    if (!group.length) continue;
    const maxLeft = CHART_WIDTH - pad - cardWidth;
    const overflow = group[group.length - 1].cardLeft - maxLeft;
    if (overflow > 0) {
      for (const item of group) item.cardLeft -= overflow;
    }
    if (group[0].cardLeft < pad) {
      const shift = pad - group[0].cardLeft;
      for (const item of group) item.cardLeft += shift;
    }
  }

  return placed;
}
