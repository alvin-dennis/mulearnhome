# KKEM: Beyond Us

**Route:** `/kkem/events/beyondus`  
**Issues:** 1 High, 4 Medium, 3 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | Team ST10's card links to `#`, so it opens a copy of this page in a new tab, and says "Coming Soon!" for a 2023 event (`beyondus-view.tsx:46,65`). | Render the card without a link when `link` is `#`, and remove "Coming Soon!". | Audit | Code |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | Teams DT12 and DT05 share the same Figma link, and DT05 and ST10 share the same description (`kkem.data.ts:57-86`). | Get the correct link and description for each team. | Audit | Code |
| M2 | Cards are fixed at 310×475px (`beyondus-view.tsx:47`), so long descriptions can spill out. The page itself does not overflow at 320px. | Change `h-[475px]` to `min-h-[475px]` and `w-[310px]` to `w-full max-w-[310px]`. | Audit | Code |
| M3 | There is no link back to `/kkem`. | Add one. | Audit | Code |
| M4 | The winners' posters are cropped, which cuts off "First prize", "Second prize" and so on (`beyondus-view.tsx:54`). Nothing else on the cards says who came where. | Add the place to the card title, e.g. "First prize: Team DT12", and use `object-contain`. **Small visible change.** | New | Browser |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | Team names are paragraphs, not headings (`beyondus-view.tsx:57`). | Use `<h3>` with the same classes. | Audit | Code |
| L2 | "50K Worth Prize" (`beyondus-view.tsx:126-127`). | "₹50K in prizes", after confirming the amount. | New | Browser |
| L3 | On phones the three stats wrap as two and one, with the last on the left. | Center them, or use three columns with smaller text. **Small visible change.** | New | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
