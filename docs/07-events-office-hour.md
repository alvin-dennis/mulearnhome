# Events: Office Hour

**Route:** `/events/office-hour`  
**Issues:** 1 High, 5 Medium, 6 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | The filter button has no name (axe: critical) and the search box has only a placeholder (`search-and-filter.tsx:40-55`). | Add `aria-label="Filter by tag"` and `aria-label="Search sessions"`. | Audit | Browser |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | Tag filters check only the current page of results, so matches on other pages are missed. | Send the tag to the API. Until that exists, say "Filtering this page only". | Audit | Code |
| M2 | Selected tag chips are clickable badges that the keyboard cannot reach (`search-and-filter.tsx:86-92`). | Make them `<button>` with `aria-label="Remove {tag}"`. | Audit | Code |
| M3 | The active tab differs only by shadow and 5% scale (`tab-button.tsx`). Screen readers get no state. | Add `aria-pressed={isActive}`. No visual change. | Audit | Code |
| M4 | When loading fails there is no retry button. | Add a "Try again" button to the error state. | Audit | Code |
| M5 | Session descriptions, a link back to `/events` and recordings are missing. | Add the back link first. Show descriptions if the API sends them. | Audit | Code |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | "Happening Today" also shows on any day of a multi-day session (`generic-event-card.tsx`). | Show it only on session days, or use "Ongoing". | Audit | Code |
| L2 | Session cards are `<h3>` directly after the `<h1>`. | Add a visually hidden `<h2>`. | New | Browser |
| L3 | Session times have no time zone, e.g. "7:30 PM" (`events.utils.ts:16`). This affects all four shows. | Add "IST". | New | Browser |
| L4 | The tag shows as "human resources" in lower case. The label list expects `human-resources` with a hyphen (`generic-event-card.tsx:76`). | Replace spaces with hyphens before looking up the label. | New | Browser |
| L5 | On phones the filter button sits alone on its own line under the search box (`search-and-filter.tsx:37`). This affects all four shows. | Keep them on one line: `flex-row` instead of `flex-col md:flex-row`. **Small visible change.** | New | Browser |
| L6 | The "Community Platform" badge above the title tells visitors nothing. | Remove it or say what the show is, e.g. "Weekly live session". | Audit | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
