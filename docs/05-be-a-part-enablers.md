# Be a Part: Enablers

**Route:** `/be-a-part/enablers`  
**Issues:** 0 High, 4 Medium, 4 Low

## High

None found.

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | "Join as Enabler" opens the general app home. There is no enabler sign-up. | Link to the enabler form, or say what to do after signing in. | Audit | Code |
| M2 | The page says "80+ colleges" (`colleges.tsx:24`) but the list has 78. | Show the list's real length. | Audit | Code |
| M3 | Many enabler photos load from Discord's servers. Those links can expire when a person changes their avatar. | Copy the images to the CDN, and show initials when an image fails. | New | Code |
| M4 | 11 of the first 16 people under "Meet our enablers" are grey placeholder pictures (`mission-and-growth.tsx`), so the section looks unfinished. | List people with a photo first. | New | Browser |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | About 250 names are hardcoded, and there is no "show less" after expanding. | Add a "Show less" toggle. | Audit | Code |
| L2 | The success stories open the same video at different times, and some copy is repeated. | Say so on the cards, e.g. "Watch from 2:15". | Audit | Code |
| L3 | The hero's second button, "Explore Learners" (`enablers/hero.tsx:28`), takes possible enablers away from the page. | Link to the "How to begin" section on this page. | Audit | Browser |
| L4 | On phones, names in the grid are cut off ("Neethu Tho…"). | Change `truncate` to `line-clamp-2`. | Audit | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
