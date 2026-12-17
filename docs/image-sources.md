# Image sources and permissions

_Last reviewed: 15 December 2026_

This file records every image in the Kafranbel City Council portal prototype, where it
came from, and whether it may be used. **Keep it updated before any photograph is
published.**

## Summary

| Status | Count |
| --- | --- |
| Photographs of Kafranbel bundled in the site | **0** |
| Photo slots waiting for a permission-cleared photograph | 12 |
| Original illustrations / graphics made for this prototype | 4 |
| Third-party images used | 0 |

No photograph has been downloaded, copied, cropped or re-hosted. Every photo position
on the site currently shows a clearly labelled placeholder
("تُضاف بعد الحصول على إذن الاستخدام" / "Added once usage permission is granted"),
or an original illustration in the home-page hero.

## 1. Sources reviewed

### Council Facebook page: visual reference only

| Field | Value |
| --- | --- |
| URL | https://www.facebook.com/localkafranbel |
| Page name (as shown publicly) | المجلس المحلي في كفرنبل (مجلس مدينة كفرنبل) |
| Page category | Government organization |
| How it was viewed | Public page view in a browser. Optional cookies declined. |
| Access limits | The photo albums and individual posts sit behind Facebook's login wall. We did **not** log in, bypass the wall, scrape or use automated downloading. |
| Individual post URLs | None recorded. They could not be opened without logging in. |
| Use in this prototype | Visual reference only: tone, the kinds of places photographed (streets, mosque, public spaces, works sites, community events). No image was taken from the page. |
| Watermarks | Not applicable. Nothing was copied. |
| Permission status | **Not requested.** |

Notes on what was publicly visible:

* The profile picture combines the golden eagle of the Syrian visual identity with the
  text "مجلس مدينة كفرنبل / Kafranbel City Council". The prototype does **not**
  reproduce that mark (see `docs/design-system.md` → _Identity_).
* The cover image shows a clock-tower monument with "2026". Its location and
  photographer are unverified, so it is not described as a Kafranbel landmark anywhere
  on the site.

### Wikimedia Commons

`Category:Kafr Nabl` holds a single file: a 2018 protest photograph of a named
individual (CC BY 3.0). It was **not used**. It does not fit a municipal services
portal and it shows an identifiable person in a political context.

### Syrian visual identity portal

https://visual-identity.momc.gov.sy provides the colour palette (used) and three texture
SVGs (**not used**, because the portal gives no licence or usage terms for them). See
`docs/design-system.md`.

## 2. Photo slots (all pending)

Defined in `src/data/photos.ts`. When a photograph is approved, its optimised files go to
`public/images/kafranbel/<file>-{640,1280,1920}.webp`.

| # | Slot id | File base name | Intended subject | Placement on site | Permission | Credit |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `panorama` | `kafranbel-panorama` | Panorama of the town and Jabal al-Zawiya hills | Home hero (replaces illustration), About → "The place", project card, Media gallery | Pending: not requested | — |
| 2 | `streets` | `kafranbel-city-streets` | A main street | About mosaic, news and project cards, Media | Pending: not requested | — |
| 3 | `architecture` | `kafranbel-local-architecture` | Traditional stone houses | Home "About" teaser, Media | Pending: not requested | — |
| 4 | `great-mosque` | `kafranbel-great-mosque` | The Great Mosque | About mosaic, Media | Pending: not requested | — |
| 5 | `public-space` | `kafranbel-public-spaces` | A public square | Project card, Media | Pending: not requested | — |
| 6 | `market` | `kafranbel-market` | Market and daily life | About mosaic, Media | Pending: not requested | — |
| 7 | `community` | `kafranbel-community` | Residents at a community activity | News and project cards, Media | Pending: not requested | — |
| 8 | `agriculture` | `kafranbel-olive-groves` | Olive and fig orchards | Home "About" teaser, news card, Media | Pending: not requested | — |
| 9 | `landscape` | `kafranbel-countryside` | Jabal al-Zawiya countryside | About mosaic, news card, Media | Pending: not requested | — |
| 10 | `heritage` | `kafranbel-heritage-sites` | Nearby Dead Cities remains (al-Bara, Serjilla, Shinsharah) | About → "History and heritage", Media | Pending: not requested | — |
| 11 | `infrastructure` | `kafranbel-infrastructure` | Infrastructure works | Media | Pending: not requested | — |
| 12 | `reconstruction` | `kafranbel-reconstruction` | Reconstruction and rehabilitation | Media | Pending: not requested | — |

Resolution target for originals: at least 1920 px on the long edge. Alt text in Arabic and
English is already written for each slot in `src/data/photos.ts`. Review it against the
real photograph before publishing.

Photographs of identifiable people (slot 7 in particular) also need the consent of the
people shown, not only the photographer's permission.

## 3. Original artwork made for this prototype

| Asset | File | Description | Rights |
| --- | --- | --- | --- |
| Hero illustration | `src/components/Landscape.astro` | Hand-coded SVG of a generic hill town: stone houses, a minaret, terraced olive rows. It is an illustration, not a depiction of a specific real view. | Original work, created for this prototype |
| Khatam pattern | `src/assets/patterns/khatam.svg` | 8-fold star and octagon tile, generated by script | Original work. **Not** an official Syrian identity texture. |
| Favicon | `public/favicon.svg` | Gold 8-point star on deep green | Original work |
| Social share image | `public/og-image.png` (from `scripts/make-og.mjs`) | Typographic card with the bilingual name and a "concept prototype" label | Original work |
| Line icons | `src/components/icons.ts` | About 40 simple stroke icons | Original work |

## 4. Process for adding a photograph

1. Get **written permission** from the copyright holder (the council's media office or the
   photographer). Record who granted it, the date, the scope (web, social, print) and the
   required credit line.
2. Put the original file in `photos-source/` named `<file base name>.jpg` (this folder is
   git-ignored).
3. Run `npm run images`. This writes 640, 1280 and 1920 px WebP files and strips EXIF/GPS
   metadata.
4. In `src/data/photos.ts`, set `credit` and `permission: 'granted'` for the slot, and check
   the alt text.
5. Update the slot's row in the table above: source/post URL, resolution, permission
   status and attribution.
6. Rebuild. The placeholder switches to the real responsive image automatically, with lazy
   loading everywhere except the home hero.

Never crop out or remove a watermark, and never credit a photo to anyone other than its
author.
