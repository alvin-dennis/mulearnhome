# Community partners

**Route:** `/partners/community-partners`  
**Issues:** 3 High, 3 Medium, 4 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | On tablets (768–1023px) the page title is hidden (`community-partners-view.tsx:46`). | Remove `md:hidden`. **Needed: the title is missing.** | Audit | Browser |
| H2 | Four partner sites did not resolve when tested: `gdg.community-partners.dev`, `kuttycoders.in`, `pygrammers.org` and `xtrudar.riglabs.co`. | Recheck, then update or remove the links. Keep the logos. | New | Browser |
| H3 | The Foxlabs link is a 404: `mulearn.org/community-partners/foxlab` (`community-partners.data.ts:26`). | Use Foxlabs' own site or remove the link. | Audit | Browser |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | The Google Educators logo is broken. The CDN returns 403. | Use `/assets/company/google-android.webp`, already in this repo. | New | Browser |
| M2 | A partner with no link shows an empty card (`community-card.tsx:10,30`). Do this before removing any links. | Show the logo and name without a link. | Audit | Code |
| M3 | The section title is an `<h4>` directly after the `<h1>` (`community-partners-view.tsx:83`). | Change it to `<h2>` with the same classes. | New | Code |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | There is no "Become a partner" link. | Link to `/contact`. | Audit | Code |
| L2 | The intro has grammar errors ("for a common aim things get much more interesting"). | Proofread the paragraph. | New | Code |
| L3 | Partner names are incomplete (`community-partners.data.ts:17,73`). "Blockchain" has the KBA logo, and the club is called "Google Developer Student Clubs". | Use the full official names. | New | Browser |
| L4 | The Foxlabs logo failed to load in one of two visits. | Use the copy already in `public/assets/company/`. | New | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
