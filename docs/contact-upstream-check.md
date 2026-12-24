# Contact: origin/dev checked against upstream/dev

**Route:** `/contact`  
**Compared:** `origin/dev` `66f7c48` with `upstream/dev` `e17964f`, the source of truth. Origin has everything in upstream, plus 8 commits.  
**Method:** code reading, plus one look at the live site's response headers for L1. No message was sent and no tests were run.

## Result

**The contact flow matches upstream.** The server code is identical: `/api/contact`, `/api/captcha`, the form schema and the Discord post have no changes. Origin changed only the form's look, accessibility and three small behaviours.

- **1 difference will be undone:** the two date fields go back to text boxes, as in upstream (D1).
- **All 8 issues from the contact page audit are real, and all 8 are in upstream too.** None of them came from the redesign.
- **The fixes in [17-contact-plan.md](17-contact-plan.md) can be made without breaking upstream, but not exactly as written.** H1, H3 and M7 need corrections, and L1 stays as it is. See [Safe scope](#safe-scope).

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
| D1 | "Event date" and "Deadline" are text boxes, so "mid March" works. | Date pickers. Discord gets `2026-03-15`. | Nothing breaks, but approximate dates can't be entered. **Decided:** change both back to text boxes. |
| D2 | An unknown `?intent=` is kept. | It is ignored. | Yes |
| D3 | The success message disappears. | It also stays under the form. | Yes |

## Audit issues, checked again

| # | Still there? | What the code shows | Can it be fixed without breaking upstream? |
| --- | --- | --- | --- |
| H1 | ❌ Yes | "O'Brien" and "José" are refused in the form (`contact-form.tsx:129`) and on the server. | Yes. Every name accepted today still is. |
| H3 | ❌ Yes | The form allows 5,000 characters in one Discord field, which holds 1,024. The extra answers, such as skills, have no limit at all. | Yes, by splitting the message over several fields. The 5,000 limit can stay. |
| H4 | ❌ Yes | `/api/contact` never checks the captcha, so it can be called directly. | With care. The form and server must change together. |
| M1 | ❌ Yes | Two error messages, and no other way to get in touch (`contact-form.tsx:252,172`). | Yes |
| M2 | ❌ Yes | A score of exactly 0.5 passes on the server and fails in the form (`contact-form.tsx:279`). | Yes |
| M3 | ❌ Yes, and worse than listed | It also changes **email addresses**: `o'brien@example.com` arrives as `obrien@example.com`, so the reply goes to the wrong address (`route.ts:79`). | Yes. The post looks the same. |
| M7 | ⚠️ Partly | Hidden answers are sent, but Discord shows only those for the chosen purpose. "Timeline" and "Budget" are shared by several purposes, so those can carry over. | Yes |
| L1 | ❌ Yes | The server trusts `cf-connecting-ip` first, then `x-real-ip`, then `x-forwarded-for`. A caller may be able to fake these. | Not yet. It depends on what is in front of the live site. |

M3 should be treated as High because of the email problem.

## The plan, checked for safety

| # | What the plan does | Safe as written? | Correction |
| --- | --- | --- | --- |
| H1 | Accepts letters in any language, spaces, `'`, `-` and `.` | ⚠️ With a fix | Also allow the curly `’` that phones type, and combining accents. Ship it with M3, or "O'Brien" reaches Discord as "OBrien". |
| H3 | Limits messages to 1,000 characters | ⚠️ Change it | This refuses messages of 1,001 to 1,024 characters, which can be sent today. It also misses region and the extra answers. See below. |
| H4 | Checks the captcha token in `/api/contact` | ✅ Yes | None. Only this form calls the route. A tab left open from before the update will need a refresh. |
| M1 | Shows one captcha error with an email link | ✅ Yes | None |
| M2 | Uses one pass mark, on the server | ✅ Yes | None. H4 covers it. |
| M3 | Stops removing quotes, `&`, `<` and `>` | ✅ Yes | None. Ship it with H1. |
| M4 | Ignores an unknown `?intent=` | ✅ Done | None. This is D2. |
| M7 | Clears all extra fields when the purpose changes | ⚠️ Narrow it | Clear only `timeline` and `budget`, the two that are shared. Clearing everything loses typed answers if someone picks the wrong purpose. |
| L1 | Reads Netlify's IP header first | ❌ No | **Decided:** leave it as it is, the same as upstream. The live site answered with `Server: nginx` and a Netlify header, so there may be a proxy in front. If so, all visitors could share one limit of 10 messages per 15 minutes. |

**H3, corrected:** keep the 5,000 limit and split long messages into fields of 1,024 characters. Limit region and each extra answer to 1,024. If the total passes Discord's 6,000, send the message as a second post. Messages that work today will look the same.

**Two more corrections to the plan:**

- Donate no longer shares the name rule. It has its own in `donate.schema.ts:4`, so H1 doesn't affect it and the Donate check can go.
- The date fields (D1) are missing from the plan.

## Safe scope

1. H1 and M3 together
2. H3, corrected
3. H4, M2 and M1 together, with the form and server going live at the same time
4. M7, only `timeline` and `budget`
5. D1, both date fields back to text boxes

**Left out:** L1. It stays the same as upstream, so the limit may still be bypassed.

## Not checked

- A real message reaching Discord, and a real captcha score.
- What is in front of Netlify on the live site. This matters only if L1 is picked up later. One response showed `Server: nginx`, but the cause was not confirmed.

**Before going live:** send one real message from a preview site and check that it arrives.

Discord limits (1,024 characters in a field, 25 fields, 6,000 in total): [Pycord](https://www.mintlify.com/Pycord-Development/pycord/api/models/embed), [Python Discord](https://pythondiscord.com/pages/guides/python-guides/discord-embed-limits).
