# Contact: origin/dev checked against upstream/dev

**Route:** `/contact`  
**Compared:** `origin/dev` `66f7c48` with `upstream/dev` `e17964f`, the source of truth. Origin has everything in upstream, plus 8 commits.  
**Method:** code reading only. No message was sent and nothing was run.

## Result

**The contact flow matches upstream.** The server code is identical: `/api/contact`, `/api/captcha`, the form schema and the Discord post have no changes. Origin changed only the form's look, accessibility and three small behaviours.

- **1 difference needs your decision:** the two date fields (D1).
- **All 8 issues in [17-contact.md](17-contact.md) are real, and all 8 are in upstream too.** None of them came from the redesign.

## Flow, step by step

| Step | Compared with upstream | Status |
| --- | --- | --- |
| Open with `?intent=hiring` | Same | ✅ Matches |
| Open with an unknown `?intent=` | Upstream keeps it and the server refuses the message. Origin shows "Select one". | ✅ Improved |
| Fill in the form | Same fields and names. Two fields are now date pickers (D1). | ⚠️ Different |
| Check the form | Same rules and messages | ✅ Matches |
| Captcha: `POST /api/captcha` | Same | ✅ Matches |
| Send: `POST /api/contact` | Same data, sent the same way | ✅ Matches |
| Server checks, clean-up and rate limit | Identical file | ✅ Matches |
| Discord post | Identical file | ✅ Matches |
| After sending | Same message and reset. Origin also keeps the message on the page. | ✅ Improved |
| Counts at the top | Same live source. "Learners" is now "Members". | ✅ Matches |

## Differences from upstream

| # | Upstream | Origin | Safe? |
| --- | --- | --- | --- |
| D1 | "Event date" and "Deadline" are text boxes, so "mid March" works. | Date pickers. Discord gets `2026-03-15`. | **Your decision.** Nothing breaks, but approximate dates can't be entered. |
| D2 | An unknown `?intent=` is kept. | It is ignored. | Yes |
| D3 | The success message disappears. | It also stays under the form. | Yes |

## Issues in 17-contact.md, checked again

| # | Still there? | What the code shows | Can it be fixed without breaking upstream? |
| --- | --- | --- | --- |
| H1 | ❌ Yes | "O'Brien" and "José" are refused in the form (`contact-form.tsx:129`) and on the server. | Yes. Every name accepted today still is. |
| H3 | ❌ Yes | The form allows 5,000 characters in one Discord field, which holds 1,024. The extra answers, such as skills, have no limit at all. | Yes, by splitting the message over several fields. The 5,000 limit can stay. |
| H4 | ❌ Yes | `/api/contact` never checks the captcha, so it can be called directly. | With care. The form and server must change together. |
| M1 | ❌ Yes | Two error messages, and no other way to get in touch (`contact-form.tsx:252,172`). | Yes |
| M2 | ❌ Yes | A score of exactly 0.5 passes on the server and fails in the form (`contact-form.tsx:279`). | Yes |
| M3 | ❌ Yes, and worse than listed | It also changes **email addresses**: `o'brien@example.com` arrives as `obrien@example.com`, so the reply goes to the wrong address (`route.ts:79`). | Yes. The post looks the same. |
| M7 | ⚠️ Partly | Hidden answers are sent, but Discord shows only those for the chosen purpose. "Timeline" and "Budget" are shared by several purposes, so those can carry over. | Yes |
| L1 | ❌ Yes | The server trusts `cf-connecting-ip` first, then `x-real-ip`, then `x-forwarded-for`. A caller may be able to fake these. | With care. It depends on the live host. |

M3 should be treated as High because of the email problem.

The line numbers in `17-contact.md` are one lower than in the current code. Use the ones above.

## Not checked

- A real message reaching Discord, and a real captcha score.
- Whether Cloudflare is in front of the live site, which L1 depends on.

**Before going live:** send one real message from a preview site and check that it arrives.

Discord limits (1,024 characters in a field, 25 fields, 6,000 in total): [Pycord](https://www.mintlify.com/Pycord-Development/pycord/api/models/embed), [Python Discord](https://pythondiscord.com/pages/guides/python-guides/discord-embed-limits).
