# Events: Salt Mango Tree

**Route:** `/events/salt-mango-tree`  
**Issues:** 1 High, 4 Medium, 4 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | The filter button has no name (axe: critical) and the search box has only a placeholder (`search-and-filter.tsx:40-55`). | Same shared fix as Office Hour. | Audit | Browser |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | Tag filters check only the current page of results. | Filter through the API, or say that only this page is filtered. | Audit | Code |
| M2 | Filter zones are hardcoded, so a new zone will not appear. | Build the list from the API data. | New | Code |
| M3 | Tag chips cannot be removed with the keyboard, and errors have no retry. | Same shared fix as Office Hour. | Audit | Code |
| M4 | There is no link back to `/events` and no explanation of how to join when nothing is scheduled. Nothing was scheduled when tested. | Add a back link and one line on where sessions are held. | Audit | Code |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | The "Previous" tab wording does not match the other three shows. | Use the same tab names on all four pages. | Audit | Code |
| L2 | On phones, "Upcoming" and "Previous" are stacked full width and the active one is wider than the page margins (`salt-mango-tree-view.tsx:186`). Office Hour shows them side by side. | Change `flex-col sm:flex-row` to `flex-row`. **Small visible change.** | New | Browser |
| L3 | The Previous tab talks about "speakers" who "inspired" listeners (`salt-mango-tree-view.tsx:213`), which does not describe an English practice session. | Rewrite it for this show. | Audit | Code |
| L4 | The empty Upcoming tab does not mention the Previous tab. | Add a "See previous sessions" button. | New | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
