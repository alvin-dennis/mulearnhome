# Contact: implementation plan

**Route:** `/contact`  
**Covers:** the 9 issues from the contact page audit (3 High, 5 Medium, 1 Low), and the date fields (D1)  
**Status:** M4 is done. L1 is left as it is, the same as upstream. The rest has not been started.  
**Checked against upstream:** [contact-upstream-check.md](contact-upstream-check.md)

## Staying the same

- Every message that can be sent today can still be sent
- `EmailData`, the page design, and the Discord post layout for messages that fit in one post
- The `/api/captcha` route and the rate limit
- Small edits to existing files, shared components only, no code comments

## Step 1: Form and validation

| Issue | Change | Files |
| --- | --- | --- |
| H1 | Accept names with letters in any language, combining accents, spaces, `'`, `’`, `-` and `.`. Ship it with M3, or "O'Brien" reaches Discord as "OBrien". Donate has its own name rule and doesn't change. | `contact-form.tsx`, `common.schema.ts` |
| H3 | Keep the 5,000 limit and split long messages into Discord fields of 1,024 characters. Limit region and each extra answer to 1,024. If the total passes Discord's 6,000, send the message as a second post. | `contact.api.ts`, `contact.schema.ts`, `contact-form.tsx` |
| M4 | Use `?intent=` only if it is a real purpose. Otherwise show "Select one". | `contact-form.tsx` |
| M7 | Clear only `timeline` and `budget` when the purpose changes, because several purposes share them. Everything else typed is kept. | `contact-form.tsx` |
| D1 | Change "Event Date" and "Deadline" back to text boxes, as in upstream, so "mid March" works. | `contact-form.tsx` |

## Step 2: Captcha

| Issue | Change | Files |
| --- | --- | --- |
| H4 | Send the captcha token with the message, and check it with Google in `/api/contact` before posting to Discord. | `contact-form.tsx`, `api/contact/route.ts`, `contact.schema.ts`, new `captcha.api.ts` |
| M2 | Use one pass mark, 0.5, decided only on the server. | `contact-form.tsx`, `captcha.api.ts` |
| M1 | If captcha fails, show one message with a link to info@mulearn.org, and keep what the visitor typed. | `contact-form.tsx` |

A captcha token works only once, so the form will stop calling `/api/captcha` before sending. That route stays and uses the same check function.

The form and server changes must go live together. A tab left open from before the update will need a refresh.

## Step 3: Server

| Issue | Change | Files |
| --- | --- | --- |
| M3 | Stop removing quotes, apostrophes, `&`, `<` and `>`, so "don't" arrives as "don't". Turn off Discord mentions so a message can't ping `@everyone`. | `api/contact/route.ts`, `contact.api.ts` |

## Step 4: Checks

No production build, and nothing is sent to the real Discord.

- [ ] Type check and Biome pass
- [ ] "O'Brien" and "José" are accepted; "User123" is refused
- [ ] Messages of 1,024, 1,025 and 5,000 characters arrive complete, and 5,001 are refused, using a fake Discord address
- [ ] A 5,000-character message with long extra answers arrives as two posts, each within Discord's limits
- [ ] A short message makes the same Discord post as before
- [ ] Region and extra answers over 1,024 characters are refused with a clear message
- [x] `?intent=hiring` is selected; `?intent=anything` shows "Select one"
- [ ] Changing the purpose clears `timeline` and `budget` and keeps everything else
- [ ] "mid March" can be entered in both date fields
- [ ] A missing or wrong captcha token is refused by `/api/contact`
- [ ] If captcha fails, one message shows and the form keeps its text
- [ ] "don't", "A & B" and `o'brien@example.com` arrive unchanged, using a fake Discord address
- [ ] The 11th request within 15 minutes is blocked
- [ ] The form looks right at 1440px and 390px

## Decisions

1. **Visitor IP (L1):** left as it is, the same as upstream. There may be a proxy in front of Netlify, and Netlify's IP header could then put all visitors under one limit. The limit may still be bypassed.
2. **Shared rate-limit store (L1):** skipped. Each server keeps its own count.
3. **Date fields (D1):** back to text boxes, to match upstream.

## After it goes live

Send one real test message from the live site and check that it reaches Discord.
