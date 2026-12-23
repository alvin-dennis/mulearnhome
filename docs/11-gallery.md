# Gallery

**Route:** `/gallery`  
**Issues:** 0 High, 2 Medium, 8 Low

## High

None found.

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | Search checks only the event name (`gallery-client.tsx:27`), so searching for a place or year finds nothing. | Also match `location`, `date` and `month`. | Audit | Code |
| M2 | The search box has no label (`gallery-search.tsx:15`). | Add `aria-label="Search gallery events"`. | Audit | Code |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | Cards fade in one after another, so the last of 12 waits about 1.1 seconds (`gallery-grid.tsx:21`). | Cap the delay, e.g. `Math.min(i, 4) * 0.05`. | Audit | Code |
| L2 | Launchpad Kerala 2024 has its full date in the `month` field (`gallery.data.ts:151`). | Move it to `date`. | Audit | Code |
| L3 | The Huddle Global date (2023) does not match other details of that entry. | Confirm the year and correct it. | Audit | Code |
| L4 | The results count says "events" from the shared pagination, and search results are not announced. | Add `aria-live="polite"` to the count. | New | Code |
| L5 | The location pin shrinks when the address takes two lines (`gallery-event-card.tsx:60,65`). | Add `shrink-0` to both icons. | New | Browser |
| L6 | Page 2 holds a single event, because there are 13 events and 12 per page (`gallery-client.tsx:21`). | Set `perPage` to 15. | New | Browser |
| L7 | On phones the cards have about 48px of empty space on each side, because padding is applied twice (`src/app/gallery/page.tsx:24` and `gallery-client.tsx:52`). | Remove `px-6` from one of them. **Small visible change.** | Audit | Browser |
| L8 | Place names are mixed: "Trivandrum" and "Thiruvananthapuram". | Use one spelling. | New | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
