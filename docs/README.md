# µLearn website: UI/UX issues by page

One file per page, with issues grouped as High, Medium and Low and a fix for each. Checked on 23 December 2026 against the `dev` branch (`e93cc92`), using a production build on localhost. Pages were reviewed from full-length desktop (1440px) and phone (390px) screenshots and in the source code. The exceptions are under "Not tested".

**Total: 236 issues** (34 High, 99 Medium, 103 Low). 138 come from the original audit and 98 are new. Finished issues are removed from these files.

## Fix these first

1. **Donate:** the form rejects its own example phone number and names like O'Brien, and can hang if Razorpay does not load. [15-donate.md](15-donate.md)
2. **Contact:** long messages would probably fail to send, and the captcha can be bypassed. [17-contact.md](17-contact.md)
3. **Company partners:** 8 of 11 logos are broken. The files are already in this repo. [34-partners-company.md](34-partners-company.md)
4. **Events:** an API failure looks like "no events". [06-events.md](06-events.md)
5. **Dead links:** [KKEM](21-kkem.md), [Art of Teaching](23-artofteaching.md) and [Community partners](33-partners-community.md).

## Pages

| Page | Route | High | Medium | Low |
| --- | --- | --- | --- | --- |
| [Home](01-home.md) | `/` | 0 | 0 | 1 |
| [Be a Part: Learners](02-be-a-part-learners.md) | `/be-a-part/learners` | 0 | 0 | 0 |
| [Be a Part: Campus](03-be-a-part-campus.md) | `/be-a-part/campus` | 0 | 0 | 1 |
| [Be a Part: Company](04-be-a-part-company.md) | `/be-a-part/company` | 0 | 0 | 0 |
| [Be a Part: Enablers](05-be-a-part-enablers.md) | `/be-a-part/enablers` | 0 | 4 | 4 |
| [Events](06-events.md) | `/events` | 1 | 6 | 4 |
| [Events: Office Hour](07-events-office-hour.md) | `/events/office-hour` | 1 | 5 | 6 |
| [Events: Salt Mango Tree](08-events-salt-mango-tree.md) | `/events/salt-mango-tree` | 1 | 4 | 4 |
| [Events: Inspiration Station Radio](09-events-inspiration-station.md) | `/events/inspiration-station` | 1 | 3 | 3 |
| [Events: Grab Your Superpowers](10-events-grab-your-superpowers.md) | `/events/grab-your-superpowers` | 2 | 2 | 1 |
| [Gallery](11-gallery.md) | `/gallery` | 0 | 2 | 8 |
| [Gallery event detail](12-gallery-event.md) | `/gallery/[eventSlug]` | 1 | 4 | 3 |
| [Impact Gallery](13-impact-gallery.md) | `/impact-gallery` | 1 | 5 | 4 |
| [Testimonials](14-testimonials.md) | `/testimonials` | 1 | 6 | 6 |
| [Donate](15-donate.md) | `/donate` | 6 | 8 | 7 |
| [Donation success](16-donate-success.md) | `/donate/success` | 1 | 4 | 3 |
| [Contact](17-contact.md) | `/contact` | 4 | 8 | 6 |
| [Careers](18-careers.md) | `/careers` | 1 | 5 | 4 |
| [Campus logo generator](19-campus-logo-generator.md) | `/campus-logo-generator` | 2 | 9 | 5 |
| [KKEM](21-kkem.md) | `/kkem` | 1 | 6 | 3 |
| [KKEM: Beyond Us](22-kkem-beyondus.md) | `/kkem/events/beyondus` | 1 | 4 | 3 |
| [Art of Teaching](23-artofteaching.md) | `/artofteaching` | 3 | 3 | 5 |
| [Team](25-team.md) | `/team` | 1 | 4 | 7 |
| [Self-Determination Theory](26-self-determination-theory.md) | `/self-determination-theory` | 0 | 0 | 0 |
| [Level structure](27-level-structure.md) | `/level-structure` | 0 | 0 | 0 |
| [Learning Circle](28-learning-circle.md) | `/learning-circle` | 0 | 0 | 0 |
| [Founder's message](29-founders-message.md) | `/founders-message` | 0 | 0 | 0 |
| [Socials](30-socials.md) | `/socials` | 0 | 0 | 0 |
| [In50Hours](31-in50hours.md) | `/in50hours` | 1 | 2 | 3 |
| [Trivial Ideas](32-trivial-ideas.md) | `/trivial-ideas` | 0 | 2 | 2 |
| [Community partners](33-partners-community.md) | `/partners/community-partners` | 3 | 3 | 4 |
| [Company partners](34-partners-company.md) | `/partners/company-partners` | 1 | 0 | 6 |
| [Interest Groups](35-interest-groups.md) | `/interest-groups` | 0 | 0 | 0 |
| [Manifesto](36-manifesto.md) | `/manifesto` | 0 | 0 | 0 |
| [Privacy policy](37-privacy-policy.md) | `/privacy-policy` | 0 | 0 | 0 |
| [Refund policy](38-refund-policy.md) | `/refund-policy` | 0 | 0 | 0 |
| [Terms and conditions](39-terms-and-conditions.md) | `/terms-and-conditions` | 0 | 0 | 0 |
| [404 page](40-not-found.md) | any unknown address | 0 | 0 | 0 |

## How to read the files

- **High:** something is broken, blocks a task, or stops keyboard or screen-reader users.
- **Medium:** confusing, misleading or unreliable, but there is a way around it.
- **Low:** small text, code or markup fixes.
- **Source:** *Audit* is from the original document, *New* was found in this review, and *Audit, corrected* means the original claim was partly wrong.
- **Checked in:** *Browser* was seen on localhost, in a screenshot or by requesting the link. *Code* was found by reading the source and not reproduced.

## Design

The fixes keep the current design. Suggestions that are only a matter of taste, such as rebuilding pages on shared sections or restyling heroes, are left out. Any fix that changes how something looks is marked in bold:

- **Needed:** something is cut off, hidden or unreadable today.
- **Needs your approval:** a clear visual change. All of these are listed below.
- **Small** or **optional:** safe to skip.

### Waiting for your approval

- [Events](06-events.md), M6
- [Testimonials](14-testimonials.md), M5
- [Campus logo generator](19-campus-logo-generator.md), M8
- [Campus logo generator](19-campus-logo-generator.md), M9

## Changes from the original audit

- **Learners:** real email addresses are not shown. They are MuIDs.
- **Careers:** loading errors already have their own message and a retry button, so that item is not listed.
- **Team:** card clipping affects two cards, both on phones, so it is Medium, not High.
- **Contrast:** moved from High to Medium, because fixing it changes brand colours and needs approval.

## Not tested

- The donation success page after a real donation. Without one it redirects to Donate.
- Gallery event pages as full-length screenshots. Their photo viewer was tested, and the rest was checked in the code.
- The last 40% or so of the team page on phones, which was not reviewed by eye. It repeats the same cards.
- Real payments, subscriptions, and sending the contact form. All form posts were blocked.
- reCAPTCHA, because no key was configured.
- Links to the µLearn dashboard, because the real app address was not configured locally.
- Social media links, because those sites block automated checks.
- Screen readers. Accessibility was checked with axe, the keyboard and the code.
