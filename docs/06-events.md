# Events

**Route:** `/events`  
**Issues:** 1 High, 6 Medium, 4 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | When the events API fails, the page says "No featured events right now" (`events-view.tsx:104-106`). Visitors think there are no events. | When the hook returns an error, show "We couldn't load events" with a Retry button. | Audit | Browser |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | The page shows only a skeleton until all three requests finish (`events-view.tsx:96-102`). One slow request blocks everything. | Show loading per tab. | Audit | Code |
| M2 | Featured is always the first tab, even when it is empty. It was empty when tested. | Open the first tab that has events. | Audit | Browser |
| M3 | Weekly show cards open pages of this site in a new tab (`event-card.tsx:46-49`). | Use `<Link>` for paths that start with `/`. Keep the new tab for external links. | Audit | Code |
| M4 | Changing page leaves the visitor at the bottom, because `scrollToId` is not passed to `Pagination`. | Add an id to the list and pass `scrollToId`. | Audit | Code |
| M5 | While the next page loads, the old cards stay with no sign that anything is happening. | Set `aria-busy` and dim the list, or reuse the skeleton. | New | Code |
| M6 | Cards are always 380×460px above 640px (`event-card.tsx:44`), so small tablets show one column with large empty sides. | Use a grid with one, two or three columns and `w-full` cards. **Visible change, so it needs your approval.** | Audit | Code |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | Each card's `aria-label` is only the title, so the date and venue are not read out. | Remove the `aria-label` and let the card text be read. | Audit | Code |
| L2 | The mobile category dropdown has no label (`event-category-tabs.tsx:35`). | Add `aria-label="Event category"`. | Audit | Code |
| L3 | "Weekly Twitches" is unclear. | "Weekly shows". | Audit | Code |
| L4 | When a tab is empty, the page offers nothing else to do. | Add a link to the weekly shows under the empty message. | New | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
