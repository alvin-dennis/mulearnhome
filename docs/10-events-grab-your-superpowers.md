# Events: Grab Your Superpowers

**Route:** `/events/grab-your-superpowers`  
**Issues:** 2 High, 2 Medium, 1 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | The filter button opens an empty list that says "No tags found". This page has no tags at all. | Hide the filter button when `allTags` is empty. | Audit | Browser |
| H2 | The filter button has no name (axe: critical) and the search box has only a placeholder. | Same shared fix as Office Hour. | Audit | Browser |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | Errors have no retry button, and there is no link back to `/events`. | Add both. | Audit | Code |
| M2 | Interest groups are shown on the cards but cannot be used as filters, unlike Office Hour. | Reuse Office Hour's tag code if filtering is wanted here. | New | Code |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | The empty Upcoming tab does not mention the Previous tab. | Add a "See previous sessions" button. | New | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
