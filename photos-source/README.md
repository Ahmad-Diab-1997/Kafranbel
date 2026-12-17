# photos-source/: Originalfotos von Kafranbel

Jeder Ordner ist ein Thema. Du kannst **mehrere Fotos pro Ordner** hineinlegen (Dateiname
egal, JPG/PNG/WebP/HEIC). Danach:

```powershell
npm run images
```

Das Skript erzeugt für jedes Foto WebP-Dateien in 640, 1280 und 1920 px unter
`public/images/kafranbel/<ordner>-<id>-…webp` und entfernt EXIF- und GPS-Daten. Damit ein
Foto auf der Seite erscheint, muss es in `src/data/photos.ts` einer Position zugeordnet sein
(Feld `file`), mit Alt-Text und Bildunterschrift. Die Originale hier werden **nicht** ins Git übernommen.

| Ordner | Motiv | Wo es erscheint |
| --- | --- | --- |
| `kafranbel-panorama/` | Panorama der Stadt mit den Hügeln des Jabal al-Zawiya (Querformat) | Startseite oben, „Über Kafranbel“, Galerie |
| `kafranbel-city-streets/` | Eine Hauptstraße | „Über Kafranbel“, Nachrichten, Galerie |
| `kafranbel-local-architecture/` | Traditionelle Steinhäuser (Hochformat ideal) | Startseite „Über Kafranbel“, Galerie |
| `kafranbel-great-mosque/` | Die Große Moschee | „Über Kafranbel“, Galerie |
| `kafranbel-public-spaces/` | Platz oder öffentlicher Raum | Projekte, Galerie |
| `kafranbel-market/` | Markt und Alltag | „Über Kafranbel“, Galerie |
| `kafranbel-community/` | Gemeinschaftsaktion mit Bewohnern | Nachrichten, Projekte, Galerie |
| `kafranbel-olive-groves/` | Oliven- und Feigenhaine | Startseite, Galerie |
| `kafranbel-countryside/` | Landschaft rund um Kafranbel | „Über Kafranbel“, Galerie |
| `kafranbel-heritage-sites/` | Antike Stätten in der Nähe (al-Bara, Serjilla, Shinsharah) | „Über Kafranbel“ → Geschichte, Galerie |
| `kafranbel-infrastructure/` | Infrastrukturarbeiten | Galerie |
| `kafranbel-reconstruction/` | Wiederaufbau und Sanierung | Galerie |
| `weitere-bilder/` | Ablage, die das Skript ignoriert (enthält das Original von `logo.jpg`, aus dem das Emblem geschnitten ist) | nirgends direkt |

## Vor dem Einfügen klären

* Es muss eine **Nutzungserlaubnis** des Urhebers vorliegen, am besten schriftlich (Name, Datum,
  Umfang, gewünschte Namensnennung). Öffentlich sichtbare Fotos, etwa von Facebook oder SANA,
  sind nicht automatisch frei nutzbar.
* Das Foto muss wirklich **Kafranbel** zeigen, nicht eine andere Stadt.
* Keine Wasserzeichen entfernen, keine KI-generierten Bilder verwenden.
* Bei erkennbaren Personen, besonders in `kafranbel-community/`, braucht es auch deren Einverständnis.

## Nach dem Einfügen

1. In `src/data/photos.ts` bei der passenden Position `credit` und `permission: 'granted'`
   eintragen und den Alt-Text prüfen.
2. In `docs/image-sources.md` Quelle, Urheber, Erlaubnis und Namensnennung eintragen.
3. `npm run build` ausführen.
