# Campus logo generator

**Route:** `/campus-logo-generator`  
**Issues:** 2 High, 9 Medium, 5 Low

## High

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| H1 | Eight colour buttons have no name (axe: critical). | Add `aria-label={color.name}` and `aria-pressed`. | Audit | Browser |
| H2 | If the main download fails, the fallback creates a broken file (`campus-logo-generator-view.tsx:265-270`). | Remove the fallback and show the error message instead. | Audit | Code |

## Medium

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| M1 | The counter says "x/15" but nothing stops longer codes. It reached "20/15". | Add `maxLength={15}` (`:425`). | Audit | Browser |
| M2 | The downloaded size depends on the visitor's screen (512 or 576px). | Export at a fixed size, e.g. 1024px, by setting `pixelRatio`. | Audit | Code |
| M3 | The colour field accepts unfinished values such as `#ff` (`:459-471`). | Apply the colour only when it matches `/^#[0-9a-f]{6}$/i`. | New | Browser |
| M4 | Three spaces pass the minimum length check. | Trim the code before checking. | New | Code |
| M5 | Labels are not connected to the two text fields. | Add matching `htmlFor` and `id`. | Audit | Browser |
| M6 | The SVG download is a picture inside an SVG, so it does not scale cleanly. | Rename it, or export real SVG. | Audit | Code |
| M7 | The campus code and colour fields have no border (`campus-logo-generator-view.tsx:428,462`), so they look like plain text rather than something to type in. | Remove `border-0`. **Visible change, but it makes the first step clear.** | New | Browser |
| M8 | On phones the preview is above the controls, so people cannot see it change while they edit. The round preview is missing there (`:391`). | Keep a small preview fixed at the top on phones. **Visible change, so it needs your approval.** | Audit | Browser |
| M9 | The preview area is black (`:283`). The default dark logo blends into it, and a black logo on a transparent background disappears. | Use a light or checkerboard area. **Visible change, so it needs your approval.** | Audit | Browser |

## Low

| # | Issue | Fix | Source | Checked in |
| --- | --- | --- | --- | --- |
| L1 | Class typos: `flex font-(--font-plus-jakarta)]` and `overflow-y-auto}` (`:281,417`). Neither class works. | Remove the stray `]` and `}`. | New | Code |
| L2 | Type, variant and format buttons do not say which is selected. | Add `aria-pressed`. | New | Code |
| L3 | Matching logo and background colours produce an invisible logo. | Warn when both colours are the same. | New | Code |
| L4 | "Logo Type" has only one choice. | Remove the control until there is a second type. | Audit | Browser |
| L5 | There are no instructions, and the three-letter minimum is never explained. | Add one line under the title. | Audit | Browser |

Site-wide issues that also affect this page are in [00-global.md](00-global.md).
