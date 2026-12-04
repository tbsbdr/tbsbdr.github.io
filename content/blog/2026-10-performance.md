---
date: 2026-10-15
title: "WebUI Performance von 1,5 auf 0,9 Sekunden!"
kicker: "OpenCloud · Performance"
description: "Zwischen den Rolling Releases 5.1.0 und 8.1.0 hat das Web-Team von OpenCloud die Weboberfläche an vielen Stellen schneller gemacht, ohne Funktionen zu streichen. Vorschaubilder werden in der Größe geladen, in der sie angezeigt werden, eine Auswahl zeichnet nur noch die betroffenen Zeilen neu, und beim Start lädt der Browser nur die Schrift und die Sprache, die er braucht. Laut Release Notes erscheint der erste Inhalt dadurch 40 Prozent früher, nach 0,9 statt 1,5 Sekunden. Am meisten bringt das auf langsamen Geräten und über schwache Leitungen."
themen: [OpenCloud, Tech]
image: images/posts/performance.svg
slug: performance
---

Ob sich eine Weboberfläche schnell anfühlt, entscheidet sich selten auf dem Rechner, auf dem sie entwickelt wird. Er hat einen aktuellen Prozessor, viel Speicher und eine gute Verbindung zum Testserver. Spürbar wird jede überflüssige Anfrage erst auf einem älteren Notebook, einem günstigen Smartphone oder im Zug über eine schwache Mobilverbindung. OpenCloud will Zusammenarbeit möglich machen, unabhängig vom Budget. Dazu gehört eine Oberfläche, die auch auf solchen Geräten in vertretbarer Zeit reagiert.

Die Arbeit daran verteilt sich über rund acht Monate und etwa zwanzig Pull Requests, einen großen Umbau gab es nicht. Viele Änderungen folgen denselben drei Regeln: nur laden, was zu sehen ist, nur neu zeichnen, was sich geändert hat, und Bilder in der Größe anfordern, in der sie angezeigt werden. Wo es Messungen gibt, stehen sie in den Pull Requests und Issues.

## Lazy Loading für Vorschau und Kacheln

Den Anfang machte im Februar die Vorschau-App (5.1.0). In großen Fotoordnern forderte sie Bilder in voller Auflösung an, auch für die Filmleiste am unteren Rand. Seitdem lädt nur das gerade angezeigte Bild in hoher Qualität. Die Filmleiste bekommt kleine Vorschaubilder, und zwar nur für die Einträge, die im sichtbaren Bereich liegen. Wer schnell durch die Bilder blättert, bricht laufende Anfragen ab, statt sie im Hintergrund weiterlaufen zu lassen. Das entlastet den Browser und den Server, auf langsamen Verbindungen besonders.

Dasselbe Prinzip half in 7.4.0 der Kachelansicht. Beim Öffnen eines Ordners berechnete sie den Link für jede einzelne Datei, auch für die weit unterhalb des sichtbaren Bereichs. Ein Ordner mit 250 Dateien brauchte laut Issue ein bis zwei Sekunden. Jetzt entstehen die Links nur für Kacheln im sichtbaren Bereich.

## Weniger Re-Renders in langen Listen

Ebenfalls in 7.4.0 ging es um eine Verzögerung, die schon ab hundert Dateien auffiel: Wer eine einzelne Datei auswählte, wartete spürbar. Der Grund war, dass die Auswahl als Liste von IDs an die gesamte Tabelle übergeben wurde. Jede Änderung zeichnete deshalb alle Zeilen neu und rechnete für jede Zeile Hilfsfunktionen erneut durch. Heute liest jede Zeile ihren Auswahlzustand selbst aus dem Store und zeichnet sich nur neu, wenn er sich ändert. Ob eine Datei ausgewählt ist, beantwortet ein Set mit einem Nachschlagen statt einer Suche durch ein Array. Die Kachelansicht bekam dieselbe Änderung.

Bei sehr langen Listen in der Administration lag der Fehler woanders. Die Einstellung „Items per page“ wird asynchron aus der URL gelesen und stand beim ersten Zeichnen noch nicht zur Verfügung. Die Paginierung gab in diesem Moment die ganze Liste zurück, bei 6.000 Gruppen rund 90.000 DOM-Knoten, bevor sie auf 50 Einträge zurückschaltete. Mit einem Standardwert für diesen Moment sank die Ladezeit der Liste in der Messung im Pull Request von 5.172 auf 509 Millisekunden. In der Nutzerliste lädt die Oberfläche Nutzer, Gruppen und Rollen jetzt parallel und fragt die Mitglieder der Gruppen nicht mehr mit ab, die dort ohnehin nicht angezeigt wurden. Der Gruppenfilter öffnet sich dadurch bei rund 6.000 Nutzern und Gruppen nach 25 statt nach 1.219 Millisekunden. Die Listen von Freigaben, Space-Mitgliedern und Gruppenmitgliedern in der Seitenleiste sind seitdem ebenfalls paginiert.

## Thumbnails in passender Größe

Kurz nach 7.4.0 meldete ein Nutzer aus der Community, dass das Scrollen in einem Ordner mit mehr als 550 Einträgen in Safari zäh geworden sei. Bei der Analyse fanden sich mehrere Ursachen. Jede Kachel forderte ihr Vorschaubild in 1000 × 1000 Pixeln an, rund 816 KB groß und dekodiert etwa 4 MB im Speicher, für eine Fläche von 316 × 178 Pixeln. Bei 500 Kacheln kamen so rund 400 MB Bilddaten zusammen. Freigegeben wurde davon nichts, und der Cache fasste 250 Einträge, sodass bei einer Seite mit 500 Einträgen die zweite Hälfte die erste verdrängte. In WebKit lag die mittlere Zeit pro Frame bei 80 Millisekunden, mit blockierten Vorschaubildern bei 32.

Die Korrekturen kamen in 7.5.0. Seitdem richtet sich die Größe des Vorschaubilds nach der tatsächlich gerenderten Kachel und der Pixeldichte des Bildschirms. Die Pixeldichte zählt dabei höchstens mit dem Faktor 1,5, und kein Vorschaubild ist größer als 768 Pixel. Damit der Server passende Größen liefern kann, kennt der Thumbnail-Dienst zusätzliche Standardauflösungen zwischen 128 und 1.080 Pixeln. Vorher gab es dazwischen keine Stufe. Laut Pull Request werden die Vorschaubilder der Kacheln dadurch etwa um den Faktor acht kleiner. Wer `THUMBNAILS_RESOLUTIONS` selbst gesetzt hat, bekommt die neuen Stufen nicht automatisch und sollte die eigene Liste prüfen.

Seinen Umfang misst der Cache seitdem in Bytes statt in Einträgen, mit einem Budget von 150 MB. Verdrängte Einträge geben ihren Speicher wieder frei. Vorschaubilder, die noch in der Warteschlange stehen, wenn ihre Kachel aus dem sichtbaren Bereich scrollt, werden verworfen, und der Browser dekodiert Bilder asynchron, ohne das Scrollen anzuhalten.

In 8.0.0 folgten zwei weitere Funde. Jeder Listeneintrag hatte einen eigenen IntersectionObserver, in einem Ordner mit 500 Einträgen also 500 Stück. Jetzt teilen sich alle einen. Hauptursache der Probleme in Safari waren laut Pull Request aber CSS-Klassen mit dem Selektor `:has()` im Bereich der Sammelaktionen, mit denen Safari schlecht zurechtkommt. Seit sie entfernt sind, gilt das gemeldete Issue als behoben. Laut Release Notes halten Kacheln und Vorschaubilder in einem Ordner mit 1.000 Fotos nun auch schnellem Scrollen stand. Messwerte nach den Änderungen nennen die Issues nicht.

## Code-Splitting und kleinere Bundles

Wie lange die Oberfläche nach dem Aufruf leer bleibt, hing lange an Dingen, die für den ersten Bildschirm gar nicht nötig sind. In 6.2.0 teilte das Team große JavaScript-Pakete auf und ließ mehrere Anfragen beim Start parallel statt nacheinander laufen, darunter die Webfinger-Abfrage und die Capabilities. Auf einer gedrosselten „Slow 4G“-Verbindung sank die Ladezeit in der Messung des Entwicklers von etwa 16,4 auf 14 Sekunden.

In 8.1.0 kamen vier Änderungen zusammen. Der Editor mit ProseMirror und highlight.js lädt erst, wenn jemand ihn öffnet. Die größten Pakete sind weiter aufgeteilt, das Paket der Datei-App etwa von 880 auf 260 KB. Die Schrift Inter enthält nur noch die tatsächlich genutzten Strichstärken von 400 bis 700 und ist nach Schriftsystemen aufgeteilt. Vorab geladen wird nur der lateinische Teil mit 48,5 KB statt der bisherigen Datei mit 337,5 KB, Kyrillisch oder Griechisch folgen bei Bedarf. Und Übersetzungen kommen nur noch für die eingestellte Sprache: Deutsch lädt 34 KB statt 419 KB (gzip), Englisch gar nichts, weil die Texte im Code bereits englisch sind.

{{< video src="/images/posts/performance/ladezeit-vergleich.mp4" poster="/images/posts/performance/ladezeit-vergleich-poster.png" >}}Derselbe Aufruf der Dateiansicht, links OpenCloud 7.4.0, rechts 8.1.0, beide mit leerem Cache und gedrosselt auf das DevTools-Profil „Slow 4G“ in Chromium. Gezeigt ist der Ausschnitt ab Sekunde 8. In dieser Messung waren die Dateien nach 12,9 beziehungsweise 11,1 Sekunden zu sehen; 8.1.0 übertrug 0,96 statt 1,70 MB, die Schrift Inter 50 statt 346 KB (lokale Testinstanz, Demodaten).{{< /video >}}

Die Pull Requests enthalten Lighthouse-Messungen für jeden Schritt. Unter welchen Bedingungen gemessen wurde, steht nicht dabei, und die Werte schließen nicht nahtlos aneinander an:

| Änderung | First Contentful Paint | Largest Contentful Paint | Lighthouse-Score |
|---|---|---|---|
| Pakete aufgeteilt (web#3378) | 1,5 → 1,3 s | 2,1 → 1,8 s | nicht angegeben |
| Schrift aufgeteilt (web#3500) | 1,3 → 1,1 s | 1,9 → 1,7 s | 88 → 92 |
| Übersetzungen nach Sprache (web#3522) | 1,0 → 0,9 s | 1,7 → 1,3 s | 92 → 96 |

Die Release Notes fassen das als 40 Prozent schnelleren ersten Inhalt (1,5 auf 0,9 Sekunden), 35 Prozent schnellere vollständige Seite (2,0 auf 1,3 Sekunden) und einen Lighthouse-Score von 85 auf 96 zusammen.

Bei einer Glasfaserleitung fallen ein paar hundert Kilobyte kaum auf. Über eine schwache Mobilverbindung oder auf einem älteren Gerät entscheiden sie darüber, ob man nach dem Aufruf etwas sieht oder auf eine leere Seite schaut. Viele der Fehler zeigten sich erst mit realistischen Datenmengen: 250 Dateien in der Kachelansicht, 6.000 Gruppen in der Administration, 500 Fotos in Safari. Mit wenigen Testdateien bleiben sie unauffällig.

## Quellen

- [Release Notes OpenCloud 5.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v5.1.0), GitHub, 2026-12-04
- [feat: adjust preview app loading](https://github.com/opencloud-eu/web/pull/1921), GitHub, 2026-12-04
- [feat: only request photo roll thumbnails, when item is in viewport](https://github.com/opencloud-eu/web/pull/1927), GitHub, 2026-12-04
- [perf: improve initial loading times](https://github.com/opencloud-eu/web/pull/2414), GitHub, 2026-12-04
- [File selection is slow with many files](https://github.com/opencloud-eu/web/issues/2937), GitHub, 2026-12-04
- [perf: improve file selection in tiles view](https://github.com/opencloud-eu/web/pull/2939), GitHub, 2026-12-04
- [perf: improve file selection in table view](https://github.com/opencloud-eu/web/pull/2940), GitHub, 2026-12-04
- [Tiles view folder loading is slow](https://github.com/opencloud-eu/web/issues/2944), GitHub, 2026-12-04
- [perf: improve folder loading times in tiles view](https://github.com/opencloud-eu/web/pull/2945), GitHub, 2026-12-04
- [perf: improve render times with lots of paginated items](https://github.com/opencloud-eu/web/pull/2958), GitHub, 2026-12-04
- [perf: improve user and groups list loading in admin-settings](https://github.com/opencloud-eu/web/pull/2963), GitHub, 2026-12-04
- [perf: use pagination in sidebar user lists](https://github.com/opencloud-eu/web/pull/2965), GitHub, 2026-12-04
- [Massive regression in file UI performance](https://github.com/opencloud-eu/web/issues/3159), GitHub, 2026-12-04
- [Tiles view: previews are fetched at 1000x1000 and never released](https://github.com/opencloud-eu/web/issues/3167), GitHub, 2026-12-04
- [File list: one IntersectionObserver and one shimmer animation per item](https://github.com/opencloud-eu/web/issues/3169), GitHub, 2026-12-04
- [perf: dynamic tile preview dimensions](https://github.com/opencloud-eu/web/pull/3192), GitHub, 2026-12-04
- [feat(thumbnails): extend list of default resolutions](https://github.com/opencloud-eu/opencloud/pull/3386), GitHub, 2026-12-04
- [perf: preview cache optimizations](https://github.com/opencloud-eu/web/pull/3194), GitHub, 2026-12-04
- [perf: drop queued previews leaving the viewport](https://github.com/opencloud-eu/web/pull/3198), GitHub, 2026-12-04
- [perf: decode thumbnails asynchronously](https://github.com/opencloud-eu/web/pull/3204), GitHub, 2026-12-04
- [perf!: one shared intersection observer](https://github.com/opencloud-eu/web/pull/3281), GitHub, 2026-12-04
- [fix: safari file list performance](https://github.com/opencloud-eu/web/pull/3283), GitHub, 2026-12-04
- [Release Notes OpenCloud 8.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v8.0.0), GitHub, 2026-12-04
- [perf: load the editor chunk lazily](https://github.com/opencloud-eu/web/pull/3373), GitHub, 2026-12-04
- [perf: optimize chunk sizes](https://github.com/opencloud-eu/web/pull/3378), GitHub, 2026-12-04
- [perf: subset and preload inter font](https://github.com/opencloud-eu/web/pull/3500), GitHub, 2026-12-04
- [perf: lazy load translations](https://github.com/opencloud-eu/web/pull/3522), GitHub, 2026-12-04
- [Release Notes OpenCloud 8.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v8.1.0), GitHub, 2026-12-04
