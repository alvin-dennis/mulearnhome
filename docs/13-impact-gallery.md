# Impact Gallery

**Route:** `/impact-gallery`  
**Issues:** 1 High, 5 Medium, 4 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | "Stay Curious", "Stay Active" and "Grow Every Day" look like links (pointer and underline) but are plain text (`src/app/impact-gallery/page.tsx:104-108`). | Remove `hover:underline cursor-pointer`. | Audit | Browser |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | Stories are in the wrong categories. The Beckn pull-request stories are under "Events" and "Companies" (`impact-gallery.data.ts:38,47`). | Recategorise them, and hide filters that have no stories. | Audit | Code |
| M2 | "Total Institutions" counts colleges only (`impact-stats.tsx:35-36`). | Rename to "Colleges", or add up all types. | Audit | Code |
| M3 | The selected filter is shown only by colour (`filter-buttons.tsx:37`). | Add `aria-pressed={isActive}`. | New | Code |
| M4 | The mentor figure uses the first role that contains "Mentor", while testimonials needs an exact match. The two pages can disagree. | Use one shared helper. | New | Code |
| M5 | Names and results appear only in small print inside the posters, which cannot be read on a phone. The text beside them leaves out who won, and the image description only repeats the title (`media-card.tsx:35`). | Put the people's names and the result in each story's text. | New | Browser |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | Stories have no dates. | Add a month and year. | Audit | Code |
| L2 | `impactStatsFromCounts` contains hardcoded values. | Delete it if it is unused. | New | Code |
| L3 | Headline grammar: "Won 18 Lakhs by Students in Meta's Global Hackathon!" (`impact-gallery.data.ts:25`). The same story spells the brand "MuLearn". | "Students win ₹18 lakh in Meta's global hackathon", and "µLearn". | New | Browser |
| L4 | On phones the four stats wrap as three and one. | Use a two-column grid on phones. **Small visible change.** | New | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
