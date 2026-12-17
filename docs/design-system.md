# Design system: Kafranbel City Council portal (concept prototype)

The visual language of the prototype: what each decision is, where it comes from, and
where it lives in code. The source of truth is `src/styles/tokens.css` for values and
`src/styles/global.css` for shared components.

## 1. Identity principles

1. **Institutional, calm and local.** Deep green carries authority, gold is used for
   restrained ceremony, and sand reflects the local stone and soil of Jabal al-Zawiya.
2. **Honest.** This is an unofficial concept. Every sample item is labelled, every
   missing fact is a visible placeholder, and nothing imitates an official emblem.
3. **Arabic first.** Layouts are designed in RTL and then verified in LTR, not the other
   way round.

### What we deliberately did not do

| Not used | Why | What we used instead |
| --- | --- | --- |
| An invented municipal emblem | Forbidden by the brief | The council's own emblem, as supplied (§4) |
| The official identity textures (texture1–3.svg) | The identity portal publishes no licence or usage terms | An original khatam (8-fold star) tile (§5) |
| Qomra typeface | Commercially licensed | IBM Plex Sans Arabic + Noto Kufi Arabic, both OFL (§3) |
| Hayyakum Allah typeface | Licence could not be verified | Not used |

If the council later supplies its approved logo, the official fonts, or permission to use
the official textures, each one can be swapped in at a single place (see §9).

## 2. Colour

### Palette primitives (from the Syrian visual identity)

| Family | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Pineal (turquoise) | `#126E70` | `#52B5AB` | `#9EE5DC` | `#D9FFFA` |
| Aramos (sand) | `#8C7F6D` | `#CBBBA0` | `#E5DCC3` | `#F7F4F0` |
| Mulbrys (burgundy) | `#421A2A` | `#705163` | `#896A7D` | `#DBC8D4` |
| Coast (slate) | `#495760` | `#83949B` | `#BFCED6` | `#E7EFF2` |

Identity accents: gold `#B9A779`, light gold `#CBBD9B`, bronze `#988561`, beige
`#DAD6B9`, deep green `#002623` and `#001C1A`.

### Hierarchy (as briefed)

| Role | Token | Value | Used for |
| --- | --- | --- | --- |
| Institutional | `--color-institution` | green 900 | Footer, principles band, primary buttons on light, card art panels |
| Accent | `--color-accent` | gold | Rules, diamonds, details on green. **Never small text on light backgrounds** (2.2:1) |
| Accent, text-safe | `--color-accent-text` | `#73633F` | Eyebrows, category labels, small bronze text |
| Interactive | `--color-interactive` | Pineal 1 | Links, focus, active filters, form controls |
| Background | `--color-bg` / `--color-bg-tint` | Aramos 4 / `#EFE9DC` | Page and alternating sections |
| Sample marker | `--color-sample-*` | Mulbrys 4 / 1 | "Sample content" badges (limited use of burgundy) |
| Secondary text | `--color-ink-soft` | Coast 1 | Lead paragraphs and descriptions |

### Checked contrast (WCAG 2.2)

| Pair | Ratio |
| --- | --- |
| Body ink `#14201E` on page | 15.3:1 |
| Secondary ink (Coast 1) on page | 6.8:1 |
| Faint/meta ink `#5D666B` on tint | 4.85:1 |
| Accent text `#73633F` on tint | 4.84:1 |
| Interactive (Pineal 1) on page | 5.5:1 |
| White on Pineal 1 (buttons) | 6.0:1 |
| Light text `#F2EFE6` on deep green | 14.0:1 |
| Gold on deep green | 6.8:1 |
| Sample badge ink on sample bg | 9.4:1 |
| Status badges (planned / in progress / done) | 6.4 / 5.2 / 6.6:1 |

Bronze `#988561` (3.3:1) is used only for icons, rules and list markers, which need 3:1.

## 3. Typography

| Use | Family | Licence | Source |
| --- | --- | --- | --- |
| Body text (Arabic and Latin) | IBM Plex Sans Arabic 400/500/600/700 | SIL OFL 1.1 | `@fontsource/ibm-plex-sans-arabic` (self-hosted) |
| Arabic display headings | Noto Kufi Arabic (variable) | SIL OFL 1.1 | `@fontsource-variable/noto-kufi-arabic` (self-hosted) |
| English display headings | IBM Plex Sans Arabic (Latin glyphs) | SIL OFL 1.1 | same package |

Fonts are bundled with the site and never loaded from a third-party CDN.

* The scale is `--text-xs` … `--text-4xl`. Sizes from xl up use `clamp()` for fluid type.
* Line height is 1.85 for Arabic body text and 1.7 for English. Headings use 1.4 and
  1.25. Arabic needs the extra vertical room for its ascenders, descenders and marks.
* Letter-spacing is never applied to Arabic, because it breaks the joins. Uppercase and
  tracking are applied only under `:lang(en)`.
* Dates and numbers are formatted with `Intl` in `ar-SY`, which gives Arabic-Indic digits
  and Levantine month names (كانون الأول), or in `en-GB`.

## 4. Wordmark

`src/components/Wordmark.astro` shows the council emblem on the inline-start side, then the
council name in the current language as the primary line (bold display face) and the other
language as a secondary line in small bronze type.

* Emblem: `public/images/brand/council-emblem-{96,192,512}.webp`, cut as a circle from the
  logo file supplied by the project owner on 17 December 2026 (golden eagle, three stars,
  skyline, bilingual name). Shown unchanged: never recolour, crop into the eagle or redraw it.
  Formal authorisation by the council is still to be documented (`docs/image-sources.md` §2c).
* Size: 3.25 rem in the header and footer, 2.75 rem on small phones.
* On green, use `variant="light"`, which gives light-gold secondary text.
* Never stretch or recolour the primary line outside the ink and light tokens.

## 5. Pattern

`src/assets/patterns/khatam.svg` is an **original** 96 × 96 tile: an 8-fold star with
octagons, a motif common to Levantine geometric ornament. It is not an official identity
asset.

It is applied as a CSS mask so one file can take any colour:

```html
<div class="pattern" style="--pattern-color: var(--gold); --pattern-opacity: .12; --pattern-size: 88px"></div>
```

`.pattern--fade-start` fades it out towards the inline end. Use it only on large
surfaces (hero, footer, green bands, placeholders) at 6–16 % opacity.

## 6. Shape, space and elevation

* Radius: 4 / 8 / 14 px. `--radius-arch` (a rounded top) is the signature shape for hero
  and feature imagery, echoing local stone arches.
* Spacing runs from `--space-1` to `--space-8` on a 4 px base. `--space-section` sets
  fluid vertical rhythm between sections.
* The container is 76 rem (48 rem for reading). The gutter is fluid at 1–2.5 rem.
* Shadows are subtle and tinted green. Hairline borders (`--color-line`) do most of the
  separating.

## 7. Components

| Component | File | Notes |
| --- | --- | --- |
| Concept bar | `ConceptBar.astro` | Always visible on top. States that this is an unofficial prototype and links to `/prototype/`. |
| Header and navigation | `Header.astro` | Sticky, with dropdown panels. Below 80 rem it becomes an off-canvas drawer (Esc closes it, focus returns, a scrim covers the page). Includes the language switcher and search. |
| Search | `SearchDialog.astro`, `[lang]/search.json.ts` | Native `<dialog>`. The index loads lazily, normalises Arabic (alef/ya/ta marbuta, diacritics) and has loading, error (with retry), empty and hint states. The `/` key opens it. |
| Page hero | `PageHero.astro` | Breadcrumbs, eyebrow, title, lead. |
| Photo | `Photo.astro` | Shows a responsive `srcset` WebP if the file exists, otherwise a labelled placeholder (`role="img"`). |
| Cards | `NewsCard.astro`, `ProjectCard.astro` | Fall back to a designed art panel (type or category icon on green) when there is no photo. |
| Service grid | `ServiceGrid.astro` | Hairline grid of 8 services. |
| Map | `MapEmbed.astro` | Click-to-load OpenStreetMap. Nothing third-party loads until the user asks. |
| Badges | `global.css` `.badge--*` | sample, planned, progress, done, category, placeholder. |
| Notice | `global.css` `.notice` | Prototype and pending notices inside pages. |
| Buttons | `global.css` `.btn`, `--ghost`, `--gold`, `--on-dark` | Height is 48 px (3 rem). |
| Form fields | `global.css` `.field` | Visible labels, inline errors linked with `aria-describedby`. The demo form never sends data. |
| Icons | `icons.ts`, `Icon.astro` | About 40 original 1.75 px stroke icons. The `directional` prop mirrors arrows in LTR. |

## 8. Motion

* Durations are 220 ms with `--ease`. Section reveals rise 14 px and fade. The hero uses
  transform only, so content is never invisible while it loads.
* Cross-page navigation uses `@view-transition { navigation: auto }`.
* Everything sits inside `@media (prefers-reduced-motion: no-preference)`. With reduced
  motion, content appears instantly and smooth scrolling is off.
* Without JavaScript, `[data-reveal]` content is visible: the hidden state only applies
  under `.js`.

## 9. RTL / LTR rules

* Layout uses logical properties only (`margin-inline-start`, `inset-inline-end`,
  `padding-block`…), so one stylesheet serves both directions.
* Directional icons (arrows, chevrons) use `directional`, or flip under `[dir='ltr']`.
  Non-directional icons (search, phone) never flip.
* **Astro scoped styles:** a selector like `[dir='ltr'] .x` inside a component's
  `<style>` does not match, because the `dir` attribute is on `<html>`, outside the
  component's scope. Write `:global([dir='ltr']) .x`.
* Centred decorative elements use physical `left: 50%` with `translateX(-50%)`, which is
  correct in both directions.
* Mixed-direction strings carry their own `lang` (and `dir` where needed): the Wordmark's
  secondary name, and LTR fields such as e-mail and phone inside Arabic forms.
* Every page exists in both languages at `/ar/...` and `/en/...`, with `hreflang`
  alternates. The language link keeps the reader on the same page.

## 10. Accessibility checklist (as built)

* One `<h1>` per page and no skipped heading levels. Unique IDs. Every image has alt
  text. No unnamed links or buttons. (Checked automatically on 15 pages.)
* There is a skip link, and the focus ring is visible (3 px Pineal 2 outline with a
  3 px offset).
* Buttons and fields are 48 px high. Filters use `aria-pressed`. Result counts, search
  status and form errors are announced through `aria-live`, and errors are linked to
  their fields with `aria-describedby`.
* Dialogs are native `<dialog>`, which gives focus trapping and Escape.
* `lang` and `dir` are set on `<html>` for each language.

## 11. Swapping in official assets later

| Asset | Where to change it |
| --- | --- |
| Approved council logo | `Wordmark.astro`: put the logo in place of the text block, and keep the text as a fallback |
| Official typeface (with licence) | Add `@font-face` and change `--font-display` / `--font-body` in `tokens.css` |
| Official textures (with permission) | Replace `src/assets/patterns/khatam.svg`. The `.pattern` mask and its colour variables keep working. |
| Real photographs | Follow `docs/image-sources.md` §4 |
