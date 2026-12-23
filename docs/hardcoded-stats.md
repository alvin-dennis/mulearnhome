# Hardcoded stats

Numbers typed into the source code instead of coming from an API. They do not update on their own. Found by searching `src/` on 23 December 2026 (`dev` branch, including uncommitted changes). Text inside images was not checked.

Paths are relative to `src/features/`.

## Shown as stats

| Page | Route | Stat | Hardcoded value | Where |
| --- | --- | --- | --- | --- |
| Home | `/` | Events | 378 | `home/components/stats.tsx:78` |
| Home | `/` | Internships | 2,270 | `home/components/stats.tsx:90` |
| Home | `/` | Jobs | 1,320 | `home/components/stats.tsx:91` |
| Home | `/` | Products | 120 | `home/components/stats.tsx:92` |
| Home | `/` | Worth of Gig Works | 1.3Cr | `home/components/stats.tsx:93` |
| Learners | `/be-a-part/learners` | Verified Projects | 2,500 | `be-a-part/components/learners/status.tsx:25` |
| Company | `/be-a-part/company` | Events | 378 | `be-a-part/components/company/mission.tsx:60` |
| Company | `/be-a-part/company` | Number of Internships | 2,270 | `be-a-part/components/company/mission.tsx:63` |
| Company | `/be-a-part/company` | Jobs | 1,320 | `be-a-part/components/company/mission.tsx:64` |
| Company | `/be-a-part/company` | Products | 120 | `be-a-part/components/company/mission.tsx:65` |
| Enablers | `/be-a-part/enablers` | Colleges µLearnified (heading) | 80+ | `be-a-part/components/enablers/colleges.tsx:24` |
| Careers | `/careers` | Hired Candidates | 1,222+ | `careers/components/careers-stats.tsx:18` |
| Careers | `/careers` | Hiring Calls | 233+ | `careers/components/careers-stats.tsx:19` |
| Contact | `/contact` | Response (time) | 48h | `contact/components/contact-stats.tsx:36` |
| KKEM: Beyond Us | `/kkem/events/beyondus` | Participants | 200+ | `kkem/components/events-beyondus/beyondus-view.tsx:118` |
| KKEM: Beyond Us | `/kkem/events/beyondus` | Registrations | 375+ | `kkem/components/events-beyondus/beyondus-view.tsx:122` |
| KKEM: Beyond Us | `/kkem/events/beyondus` | Worth Prize | 50K | `kkem/components/events-beyondus/beyondus-view.tsx:126` |

The events, internships, jobs and products numbers are repeated on Home and Company, so both files must be changed together.

## Fixed facts, fine to hardcode

These describe how a programme works or what happened once, so they do not go out of date like a count.

| Page | Route | Text | Where |
| --- | --- | --- | --- |
| Trivial Ideas | `/trivial-ideas` | ₹1 Lakh monthly prize pool, 12 cycles a year, ₹12 Lakhs annual prizes, Zero entry barriers | `trivial-ideas/data/trivial-ideas.data.ts:16-19` |
| Campus | `/be-a-part/campus` | Core Team 5–10, Faculty Mentor 1, Campus Lead 1, Learning Circles "Any" | `be-a-part/data/campus.data.ts:51-54` |
| Impact Gallery | `/impact-gallery` | "Won 18 Lakhs", and 27 of 200 winners from µLearn, in Meta's hackathon | `impact-gallery/data/impact-gallery.data.ts:25-27` |
| Testimonials | `/testimonials` | "16,000 students in its first year", in a quote | `testimonials/data/testimonials.data.ts:113` |

## In the code but not shown

Safe to delete if nobody plans to use them.

| Values | Where |
| --- | --- |
| Learners 60K+, Partners 400+, Response 48h. The page uses `contact-stats.tsx` instead. | `contact/data/contact.data.ts:10-13` |
| Events 378. The variable is never used. | `donate/components/trust-bar.tsx:15` |
| Events Hosted 500+, Success Stories 100+. `impactStatsFromCounts` is never called. | `impact-gallery/data/impact-gallery.data.ts:107-108` |

## Already live

These come from the landing stats websocket (`src/shared/hooks/stats.hooks.ts`):

- Members
- Learning circles
- Organisation counts, such as colleges, companies and communities
- Karma mined and proofs of work
- Enabler and mentor counts

The interest group count comes from the interest groups API. If that returns nothing, the site counts the local list in `src/shared/data/interest-groups.data.ts` instead.

## Things to fix

1. **Conflicting numbers:** the events count is 378 on Home and Company, but 500+ in the unused Impact Gallery code. Confirm the right number before reusing either.
2. **Enablers:** the heading says 80+ colleges, but the [page review](05-be-a-part-enablers.md) counted 78 in the list. Use the list's length.
3. **Counts that will go out of date:** events, internships, jobs, products, gig work, verified projects, hired candidates and hiring calls. Add them to the stats API. Until then, keep them in one shared file with the date they were counted.
