import type { AgendaDay, CheckItem, EventStatus, LilyItem, SpeakingSlot } from "./types";

export const DAYS = [
  { id: "2026-12-05", weekday: "Saturday", short: "Sat", dateLabel: "Dec 5", number: "05" },
  { id: "2026-12-06", weekday: "Sunday", short: "Sun", dateLabel: "Dec 6", number: "06" },
  { id: "2026-12-07", weekday: "Monday", short: "Mon", dateLabel: "Dec 7", number: "07" },
  { id: "2026-12-08", weekday: "Tuesday", short: "Tue", dateLabel: "Dec 8", number: "08" },
  { id: "2026-12-09", weekday: "Wednesday", short: "Wed", dateLabel: "Dec 9", number: "09" },
  { id: "2026-12-10", weekday: "Thursday", short: "Thu", dateLabel: "Dec 10", number: "10" },
  { id: "2026-12-11", weekday: "Friday", short: "Fri", dateLabel: "Dec 11", number: "11" },
  { id: "2026-12-12", weekday: "Saturday", short: "Sat", dateLabel: "Dec 12", number: "12" },
] as const;

export type DayId = (typeof DAYS)[number]["id"];

export const DAY_IDS = new Set<string>(DAYS.map((day) => day.id));

export function dayById(id: string) {
  return DAYS.find((day) => day.id === id);
}

export const SPEAKING: SpeakingSlot[] = [
  {
    id: "welcome",
    when: "Sun Dec 6",
    time: "9:00 AM – 12:00 PM GST",
    title: "Speakers' Welcome & Private Museum Tour",
    place: "Zayed National Museum",
    status: "confirmed",
    mark: "invite",
  },
  {
    id: "growth",
    when: "Tue Dec 8",
    time: "3:35 – 4:05 PM GST",
    title: "Growth Stage Panel",
    quote: "Beyond the Prototype: Financing Deep Tech",
    place: "ADFW · Al Maryah Island",
    status: "confirmed",
    mark: "speaker",
  },
  {
    id: "space",
    when: "Thu Dec 10",
    time: "12:05 – 12:25 PM GST",
    title: "ADSFF Space Panel",
    quote: "Sustainable View from Space",
    place: "ADFW · Al Maryah Island",
    status: "confirmed",
    mark: "speaker",
  },
];

export const HOTELS = {
  city: {
    name: "Four Seasons Hotel Abu Dhabi at Al Maryah Island",
    short: "Four Seasons Abu Dhabi",
    dates: "Mon Dec 7 – Thu Dec 10",
    nights: "3 nights",
    status: "confirmed" as const,
    summary: "Deluxe King Room, city view. Sunday night, Dec 6, is not included.",
    detail:
      "Check-in is Monday, Dec 7 at 3:00 PM GST. Early check-in is unavailable. Check-out is Thursday, Dec 10 at 12:00 noon GST. The three nights are Monday Dec 7, Tuesday Dec 8, and Wednesday Dec 9. Four Seasons had no room for Sunday night, Dec 6, because of the F1 Grand Prix. Brant asked to be notified if that night opens up, so a hotel for Sunday night is still needed.",
  },
  desert: {
    name: "Al Wathba, a Luxury Collection Desert Resort & Spa",
    short: "Al Wathba Desert Resort",
    dates: "Thu Dec 10 – Sat Dec 12",
    nights: "2 nights",
    status: "pending" as const,
    summary: "Desert stay for both travelers. Booking still to finish.",
    detail:
      "Night 1 is Thursday and night 2 is Friday. Brant and Lily are staying whether or not the Friday private dinner goes ahead. Brant covers the rooms and, if it happens, the dinner. Guests arrange their own transport.",
  },
};

/** Brant approved publishing this ticket on the public itinerary on Dec 4, 2026. */
export const ADFW_TICKET = {
  event: "Abu Dhabi Finance Week (ADFW) 2026",
  type: "Executive (speaker)",
  id: "4GNDBC4645R",
  venue: "The Grand Steps, Al Maryah Island, Abu Dhabi",
  map: "https://maps.app.goo.gl/AyhSLxnbjVfbLLDu8",
  download: "https://www.adfw.com/d/8SE_njgKJ0SMDIVPCYHjYg/5k9d/L2/6N?",
  help: "speakers@adfw.com",
} as const;

export const LILY_DEFAULTS: LilyItem[] = [
  {
    id: "lily-dec5-uber",
    day: "2026-12-05",
    time: "Evening",
    title: "Reserve Uber to JFK Terminal 4",
    note: "Saturday evening airport transfer, in time for the 10:00 PM EST Etihad EY 4 departure. Still to book.",
    location: "To JFK Terminal 4",
    locked: false,
    done: false,
  },
  {
    id: "lily-dec5-ey4",
    day: "2026-12-05",
    time: "10:00 PM EST",
    title: "Depart JFK on Etihad EY 4",
    note: "Airbus A350-1000 · Economy Comfort · nonstop 12h 40m. Free standard seat selection is included; seats are still to be chosen. Checked bags: 2 × 23 kg. Carry-on: 7 kg.",
    location: "JFK Terminal 4",
    locked: true,
    done: false,
  },
  {
    id: "lily-dec6-arrive",
    day: "2026-12-06",
    time: "7:40 PM GST",
    title: "Arrive Abu Dhabi on EY 4",
    note: "Nonstop from JFK into AUH Terminal A. Brant lands earlier the same day at 12:20 PM GST on EY 22. The Speakers' Welcome, 9:00 AM – 12:00 PM GST, ends before his landing and before this one.",
    location: "AUH Terminal A",
    locked: true,
    done: false,
  },
  {
    id: "lily-dec6-hotel",
    day: "2026-12-06",
    time: "Evening",
    title: "Sunday night still open",
    note: "Four Seasons is confirmed Monday, Dec 7 through Thursday, Dec 10: Deluxe King Room, city view, check-in 3:00 PM GST. Sunday night, Dec 6, is not included. Four Seasons had no availability that night because of the F1 Grand Prix. Brant asked to be notified if it opens.",
    location: "Abu Dhabi",
    locked: false,
    done: false,
  },
  {
    id: "lily-dec7-adfw",
    day: "2026-12-07",
    time: "Daytime",
    title: "ADFW Day 1",
    note: "Placeholder for sessions on Al Maryah Island. Edit this once the day is set.",
    location: "Al Maryah Island",
    locked: false,
    done: false,
  },
  {
    id: "lily-dec7-open",
    day: "2026-12-07",
    time: "Open",
    title: "Personal time",
    note: "Open slot. Replace it with whatever you want to do around the conference.",
    location: "Abu Dhabi",
    locked: false,
    done: false,
  },
  {
    id: "lily-dec8-panel",
    day: "2026-12-08",
    time: "3:35 – 4:05 PM GST",
    title: "Brant's Growth Stage Panel",
    note: "Beyond the Prototype: Financing Deep Tech.",
    location: "ADFW, Al Maryah Island",
    locked: false,
    done: false,
  },
  {
    id: "lily-dec8-adfw",
    day: "2026-12-08",
    time: "Daytime",
    title: "ADFW Day 2 sessions",
    note: "Placeholder. Add the sessions you want around the panel.",
    location: "Al Maryah Island",
    locked: false,
    done: false,
  },
  {
    id: "lily-dec9-louvre",
    day: "2026-12-09",
    time: "Open",
    title: "Louvre Abu Dhabi / Saadiyat Island",
    note: "Optional cultural time. Change the hour once you decide.",
    location: "Saadiyat Island",
    locked: false,
    done: false,
  },
  {
    id: "lily-dec9-adfw",
    day: "2026-12-09",
    time: "Daytime",
    title: "ADFW Day 3",
    note: "Placeholder for conference time on Al Maryah Island.",
    location: "Al Maryah Island",
    locked: false,
    done: false,
  },
  {
    id: "lily-dec10-panel",
    day: "2026-12-10",
    time: "12:05 – 12:25 PM GST",
    title: "Brant's ADSFF Space Panel",
    note: "Sustainable View from Space.",
    location: "ADFW, Al Maryah Island",
    locked: false,
    done: false,
  },
  {
    id: "lily-dec10-transfer",
    day: "2026-12-10",
    time: "Afternoon",
    title: "Transfer to Al Wathba",
    note: "After the city hotel checkout. Night 1 of 2 at Al Wathba, a Luxury Collection Desert Resort & Spa.",
    location: "Al Wathba",
    locked: false,
    done: false,
  },
  {
    id: "lily-dec11-desert",
    day: "2026-12-11",
    time: "All day",
    title: "Desert day at Al Wathba",
    note: "Night 2 of 2. An optional private dinner may overlap the Epicon Dubai sunset session.",
    location: "Al Wathba Desert Resort & Spa",
    locked: false,
    done: false,
  },
  {
    id: "lily-dec12-ey3",
    day: "2026-12-12",
    time: "9:25 AM GST",
    title: "Depart AUH on Etihad EY 3",
    note: "U.S. CBP preclearance is at AUH Terminal A before departure. Airbus A350-1000 · Economy Comfort · nonstop 14h 35m. Arrives JFK Terminal 4 the same calendar day at 3:00 PM EST. Seat still to be chosen.",
    location: "AUH Terminal A",
    locked: true,
    done: false,
  },
];

export const LILY_BADGES: Record<string, EventStatus> = {
  "lily-dec5-uber": "pending",
  "lily-dec5-ey4": "confirmed",
  "lily-dec6-arrive": "confirmed",
  "lily-dec6-hotel": "pending",
  "lily-dec7-adfw": "scheduled",
  "lily-dec7-open": "scheduled",
  "lily-dec8-panel": "confirmed",
  "lily-dec8-adfw": "scheduled",
  "lily-dec9-louvre": "scheduled",
  "lily-dec9-adfw": "scheduled",
  "lily-dec10-panel": "confirmed",
  "lily-dec10-transfer": "pending",
  "lily-dec11-desert": "scheduled",
  "lily-dec12-ey3": "confirmed",
};

export const BRANT_DAYS: AgendaDay[] = [
  {
    id: "2026-12-05",
    title: "Toronto to Abu Dhabi",
    summary: "Etihad EY 22 departs YYZ Terminal 1 at 2:25 PM EST.",
    status: "confirmed",
    events: [
      {
        id: "brant-dec5-fly",
        time: "2:25 PM EST",
        title: "Depart Toronto on Etihad EY 22",
        detail:
          "Airbus A380-800, Business Value, nonstop 12h 55m. Priority Access is included. The seat is not yet selected. Checked bags: 2 × 32 kg. Cabin bag: 12 kg. Lands Sunday at 12:20 PM GST in AUH Terminal A. The return on Saturday, Dec 12 is still to book.",
        location: "Toronto Pearson (YYZ), Terminal 1",
        status: "confirmed",
      },
    ],
  },
  {
    id: "2026-12-06",
    title: "Land in Abu Dhabi",
    summary: "EY 22 at 12:20 PM GST, after the Speakers' Welcome. Sunday night still needs a hotel.",
    status: "pending",
    events: [
      {
        id: "brant-dec6-welcome",
        time: "9:00 AM – 12:00 PM GST",
        title: "Speakers' Welcome & Private Museum Tour",
        detail:
          "RSVP confirmed. EY 22 lands at 12:20 PM GST, after this session ends, so Brant misses the museum morning on this flight.",
        location: "Zayed National Museum",
        status: "confirmed",
        mark: "invite",
      },
      {
        id: "brant-dec6-arrive",
        time: "12:20 PM GST",
        title: "Arrive Abu Dhabi on Etihad EY 22",
        detail:
          "Nonstop from Toronto Pearson Terminal 1 on an Airbus A380-800, 12h 55m, into AUH Terminal A. The Speakers' Welcome has already ended.",
        location: "AUH Terminal A",
        status: "confirmed",
      },
      {
        id: "brant-dec6-night",
        time: "Sunday night",
        title: "Hotel for Sunday night still needed",
        detail:
          "Four Seasons Hotel Abu Dhabi at Al Maryah Island had no availability for Sunday night, Dec 6, because of the F1 Grand Prix. Brant asked to be notified if Dec 6 opens up. The confirmed check-in is Monday at 3:00 PM GST, so this night is not covered.",
        location: "Abu Dhabi",
        status: "pending",
      },
      {
        id: "brant-dec6-lily",
        time: "7:40 PM GST",
        title: "Lily arrives on Etihad EY 4",
        detail: "Nonstop from JFK. Airbus A350-1000 into Terminal A.",
        location: "AUH Terminal A",
        status: "confirmed",
      },
    ],
  },
  {
    id: "2026-12-07",
    title: "ADFW Day 1",
    summary: "Coffee with Julien Pageaud at 10:00 AM GST, then opening sessions. Four Seasons check-in at 3:00 PM GST.",
    status: "scheduled",
    events: [
      {
        id: "brant-dec7-julien",
        time: "10:00 AM GST",
        title: "Coffee with Julien Pageaud (Sparkle Ventures)",
        detail:
          "Introduced by Aaron Burnett. Coffee, planned for 30–45 minutes. Brant has access to the Speakers Lounge; Julien suggested ADGM and Brant confirmed on Dec 3.",
        location: "Speakers Lounge, ADGM, Al Maryah Island",
        status: "confirmed",
        dossierId: "julien-pageaud",
      },
      {
        id: "brant-dec7-open",
        time: "Daytime",
        title: "Opening sessions",
        detail: "First day of Abu Dhabi Finance Week.",
        location: "Al Maryah Island",
        status: "scheduled",
      },
      {
        id: "brant-dec7-checkin",
        time: "3:00 PM GST",
        title: "Check in at Four Seasons Abu Dhabi",
        detail:
          "Deluxe King Room – City View at Four Seasons Hotel Abu Dhabi at Al Maryah Island. Early check-in is unavailable. Three nights: Monday Dec 7, Tuesday Dec 8, and Wednesday Dec 9. Check-out is Thursday, Dec 10 at 12:00 noon GST.",
        location: "Al Maryah Island",
        status: "confirmed",
      },
      {
        id: "brant-dec7-meet",
        time: "Meetings",
        title: "Investor meetings",
        detail: "Bilateral conversations around the opening day.",
        location: "Al Maryah Island",
        status: "scheduled",
      },
    ],
  },
  {
    id: "2026-12-08",
    title: "Growth Stage panel",
    summary: "Beyond the Prototype: Financing Deep Tech, mid-afternoon.",
    status: "confirmed",
    events: [
      {
        id: "brant-dec8-day",
        time: "Daytime",
        title: "ADFW Day 2",
        detail: "Conference continues on Al Maryah Island, ahead of the panel.",
        location: "Al Maryah Island",
        status: "scheduled",
      },
      {
        id: "brant-dec8-panel",
        time: "3:35 – 4:05 PM GST",
        title: "Growth Stage Panel",
        detail: "Beyond the Prototype: Financing Deep Tech.",
        location: "ADFW, Al Maryah Island",
        status: "confirmed",
        mark: "speaker",
      },
    ],
  },
  {
    id: "2026-12-09",
    title: "ADFW Day 3",
    summary: "Conference sessions and bilateral meetings.",
    status: "scheduled",
    events: [
      {
        id: "brant-dec9-sessions",
        time: "Daytime",
        title: "Conference sessions",
        detail: "Third day of ADFW on Al Maryah Island.",
        location: "Al Maryah Island",
        status: "scheduled",
      },
      {
        id: "brant-dec9-meet",
        time: "Meetings",
        title: "Bilateral meetings",
        detail: "One-to-one conversations alongside the program.",
        location: "Al Maryah Island",
        status: "scheduled",
      },
    ],
  },
  {
    id: "2026-12-10",
    title: "Space panel, then the desert",
    summary: "ADSFF panel at midday, then night 1 at Al Wathba.",
    status: "confirmed",
    events: [
      {
        id: "brant-dec10-out",
        time: "12:00 noon GST",
        title: "Check out of Four Seasons",
        detail:
          "End of the three-night stay, Deluxe King Room – City View. Checkout is noon, and the space panel on the same island runs 12:05 – 12:25 PM GST.",
        location: "Al Maryah Island",
        status: "confirmed",
      },
      {
        id: "brant-dec10-panel",
        time: "12:05 – 12:25 PM GST",
        title: "ADSFF Space Panel",
        detail: "Sustainable View from Space.",
        location: "ADFW, Al Maryah Island",
        status: "confirmed",
        mark: "speaker",
      },
      {
        id: "brant-dec10-wathba",
        time: "Afternoon",
        title: "Transfer to Al Wathba",
        detail: "Night 1 of 2 at Al Wathba, a Luxury Collection Desert Resort & Spa. The booking is still to be completed.",
        location: "Al Wathba",
        status: "pending",
      },
    ],
  },
  {
    id: "2026-12-11",
    title: "Desert day at Al Wathba",
    summary: "Night 2 of 2, with an optional dinner for 10.",
    status: "scheduled",
    events: [
      {
        id: "brant-dec11-day",
        time: "All day",
        title: "Desert day",
        detail: "Second night at Al Wathba. The stay stands even if the dinner does not.",
        location: "Al Wathba Desert Resort & Spa",
        status: "scheduled",
      },
      {
        id: "brant-dec11-dinner",
        time: "Evening",
        title: "Optional private investor dinner",
        detail:
          "Dinner for 10. Brant covers the rooms and the dinner. Guests arrange their own transport. The guest list is still open. The evening overlaps the Epicon Dubai sunset session.",
        location: "Al Wathba",
        status: "pending",
      },
    ],
  },
  {
    id: "2026-12-12",
    title: "Depart Abu Dhabi",
    summary: "Lily's EY 3 at 9:25 AM GST. Brant's Toronto flight is still open.",
    status: "pending",
    events: [
      {
        id: "brant-dec12-out",
        time: "Morning",
        title: "Check out and transfer to AUH",
        detail: "Leave Al Wathba with Lily for Abu Dhabi International.",
        location: "Al Wathba → AUH Terminal A",
        status: "scheduled",
      },
      {
        id: "brant-dec12-lily",
        time: "9:25 AM GST",
        title: "Lily departs on Etihad EY 3",
        detail: "Nonstop to JFK Terminal 4, arriving 3:00 PM EST the same day. U.S. CBP preclearance is at Terminal A.",
        location: "AUH Terminal A",
        status: "confirmed",
      },
      {
        id: "brant-dec12-brant",
        time: "TBD",
        title: "Brant departs for Toronto",
        detail: "AUH to YYZ is not booked yet. The plan is to leave Abu Dhabi the same morning as Lily.",
        location: "AUH → Toronto Pearson (YYZ)",
        status: "pending",
      },
    ],
  },
];

export const CHECKLIST: CheckItem[] = [
  {
    id: "lily-flights",
    category: "travel",
    status: "done",
    title: "Lily's flights",
    detail: "EY 4 (Dec 5–6, JFK to AUH) and EY 3 (Dec 12, AUH to JFK) are confirmed. Seats are still to be selected.",
  },
  {
    id: "speakers-welcome",
    category: "adfw",
    status: "done",
    title: "Speakers' Welcome",
    detail:
      "Sunday, Dec 6, 9:00 AM – 12:00 PM GST at Zayed National Museum. RSVP confirmed. EY 22 lands at 12:20 PM GST, after the session ends.",
  },
  {
    id: "speaker-permit",
    category: "adfw",
    status: "done",
    title: "UAE Speaker Permit",
    detail: "Verified for Brant.",
  },
  {
    id: "panel-prep",
    category: "adfw",
    status: "done",
    title: "Panel prep",
    detail: "Prep is done for the Dec 8 Growth Stage panel and the Dec 10 ADSFF space panel.",
  },
  {
    id: "fs-reply",
    category: "hotel",
    status: "done",
    title: "Four Seasons Abu Dhabi",
    detail:
      "Confirmed Monday Dec 7 through Thursday Dec 10, three nights, Deluxe King Room – City View. Check-in Monday at 3:00 PM GST. Early check-in is unavailable. Check-out Thursday at 12:00 noon GST.",
  },
  {
    id: "cvent",
    category: "adfw",
    status: "in-progress",
    title: "Cvent eTicket",
    detail:
      "The Executive ticket is on Brant's page, with the download and QR code. Speaker bio and headshot confirmation are still in progress.",
  },
  {
    id: "brant-flights",
    category: "travel",
    status: "done",
    title: "Brant's outbound flight",
    detail:
      "Etihad EY 22 is confirmed. YYZ Terminal 1, Sat Dec 5 at 2:25 PM EST, to AUH Terminal A, Sun Dec 6 at 12:20 PM GST. Airbus A380-800, Business Value, nonstop 12h 55m. Priority Access is included. The seat is not yet selected. Bags: 2 × 32 kg checked, 12 kg cabin.",
  },
  {
    id: "brant-return",
    category: "travel",
    status: "pending",
    title: "Brant's return flight",
    detail: "The flight from Abu Dhabi back to Toronto on Saturday, Dec 12 is still to book. The plan is to leave alongside Lily.",
  },
  {
    id: "lily-uber",
    category: "travel",
    status: "pending",
    title: "Reserve Uber for Lily to JFK",
    detail: "Saturday, Dec 5 evening airport transfer to JFK Terminal 4, in time for the 10:00 PM EST Etihad EY 4 departure.",
  },
  {
    id: "sunday-night",
    category: "hotel",
    status: "pending",
    title: "Sunday night, Dec 6",
    detail:
      "Four Seasons had no availability for Sunday night, Dec 6, because of the F1 Grand Prix. Brant asked to be notified if that night opens up. A hotel room is still needed before Monday's 3:00 PM check-in.",
  },
  {
    id: "wathba-booking",
    category: "desert",
    status: "pending",
    title: "Al Wathba booking",
    detail:
      "Al Wathba, a Luxury Collection Desert Resort & Spa, Thursday Dec 10 through Saturday Dec 12. The stay is planned whether or not the Dec 11 dinner proceeds.",
  },
  {
    id: "lily-pass",
    category: "adfw",
    status: "pending",
    title: "Lily's ADFW pass",
    detail:
      "Speaker guest pass, and Sunday Dec 6 Speakers' Welcome access, are still pending. Lily lands at 7:40 PM GST that day, after the morning tour.",
  },
  {
    id: "aaron",
    category: "travel",
    status: "pending",
    title: "Aaron logistics",
    detail: "Coordination is still open. Keep contact details off this page.",
  },
  {
    id: "guest-list",
    category: "desert",
    status: "pending",
    title: "Dec 11 guest list",
    detail:
      "Optional private investor dinner for 10 at Al Wathba. Brant covers the rooms and the dinner. Guests arrange their own transport.",
  },
];

export const PHOTOS = [
  {
    id: "hotel",
    file: "images/al-maryah.jpg",
    label: "View from Al Maryah Island",
    alt: "Late-day view across the water from Al Maryah Island in Abu Dhabi, with palms along the promenade.",
    width: 1379,
    height: 959,
    credit: "Vprime g",
    license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Overlooking_Tourist_Club_Area_from_Al_Maryah_Island.jpg",
    note: "Resized for this page. The photograph is the view from the island, not an official hotel picture.",
  },
  {
    id: "desert",
    file: "images/al-wathba.jpg",
    label: "Fossil dunes, Al Wathba",
    alt: "Layered sandstone fossil dunes in the desert at Al Wathba, Abu Dhabi.",
    width: 1200,
    height: 1600,
    credit: "Asing9",
    license: "CC BY 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Fossil_Dunes_Al_Wathba_Abu_Dhabi.jpg",
    note: "Resized and oriented for this page. The photograph shows the Al Wathba desert, near the resort.",
  },
  {
    id: "flight",
    file: "images/etihad-a350.jpg",
    label: "Etihad Airways A350-1000",
    alt: "Etihad Airways Airbus A350-1000 in desert-gold livery taxiing past an airport terminal.",
    width: 1200,
    height: 658,
    credit: "Anna Zvereva",
    license: "CC BY-SA 2.0",
    href: "https://commons.wikimedia.org/wiki/File:Etihad_Airways,_A6-XWF,_Airbus_A350-1041.jpg",
    note: "Lightly cropped and resized for this page.",
  },
  {
    id: "adfw",
    file: "images/zayed-museum.jpg",
    label: "Zayed National Museum",
    alt: "White winged towers of Zayed National Museum rising above a circular fountain.",
    width: 1200,
    height: 1600,
    credit: "Blahajsdm2025",
    license: "CC0",
    href: "https://commons.wikimedia.org/wiki/File:Zayed_national_Museum_front_entrance_-_23_may_2026.jpg",
    note: "Resized and oriented for this page.",
  },
] as const;

export function photoById(id: (typeof PHOTOS)[number]["id"]) {
  return PHOTOS.find((photo) => photo.id === id)!;
}
