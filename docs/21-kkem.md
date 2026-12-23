# KKEM

**Route:** `/kkem`  
**Issues:** 1 High, 6 Medium, 3 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | Two event cards lead to 404 pages: `mulearn.org/keralatechfest` and `mulearn.org/events/beyondus` (`kkem.data.ts:20,38`). | Change Beyond Us to `/kkem/events/beyondus`. Remove the Learning Fest link or give it a working one. | Audit | Browser |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | Karma Fest (May 2023) says "Coming soon", because any card with no link does (`ig-events.tsx:75-78`). | Show "Event ended", or nothing, for past events. | Audit | Code |
| M2 | Beyond Us is dated 8–9 July 2023 here and 8–9 August 2023 on its own page. | Confirm the date and fix the wrong one. | Audit | Code |
| M3 | Two events have no year: "14th and 15th October" and "19th and 20th August". | Add 2023, which matches the gallery dates. | Audit | Code |
| M4 | The heading "Introducing Learning Circles" is an `<h3>` directly after the `<h1>` (`ig-section.tsx:42`). | Change it to `<h2>` with the same classes. | New | Code |
| M5 | "Get Started" under Learning Circles opens the app home (`ig-section.tsx:53`). | Link to `/learning-circle`. | Audit | Code |
| M6 | The KKEM page is headed "μLearn Interest Groups" and its introduction never mentions KKEM (`ig-about.tsx:28`). It looks like a second copy of `/interest-groups`, with the same directory. | Change the heading to "KKEM Interest Groups" and add one line on what KKEM is. | New | Browser |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | Images are described as "Curator 1", "Curator 2" and "Curator 3" (`ig-about.tsx:93-107`). | Use the organisations' names. | Audit | Code |
| L2 | The hero image path has no leading slash: `assets/kkem/kkem-hero.svg` (`ig-about.tsx:68`). | Add the slash. | New | Code |
| L3 | On phones the lines of "Introducing Learning Circles" are spread far apart (`ig-section.tsx:42`). | Change `leading-[6rem]` to `leading-tight md:leading-[6rem]`. **Small visible change.** | New | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
