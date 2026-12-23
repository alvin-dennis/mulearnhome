# Contact

**Route:** `/contact`  
**Issues:** 4 High, 8 Medium, 6 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | Names with apostrophes, hyphens or accents are rejected (`contact-form.tsx:124`, and again on the server through `nameSchema`). | Use the same name rule as in the Donate doc, in both places. | Audit | Code |
| H2 | The purpose dropdown has no accessible name (axe: critical). Its label is not connected (`contact-form.tsx:658-668`). | Add `id="intent"` to `SelectTrigger`. Do the same for the other dropdowns. | Audit | Browser |
| H3 | Messages may be up to 5000 characters, but Discord allows 1024 in an embed field. A longer one would fail with a general error. Worked out from the code; no message was sent. | Put the message in the embed description (limit 4096), or cap it to match. Add a character counter. | New | Code |
| H4 | Captcha is checked only in the browser. `/api/contact` never checks the token, so it can be posted to directly. | Send the token with the form and verify it in `api/contact/route.ts`. | New | Code |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | If captcha fails to load, the visitor gets "ReCaptcha not ready", then a second error, and cannot continue (`:243,166`). | Show one message with the email address as a fallback. | Audit | Code |
| M2 | The browser requires a captcha score above 0.5, but the server accepts exactly 0.5 (`:270`, `captcha/route.ts:76`). | Use the server's `success` value only. | New | Code |
| M3 | The server deletes quotes, apostrophes and `&` from messages (`route.ts:79`). "don't" arrives as "dont". | Remove that replacement. Discord does not render HTML. | New | Code |
| M4 | `/contact?intent=anything` fills the purpose with an invalid value (`:23-26`). The dropdown looks empty, but the form treats it as chosen. | Use the value only if it is in the `intents` list. | New | Browser |
| M5 | Success is shown only as a toast. | Also show a message in the page with `role="status"`. | Audit | Code |
| M6 | Errors are not linked to fields, and there are no `autocomplete` values. | Add `aria-invalid`, `aria-describedby` and `autoComplete`. | Audit | Code |
| M7 | Changing the purpose keeps hidden answers from the previous one and sends them. | Clear those fields when the purpose changes. | New | Code |
| M8 | The main heading cannot wrap (`contact-view.tsx:21`), so it can run off very narrow screens. | Remove `whitespace-nowrap`. | Audit | Code |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | The rate limit trusts the `x-forwarded-for` header and is kept per server (`route.ts:28`). | Use the host's trusted IP header and a shared store. | New | Code |
| L2 | Dates are free text. | Use `type="date"` where an exact date is needed. | Audit | Code |
| L3 | The "Other Ways to Connect" block is in the page twice, for mobile and desktop. | Render it once and place it with CSS. | Audit | Browser |
| L4 | The email address under "Other Ways to Connect" cannot be clicked. | Make it a `mailto:` link. | Audit | Code |
| L5 | "I am here to..." is not marked as required, unlike the other required fields (`contact-form.tsx:659`). | Add the same `*`. | Audit | Browser |
| L6 | The example phone number is cut off in its field (`contact-form.tsx:725`). | Shorten it to one number. | New | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
