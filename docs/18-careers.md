# Careers

**Route:** `/careers`  
**Issues:** 1 High, 5 Medium, 4 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | At most 12 open roles can ever show. The API sends no total for open roles, so the count and paging use the 12 returned (`careers.api.ts:18-26`, `careers.hooks.ts:49`). There were 0 open roles when tested, so this is not visible today. | Ask the backend for a total. Until then, show "Next" whenever a full page of 12 comes back. | New | Code |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | The Softnotions logo is broken in the company strip. The CDN returns 403. | Use `/assets/company/softnotions.webp`, which is already in this repo. | New | Browser |
| M2 | Closed-role cards are fixed at 350px (`closed-careers-card.tsx:30`), wider than a 375px phone allows. | Change to `w-full max-w-[350px]`. Desktop looks the same. | Audit | Code |
| M3 | There is no search or filter for 285 closed roles. | Optional: add a title search. | Audit | Code |
| M4 | Hired candidates (1222) and hiring calls (233) are hardcoded (`careers-stats.tsx:18-19`). | Get them from the API, or add an "as of" date. | Audit | Code |
| M5 | With no open roles, the only button on the page is for employers. Job seekers have nothing to do next (`careers-view.tsx:158-161`). | Add a link under the empty message, e.g. to interest groups or closed positions. | New | Browser |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | Misspelled names: "Tata Elexis" and "Softnotion" (`careers.data.ts:31,39`). | "Tata Elxsi" and "Softnotions". | New | Code |
| L2 | The Undaku file name contains a space (`undaku .webp`). | Rename the file and the path together. | New | Code |
| L3 | Counts show "(0)" while still loading. | Show the count only after loading. | Audit | Code |
| L4 | On open-role cards the organisation is an `<h4>` above the role's `<h2>` (`careers-card.tsx:32-33`). | Make the role an `<h3>` and the organisation a `<p>`, with the same classes. | Audit | Code |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
