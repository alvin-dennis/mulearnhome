# Art of Teaching

**Route:** `/artofteaching`  
**Issues:** 3 High, 3 Medium, 5 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | "Download PDF" is broken. The guidelines file returns 403 from the CDN (`guidelines.tsx:9`). | Upload the file again or correct the path. Hide the button until then. | New | Browser |
| H2 | The "Enablers" button goes to `/enablers`, which is a 404 (`hero.tsx:33`). | Change it to `/be-a-part/enablers`. | Audit | Browser |
| H3 | Judges always show the default picture, because the image check is reversed (`mentor-card.tsx:17`). Their data also points to one shared placeholder. | Use `image ? cdnUrl(image) : fallbackImage`, and add real photos. | Audit | Code |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | The page advertises edition 4.0 with a live Register button, but the rest covers only the first edition. | Confirm whether 4.0 is open. If not, remove the Register button. | Audit | Code |
| M2 | Judges' LinkedIn links have no name. | Add `aria-label={name + " on LinkedIn"}`. | Audit | Browser |
| M3 | On mobile, content shifts while loading (0.25 in one test; the target is under 0.1). | Give the hero animation a fixed aspect ratio. | New | Browser |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | The heading reads "Art of Teaching???". | Use one question mark. | Audit | Code |
| L2 | The video is titled "YouTube video player". | Give it a real title. | Audit | Code |
| L3 | Buttons are nested inside links in the hero and guidelines. | Use `<Button asChild>`. | New | Code |
| L4 | The "µlearn" button in the hero only goes to the home page (`artofteaching/components/hero.tsx:40`). | Remove it. | Audit | Browser |
| L5 | The main video was an empty white box in both screenshots, while the other videos showed a thumbnail. It may just load slowly (`guidelines.tsx:142`). | Use the same thumbnail player as the other videos on the page. | New | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
