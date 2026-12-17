# بوابة مجلس مدينة كفرنبل: نموذج أولي
# Kafranbel City Council portal: concept prototype

> **Independent concept prototype, pending municipal approval.**
> This site is not an official website of Kafranbel City Council or of any Syrian
> government body. It offers no live services. Announcements and most news items and
> projects are **sample content** and are labelled as such. Items labelled "Published
> report" summarise third-party reporting (SANA, Qantara.de, NGOs) and link to it. Contact details and officials
> are placeholders.
>
> **نموذج أولي مستقل بانتظار موافقة المجلس.** ليس موقعاً رسمياً، ولا يقدّم خدمات فعلية،
> وكل الأخبار والمشاريع والإعلانات فيه محتوى تجريبي معلَّم بوضوح.

A bilingual municipal portal for Kafranbel (كفرنبل), a city in southern rural Idlib. Arabic
is primary (RTL) and English is secondary (LTR). It is built as a static site, has no
backend, and can be hosted anywhere.

## Contents

* 46 pages in each language (92), plus a bilingual 404 and a root redirect: home, about Kafranbel, the council, 8
  services (index plus a page each), 10 projects, 17 news items, media centre, public
  information, contact, privacy, and "about this prototype".
* Site search (`/` shortcut), filterable projects and news, a photo lightbox, a
  click-to-load OpenStreetMap, and a demo contact form that validates its input and sends
  nothing.
* Documentation:
  * [`docs/design-system.md`](docs/design-system.md): colour, type, pattern, wordmark,
    components, RTL rules, accessibility.
  * [`docs/image-sources.md`](docs/image-sources.md): every image, its source and its
    permission status.
  * [`docs/content-sources.md`](docs/content-sources.md): every real (source-backed)
    news item and project, its sources, dates and open questions.
  * [`docs/adr/0001-technologie-stack.md`](docs/adr/0001-technologie-stack.md): proposed
    production stack (static Astro + Payload CMS with editorial roles), in German.

## Requirements

* **Node.js 22.12 or newer** (tested with 22.21.1) and npm.
* Astro is pinned to **7.3.x**. Astro 7.5 needs Node ≥ 22.23. Once you are on a newer
  Node you can move to the latest Astro with `npm i astro@latest`.

## Run it

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:4321/. The root redirects to the Arabic home page `/ar/`. The
English home page is `/en/`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Type-check (`astro check`), then build the static site into `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run check` | Type-check only |
| `npm run images` | Optimise permission-cleared photos from `photos-source/` (see below) |
| `node scripts/check-links.mjs` | After a build: crawl `dist/` and report broken internal links and anchors |
| `node scripts/make-og.mjs` | Regenerate `public/og-image.png` (the social sharing card) |

## Deploy

The output in `dist/` is plain static HTML, CSS and JS (about 12 KB of JS in total). Any
static host works: Netlify, Cloudflare Pages, GitHub Pages, Vercel, or an Nginx/Apache
folder.

Set these environment variables **at build time**:

| Variable | Default | Purpose |
| --- | --- | --- |
| `SITE_URL` | `https://kafranbel-portal.example` | Absolute origin used for canonical, hreflang and Open Graph URLs |
| `BASE_PATH` | `/` | Set when the site is served from a sub-folder, e.g. `/kafranbel/` on GitHub Pages |

```powershell
$env:SITE_URL='https://example.org'; $env:BASE_PATH='/'; npm run build
```

Notes:

* URLs end with a slash (`/ar/about/`). Hosts that serve `index.html` from folders need no
  extra configuration.
* Configure the host to serve `404.html` for unknown paths. Netlify and Cloudflare Pages
  do this automatically.
* While this is a prototype, every page carries `<meta name="robots" content="noindex, nofollow">`.
  Remove it in `src/layouts/BaseLayout.astro` only after the council has approved a
  public launch.

## Adding real photographs

No photographs of Kafranbel are included yet. Permission has not been granted, so every
photo position shows a labelled placeholder (and the home hero shows an original
illustration). Once the council or a photographer gives written permission:

1. Put the original into the slot's folder, `photos-source/<slot-file-name>/` (one photo
   per folder, any file name). The folders are listed in `photos-source/README.md`;
   `photos-source/weitere-bilder/` holds photos not yet assigned to a slot.
2. Run `npm run images`. This writes 640, 1280 and 1920 px WebP files to
   `public/images/kafranbel/` and strips EXIF/GPS data.
3. Fill in `credit` and `permission` for that slot in `src/data/photos.ts`, and update
   `docs/image-sources.md`.
4. Rebuild. The slot switches to the real responsive, lazy-loaded image automatically.

## Editing content

| What | Where |
| --- | --- |
| Interface text (both languages) | `src/i18n/ui.ts` |
| Navigation | `src/data/navigation.ts` |
| Services | `src/data/services.ts` |
| Projects (sample and source-backed) | `src/data/projects.ts` |
| News and announcements (sample and source-backed) | `src/data/news.ts` |
| Contact placeholders, map location, Facebook links | `src/data/site.ts` |
| Colours, type and spacing tokens | `src/styles/tokens.css` |

Every content entry has an `ar` and an `en` value. A page exists in both languages
automatically.

## Project structure

```
src/
  components/   Header, Footer, Wordmark, SearchDialog, Photo, cards, map…
  data/         Content (services, projects, news, photos, site facts)
  i18n/         Locale helpers and UI strings
  layouts/      BaseLayout (meta, hreflang, Open Graph, concept bar)
  pages/[lang]/ All pages, generated for /ar/ and /en/
  scripts/      site.ts: the only client script (progressive enhancement)
  styles/       tokens.css, global.css
scripts/        Image optimiser, OG image generator, link checker
docs/           Design system and image-sources documentation
photos-source/  Originals awaiting optimisation (git-ignored)
```

## Presenting the prototype

A suggested 10-minute walkthrough for council representatives:

1. **Home `/ar/`**: the concept bar, the identity, the pinned notice, quick access, the
   announcements board.
2. **Language switch**: the same page in English with the full layout mirrored, not only
   the text.
3. **Services**: a service page (for example, complaints) with steps, documents to bring,
   and the responsible department.
4. **Projects**: filter by category, then open a project and its stage timeline.
5. **Search**: press `/` and type «الإنارة».
6. **Mobile**: narrow the window, or open the site on a phone, to show the drawer menu.
7. **About this prototype `/ar/prototype/`**: what is real, what is sample, and what the
   council needs to provide (logo approval, photographs with permission, contact details,
   officials' names, real announcements).

## Known limitations

* No real photographs: permission is pending. See `docs/image-sources.md`.
* The council's official logo, the national emblem and the official identity textures are
  not used. Free OFL fonts replace the licensed Qomra typeface. See
  `docs/design-system.md` §1.
* Contact details, opening hours, officials and all announcements, news and projects are
  placeholders or samples.
* The contact form is a demonstration. Nothing is sent or stored, and there is no backend.
* The map loads OpenStreetMap only after the visitor clicks, for privacy.
* `npm audit` reports moderate advisories:
  * Astro's dynamic-tag XSS: not reachable, because every dynamic tag name here is
    hard-coded.
  * `css-what`: build-time CSS tooling only. No user input reaches it.
  * Re-check after upgrading Node and Astro.

## Licence

The code and original artwork (illustration, pattern, icons, favicon, OG image) were made
for this prototype. The fonts are SIL Open Font License 1.1. Colour values follow the
public Syrian visual identity guidelines. Ownership and licence of the final site are to
be agreed with the council.
