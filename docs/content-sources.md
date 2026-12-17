# Content sources

_Research date for every entry below: 17 December 2026._

This file records every real (non-sample) piece of content in the prototype, where it
comes from and what is still uncertain. Sample content (all notices and activities, and
every news item or project without a "Published report" label) is not listed here. It is
marked on the site as «محتوى تجريبي» / "Sample content".

## How real content is shown on the site

* News items and projects that are based on published reports carry the label
  «عن مصدر منشور» / "Published report" instead of "Sample content".
* Their detail pages show a notice saying the text is an editorial summary, not a
  statement by the council, and list the sources with links and publication dates
  (`src/components/SourceList.astro`).
* Figures and statements are attributed to the person or organisation that gave them.
  Nothing is presented as a council decision.
* Real projects are carried out by other bodies (named in "Carried out by"). They are not
  presented as council projects, and their status is only as recent as the latest source.
* Data lives in `src/data/news.ts` and `src/data/projects.ts` (field `sources`), with the
  publisher names in `src/data/sources.ts`.

## Classification used below

* **Confirmed**: stated by the source as fact, and consistent with other sources.
* **Attributed**: a figure or claim made by a named person, reported by the source.
* **Historical**: background from encyclopaedic sources.
* **Unconfirmed**: found, but not independently checked; **not** used on the site as fact.

## 1. News items (`/news/<slug>/`)

| Item (slug) | Pages | Source and URL | Source date | What was taken | Classification / open questions |
| --- | --- | --- | --- | --- | --- |
| `dhi-qar-school-reopens` | News, homepage, About, Projects | SANA (EN), "Syria reopens 50 rehabilitated schools in Idlib", https://sana.sy/en/education/2324447/ · Rahma Worldwide, "A New Chapter Begins At Dhi Qar School", https://rahmaww.org/Blog-Details/17122/en/a-new-chapter-begins-at-dhi-qar-school | 20 Jun 2026 · 19 Jun 2026 | 50 schools reopened with support of the "Loyalty to Idlib" campaign; event in Kafranbel with the Minister of Emergency and Disaster Management and the Governor of Idlib; Dhi Qar served the area for about 60 years; over 800 m², 21 classrooms, offices, laboratory. Rahma's role. | Confirmed (two sources agree on the reopening and Rahma's role). The SANA text names the town "Kafr Nabl". |
| `dhi-qar-school-rehabilitation-begins` | News, Projects | SANA, «بدء أعمال ترميم ثانوية ذي قار في مدينة كفرنبل بريف إدلب الجنوبي», https://sana.sy/governorates/2387419/ | 30 Jan 2026 | Work started by Rahma Worldwide, supervised by Idlib Governorate. Abdullah al-Dani (executive office, Kafranbel City Council): only secondary school in the area, serves 34+ villages. Ghaith Yousef (Rahma): building almost destroyed, used as a military position. Capacity about 1,500 students. | Start of works: confirmed. "Only secondary school", "34 villages", building history: attributed. Capacity: stated by SANA. |
| `civil-defence-rubble-removal` | News | SANA video, «حملة للدفاع المدني لإزالة الأنقاض في مدينة كفرنبل بريف إدلب», https://sana.sy/video/2328402/ | 13 Nov 2025 | Only the headline: a Civil Defence campaign to clear rubble. | Confirmed headline. No details on duration or area were readable; the item says so. |
| `loyalty-to-kafranbel-campaign` | News, homepage, About | SANA, «حملة "وفاءً لكفرنبل" تجمع أكثر من 3 ملايين دولار…», https://sana.sy/governorates/2319464/ · SANA (EN), https://sana.sy/en/syria/2275311/ | 31 Oct 2025 · 1 Nov 2025 | Launch on the evening of 31 Oct 2025 at the destroyed Dhi Qar school; aim; pledges above USD 3 million. Fadel al-Akl (campaign director): ~7,000 homes destroyed, ~40 mosques and schools damaged. | Pledge total: reported by SANA (pledges announced, not money spent). Damage figures: attributed, not independently confirmed. How funds are allocated: unknown. |
| `martyrs-of-kafranbel-bakery-opens` | News | SANA, «افتتاح فرن شهداء كفرنبل لتأمين الخبز للعائدين…», https://sana.sy/governorates/2284770/ | 13 Sep 2025 | Opened by the Idlib Directorate of Internal Trade and Consumer Protection in the city centre. Manager Mohammed al-Sawaf: 3.5 t of flour/day, can rise to 5–7 t. Mayor Alaa al-Khatib: population growth required the bakery. | Opening: confirmed. Capacity: attributed. The loaf count in the source was not reproduced because the unit was unclear. The mayor's name and title are as reported in Sept 2025; they are **not** used on the council page and must be confirmed by the council. |
| `health-centre-rehabilitation-begins` | News, Projects | SANA photo gallery, https://sana.sy/photos/2282929/ · SANA, «بدء أعمال ترميم مركز كفرنبل الصحي بريف إدلب الجنوبي», https://sana.sy/governorates/2282636/ | 10 Sep 2025 | Start of rehabilitation by the Idlib Health Directorate. | Start: confirmed. Scope, completion and reopening: unknown; no later report found. |
| `qantara-report-returns-2025` | News, About | Qantara.de, Kristin Helberg, "Kafr Nabl, Syria: Traces of the revolution", https://qantara.de/en/article/kafr-nabl-syria-traces-revolution | 4 Sep 2025 (visit in late April 2025) | About 200 families returned (estimate by resident Osman al-Sweid); he keeps his family in a camp because of mines; Molham Volunteering Team estimate of USD 2.5 million for infrastructure; a former local council member: reopening schools could bring back ~40 % of displaced people with repairable homes. | All figures attributed and dated spring 2025; the item says so. |

## 2. Projects (`/projects/<slug>/`)

| Project (slug) | Sources | Status shown | Open questions |
| --- | --- | --- | --- |
| `dhi-qar-secondary-school` (featured on the homepage) | SANA 30 Jan 2026, SANA 20 Jun 2026, Rahma Worldwide 19 Jun 2026 (URLs above) | Completed: reopened 20 Jun 2026 | Location given as "city centre" because SANA describes the campaign launch at the destroyed Dhi Qar school in the city centre. Exact address not published. |
| `kafranbel-health-centre` | SANA 10 Sep 2025 (URL above) | In progress, with the note "latest published information: work began on 10 September 2025" | Current status unknown. Ask the council or the Idlib Health Directorate. |
| `al-qalb-al-kabeer-school` | IRVD, "Al-Qalb Al-Kabeer School in Kafr Nabl… Stones of Hope Rising Again", https://alameen.ngo/al-qalb-al-kabeer-school-in-kafr-nabl-stones-of-hope-rising-again/ (page "updated on 28/06/2026") | In progress, as of 28 Jun 2026 | Promotional NGO page, single source, no figures or completion date. Location within the town not given. |

### Facts read from project signs in supplied photographs (17 Dec 2026)

| Project | Photograph | What the sign says | Used as |
| --- | --- | --- | --- |
| `kafranbel-health-centre` | SANA photo `kafranbel-health-centre.jpg` (see image-sources §2b) | «مشروع ترميم المراكز الصحية بريف إدلب الجنوبي»; Ministry of Health / Idlib Health Directorate; centres listed include Saraqib, Tall Mardikh, Khan al-Subul and **Kafranbel**; «تنفيذ شركة الراقي للإنشاءات» | Second paragraph of the project text; contractor in "Carried out by". One place name on the sign was not legible and is not quoted. |
| `al-qalb-al-kabeer-school` | `al-qalb-al-kabeer-school.jpg` | «مشروع بناء وتجهيز مدرسة القلب الكبير في مدينة كفرنبل»; logos of Idlib Governorate, Ministry of Education, The Big Heart Foundation (مؤسسة القلب الكبير), IRVD | Second paragraph of the project text; "Carried out by". The roles of the four bodies are not stated on the sign, so none is described as funder or contractor beyond IRVD. |

The date of either photograph is not known.

## 3. About page (`/about/`)

| Section | Source | What was taken | Classification |
| --- | --- | --- | --- |
| Fact file, The place, History and heritage, Land and farming | English and Arabic Wikipedia (and the references they cite: Central Bureau of Statistics 2004, Giuliani 2007, Carter 2008) | Unchanged from the earlier version: district, elevation c. 735 m, 2004 census 15,455, fig cultivation c. 3,700 ha, nearby Dead Cities | Historical |
| Community | English Wikipedia | Banners known since 2011; most residents displaced in 2019; government forces entered in February 2020 (en.wikipedia gives 25 Feb 2020) | Historical. The earlier sentence "residents are now gradually returning to restore their homes…" was removed because it had no source. |
| Since 2025 (new) | Qantara.de 4 Sep 2025; SANA 31 Oct 2025; SANA 20 Jun 2026 | ~200 families by April 2025 (estimate); mines; campaign and pledges; Dhi Qar reopening | Attributed / confirmed as in section 1 |

## 4. Homepage

* "Kafranbel since 2025" band: lists the dated news items from section 1, with links.
  It replaced a generic "principles" block that had no factual content.
* News block: shows only the source-backed items from section 1.
* Projects block: the Dhi Qar school is featured; source-backed projects come first.

## 5. Found but not integrated

| Finding | Source | Reason |
| --- | --- | --- |
| Great Mosque "reopened on 6 February 2026" | Arabic Wikipedia, citing Idlib Governorate | Not checked against the primary source. SANA has a video page «مسجد كفرنبل الكبير.. منارة مستمرة للعلم والدين» (11 Mar 2026, https://sana.sy/video/2423536/) whose text could not be read. |
| Residents marking Ramadan after displacement | SANA video, 3 Mar 2026, https://sana.sy/video/2417093/ | Only the headline was readable. |
| Kafranbel banners as part of revolution memory | SANA video, 18 Mar 2026, https://sana.sy/video/2429091/ | Only the headline was readable; the banners are already covered on the About page. |
| 77 families returning to Hass, Kafranbel and Kafr Roma | SANA video (search snippet) | Could not be matched to a readable page with a date. |
| Town history, mosaics industry, population 28,000, officials of 2009 | eSyria, «"كفرنبل"... مدينة الفسيفساء», 14 Jul 2009 | Dated (2009); figures are quotes from local officials and conflict with the 2004 census. Could be used later in a clearly dated "history" note. |
| Mosaic portraits of Raed Fares, Hamud al-Jneid and Khaled al-Issa at the sports ground | Qantara.de, 4 Sep 2025 | Political memorial content; left for the council to decide whether and how to present it. |
| Population 30,000 (2011), elevation 655 m | Wikimedia Commons category infobox | Conflicts with Wikipedia (15,455 in 2004; 735 m). Not used. |

## 6. Sources that could not be used

| Source | Result |
| --- | --- |
| https://www.facebook.com/localkafranbel | Only the page title «المجلس المحلي في كفرنبل» was readable without logging in. Posts, dates, photos and the About text were not accessible. No login or workaround was attempted. |
| https://syrianmemory.org/ | Refused automated access (HTTP 403). Needs a manual review in a browser. |
| https://qantara.de/ (search) | Only the one article above was found about Kafranbel. |

## 7. Before official publication

* The council should confirm or correct every item above, in particular names and titles
  of officials quoted by SANA (Alaa al-Khatib, Abdullah al-Dani).
* Re-check the current status of the health centre and Al-Qalb Al-Kabeer School.
* Once the council publishes its own notices, they should replace the sample notices, and
  these press summaries can move to a clearly separate "In the press" section.
