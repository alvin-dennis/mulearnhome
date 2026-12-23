# Events: Inspiration Station Radio

**Route:** `/events/inspiration-station`  
**Issues:** 1 High, 3 Medium, 3 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | The filter button has no name (axe: critical) and the search box has only a placeholder. | Same shared fix as Office Hour. | Audit | Browser |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | Tag filters check only the current page of results, and zones are hardcoded. | Filter through the API and build the list from its data. | Audit | Code |
| M2 | Past episodes have no recording link, because the action button shows only for upcoming or live episodes (`generic-event-card.tsx`). | If a past episode has a link, show "Watch recording" using the same button. | Audit | Code |
| M3 | Tag chips cannot be removed with the keyboard, and errors have no retry. | Same shared fix as Office Hour. | Audit | Code |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | There is no link back to `/events`. | Add one. | Audit | Code |
| L2 | On phones, the picture comes first and pushes the title to the lower half of the screen (`inspiration-station-view.tsx:151`). | Remove `order-first` so the title leads, as on Office Hour. **Small visible change.** | New | Browser |
| L3 | On phones, "Upcoming" and "Previous" are stacked full width and the active one is wider than the page margins (`inspiration-station-view.tsx:185`). | Same fix as Salt Mango Tree. | New | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
