# ADFW 2026 · Abu Dhabi Itinerary

A private-feeling trip site for **Brant Arseneau** and **Lily Marie Arseneau**, December 5–12, 2026. Abu Dhabi Finance Week runs Monday, December 7 through Thursday, December 10 on Al Maryah Island.

**Live site:** https://jbarseneau99.github.io/ADFW2026/

## GitHub Pages

After this lands on `main`, turn on Pages once:

**Settings → Pages → Build and deployment → Source: GitHub Actions**

The workflow in `.github/workflows/deploy.yml` builds the site and deploys it on every push to `main`. Pull requests only run the build.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:5173/ADFW2026/

```bash
npm run build
npm run preview
```

The preview is served at http://127.0.0.1:4173/ADFW2026/

The Vite `base` is `/ADFW2026/`, which matches the project-site URL above.

## What you can edit in the browser

- **Lily** has a day-by-day plan. Confirmed Etihad flights stay locked. Other notes can be added, edited, checked off, or removed. Use **Export JSON** and **Import JSON** to move that plan between browsers. **Reset to defaults** restores the original week.
- **Checklist** ticks are saved in this browser. **Reset to defaults** restores the original statuses.

Both are stored in `localStorage` on the device you are using. Nothing is sent to a server.

## Privacy

This repository is published on GitHub Pages. Do not add passport numbers, booking references, confirmation codes, e-ticket numbers, phone numbers, or personal or work email addresses. Flight numbers, hotels, times, and schedules are fine.

`npm run build` fails if the source or the built site contains those patterns, or if a bundled photograph is missing.

## Photographs

Images are stored in `public/images/` so the page does not depend on a remote image host.

- View from Al Maryah Island — Vprime g, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Overlooking_Tourist_Club_Area_from_Al_Maryah_Island.jpg)
- Fossil dunes, Al Wathba — Asing9, [CC BY 4.0](https://commons.wikimedia.org/wiki/File:Fossil_Dunes_Al_Wathba_Abu_Dhabi.jpg)
- Etihad Airways Airbus A350-1000 — Anna Zvereva, [CC BY-SA 2.0](https://commons.wikimedia.org/wiki/File:Etihad_Airways,_A6-XWF,_Airbus_A350-1041.jpg)
- Zayed National Museum entrance — Blahajsdm2025, [CC0](https://commons.wikimedia.org/wiki/File:Zayed_national_Museum_front_entrance_-_23_may_2026.jpg)

The Al Maryah photograph is the view from the island, not an official Four Seasons picture. The Al Wathba photograph is the fossil dunes near the resort.
