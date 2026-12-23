
# In50Hours

**Route:** `/in50hours`  
**Issues:** 1 High, 2 Medium, 3 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | "Register Now" is still live, and the date says "23rd of February" with no year or venue (`in50hours.data.ts:37`). | If the event is over, mark it as past and remove the button. If not, add the year and venue. | Audit | Code |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | "Get Funded" has the same description as "Pitch" (`in50hours.data.ts:6,17`). | Write its own description. | Audit | Code |
| M2 | Step 1 names a Discord channel but does not link to it. | Add the Discord invite link. | Audit | Code |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | MakeMyPass is mentioned in step 2 but not linked. | Link it. | New | Code |
| L2 | Feature headings are `<h3>` directly after the `<h1>`, and "Register Now" is a button inside a link. | Use `<h2>` with the same classes, and `<Button asChild>`. | New | Code |
| L3 | The event name is written four ways: "IN50HOURS", "In50Hr", "In-50hr" and "In50HRS" (gallery). | Use "In50Hours", as in the menu. | New | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
