# Donation success

**Route:** `/donate/success`  
**Issues:** 1 High, 4 Medium, 3 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | The receipt comes from `localStorage` and is never cleared (`donate-success-view.tsx:63`). Opening the page later shows "Payment Successful" again. | Use `sessionStorage` and clear it once shown. | Audit | Code |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | The donor's name, email and the full verification response stay in the browser. This is a privacy risk on shared computers. | Store only amount, type and payment ID, for that session only. | New | Code |
| M2 | With no donation, the page shows "Processing…" and then sends the visitor to `/donate`. It looks like a payment is running. | Say "No recent donation found" with a link to Donate. | Audit | Browser |
| M3 | The date is always today, not the payment date. | Save the payment date with the receipt. | Audit | Code |
| M4 | The transaction ID is a `div` that works with Enter but not Space, and "Copied" shows even if copying fails (`:82`). | Use a `<button>` with a label. Wait for `writeText` and show an error if it fails. | Audit | Code |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | Timers and confetti keep running after leaving the page. | Clear them in the effect's cleanup. | New | Code |
| L2 | Confetti ignores the reduced-motion setting. | Skip it when `prefers-reduced-motion` is on. | Audit | Code |
| L3 | "Receipt sent to…" is shown without checking that it was sent. | "A receipt will be emailed to…". | New | Code |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
