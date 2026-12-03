export type SiteCategory = "culture" | "waterfront" | "desert" | "practical";

export interface SiteLink {
  label: string;
  href: string;
}

export interface Site {
  id: string;
  category: Exclude<SiteCategory, "practical">;
  title: string;
  area: string;
  when: string;
  summary: string;
  image?: string;
  links: SiteLink[];
}

export interface Tip {
  id: string;
  title: string;
  summary: string;
}

export const SITE_FILTERS: { id: "all" | SiteCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "culture", label: "Culture & Museums" },
  { id: "waterfront", label: "Waterfront & Neighborhoods" },
  { id: "desert", label: "Desert & Al Wathba" },
  { id: "practical", label: "Practical Tips" },
];

export const CATEGORY_LABEL: Record<Site["category"], string> = {
  culture: "Culture & museums",
  waterfront: "Waterfront & neighborhoods",
  desert: "Desert & Al Wathba",
};

export const SITES: Site[] = [
  {
    id: "louvre",
    category: "culture",
    title: "Louvre Abu Dhabi",
    area: "Saadiyat · about 20 minutes from Four Seasons",
    when: "Late morning · 2–3 hours",
    summary:
      "Jean Nouvel's dome floats over white galleries and a shallow sea. The rain of light moves across the stone as the sun does, which is the whole point of going. Galleries close before the dome does, so a late start still works. Kayaks paddle the water around the museum when you want the architecture from the outside.",
    image: "louvre",
    links: [{ label: "Louvre Abu Dhabi", href: "https://www.louvreabudhabi.ae/en" }],
  },
  {
    id: "mosque",
    category: "culture",
    title: "Sheikh Zayed Grand Mosque",
    area: "Between the bridges · about 20 minutes",
    when: "Sunset · 60–90 minutes",
    summary:
      "White marble, inlaid flowers, and a courtyard that turns gold in the last hour of light. Sunset is the famous time; arrive a little before so you are inside as it changes. Cover shoulders and knees, and bring a scarf. Abayas are usually there to borrow, and shoes come off. On Friday, visits begin again once midday prayers have finished.",
    image: "mosque",
    links: [{ label: "Sheikh Zayed Grand Mosque Centre", href: "https://www.szgmc.gov.ae/en" }],
  },
  {
    id: "museum",
    category: "culture",
    title: "Zayed National Museum",
    area: "Saadiyat Cultural District · about 20 minutes",
    when: "Weekday morning · about 2 hours",
    summary:
      "Norman Foster's falcon-wing towers are the new national museum, and the easiest landmark on Saadiyat to pick out of a car window. The Speakers' Welcome is here Sunday morning, Dec 6, from 9:00 AM to 12:00 PM GST. Brant's EY 22 lands at 12:20 PM GST, after that session, and Lily's EY 4 lands at 7:40 PM. A weekday morning during ADFW is the better visit for Lily, while the conference is on Al Maryah.",
    image: "museum",
    links: [{ label: "Zayed National Museum", href: "https://www.zayednationalmuseum.ae/" }],
  },
  {
    id: "palace",
    category: "culture",
    title: "Qasr Al Watan",
    area: "Presidential Palace · about 15 minutes",
    when: "Late afternoon into evening · 90 minutes to 2 hours",
    summary:
      "The presidential palace is open as a house of knowledge: marble halls, a library built like a manuscript, and craft displays along the route. Go late in the day and stay for Palace in Motion, the light show across the forecourt after dusk. Dress modestly, the way you would for the mosque.",
    image: "palace",
    links: [{ label: "Qasr Al Watan", href: "https://www.qasralwatan.ae/" }],
  },
  {
    id: "teamlab",
    category: "culture",
    title: "teamLab Phenomena Abu Dhabi",
    area: "Saadiyat Cultural District · about 20 minutes",
    when: "Late afternoon or evening · 90 minutes to 3 hours",
    summary:
      "An immersive digital-art museum in the same cultural district as the Louvre and Zayed National Museum. The rooms are deliberately dim, you wander without a fixed route, and a timed ticket is the way in. Book ahead. Evenings feel the most like the work was made for the dark.",
    links: [{ label: "teamLab Phenomena", href: "https://www.teamlababudhabi.com/" }],
  },
  {
    id: "abrahamic",
    category: "culture",
    title: "Abrahamic Family House",
    area: "Saadiyat · about 20 minutes",
    when: "Quiet morning · 60–90 minutes",
    summary:
      "David Adjaye's complex sets a mosque, a church, and a synagogue side by side, each with its own light and material, joined by a garden. It is a place to walk slowly. Dress modestly, keep voices low, and check the day's hours: the three houses pause around their own prayers.",
    image: "abrahamic",
    links: [{ label: "Abrahamic Family House", href: "https://www.abrahamicfamilyhouse.ae/" }],
  },
  {
    id: "maryah",
    category: "waterfront",
    title: "Al Maryah Island & The Galleria",
    area: "Outside the hotel door · a few minutes on foot",
    when: "Evening promenade · an hour or two",
    summary:
      "The hotel sits on the island, so this is the walk you can take without a car. The Galleria's canopy covers cafes, a few galleries, and dinner. The waterfront promenade faces the city across the channel and is the pleasant loop after ADFW lets out. Brant's sessions are on this same shore.",
    image: "galleria",
    links: [{ label: "The Galleria Al Maryah", href: "https://www.thegalleria.ae/en" }],
  },
  {
    id: "beach",
    category: "waterfront",
    title: "Corniche & Mamsha Beach",
    area: "Corniche about 10 minutes · Saadiyat beach about 20",
    when: "Late afternoon until sunset · 2 hours",
    summary:
      "The Corniche is the city's long waterfront walk, best when the light drops. Mamsha Beach, on Saadiyat, is the turquoise beach club many people still call Soul Beach. It is a day pass, open until sunset, with loungers behind a cafe promenade a short hop from the Louvre. Confirm the current rate before you go. Swimwear stays at the beach.",
    image: "beach",
    links: [
      { label: "Mamsha Beach", href: "https://www.mamshabeachsaadiyat.com/" },
      { label: "Corniche Beach", href: "https://visitabudhabi.ae/en/where-to-go/beaches/corniche-beach" },
    ],
  },
  {
    id: "hosn",
    category: "waterfront",
    title: "Qasr Al Hosn & House of Artisans",
    area: "Downtown · about 10–15 minutes",
    when: "Morning · about 90 minutes",
    summary:
      "Abu Dhabi's oldest stone building, a watchtower and white fort with the modern skyline standing over the walls. House of Artisans next door is the living craft rooms: weaving, silver, palm work, and the people who still make them. A good morning when you want the city before the museums.",
    image: "hosn",
    links: [{ label: "Qasr Al Hosn", href: "https://qasralhosn.ae/" }],
  },
  {
    id: "mina",
    category: "waterfront",
    title: "Mina Zayed, MiZa & 421",
    area: "The port · about 15 minutes",
    when: "Late morning · about 2 hours",
    summary:
      "The old port is the city's working creative edge. 421, the arts campus in a former warehouse, shows emerging artists and is free to walk into. Around it: independent coffee, small design studios, the fish market, and date sellers. 421 is closed Monday. The markets keep their own hours.",
    image: "market",
    links: [{ label: "421 Arts Campus", href: "https://www.421.online/visit/" }],
  },
  {
    id: "dunes",
    category: "desert",
    title: "Fossil Dunes & Wetland Reserve",
    area: "Al Wathba · a short drive from the resort",
    when: "Sunrise or late afternoon · 1–2 hours",
    summary:
      "The fossil dunes are wind-cut sandstone, layered like wood, standing in the open desert near the resort. A few minutes further, Al Wathba Wetland Reserve holds shallow water and, in winter, greater flamingos. Early morning is the bird hour. Thursday afternoon through Saturday morning is the window, around the resort stay.",
    image: "fossil",
    links: [
      {
        label: "Al Wathba Wetland Reserve",
        href: "https://www.ead.gov.ae/en/discover-and-learn/nature/al-wathba-wetland-reserve",
      },
    ],
  },
  {
    id: "stars",
    category: "desert",
    title: "Stargazing, Falconry & Sunset Dunes",
    area: "From Al Wathba resort",
    when: "Late afternoon into night · about an hour or more",
    summary:
      "The resort desk books the desert hours: falconry in the softer light, a walk or ride out to the dunes for sunset, and the sky after dark, which is the real show once the city glow is behind you. Ask when you arrive. These sit naturally on Friday, between the afternoon and the optional dinner.",
    image: "evening",
    links: [
      {
        label: "Al Wathba resort",
        href: "https://www.marriott.com/en-us/hotels/auhlc-al-wathba-a-luxury-collection-desert-resort-and-spa-abu-dhabi/overview/",
      },
    ],
  },
  {
    id: "spa",
    category: "desert",
    title: "Saray Spa & the Desert Pool",
    area: "At the resort · Thu Dec 10 to Sat Dec 12",
    when: "Friday afternoon · about 2 hours",
    summary:
      "Saray Spa is the resort's long, quiet room: hammam, salt room, and a pool set in the dunes. Friday afternoon is the useful hour, before the optional private dinner. The landscape outside is the same fossil-dune country. Book a treatment at the desk so the time is actually held.",
    image: "desert",
    links: [
      {
        label: "Al Wathba resort",
        href: "https://www.marriott.com/en-us/hotels/auhlc-al-wathba-a-luxury-collection-desert-resort-and-spa-abu-dhabi/overview/",
      },
    ],
  },
];

export const TIPS: Tip[] = [
  {
    id: "weather",
    title: "December light",
    summary:
      "Early December days sit around 24–26°C (75–79°F) and are mostly sunny. Evenings, especially in the desert, cool off enough for a light layer. The sea is still swimmable.",
  },
  {
    id: "rides",
    title: "Uber, Careem, and walking",
    summary:
      "Uber and Careem cover the city without fuss. Al Maryah itself is a walk, from the hotel to The Galleria and the ADFW waterfront. Saadiyat, the mosque, and Mina are short rides. Al Wathba is about 45–60 minutes by car.",
  },
  {
    id: "dress",
    title: "Mosque dress",
    summary:
      "At Sheikh Zayed Grand Mosque, cover shoulders and knees and take a scarf. Abayas are usually available to borrow, and shoes come off. The same modest layer is right for Qasr Al Watan and the Abrahamic Family House. Swimwear stays at the beach.",
  },
  {
    id: "friday",
    title: "Friday hours",
    summary:
      "Friday midday prayers reset the city's clock. The Grand Mosque welcomes visitors again afterward, and many museums run later or shorter hours. Friday is the desert day at Al Wathba, which sidesteps most of that.",
  },
];

export const KNOW = [
  {
    id: "know-weather",
    kicker: "Weather",
    text: "Sunny days around 24–26°C (75–79°F). Desert evenings cool down. Bring a layer.",
  },
  {
    id: "know-rides",
    kicker: "Getting around",
    text: "Uber and Careem in town. Al Maryah is walkable. Al Wathba is under an hour by car.",
  },
  {
    id: "know-dress",
    kicker: "Dress",
    text: "Shoulders and knees covered at the mosque. A scarf helps. Abayas are usually there to borrow.",
  },
  {
    id: "know-friday",
    kicker: "Friday",
    text: "Midday prayers shift museum hours. Friday afternoon is better spent at Al Wathba.",
  },
] as const;
