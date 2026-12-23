# Donate

**Route:** `/donate`  
**Issues:** 6 High, 8 Medium, 7 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | If the Razorpay script is blocked or offline, the form waits forever on "Processing" (`donate.api.ts:71-81`). There is no error handler. | Add `script.onerror = () => reject(new Error("Could not load payment"))`, and call the loader inside the `try` so the error message shows. | Audit | Code |
| H2 | If the payment succeeds but verification fails, the donor sees only a short toast (`donate.api.ts:145-152, 225-232`). The payment ID is not shown. | Show a message that stays on screen with the payment ID and the support email. | New | Code |
| H3 | The phone field's own example, `+91 98765 43210`, is rejected. The rule allows no space inside the number (`common.schema.ts:25`). | Remove spaces and dashes before checking. | New | Browser |
| H4 | Names such as "Sean O'Brien" are rejected (`common.schema.ts:55`). | Use `/^[\p{L}\p{M}\s.'’-]+$/u`. | New | Browser |
| H5 | The payment button stays disabled with no reason given (`donation-form.tsx:478`). | Keep it enabled. On submit, show the errors and move focus to the first one. | Audit | Browser |
| H6 | Tier cards are clickable boxes with another button inside (axe: nested-interactive, 4 cards), and Space does not select them (`tier-card.tsx:21-25,63`). | Make the card a `<button aria-pressed>` and turn the inner button into a `<span>` with the same classes. | Audit | Browser |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | Phone validation accepts only Indian numbers, so donors abroad cannot give. | If foreign donations are allowed, accept international numbers. If not, say so on the form. | New | Code |
| M2 | The custom amount has no label and accepts negative numbers (`donation-form.tsx:315`). Its error appears far below. | Add `aria-label="Custom amount in rupees"`, `min="1"`, and show the error beside the field. | Audit | Browser |
| M3 | Processing ends as soon as the payment window opens, so a second click can create a second order. | Keep the button disabled until the window closes or the payment finishes. | Audit | Code |
| M4 | After payment, nothing shows while verification runs. | Show "Confirming your payment, please don't close this page". | New | Code |
| M5 | The form does not explain why PAN is needed. | Add one line, e.g. "Needed for your tax receipt", once confirmed. | Audit | Code |
| M6 | Error messages are not linked to their fields, and there are no `autocomplete` values. | Add `aria-invalid`, `aria-describedby`, and `autoComplete="name"`, `"email"`, `"tel"`. | Audit | Code |
| M7 | Switching donor type or frequency clears the amount without saying so (`donation-form.tsx:135-160`). | Keep the custom amount, or say it was reset. | Audit | Code |
| M8 | The page says "We share our updates, finances, and impact openly" but links to none of them (`trust-bar.tsx:35`). | Link to a finance or impact report, or reword the claim until there is one. | New | Browser |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | The address bar updates on every keystroke in the amount field (`donation-form.tsx:118`). | Wait about 400ms after typing stops. | New | Code |
| L2 | Content shifted while loading on desktop (layout shift 0.21 in one test; the target is under 0.1). | Reserve space for the tier cards while they load. | New | Browser |
| L3 | If the stats connection fails, the trust bar shows 0 for everything. | Hide the bar on error. | New | Code |
| L4 | "Donation Name" is unclear. | "Dedicate this donation to (optional)". | New | Code |
| L5 | The five trust stats leave "Companies" alone on a second row, on phones and desktop (`trust-bar.tsx:48`). | Show four stats. **Small visible change.** | New | Browser |
| L6 | The Beam card's icon has a larger background, so its name and price sit about 12px lower than on the other three cards. | Export its icon at the same size as the others. | New | Browser |
| L7 | On phones the total is indented and does not line up with the form (`donation-form.tsx:464`). | Change `items-center` to `items-start sm:items-center`. | New | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
