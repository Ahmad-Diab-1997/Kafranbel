# Image sources and permissions

_Last reviewed: 17 December 2026_

This file records every image in the Kafranbel City Council portal prototype, where it
came from, and whether it may be used. **Keep it updated before any photograph is
published.**

## Summary

| Status | Count |
| --- | --- |
| Photographs of Kafranbel used on the site | **27** (supplied by the project owner on 17 Dec 2026), 3 of them SANA's |
| of which with documented permission | **0**: all marked `permission: 'pending'` |
| Photo slots still waiting for a photograph | 2 (stone houses, market) |
| Council emblem | used in header and footer, authorisation pending (section 2c) |
| Original illustrations / graphics made for this prototype | 4 |

**Before any public launch** every photograph in section 2a needs: the rights holder, written
permission and the required credit line. Until then the site stays `noindex` and is shown only
as a prototype. Photos with identifiable people (`community`) also need the consent of the
people shown, here children, so consent of their parents.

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

### Further sources reviewed on 17 December 2026

Checked during the content research (see `docs/content-sources.md`). None of them offers
photographs of Kafranbel under a licence that allows reuse, so **no image was taken from
any of them**.

| Source | What it shows | Credit / rights shown on the page | Decision |
| --- | --- | --- | --- |
| SANA, https://sana.sy/ (articles of 10 Sep 2025, 13 Sep 2025, 31 Oct 2025, 30 Jan 2026, 20 Jun 2026) | Photos of the Dhi Qar school works, the bakery opening, the campaign evening, the health centre | "© Syrian Arab News Agency. All rights reserved." No photographer named, no reuse terms found | Not used. Permission would have to be requested from SANA (contact addresses are in its footer). |
| Qantara.de, Kristin Helberg, 4 Sep 2025 | About six photos of the town in April 2025 (sports-ground mosaics, damaged mosque, streets) | "Qantara/Kristin Helberg"; one archive photo "ZDF / Markus Hertrich"; "© Qantara.de" | Not used. Good candidates for a permission request to the author. |
| Rahma Worldwide, 19 Jun 2026 | One header image of Dhi Qar School | "© 2026 Rahma Worldwide", no licence | Not used |
| IRVD (alameen.ngo), 28 Jun 2026 | One photo of Al-Qalb Al-Kabeer School works | "© 2026 IRVD", no licence | Not used |
| Facebook, https://www.facebook.com/localkafranbel | Only the page title was readable without logging in | — | Not used. No login, no workaround attempted. |
| Syrian Memory, https://syrianmemory.org/ | The site refused automated access (HTTP 403) | — | Not reviewed. Needs a manual check in a browser. |
| Wikipedia (ar, en) | No photographs of the town, only maps and flags | — | Nothing to use |

### Syrian visual identity portal

https://visual-identity.momc.gov.sy provides the colour palette (used) and three texture
SVGs (**not used**, because the portal gives no licence or usage terms for them). See
`docs/design-system.md`.

## 2. Photographs

### 2a. Used on the site

All files were supplied by the project owner (Ahmad) on 17 December 2026 in
`photos-source/<folder>/`. Most original file names have the Facebook download pattern
(`<number>_<number>_<number>_n.jpg`), so they most likely come from Facebook, probably the
council page https://www.facebook.com/localkafranbel. **This is an assumption from the file
names; the exact post, photographer and permission are not documented yet.** No watermark
was visible on any of these files, and none was removed.

Output: `public/images/kafranbel/<file>-{640,1280,1920}.webp` (EXIF/GPS stripped; widths above
the original are not generated).

| Slot id | File | Original file | Content (checked visually) | Used on | Author / licence | Credit |
| --- | --- | --- | --- | --- | --- | --- |
| `panorama` | `kafranbel-panorama-view` | `kafranbel-panorama/view.jpg` (2048×1152) | Drone view of the centre: busy main street, green mosque dome, solar panels | Home hero, About → The place, Media | Unknown, pending. Very similar view to a SANA drone photo (`DJI_0219`), so check that it is not SANA's | — |
| `streets` | `kafranbel-city-streets-861575422` | `861575422_…_n.jpg` | Shopping street by day | About mosaic, Media | Unknown, pending | — |
| `streets-trees` | `kafranbel-city-streets-861882525` | `861882525_…_n.jpg` | Tree-lined street with pedestrians | Media | Unknown, pending | — |
| `streets-night` | `kafranbel-city-streets-758617616` | `758617616_…_n.jpg` | Street at night, lit shops | About mosaic, Media | Unknown, pending | — |
| `road-trees` | `kafranbel-city-streets-961465557` | `961465557_…_n.jpg` | Road through trees, overcast | Media | Unknown, pending. Exact location not verified | — |
| `public-space` | `kafranbel-public-spaces-main-roundabout` | `Main Roundabout.jpg` | «دوار شهداء كفرنبل» monument at night (name is written on it) | About mosaic, Media | Unknown, pending. The monument shows an eagle relief | — |
| `monument-arch` | `kafranbel-public-spaces-932250805` | `932250805_…_n.jpg` (903×1600) | Arch monument with the Syrian flag at sunset | Media | Unknown, pending | — |
| `community` | `kafranbel-community-913154170` | `913154170_…_n.jpg` | Children planting seedlings | Media only | Unknown, pending. **Identifiable minors: parental consent needed** | — |
| `agriculture` | `kafranbel-olive-groves-863414256` | `863414256_…_n.jpg` | Olive branch with ripe olives | Home "About" teaser, Media | Unknown, pending | — |
| `landscape` | `kafranbel-olive-groves-862903519` | `862903519_…_n.jpg` | Red stony farmland with trees | About mosaic, Media | Unknown, pending | — |
| `seedlings` | `kafranbel-olive-groves-862326083` | `862326083_…_n.jpg` | Seedling field at the edge of town | Media | Unknown, pending | — |
| `heritage` | `kafranbel-heritage-sites-710745500` | `710745500_…_n.jpg` | Ancient stone facade with colonnade | About → History, Media | Unknown, pending. Name of the site not known | — |
| `heritage-arch` | `kafranbel-heritage-sites-710745350` | `710745350_…_n.jpg` | Stone arch between columns | Home "About" teaser, Media | Unknown, pending | — |
| `heritage-ruin` | `kafranbel-heritage-sites-710755224` | `710755224_…_n.jpg` | Multi-storey stone ruin | Media | Unknown, pending | — |
| `heritage-dusk` | `kafranbel-heritage-sites-710755594` | `710755594_…_n.jpg` | Ruins in open country at dusk | Media | Unknown, pending | — |
| `heritage-hall` | `kafranbel-heritage-sites-710756173` | `710756173_…_n.jpg` | Roofless stone hall | Media | Unknown, pending | — |
| `infrastructure` | `kafranbel-infrastructure-911033992` | `911033992_…_n.jpg` | Asphalt paving with workers | Media | Unknown, pending | — |
| `infrastructure-grader` | `kafranbel-infrastructure-910275959` | `910275959_…_n.jpg` | Grader on a street | Media | Unknown, pending | — |
| `infrastructure-roller` | `kafranbel-infrastructure-911033961` | `911033961_…_n.jpg` | Road roller on a dirt road | Media | Unknown, pending | — |
| `infrastructure-loader` | `kafranbel-infrastructure-917004914` | `917004914_…_n.jpg` | Loader moving earth | Media | Unknown, pending | — |
| `reconstruction` | `kafranbel-reconstruction-725838619` | `725838619_…_n.jpg` (1280×960) | Dhi Qar School on its opening day; banner «افتتاح مدرسة ذي قار» with Rahma Worldwide logo | Dhi Qar project and news item, Media | Unknown, pending. Could be the council's, Rahma's or a visitor's photo | — |
| `reconstruction-aerial` | `kafranbel-reconstruction-726495274` | `726495274_…_n.jpg` (1280×960) | Drone view of a school building and courtyard | Media | Unknown, pending. Not confirmed to be Dhi Qar, so captioned generically | — |

Real photographs are **not** attached to sample news items or sample projects, so that a real
photo never illustrates an invented event. The earlier `photo` references on sample items
were removed.

### 2b. SANA photographs and other additions (used on request, 17 Dec 2026)

The project owner asked on 17 December 2026 to use these files as well.

| Slot id | File | Original file | Content | Rights | Credit shown |
| --- | --- | --- | --- | --- | --- |
| `great-mosque` | `kafranbel-great-mosque-dji` | `kafranbel-great-mosque/DJI_0219-scaled.jpg` (2560×1707) | Drone view of the centre with the green dome of the Great Mosque | **SANA watermark** in the image, left unchanged. SANA: "All rights reserved". Permission not requested yet. | «الصورة: سانا» / "Photo: SANA" |
| `great-mosque-prayer` | `kafranbel-great-mosque-opsrlaus` | `kafranbel-great-mosque/oPSRlaus-٢٠٢٦٠٢٠٦_…-1536x1024.jpg` | Worshippers in the prayer hall (file name date 6 Feb 2026) | **SANA watermark**, unchanged. Permission not requested. Identifiable people. | «الصورة: سانا» / "Photo: SANA" |
| `community-gathering` | `kafranbel-community-936199497` | `kafranbel-community/936199497_…_n.jpg` | Residents with Syrian flags at the arch monument | Unknown, pending. Many identifiable people at a public gathering. | — |

| `qalb-kabeer-school` | `kafranbel-reconstruction-al-qalb-al-kabeer-school` | `al-qalb-al-kabeer-school.jpg` (1440×810), supplied 17 Dec 2026 via `weitere-bilder/` | Building site with the sign «مشروع بناء وتجهيز مدرسة القلب الكبير في مدينة كفرنبل» and the logos of Idlib Governorate, Ministry of Education, The Big Heart Foundation and IRVD | Unknown, pending. Possibly IRVD's photo; no watermark | — |
| `health-centre` | `kafranbel-reconstruction-kafranbel-health-centre` | `kafranbel-health-centre.jpg` (1536×1024), supplied 17 Dec 2026 via `weitere-bilder/` | Health centre entrance under repair; sign «مشروع ترميم المراكز الصحية بريف إدلب الجنوبي» (Ministry of Health / Idlib Health Directorate, contractor «شركة الراقي للإنشاءات») | **SANA watermark** (and «sana.sy»), unchanged. Probably from SANA's gallery of 10 Sep 2025 (https://sana.sy/photos/2282929/), not confirmed. Permission not requested. | «الصورة: سانا» / "Photo: SANA" |

Both photos are shown on their project pages; the health-centre photo also on the news item
of 10 Sep 2025. The facts read from the two signs are used in the project texts and listed
in `docs/content-sources.md`.

That the green-domed mosque is the Great Mosque follows the project owner's folder choice;
it was not checked independently. The caption of the prayer photo does not name an event.

### 2c. Council emblem

| File | Source | Use | Status |
| --- | --- | --- | --- |
| `public/images/brand/council-emblem-{96,192,512}.webp` | `photos-source/weitere-bilder/logo.jpg` (2048×2048), supplied by the project owner on 17 Dec 2026. The same emblem is the profile picture of https://www.facebook.com/localkafranbel. | Header and footer wordmark (`src/components/Wordmark.astro`). Cut to the white circle with a transparent edge; design not altered. | Used on the project owner's request. **Written authorisation from the council still to be documented.** The emblem contains a golden eagle; the site still states on every page that it is an unofficial prototype. |

### 2d. Slots still waiting

| Slot id | File base name | Subject |
| --- | --- | --- |
| `architecture` | `kafranbel-local-architecture` | Traditional stone houses |
| `market` | `kafranbel-market` | Market and daily life |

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
2. Put the original file in the matching topic folder `photos-source/<folder>/` (the
   photos themselves are git-ignored). It is written as `<folder>-<id>`; point a slot's
   `file` to that name in `src/data/photos.ts`.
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
