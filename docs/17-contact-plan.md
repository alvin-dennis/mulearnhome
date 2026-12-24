# Contact: implementation plan

**Route:** `/contact`  
**Covers:** the 9 open issues in [17-contact.md](17-contact.md) (3 High, 5 Medium, 1 Low)  
**Status:** M4 is done. The rest is on hold and left as it is.

## Staying the same

- `EmailData`, the Discord post layout and the page design
- The captcha and the `/api/captcha` route
- Small edits to existing files, shared components only, no code comments

## Step 1: Form and validation

| Issue | Change | Files |
| --- | --- | --- |
| H1 | Accept names with letters in any language, spaces, `'`, `-` and `.`. Donate shares this rule, so it changes there too. | `contact-form.tsx`, `common.schema.ts` |
| H3 | Limit messages to 1,000 characters and show a counter under the box. Message stays in Discord's `fields`, which allow 1,024. | `contact-form.tsx`, `common.schema.ts` |
| M4 | Use `?intent=` only if it is a real purpose. Otherwise show "Select one". | `contact-form.tsx` |
| M7 | Clear the extra fields when the purpose changes. Name, email, phone, region and message are kept. | `contact-form.tsx` |

## Step 2: Captcha

| Issue | Change | Files |
| --- | --- | --- |
| H4 | Send the captcha token with the message, and check it with Google in `/api/contact` before posting to Discord. | `contact-form.tsx`, `api/contact/route.ts`, `contact.schema.ts`, new `captcha.api.ts` |
| M2 | Use one pass mark, 0.5, decided only on the server. | `contact-form.tsx`, `captcha.api.ts` |
| M1 | If captcha fails, show one message with a link to info@mulearn.org, and keep what the visitor typed. | `contact-form.tsx` |

A captcha token works only once, so the form will stop calling `/api/captcha` before sending. That route stays and uses the same check function.

## Step 3: Server

| Issue | Change | Files |
| --- | --- | --- |
| M3 | Stop removing quotes, apostrophes, `&`, `<` and `>`, so "don't" arrives as "don't". Turn off Discord mentions so a message can't ping `@everyone`. | `api/contact/route.ts`, `contact.api.ts` |
| L1 | Read the visitor's IP from Netlify's own header first, then fall back to today's headers. | `api/contact/route.ts` |

## Step 4: Checks

No production build, and nothing is sent to the real Discord.

- [ ] Type check and Biome pass
- [ ] "O'Brien" and "José" are accepted; "User123" is refused
- [ ] 1,000 characters are accepted and 1,001 are refused, with the counter correct
- [x] `?intent=hiring` is selected; `?intent=anything` shows "Select one"
- [ ] Changing the purpose clears the old extra answers
- [ ] A missing or wrong captcha token is refused by `/api/contact`
- [ ] If captcha fails, one message shows and the form keeps its text
- [ ] "don't" and "A & B" arrive unchanged, using a fake Discord address
- [ ] The 11th request within 15 minutes is blocked
- [ ] The form looks right at 1440px and 390px
- [ ] Donate loads and its name field accepts "O'Brien"
- [ ] `17-contact.md` and `README.md` are updated

## Decisions

1. **Cloudflare:** believed not to be in front of Netlify, so L1 uses Netlify's `x-nf-client-connection-ip` header. Confirm this before going live: with Cloudflare in front, many visitors would share one limit.
2. **Shared rate-limit store:** skipped. Each server keeps its own count, and that part of L1 stays open.

## After it goes live

Send one real test message from the live site and check that it reaches Discord.
