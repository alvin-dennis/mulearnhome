# Reusable components by page

All 38 pages are built with the shared sections in `src/components/sections`. The 404 page uses one shared `NotFound` layout and needs nothing. Checked on 24 December 2026 by reading the source of every page.

## What is still custom

These parts were left custom because no shared section fits them.

| Page | Custom part |
| --- | --- |
| `/` (Home) | Hero |
| `/manifesto` | Blue banner at the top |
| `/self-determination-theory` | Gradient background behind the shared `PageHero`, and the colored accordion |
| `/founders-message` | Letter layout inside a `Card` |
| `/campus-logo-generator` | Full-width tool layout; only the heading, buttons and inputs are shared |
| `/donate` | Donation form and tier cards |
| `/donate/success` | Receipt layout and page heading |
| `/contact` | Contact form |
| `/careers` | Job cards |
| `/events` and `/gallery` | Event cards |
| `/gallery/[eventSlug]` | Player for videos that are not on YouTube |
| `/impact-gallery` | Story cards |
| `/testimonials` | Video carousel and quote cards |
| `/partners/community-partners` and `/partners/company-partners` | Logo cards |
| `/team` | Member cards |
| `/socials` | Social link cards |
| `/be-a-part/learners` | Ranking list cards |
| `/be-a-part/enablers` | Success story video card, which opens in a dialog |
| `/interest-groups` | Group cards, shared from `src/shared/components/interest-groups` |
| `/level-structure` | Level article headings |

## Which component to use

| Need | Component |
| --- | --- |
| Top of the page | `PageHero` (without `image`, the text is centered; `badge` and `actions` are optional) |
| Any section, at the `max-w-7xl` page width | `Section` |
| Section title and description | `SectionHeading` (`size="sm"` inside a section that already has a heading, `as` to change the heading level) |
| Text on one side, content on the other | `SplitSection` (`reverse` swaps sides) |
| Numbered steps | `StepsSection` |
| Icon cards | `FeatureCard` |
| Short icon list | `IconList` |
| Image cards with a date, names or link | `ImageCardGrid` |
| YouTube video | `VideoCard` |
| Row of live stats, with a loading state | `StatsSection` |
| Other numbers that count up | `StatPanel` with `StatTile` |
| Stats inside a hero, without cards | `StatTile variant="plain"` |
| Closing banner | `CtaBanner` (`secondaryAction` adds a second button) |
| Policy page | `LegalPage` |
| Link that looks like a button | `<Button asChild>` around the link |

Live numbers are shown exactly, without a "+". Only figures typed in by hand can have one.
