# Gallery event detail

**Route:** `/gallery/[eventSlug]`  
**Issues:** 1 High, 4 Medium, 3 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | The photo viewer has no accessible name, and moving between photos is not announced (`media-lightbox.tsx:61`). | Add a visually hidden `DialogTitle` with the event name, and `aria-live="polite"` on the "2 / 22" counter. | Audit | Browser |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | The page has no `<h1>`. The event name is an `<h2>` (`event-media-client.tsx:48`). | Change it to `<h1>` and keep the current size with classes. | Audit | Browser |
| M2 | An unknown event address shows "Event Not Found" but returns status 200 (`gallery/[eventSlug]/page.tsx:35`). | Call `notFound()`, and move the current message to a `not-found.tsx` in that folder. | New | Browser |
| M3 | Back uses browser history (`event-media-client.tsx:42`). Someone who arrives from a shared link leaves the site. | Use `<Link href="/gallery">`. | Audit | Code |
| M4 | Photo buttons are labelled "Open photo N", which hides the image description. | Put the description in the label: `Open photo: {alt}`. | Audit | Code |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | The "Photos" heading shows even when an event has none. | Show it only when `images.length > 0`. | Audit | Code |
| L2 | Videos carry an empty English caption track (`video-player.tsx:9,77`), so the player offers captions that do not exist. | Remove the track, or add real captions. | New | Code |
| L3 | All embedded videos load at once. | Add `loading="lazy"` to the iframes. | Audit | Code |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
