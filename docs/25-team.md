# Team

**Route:** `/team`  
**Issues:** 1 High, 4 Medium, 7 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | 139 social links have no name (axe). Screen readers say only "link" (`team-card.tsx:91-118`). | Add ``aria-label={`${name} on LinkedIn`}``, and the same for GitHub and X. | Audit | Browser |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | Dev Nandan's photo is 8.7 MB. The image service timed out on it (504) and the picture is missing. | Replace it with a compressed file under 200 KB. | New | Browser |
| M2 | The year dropdown has no name (axe: critical). | Add `aria-label="Team year"`. | Audit | Browser |
| M3 | Cards have a fixed height and hide overflow (`team-card.tsx:38`). The audit rated this High. In testing two of 105 cards were cut off, both on phones. Zaim Fazal Puthiya Kamakantakam's text is clipped and Muhammed Ziyan Ummalil's role is hidden. Expanding roles cut off none on desktop. | Change `h-42 md:h-47` to `min-h-42 md:min-h-47`. | Audit, corrected | Browser |
| M4 | There is no search, though there are about 650 people across all years. | Optional: add a name search. | Audit | Code |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | One GitHub profile returns 404: `github.com/venommz7`. | Update or remove it. | New | Browser |
| L2 | MuIDs are 10px and hard to read (`team-card.tsx:55`). | Use `text-xs`. **Small visible change.** | Audit | Code |
| L3 | "+N more" cannot be collapsed again. | Add "Show less". | Audit | Code |
| L4 | Every intern group has the same description, and the board's says they "propel it forward from the rear" (`team.data.ts:8,190,877`). | Write one shared line for interns and rewrite the board's. | New | Browser |
| L5 | Two people have no role (Stephin Baiju Mathew, Vishnu R Dileep), and some have a team name, "Content Writers", instead of a role. | Add the missing roles and use "Content Writer". | New | Browser |
| L6 | The 2026 list is about 28 phone screens long, with no way to jump to a group. | Add links to each group at the top. **Optional visible change.** | New | Browser |
| L7 | The hero text is justified on phones, which leaves wide gaps (`team-view.tsx:34`). | Remove `text-justify`. | Audit | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
