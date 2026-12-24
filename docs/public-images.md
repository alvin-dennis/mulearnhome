# Public images: size and what can still be optimised

**Checked:** all 175 files in `public/`, 18.4 MB in total before the changes: 152 WebP, 22 SVG and the favicon.  
**Status:** the loader and favicon are replaced. The unused files are listed below and have not been deleted.

## Result

**Almost everything is already optimised.** Only two files were worth making smaller, the loader and the favicon, and both are done. Ten more are unused.

| | Before | After | Saving | Quality |
| --- | --- | --- | --- | --- |
| Loader, `muloader.webp` | 106 KB | 52 KB | 51% | Looks the same in the frames compared |
| Favicon, `favicon.ico` | 101 KB | 4 KB | 96% | Looks the same at icon size |

Loader and favicon together save visitors about **150 KB**. Deleting the unused files would make the project 131 KB smaller, but wouldn't change what visitors download.

## Why the big photos are fine

The size in `public/` is not what visitors download. Next.js makes a smaller AVIF or WebP copy for each screen. For all 152 WebP files at phone size (828px):

| | Total |
| --- | --- |
| Files in `public/` | 17.5 MB |
| What phones would download | 3.0 MB |

The largest photo, 372 KB in `public/`, goes to phones as a 34 KB copy. No photo sent to phones is over 63 KB.

These are not resized, so their own size matters: **the animated loader, SVGs and the favicon**.

## 1. Loader

Lighthouse flagged this one: 106 KB, with about 61 KB to save. It was 800 × 450, but is shown at 400 × 225, which was 700 × 394 real pixels on the tested phone.

| Version | Size | Frames and speed |
| --- | --- | --- |
| Before, 800 × 450 | 106 KB | 61 frames, 3.76 seconds |
| **700 × 394 (used now)** | **52 KB** | Same |
| 640 × 360 | 45 KB | Same, slightly softer on sharp screens |

- Made from the original GIF in git history, not from the current WebP, so quality isn't lost twice.
- Only `muloader.webp` was replaced. No code changes.
- Lighthouse may still list a small saving, because its own target is about 45 KB.

## 2. Favicon

`favicon.ico` was really a 1080 × 1080 PNG. Browsers show it at 16 to 48 pixels, and Next.js doesn't shrink it.

| Version | Size |
| --- | --- |
| Before, 1080 × 1080 | 101 KB |
| 512 × 512 | 10 KB |
| **192 × 192 (used now)** | **4 KB** |

The file name is the same, so there are no code changes. Browsers may show the old one until their cache clears.

## 3. Unused files

Nothing in `src/` uses these 10 files, 131 KB in total. They are still in the project. Before deleting them, check that no other site or document links to them.

| File | Size |
| --- | --- |
| `public/assets/logo-template/yip-logo-dark.svg` | 38 KB |
| `public/assets/logo-template/yip-logo-black.svg` | 36 KB |
| `public/assets/logo-template/yip-logo-red.svg` | 36 KB |
| `public/assets/company/note.webp` | 6.3 KB |
| `public/assets/company/hand.webp` | 6.1 KB |
| `public/assets/logo-template/logo.svg` | 4.4 KB |
| `public/assets/logo-template/logo-black.svg` | 2.0 KB |
| `public/assets/logo-template/stripes-(1).svg` | 1.3 KB |
| `public/assets/impact-gallery/mu.svg` | 1.1 KB |
| `public/assets/trivial/browser.svg` | 1.1 KB |

## Possible, but not recommended

These make the project smaller, but visitors would notice little or nothing. Photos would also be compressed a second time, which loses some quality.

| What | Now | After | Why not |
| --- | --- | --- | --- |
| 51 gallery photos, from 2,400px to 2,048px wide | 10.5 MB | 8.0 MB | Visitors already get smaller copies |
| 3 video thumbnails: Sharika, Neelakantan, A G Mathew | 454 KB | 207 KB | Same reason |
| Shorter numbers in SVG drawings | 42 KB for the largest | 32 KB | Shapes move slightly in most of them |
| SVG drawings turned into WebP | 6 to 42 KB | 27 to 103 KB | They get bigger |

Two SVGs can safely be shortened, `no-tasks.svg` and `no-results.svg`, saving 9 KB in total. They are only used on message screens, so this is optional.

## Status

- [x] Loader replaced
- [x] Favicon replaced
- [ ] Unused files: delete or keep
- [ ] On a preview: the loader moves, the favicon shows, and Lighthouse is run again

Not included: files on the CDN, such as the three header GIFs.

## Every file

- **In project:** size of the file in `public/`.
- **Phone gets:** size sent at 828px wide. For SVGs, the compressed size at any width. Small logos usually get an even smaller copy.

### Top level

3 files, 199 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| illustration.webp | 3000 × 1000 | 176 KB | 19 KB | Optimised |
| logo.webp | 1578 × 424 | 21 KB | 12 KB | Optimised |
| favicon.ico | 192 × 192 | 4 KB | 4 KB | Optimised |

### be-a-part

1 file, 50 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| enabler.webp | 830 × 1100 | 50 KB | 16 KB | Optimised |

### be-a-part/thumbnails

4 files, 625 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| ag-mathew.webp | 1920 × 1080 | 106 KB | 11 KB | Optional, project size only |
| m-manoj.webp | 1920 × 1080 | 171 KB | 24 KB | Optimised |
| neelakantan-pc.webp | 1920 × 1080 | 160 KB | 13 KB | Optional, project size only |
| sharika-tr.webp | 1920 × 1080 | 188 KB | 18 KB | Optional, project size only |

### campus

2 files, 110 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| community.webp | 1200 × 625 | 68 KB | 22 KB | Optimised |
| cta.webp | 760 × 643 | 43 KB | 24 KB | Optimised |

### career

1 file, 29 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| career-hero.svg | Any size | 29 KB | 6.1 KB | Optimised |

### company

27 files, 239 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| asap.webp | 281 × 133 | 7.1 KB | 5.6 KB | Optimised |
| blockchain.webp | 156 × 156 | 5.1 KB | 3.2 KB | Optimised |
| ecesis.webp | 150 × 150 | 2.4 KB | 1.4 KB | Optimised |
| experion.webp | 242 × 200 | 2.6 KB | 1.9 KB | Optimised |
| foxlab.webp | 158 × 158 | 17 KB | 7.9 KB | Optimised |
| gdsc.webp | 283 × 158 | 2.2 KB | 1.8 KB | Optimised |
| google-android.webp | 250 × 96 | 3.1 KB | 2.5 KB | Optimised |
| google.webp | 238 × 133 | 5.3 KB | 4.8 KB | Optimised |
| hand.webp | 338 × 319 | 6.1 KB | Not used | **Unused** |
| icfoss.webp | 296 × 138 | 4.8 KB | 2.6 KB | Optimised |
| ieee.webp | 258 × 92 | 5.8 KB | 3.6 KB | Optimised |
| kdisc.webp | 267 × 88 | 14 KB | 8.2 KB | Optimised |
| kites.webp | 117 × 154 | 6.4 KB | 3.8 KB | Optimised |
| ksum.webp | 217 × 175 | 12 KB | 6.6 KB | Optimised |
| kuttycoders.webp | 233 × 200 | 3.5 KB | 2.3 KB | Optimised |
| lap.webp | 1104 × 1025 | 77 KB | 19 KB | Optimised |
| note.webp | 292 × 306 | 6.3 KB | Not used | **Unused** |
| pits.webp | 154 × 154 | 2.2 KB | 1.6 KB | Optimised |
| softnotions.webp | 279 × 119 | 2.3 KB | 2.1 KB | Optimised |
| student.webp | 1067 × 702 | 29 KB | 11 KB | Optimised |
| suntec.webp | 279 × 200 | 1.8 KB | 1.2 KB | Optimised |
| thinkpalm.webp | 225 × 200 | 3.0 KB | 1.9 KB | Optimised |
| tiltlabs.webp | 360 × 71 | 4.5 KB | 3.0 KB | Optimised |
| tp.webp | 263 × 56 | 6.8 KB | 4.4 KB | Optimised |
| travancore.webp | 150 × 150 | 2.0 KB | 1.7 KB | Optimised |
| triassic.webp | 179 × 179 | 2.5 KB | 1.4 KB | Optimised |
| undaku.webp | 517 × 97 | 4.5 KB | 2.8 KB | Optimised |

### contact

1 file, 21 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| contact-us.svg | Any size | 21 KB | 5.7 KB | Optimised |

### donate

13 files, 58 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| anchor-partner.webp | 283 × 314 | 5.2 KB | 5.0 KB | Optimised |
| beam.webp | 422 × 474 | 8.4 KB | 5.8 KB | Optimised |
| brick.webp | 406 × 406 | 4.4 KB | 3.7 KB | Optimised |
| catalyst-partner.webp | 248 × 312 | 3.8 KB | 3.5 KB | Optimised |
| champion.webp | 278 × 254 | 2.8 KB | 2.7 KB | Optimised |
| community-partner.webp | 388 × 312 | 6.0 KB | 5.1 KB | Optimised |
| contributor.webp | 258 × 261 | 4.3 KB | 4.3 KB | Optimised |
| corner-stone.webp | 418 × 412 | 4.3 KB | 3.5 KB | Optimised |
| friend.webp | 271 × 241 | 3.0 KB | 3.1 KB | Optimised |
| growth-partner.webp | 323 × 312 | 4.9 KB | 5.2 KB | Optimised |
| patron.webp | 261 × 247 | 3.0 KB | 2.7 KB | Optimised |
| pillar.webp | 440 × 443 | 5.4 KB | 4.8 KB | Optimised |
| supporter.webp | 254 × 241 | 2.8 KB | 2.7 KB | Optimised |

### events

1 file, 27 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| fallback.webp | 1024 × 1536 | 27 KB | 12 KB | Optimised |

### founders-message

1 file, 59 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| deepu-s-nath.webp | 1214 × 1382 | 59 KB | 17 KB | Optimised |

### gallery/codestorm

2 files, 282 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| 1.webp | 1600 × 1066 | 170 KB | 28 KB | Optimised |
| 2.webp | 1600 × 1066 | 112 KB | 18 KB | Optimised |

### gallery/dod

5 files, 922 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| 1.webp | 2400 × 1600 | 119 KB | 17 KB | Optimised |
| 2.webp | 2400 × 1600 | 146 KB | 22 KB | Optimised |
| 3.webp | 2400 × 1600 | 114 KB | 17 KB | Optimised |
| 4.webp | 2400 × 1600 | 275 KB | 24 KB | Optimised |
| 5.webp | 2400 × 1600 | 269 KB | 28 KB | Optimised |

### gallery/globalgamejam

3 files, 398 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| 1.webp | 1600 × 900 | 119 KB | 22 KB | Optimised |
| 2.webp | 1600 × 900 | 140 KB | 22 KB | Optimised |
| 3.webp | 1320 × 750 | 140 KB | 29 KB | Optimised |

### gallery/hrolympus

3 files, 432 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| 1.webp | 982 × 740 | 94 KB | 28 KB | Optimised |
| 2.webp | 1600 × 1200 | 218 KB | 32 KB | Optimised |
| 3.webp | 1600 × 1200 | 120 KB | 24 KB | Optimised |

### gallery/huddleglobal

7 files, 1214 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| 1.webp | 2400 × 1600 | 194 KB | 26 KB | Optimised |
| 2.webp | 2400 × 1600 | 205 KB | 26 KB | Optimised |
| 3.webp | 2400 × 1600 | 119 KB | 18 KB | Optimised |
| 4.webp | 1600 × 2400 | 124 KB | 31 KB | Optimised |
| 5.webp | 2400 × 1600 | 147 KB | 22 KB | Optimised |
| 7.webp | 2400 × 1600 | 152 KB | 24 KB | Optimised |
| 8.webp | 2400 × 1600 | 273 KB | 32 KB | Optimised |

### gallery/in50hr

9 files, 1938 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| 1.webp | 2400 × 1600 | 196 KB | 27 KB | Optimised |
| 2.webp | 2400 × 1600 | 164 KB | 21 KB | Optimised |
| 3.webp | 2400 × 1600 | 158 KB | 21 KB | Optimised |
| 4.webp | 2400 × 1600 | 161 KB | 21 KB | Optimised |
| 5.webp | 2400 × 1600 | 129 KB | 19 KB | Optimised |
| 6.webp | 2400 × 1600 | 152 KB | 22 KB | Optimised |
| 7.webp | 2400 × 1600 | 316 KB | 32 KB | Optimised |
| 8.webp | 2400 × 1600 | 372 KB | 34 KB | Optimised |
| 9.webp | 2400 × 1600 | 290 KB | 32 KB | Optimised |

### gallery/launchpad2024

4 files, 925 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| 1.webp | 2400 × 1600 | 204 KB | 24 KB | Optimised |
| 2.webp | 2400 × 1600 | 215 KB | 25 KB | Optimised |
| 4.webp | 2400 × 1600 | 246 KB | 27 KB | Optimised |
| 5.webp | 2400 × 1600 | 260 KB | 28 KB | Optimised |

### gallery/mucomics

2 files, 172 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| 1.webp | 1127 × 750 | 65 KB | 21 KB | Optimised |
| 2.webp | 1103 × 732 | 107 KB | 30 KB | Optimised |

### gallery/muplay

2 files, 238 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| 1.webp | 1600 × 834 | 188 KB | 29 KB | Optimised |
| 2.webp | 1503 × 1600 | 50 KB | 14 KB | Optimised |

### gallery/mutate2026

1 file, 328 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| 1.webp | 2400 × 1350 | 328 KB | 37 KB | Optimised |

### gallery/permute2025

21 files, 4698 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| 1.webp | 2400 × 1601 | 278 KB | 27 KB | Optimised |
| 2.webp | 2400 × 1601 | 276 KB | 30 KB | Optimised |
| 3.webp | 2400 × 1601 | 266 KB | 29 KB | Optimised |
| 4.webp | 2400 × 1601 | 246 KB | 27 KB | Optimised |
| 5.webp | 2400 × 1601 | 357 KB | 44 KB | Optimised |
| 6.webp | 2400 × 1601 | 336 KB | 42 KB | Optimised |
| 7.webp | 2400 × 1600 | 141 KB | 21 KB | Optimised |
| 8.webp | 2400 × 1600 | 100 KB | 15 KB | Optimised |
| 9.webp | 2400 × 1600 | 99 KB | 15 KB | Optimised |
| 10.webp | 2400 × 1600 | 177 KB | 23 KB | Optimised |
| 11.webp | 2400 × 1601 | 249 KB | 27 KB | Optimised |
| 12.webp | 2400 × 1600 | 189 KB | 25 KB | Optimised |
| 13.webp | 2400 × 1600 | 89 KB | 13 KB | Optimised |
| 14.webp | 2400 × 1600 | 66 KB | 8.4 KB | Optimised |
| 15.webp | 2400 × 1601 | 200 KB | 26 KB | Optimised |
| 16.webp | 2400 × 1601 | 250 KB | 31 KB | Optimised |
| 17.webp | 2400 × 1601 | 209 KB | 24 KB | Optimised |
| 18.webp | 2400 × 1601 | 291 KB | 30 KB | Optimised |
| 19.webp | 2400 × 1601 | 294 KB | 30 KB | Optimised |
| 20.webp | 2400 × 1601 | 286 KB | 29 KB | Optimised |
| 22.webp | 2400 × 1601 | 300 KB | 28 KB | Optimised |

### gallery/quantum-tech-matrix

17 files, 2534 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| 1.webp | 1080 × 1440 | 95 KB | 29 KB | Optimised |
| 2.webp | 1080 × 1440 | 219 KB | 50 KB | Optimised |
| 3.webp | 1080 × 1440 | 289 KB | 63 KB | Optimised |
| 4.webp | 1080 × 1440 | 142 KB | 36 KB | Optimised |
| 5.webp | 1080 × 1440 | 232 KB | 55 KB | Optimised |
| 6.webp | 1080 × 1440 | 138 KB | 28 KB | Optimised |
| 7.webp | 1080 × 1440 | 194 KB | 39 KB | Optimised |
| 8.webp | 1080 × 1440 | 93 KB | 28 KB | Optimised |
| 9.webp | 1080 × 1440 | 101 KB | 30 KB | Optimised |
| 10.webp | 1080 × 1440 | 97 KB | 28 KB | Optimised |
| 11.webp | 1080 × 1440 | 177 KB | 37 KB | Optimised |
| 12.webp | 1080 × 1440 | 126 KB | 30 KB | Optimised |
| 13.webp | 1080 × 1440 | 154 KB | 37 KB | Optimised |
| 14.webp | 1080 × 1440 | 131 KB | 36 KB | Optimised |
| 15.webp | 1080 × 1440 | 113 KB | 30 KB | Optimised |
| 16.webp | 1080 × 1440 | 100 KB | 30 KB | Optimised |
| 17.webp | 1080 × 1440 | 132 KB | 36 KB | Optimised |

### gallery/sandshore

4 files, 519 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| 1.webp | 2400 × 1600 | 324 KB | 31 KB | Optimised |
| 2.webp | 2400 × 1600 | 72 KB | 11 KB | Optimised |
| 3.webp | 2400 × 1600 | 65 KB | 11 KB | Optimised |
| 4.webp | 2400 × 1600 | 57 KB | 6.6 KB | Optimised |

### home

5 files, 605 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| collab.svg | Any size | 46 KB | 8.8 KB | Optimised |
| collaboration.svg | Any size | 126 KB | 42 KB | Optimised |
| networking.svg | Any size | 46 KB | 14 KB | Optimised |
| permute.webp | 2160 × 2700 | 308 KB | 38 KB | Optimised |
| skill.svg | Any size | 79 KB | 8.0 KB | Optimised |

### illustrations

2 files, 106 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| no-results.svg | Any size | 34 KB | 11 KB | Optional, small saving |
| no-tasks.svg | Any size | 72 KB | 21 KB | Optional, small saving |

### impact-gallery

8 files, 1191 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| 00.webp | 1080 × 1350 | 107 KB | 43 KB | Optimised |
| beckn-success.webp | 1339 × 1672 | 263 KB | 55 KB | Optimised |
| congratulations.webp | 1921 × 2400 | 214 KB | 41 KB | Optimised |
| ctf.webp | 1620 × 1620 | 204 KB | 28 KB | Optimised |
| hero-pic.webp | 430 × 486 | 56 KB | 24 KB | Optimised |
| meta-global-hackathon.webp | 1080 × 1080 | 63 KB | 27 KB | Optimised |
| mu.svg | Any size | 1.1 KB | Not used | **Unused** |
| thanks.webp | 2676 × 3344 | 284 KB | 42 KB | Optimised |

### interestgroups

1 file, 60 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| hero.webp | 1200 × 900 | 60 KB | 21 KB | Optimised |

### isr

1 file, 18 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| isr.svg | Any size | 18 KB | 5.5 KB | Optimised |

### kkem

1 file, 124 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| kkem-hero.svg | Any size | 124 KB | 31 KB | Optimised |

### learners

2 files, 95 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| learner-cta.webp | 954 × 954 | 53 KB | 22 KB | Optimised |
| learner-curious.webp | 526 × 1100 | 42 KB | 19 KB | Optimised |

### learning-circle

1 file, 60 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| learning-circle-illustration.svg | Any size | 60 KB | 18 KB | Optimised |

### level-structure

1 file, 61 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| astronaut.webp | 760 × 903 | 61 KB | 28 KB | Optimised |

### loader

1 file, 52 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| muloader.webp | 700 × 394 | 52 KB | 52 KB | Optimised |

### logo-template

6 files, 117 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| logo-black.svg | Any size | 2.0 KB | Not used | **Unused** |
| logo.svg | Any size | 4.4 KB | Not used | **Unused** |
| stripes-(1).svg | Any size | 1.3 KB | Not used | **Unused** |
| yip-logo-black.svg | Any size | 36 KB | Not used | **Unused** |
| yip-logo-dark.svg | Any size | 38 KB | Not used | **Unused** |
| yip-logo-red.svg | Any size | 36 KB | Not used | **Unused** |

### smt

1 file, 60 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| smt.svg | Any size | 60 KB | 18 KB | Optimised |

### stores

2 files, 19 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| app-store-badge.svg | Any size | 12 KB | 4.3 KB | Optimised |
| google-play-badge.svg | Any size | 7.0 KB | 2.8 KB | Optimised |

### testimonials

8 files, 103 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| balagopal.webp | 568 × 568 | 23 KB | 8.1 KB | Optimised |
| biju.webp | 412 × 684 | 17 KB | 5.8 KB | Optimised |
| cto.webp | 399 × 397 | 5.6 KB | 4.5 KB | Optimised |
| google.webp | 401 × 443 | 4.9 KB | 4.3 KB | Optimised |
| kdu.webp | 468 × 594 | 20 KB | 6.7 KB | Optimised |
| ksum.webp | 539 × 630 | 22 KB | 7.3 KB | Optimised |
| pathway.webp | 370 × 387 | 5.6 KB | 4.3 KB | Optimised |
| tata.webp | 410 × 371 | 5.0 KB | 3.9 KB | Optimised |

### trivial

1 file, 1.1 KB

| File | Dimensions | In project | Phone gets | Result |
| --- | --- | --- | --- | --- |
| browser.svg | Any size | 1.1 KB | Not used | **Unused** |
