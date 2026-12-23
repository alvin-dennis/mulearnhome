# Company partners

**Route:** `/partners/company-partners`  
**Issues:** 1 High, 0 Medium, 6 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | 8 of 11 company logos are broken: SunTec, Travancore Analytics, Ecesis, PIT Solutions, Softnotions, Triassic, Experion and ThinkPalm. The CDN returns 403 for each. | All eight files are already in `public/assets/company/`. Point `logo` at them, and stop wrapping those paths in `cdnUrl()` (`company-card.tsx:32`). | New | Browser |

## Medium

None found.

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | Company descriptions exist in the data but are never shown. | Show them, or delete the field. | Audit | Code |
| L2 | The field is misspelled `descritpion` on nine entries (`company-partners.data.ts`). | Rename to `description`. | New | Code |
| L3 | `hover:border-color-mulearn-trusty-blue` is not a valid class (`company-card.tsx:27`). | Use `hover:border-mulearn-trusty-blue`, or remove it. | New | Code |
| L4 | There is no "Become a partner" link. | Link to `/be-a-part/company`. | Audit | Code |
| L5 | The introduction is written for job seekers and never mentions the companies (`company-partners-view.tsx:28`). "Company Onboardings" is unclear, and the text under it has grammar mistakes. | Rewrite the introduction, and rename the section "Our company partners". | New | Browser |
| L6 | The page lists 11 companies while other pages count 292. | Say "Some of our partners". | New | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
