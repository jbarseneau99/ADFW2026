# Lily and Brant's Excellent Adventure

A private-feeling trip site for **J. Brant Arseneau** and **Lily Marie Arseneau**, December 5–12, 2026. Abu Dhabi Finance Week runs Monday, December 7 through Thursday, December 10 on Al Maryah Island.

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
- **Timeline** is a horizontal chart of the week, Saturday Dec 5 through Saturday Dec 12. Filter by Brant, Lily, or joint milestones. A click or hover opens the note under the chart.
- **Explore** is a guide to Abu Dhabi for Lily: museums, the waterfront, and Al Wathba. **Interested** stars stay in this browser.
- **Dossiers** holds the full pre-meeting briefs. Monday's confirmed coffee with Julien Pageaud (Sparkle Ventures) is on Brant's day and the timeline, and both link to his brief.
- **Aaron** lists open loops with Aaron Taylor for this week: what Brant still owes him, and what is still owed back. Finished items stay off the list. Contact details stay off the page.
- **Checklist** ticks are saved in this browser. **Reset to defaults** restores the original statuses.

Both are stored in `localStorage` on the device you are using. Nothing is sent to a server.

## Privacy

This repository is published on GitHub Pages. Do not add passport numbers, booking references, confirmation codes, e-ticket numbers, phone numbers, or personal email addresses. A counterpart's published professional address may appear in a dossier. Flight numbers, hotels, times, and schedules are fine.

The build allows Julien Pageaud's published Sparkle address, the public LinkedIn activity id for the May 2025 MBZUAI Palmside Chat, and the official ADFW speaker desk address (speakers@adfw.com), which Brant approved publishing on Dec 4, 2026. Brant's ADFW Executive ticket is on the Summary and Brant pages for the same reason. Every other address, phone number, and long booking-style number still fails the build.

`npm run build` fails if the source or the built site contains those patterns, or if a bundled photograph is missing.

## Photographs

Images are stored in `public/images/` so the page does not depend on a remote image host.

- View from Al Maryah Island — Vprime g, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Overlooking_Tourist_Club_Area_from_Al_Maryah_Island.jpg)
- Fossil dunes, Al Wathba — Asing9, [CC BY 4.0](https://commons.wikimedia.org/wiki/File:Fossil_Dunes_Al_Wathba_Abu_Dhabi.jpg)
- Etihad Airways Airbus A350-1000 — Anna Zvereva, [CC BY-SA 2.0](https://commons.wikimedia.org/wiki/File:Etihad_Airways,_A6-XWF,_Airbus_A350-1041.jpg)
- Zayed National Museum entrance — Blahajsdm2025, [CC0](https://commons.wikimedia.org/wiki/File:Zayed_national_Museum_front_entrance_-_23_may_2026.jpg)
- Louvre Abu Dhabi dome — Francesco Bini, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Louvre_abu_dhabi,_interno,_cortile_coperto_01.jpg)
- Sheikh Zayed Grand Mosque — Francesco Bini, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Abu_dhabi,_Moschea_dello_Sceicco_Zayed,_atrio_della_sala_di_preghiera_01.jpg)
- Qasr Al Watan — EditQ, [CC0](https://commons.wikimedia.org/wiki/File:Qasr_Al_Watan_13.jpg)
- Abrahamic Family House — Shiela90, [CC BY 4.0](https://commons.wikimedia.org/wiki/File:Abrahamic_Family_House.jpg)
- Qasr Al Hosn — Aeroid, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Qasr_Al_Hosn_in_Front_of_skyline.jpg)
- The Galleria, Al Maryah Island — Tetraeder, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:The_Galleria_Al_Maryah_Island,.jpg)
- Saadiyat beach — Adman Payne, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Saadiyat_Beach.jpg)
- Abu Dhabi fish market — Matciti, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:FishMarketAbuDhabi.jpg)
- Al Wathba flamingos — AhmedAlAwadhi7, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Greater_Flamingos_1.jpg)
- Al Wathba evening — Nakshatraprem, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Sunset_at_al_wathba.jpg)
- Al Wathba fossil dunes — Sharia.Absar, [CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Beautiful_Fossil_Dunes_Al_Wathba.jpg)

The Al Maryah photograph is the view from the island, not an official Four Seasons picture. The desert photographs show the dunes, wetland, and evening light near the resort, not official hotel pictures. teamLab Phenomena has no open-license photograph here, so that card is typographic.
