# Contact

**Route:** `/contact`  
**Issues:** 3 High, 4 Medium, 1 Low

The remaining issues all need a change to the form's logic, which was left as it is on purpose.

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | Names with apostrophes, hyphens or accents are rejected (`contact-form.tsx:128`, and again on the server through `nameSchema`). | Use the same name rule as in the Donate doc, in both places. | Audit | Code |
| H3 | Messages may be up to 5000 characters, but Discord allows 1024 in an embed field. A longer one would fail with a general error. Worked out from the code; no message was sent. | Limit the message to 1000 characters and add a counter, or put it in the embed description (limit 4096). | New | Code |
| H4 | Captcha is checked only in the browser. `/api/contact` never checks the token, so it can be posted to directly. | Send the token with the form and verify it in `api/contact/route.ts`. | New | Code |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | If captcha fails to load, the visitor gets "ReCaptcha not ready", then a second error, and cannot continue (`contact-form.tsx:251,171`). | Show one message with the email address as a fallback. | Audit | Code |
| M2 | The browser requires a captcha score above 0.5, but the server accepts exactly 0.5 (`contact-form.tsx:278`, `captcha/route.ts:76`). | Use the server's `success` value only. | New | Code |
| M3 | The server deletes quotes, apostrophes and `&` from messages (`route.ts:79`). "don't" arrives as "dont". | Remove that replacement. Discord does not render HTML. | New | Code |
| M7 | Changing the purpose keeps hidden answers from the previous one and sends them. | Clear those fields when the purpose changes. | New | Code |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | The rate limit trusts the `x-forwarded-for` header and is kept per server (`route.ts:28`). | Use the host's trusted IP header and a shared store. | New | Code |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
