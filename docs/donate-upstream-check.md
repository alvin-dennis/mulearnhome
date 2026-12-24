# Donate: origin/dev checked against upstream/dev

**Routes:** `/donate`, `/donate/success`  
**Compared:** `origin/dev` `66f7c48` with `upstream/dev` `e17964f`, the source of truth. Origin has everything in upstream, plus 8 commits.  
**Method:** code reading only, including the backend. No payment was made and nothing was run.

## Result

**The payment flow matches upstream.** The addresses, the fields sent, the Razorpay setup and the verification are the same. The form rules and what happens around the payment differ in the ways listed below.

- **1 difference needs your decision:** amounts with paise are refused (D1).
- **1 issue is more visible in origin than in upstream:** a storage failure is shown as an unconfirmed payment (I1).
- **The other issues are in upstream too.** The most serious is I2: a payment can succeed and then fail to be recorded.

## Flow, step by step

| Step | Compared with upstream | Status |
| --- | --- | --- |
| Choose donor type, mode and tier | Same tiers, amounts and page address format | ✅ Matches |
| Switch donor type or mode | Upstream clears a typed amount, origin keeps it (D2) | ⚠️ Different |
| Check the form | Wider for names and phones, stricter for amounts (D1, D3, D4) | ⚠️ Different |
| Load Razorpay | Upstream waits forever if it is blocked, origin shows an error | ✅ Improved |
| Create the order: `POST /donate/order/` | Same address and same 11 fields | ✅ Matches |
| Create the subscription: `POST /donate/subscription/create/` | Same address and same 11 fields | ✅ Matches |
| Razorpay window | Same key, amount, order or subscription ID, and details | ✅ Matches |
| Verify: `/donate/verify/`, `/donate/subscription/verify/` | Same address and same 3 fields | ✅ Matches |
| Verification fails | Same message, and origin also shows the payment ID | ✅ Improved |
| Save data for the success page | This browser tab only, with fewer personal details (D5) | ✅ Improved |
| Success page | Same details, plus a receipt download | ✅ Improved |
| Success page without a donation | Upstream goes back to Donate after 3 seconds, origin shows a message | ⚠️ Different |

The fields and addresses also match what the backend expects.

## Differences from upstream

| # | Upstream | Origin | Safe? |
| --- | --- | --- | --- |
| D1 | Accepts paise, such as ₹100.50. The backend does too. | Whole rupees only (`donate.schema.ts:32`). | **Your decision.** The only rule that refuses donations upstream accepts. |
| D2 | Switching donor type or mode clears the amount. | A typed amount stays. A chosen tier is cleared, with a message. | Yes, but a one-time ₹5,000 stays ₹5,000 after switching to monthly. The total is shown above the button. |
| D3 | Names: A to Z and spaces. | Also accents, dots, hyphens and apostrophes. | Yes. The backend has no rule on letters. |
| D4 | Phone: `+91 9876543210`, but not its own example, `+91 98765 43210`. | Accepts both, and removes spaces and dashes before sending. | Yes. The backend stores up to 20 characters. |
| D5 | Saves the full reply, including PAN and address, in the browser permanently. | Saves 7 fields until the tab is closed, and deletes the old copy. | Yes. |

## Issues that can be fixed in the frontend

| # | Severity | Issue | Fix | In upstream? |
| --- | --- | --- | --- | --- |
| I1 | Medium | If the browser blocks storage after a verified payment, the donor sees "We couldn't confirm your payment" (`donate.api.ts:41,144`). | Handle a storage failure separately, and say the payment succeeded. | Yes, as a short message. Origin adds a red box. |
| I2 | High | An organisation name over 100 characters passes the form and the order, but the donor table holds 100. For a new donor, saving would fail **after they have paid**. | Limit it to 100 characters. | Yes |
| I3 | Medium | Emails of 201 to 254 characters fail the same way, because the table holds 200. Very rare. | Limit the Donate email to 200. | Yes |
| I4 | Low | A dedication over 100 characters is refused by the backend. | Limit it to 100 characters. | Yes |
| I5 | Low | Addresses may be up to 500 characters, but are sent as a Razorpay note. Razorpay's pages give a limit of 256 on one and 512 on another. If it is 256, the donor sees an error before paying. | Test a 300-character address with a Razorpay test key before changing it. | Yes |

## Issues that need the backend team

Nothing here can be fixed from the frontend.

| # | Severity | Issue |
| --- | --- | --- |
| B1 | High | "Dedicate this donation to" is never saved. The backend accepts it, but leaves it out of the order, the donation record and the receipt. Upstream has the same field, labelled "Donation Name". |
| B2 | High | There is no Razorpay webhook in the donate routes. If the donor closes the page before verification, or a subscription renews, no donation is recorded. |
| B3 | High | If a donation record is invalid, the backend skips saving it and still reports success (`views.py:521,766`). |
| B4 | Medium | Verifying the same payment again creates a second donation record. The backend already lists this as H12. |
| B5 | Low | The success page always says "Receipt sent", but the backend ignores a failed email. |

## Not checked

- A real or test payment, the receipt download, and the unconfirmed payment box in a browser.
- Whether the Razorpay account allows the largest tier, ₹10,00,000, in one payment.

**Before going live:** make one one-time donation and one subscription with Razorpay test keys.

Limits quoted from: [Razorpay: create an order](https://razorpay.com/docs/api/orders/create), [Razorpay: update an order](https://razorpay.com/docs/api/orders/update/).
