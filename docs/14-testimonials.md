# Testimonials

**Route:** `/testimonials`  
**Issues:** 1 High, 6 Medium, 6 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | The video previous and next buttons have no name (axe: critical) and sit on top of the player (`video-section.tsx`). | Add `aria-label`s. Move them only if they block the video controls. | Audit | Browser |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | On mobile the speaker's name and role over the video are hidden (`hidden md:block`). | Show the same text under the player on mobile. **Small visible change.** | Audit | Code |
| M2 | The "Civic Society" filter always shows "No testimonials found". There are none in the data. | Hide filters that have no items. | Audit | Browser |
| M3 | Filters do not tell screen readers which is selected (`text-testimonials-grid.tsx:65`). | Add `aria-pressed`. | New | Code |
| M4 | Thumbnail buttons are named only after the person. | Add `aria-label="Play video from {name}"` and `aria-current` on the active one. | New | Code |
| M5 | Every quote shows five stars. The score is typed into the data (`rating: 5` in `testimonials.data.ts`), so it looks like a rating the person gave. | Remove the stars unless the ratings are real. **Visible change, so it needs your approval.** | Audit | Browser |
| M6 | The same people are described in two ways (`testimonials.data.ts`). K. N. Balagopal is "Ex-Minister for Finance" on the video and "Minister for Finance" on the card. Dr Saji Gopinath's university has two names. | Confirm the current title and name, and use them in both places. | New | Browser |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | Typo `"Instgram"` (`text-testimonial-card.tsx:60`) means Instagram posts get the generic icon. | Change to `"Instagram"`. | Audit | Code |
| L2 | "Active Learners" shows total members. | Rename to "Members". | Audit | Code |
| L3 | "View more" depends on character count, so it can show when nothing is hidden. | Show it only when the text is really cut off. | Audit | Code |
| L4 | "Share Your Journey" is a button inside a link. | Use `<Button asChild>`. | Audit | Code |
| L5 | Two software engineers at FAYA are filed under "Academia" (`testimonials.data.ts:86,100`), so the Industry filter misses them. | Change their `type` to `"industry"`. | New | Browser |
| L6 | One video's speaker is named "Google", and another ("Sangeetha") has no role or organisation (`testimonials.data.ts:48,62`). | Add the missing details. | New | Code |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
