# ADR 0001: Technologie-Stack für das Kafranbel-Portal

* **Status:** Vorgeschlagen (wartet auf die offizielle Freigabe durch den Stadtrat)
* **Datum:** 2026-12-17
* **Entscheider:** Ahmad (technische Leitung)

## Kontext

Der heutige Prototyp ist eine statische Astro-Seite (Astro 7.3) auf Arabisch (RTL) und Englisch. Sie hat kein Backend. Für den echten Betrieb gelten folgende Anforderungen:

| Bereich | Anforderung |
| --- | --- |
| Zielgruppe | Öffentlich für alle: Einwohner, andere Städte, Diaspora, Behörden, NGOs |
| Geräte und Netz | Überwiegend Smartphones, oft langsames oder instabiles Internet. Die Seite muss leicht und schnell sein. |
| Medien | Fotos ja, automatisch komprimiert. Keine Videos. |
| Inhaltspflege | Mitarbeiter der Stadtverwaltung ohne IT-Kenntnisse, über ein einfaches CMS |
| Rollen | **Admin** (alles, Benutzerverwaltung), **Reviewer** (prüft und gibt frei), **Publisher** (veröffentlicht Freigegebenes) |
| Aktualität | Stammdaten ändern sich selten. News, Ankündigungen und Projekte jederzeit, Eilmeldungen schnell. |
| Login | Nur Mitarbeiter. Bürger haben kein Konto. |
| Bürger-Eingaben | Nur ein Kontaktformular. Keine Uploads, keine Anträge, keine Statusverfolgung. |
| Daten | Öffentliche Inhalte. Ausnahme: Kontaktanfragen sind personenbezogen. |
| Archivierung | Berechtigte Mitarbeiter können veraltete Inhalte archivieren oder löschen. |
| Betrieb | Zunächst eine Person (Ahmad). Gemanagte Dienste, keine Serverwartung. |
| Budget | Start kostenlos. Budget erst nach der Freigabe durch den Rat. |
| Domain | Wunsch: `kafranbel.sy`, wird nach der Freigabe registriert |
| Sprachen | Arabisch (primär) und Englisch |
| Besucherzahlen | Unbekannt. Die Lösung muss ohne Mehraufwand skalieren. |

## Entscheidung

Wir trennen die **öffentliche Seite (statisch)** vom **CMS (nur für Mitarbeiter)**.

| Teil | Technik | Anbieter (Startphase) |
| --- | --- | --- |
| Öffentliche Seite | Astro, statischer Build (aus dem Prototyp übernommen) | Cloudflare Pages |
| CMS und Admin-Oberfläche | Payload CMS (Open Source, Admin-UI auf Arabisch mit RTL) | Vercel |
| Datenbank | PostgreSQL | Neon (Alternative: Supabase) |
| Bilder | Objektspeicher, S3-kompatibel | Cloudflare R2 |
| Kontaktformular | Payload-Sammlung „Nachrichten“ mit Mail-Benachrichtigung | Resend (Mail), Cloudflare Turnstile (Spam-Schutz) |

### Veröffentlichungsablauf

```
Entwurf ──▶ In Prüfung ──▶ Freigegeben ──▶ Veröffentlicht ──▶ Archiviert
 (alle)     (Autor)        (Reviewer)      (Publisher)        (Publisher/Admin)
```

* Ein Status-Feld bildet den Workflow ab, und die Zugriffsregeln von Payload erzwingen ihn. Reviewer können nur freigeben, nur Publisher können veröffentlichen, und der Admin verwaltet Benutzer und Rollen.
* Payload-Versionen sorgen dafür, dass jede Änderung nachvollziehbar ist und zurückgesetzt werden kann.
* Beim Veröffentlichen ruft Payload einen Deploy-Hook auf. Cloudflare Pages baut die Seite dann neu, und nach etwa 1–2 Minuten ist der Inhalt online.
* **Eilmeldungen:** Normalerweise reicht der Rebuild. Falls nötig, kann ein kleines Banner die aktuelle Eilmeldung direkt vom CMS laden. Fällt das CMS aus, bleibt die Seite trotzdem erreichbar.

### Bilder

* Payload verkleinert jedes Bild beim Upload (mit `sharp`) und erzeugt mehrere Größen.
* Astro liefert beim Build moderne Formate (AVIF/WebP) und responsive `srcset`.
* Videos sind nicht vorgesehen. Falls sie später kommen, werden sie extern eingebettet und nicht selbst gehostet.

### Kontaktformular und Datenschutz

* Anfragen werden im CMS gespeichert. Mitarbeiter sehen sie dort, und es geht eine Benachrichtigung per Mail raus.
* Turnstile schützt vor Spam, zusätzlich gibt es eine Mengenbegrenzung auf dem Endpunkt.
* Nur die nötigen Felder werden erhoben: Name, Kontaktweg, Nachricht.
* **Aufbewahrung:** Anfragen werden nach 12 Monaten automatisch gelöscht. Dieser Vorschlag muss noch mit dem Rat abgestimmt werden.
* Die Datenschutzseite wird entsprechend ergänzt.

## Betrachtete Alternativen

| Option | Warum nicht (jetzt) |
| --- | --- |
| Eigenes CMS auf Supabase oder Firebase | Rollen, Freigaben, Uploads und Versionen müssten selbst gebaut werden. Das sind Monate Aufwand und ein dauerhaftes Wartungsrisiko. Supabase bleibt als Datenbank-Anbieter möglich. |
| Strapi | Review-Workflows gibt es nur in der kostenpflichtigen Enterprise-Version. |
| Directus | Technisch gut geeignet, aber die Cloud ist kostenpflichtig, und Self-Hosting bedeutet Serverbetrieb. Bleibt Plan B neben Payload. |
| Decap oder Sveltia (Git-basiert) | Jeder Redakteur bräuchte ein GitHub-Konto, und es gibt keine echten Rollen. Für Mitarbeiter ohne IT-Kenntnisse ungeeignet. |
| Sanity oder Contentful (SaaS) | Eigene Rollen nur in teuren Tarifen, Abhängigkeit vom Anbieter, RTL im Editor eingeschränkt |
| WordPress | Rollen und Bedienung wären gut, aber Serverbetrieb und laufende Sicherheits-Updates widersprechen „keine Serverwartung“. |

## Konsequenzen

**Positiv**

* Die öffentliche Seite ist statisch und läuft über ein CDN. Sie ist schnell bei schwachem Netz, skaliert ohne Aufwand, hat kaum Angriffsfläche und bleibt erreichbar, auch wenn das CMS ausfällt.
* Rollen, Freigaben, Versionen und Bildoptimierung bringt das CMS fertig mit.
* Alles ist Open Source und in Standardtechnik (TypeScript, PostgreSQL, S3). Ein Wechsel des Anbieters ist jederzeit möglich, zum Beispiel auf einen eigenen Server.
* Die Startkosten liegen praktisch bei 0 €.

**Negativ und Risiken**

| Risiko | Gegenmaßnahme |
| --- | --- |
| **US-Anbieter sperren Syrien eventuell** (Nutzungsbedingungen oder IP-Sperren). Die Redakteure arbeiten aus Syrien. | **Vor dem Bau testen:** Ein Mitarbeiter vor Ort öffnet eine Test-Admin-Oberfläche auf Vercel und Neon und meldet sich an. Scheitert das, wird Payload auf einem EU-VPS betrieben (z.B. Hetzner, ca. 5 €/Monat), mit etwas Wartungsaufwand. |
| Mehrere Anbieter bedeuten mehrere Konten. | Alle Zugänge unter einer Organisations-E-Mail der Stadt bündeln, nicht unter einer Privatperson |
| Der Vercel-Hobby-Tarif ist nur für nicht-kommerzielle Nutzung. | Für den offiziellen Betrieb Vercel Pro (ca. 20 $/Monat) oder den VPS einplanen |
| Veröffentlichungen dauern durch den Rebuild etwa 1–2 Minuten. | Für Eilmeldungen ein optionales Banner, das live lädt |
| Es gibt nur einen Betreuer (Bus-Faktor 1). | Betriebsdokumentation, Backups (Neon Point-in-Time-Restore und regelmäßiger Export), Zugänge sicher hinterlegen |
| Kostenlose Tarife haben Limits. | Nutzung monatlich prüfen. Nach der Freigabe ein Budget von 0–25 €/Monat plus Domain beantragen. |

## Offene Punkte (nach der Freigabe durch den Rat)

1. Offizielle Freigabe und fester Ansprechpartner im Rat
2. Wer bezahlt, und mit welchem Zahlungsmittel
3. Registrierung von `kafranbel.sy`, und wer die Domain verwaltet
4. Speicherort der Daten (EU oder anderer Ort) festlegen
5. Aufbewahrungsfristen für Kontaktanfragen und archivierte Inhalte
6. Ergebnis des Erreichbarkeitstests aus Syrien. Erst danach wird diese ADR auf „Akzeptiert“ gesetzt.
