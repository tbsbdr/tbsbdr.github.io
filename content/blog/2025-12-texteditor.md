---
date: 2025-12-18
title: "Texteditor für 36 Formate"
kicker: "OpenCloud · Texteditor"
description: "Viele Dateien in einer Ablage sind schlichter Text: Notizen, Protokolle, Anleitungen, Konfigurationen. OpenCloud bringt dafür einen Editor mit, der Markdown mit Vorschau und Werkzeugleiste bearbeitet und andere Textdateien als reinen Text. Zwischen 1.1.0 und 4.1.0 kamen Rückgängig und Wiederherstellen für alle Textdateien hinzu, 27 weitere Dateiendungen, Zeilennummern und eine README.md, die über der Dateiliste eines Ordners erscheint. Der Editor gehört zum Open-Source-Kern und braucht keine Subscription."
themen: [OpenCloud, UX]
image: images/posts/texteditor.svg
slug: texteditor
---

Ein großer Teil dessen, was Teams ablegen, besteht aus Text ohne Layout: das Protokoll der Montagsrunde, eine Checkliste für neue Kolleginnen, die Notiz zu einem Kundengespräch, eine `docker-compose.yml` oder eine `.env`-Datei. Für solche Dateien ein Office-Programm zu starten, ist zu viel. Sie herunterzuladen, lokal zu ändern und wieder hochzuladen, ist umständlich und erzeugt Kopien, von denen später niemand weiß, welche die aktuelle ist. OpenCloud bringt deshalb einen Texteditor mit, der im Browser läuft und Dateien dort ändert, wo sie liegen. Mit 4.1.0 ist er an mehreren Stellen erwachsener geworden.

## Markdown ist der Normalfall

Markdown ist das Format, auf das der Editor ausgelegt ist. Öffnet man eine Datei mit der Endung `.md` oder `.markdown`, teilt sich das Fenster: links der Text, rechts die formatierte Vorschau, die sich beim Tippen mitändert. Eine Werkzeugleiste bietet seit 3.7.0 eine feste Auswahl: fett, unterstrichen, kursiv, Überschrift, durchgestrichen, hoch- und tiefgestellt, Zitat, Aufzählung, nummerierte Liste, Aufgabenliste, Code im Text und als Block, Link, Bild und Tabelle, dazu Rückgängig, Wiederherstellen und zwei Schalter für die Vorschau. Die Markdown-Zeichen muss man dafür nicht kennen; wer sie kennt, tippt sie direkt.

{{< figure src="/images/posts/texteditor/markdown-geteilt.png" width="720" alt="Texteditor mit Meeting-Notes.md: oben die Werkzeugleiste, links der Markdown-Text mit Zeilennummern, rechts die formatierte Vorschau mit Überschrift, Agenda, Aufgabenliste und Tabelle." caption="Geteiltes Fenster: links der Markdown-Text, rechts die Vorschau, darüber die Werkzeugleiste (OpenCloud 4.1.0)." >}}

Im Menü „New“ der Dateiliste stehen eine einfache Textdatei und eine Markdown-Datei zur Auswahl. Mit reinem Leserecht erscheinen Markdown-Dateien als formatierte Ansicht ohne Werkzeugleiste. Änderungen speichert der Editor in der Standardeinstellung alle zwei Minuten automatisch, sofern sich etwas geändert hat.

{{< klickstrecke "Neue Markdown-Datei anlegen" >}}

{{< schritt src="/images/posts/texteditor/neu-1-menue.png" alt="Geöffnetes Menü „New“ mit Folder, Plain text file (txt), Markdown file (md) und Shortcut (url)." >}}Im Menü „New“ stehen „Plain text file“ und „Markdown file“.{{< /schritt >}}

{{< schritt src="/images/posts/texteditor/neu-2-dialog.png" alt="Dialog „Create a new file“ mit dem Feld „File name“ und dem Vorschlag „New file.md“." >}}Danach fragt der Dialog „Create a new file“ nach dem Namen (OpenCloud 4.1.0).{{< /schritt >}}

{{< /klickstrecke >}}

Zwei Grenzen hat der Editor. Bilder, die man über die Werkzeugleiste einfügt, landen als Base64-Daten direkt in der Markdown-Datei und nicht als eigene Datei im Ordner. Das hält alles in einer Datei zusammen, macht sie aber schnell groß. Ab 2 MB warnt OpenCloud vor dem Öffnen, dass die Datei die empfohlene Größe für die Bearbeitung überschreitet. Man kann trotzdem weitermachen. Außerdem ist der Editor ein Werkzeug für eine Person zur Zeit: Gemeinsames Bearbeiten in Echtzeit wie in Collabora gibt es hier nicht.

## Mehr als `.txt`

Bis 3.0.0 öffnete der Editor neun Endungen: `txt`, `md`, `markdown`, `js`, `json`, `xml`, `py`, `php` und `yaml`. Im Issue web#839 schrieb ein Nutzer, er wolle auch eine `Cargo.toml` im Browser ansehen und ändern können, und schlug vor, Textdateien am Inhalt zu erkennen, so wie es das Linux-Kommando `file` tut. Das Entwicklungsteam lehnte die Erkennung am Inhalt ab, weil der Server dafür beim Anzeigen jeder Dateiliste in die Dateien schauen müsste. Stattdessen erweiterte web#848 die Liste der Endungen. Seit 3.1.0 sind es 36, darunter `html`, `css`, `scss`, `ts`, `vue`, `c`, `cpp`, `java`, `sh`, `bat`, `yml`, `toml`, `ini`, `conf`, `env`, `csv`, `tsv`, `log`, `ics` und `rtf`.

{{< figure src="/images/posts/texteditor/docker-compose.png" width="420" alt="Texteditor mit docker-compose.yml als reinem Text mit Zeilennummern, oben nur Rückgängig, Wiederherstellen und rechts das Rautezeichen." caption="Eine docker-compose.yml öffnet als reiner Text mit Rückgängig und Wiederherstellen (OpenCloud 4.1.0, Passwort ist ein Platzhalter)." >}}

Weil die Erkennung an der Endung hängt, hat sie Lücken. Eine Datei, die schlicht `Dockerfile` oder `Makefile` heißt, hat keine Endung und öffnet sich nicht im Editor; die Einträge `dockerfile` und `makefile` greifen nur bei Namen wie `app.dockerfile`. RTF-Dateien erscheinen als Quelltext mit allen Steuerzeichen und nicht als formatiertes Dokument.

{{< figure src="/images/posts/texteditor/kontextmenue-dockerfile.png" width="300" alt="Kontextmenü der Datei Dockerfile: Share, Copy permanent link, Download, Delete, Cut, Copy, Rename, Details, aber kein „Open“." caption="„Dockerfile“ ohne Endung: Das Kontextmenü bietet kein „Open“." >}}

{{< figure src="/images/posts/texteditor/kontextmenue-app-dockerfile.png" width="300" alt="Kontextmenü der Datei app.dockerfile mit „Open“ und „Open with…“ ganz oben." caption="„app.dockerfile“: Hier stehen „Open“ und „Open with…“ ganz oben (OpenCloud 4.1.0)." >}}

Alle Formate außer Markdown behandelt der Editor als reinen Text, ohne Vorschau. Bis 1.1.0 hatten diese Dateien gar keine Werkzeugleiste. Mit web#306 kamen Rückgängig und Wiederherstellen dazu, was bei einer Konfigurationsdatei oft der wichtigste Knopf ist. Seit 3.7.0 zeigt der Editor außerdem Zeilennummern, in Markdown wie in reinem Text (web#1449). Fehlermeldungen nennen meist eine Zeile, und in einer YAML-Datei mit 200 Zeilen spart das Suchen. Ein Schalter mit dem Rautezeichen in der Werkzeugleiste blendet die Nummern aus (web#1468). Standard ist eingeschaltet, und die Wahl gilt nur für die geöffnete Datei: Beim nächsten Öffnen sind die Nummern wieder da. Im selben Release zeigt die Vorschau Listen wieder mit Aufzählungszeichen und Nummern; vorher fehlten sie.

{{< figure src="/images/posts/texteditor/zeilennummern-vorher-3.6.png" width="560" alt="OpenCloud 3.6.0: services.yaml im Editor ohne Zeilennummern, oben nur Rückgängig und Wiederherstellen." caption="Vorher (3.6.0): keine Zeilennummern." >}}

{{< figure src="/images/posts/texteditor/zeilennummern-nachher-3.7.png" width="560" alt="OpenCloud 3.7.0: dieselbe services.yaml mit Zeilennummern 1 bis 13 und rechts oben dem Schalter mit dem Rautezeichen." caption="Nachher (3.7.0): Zeilennummern am Rand, rechts oben der Schalter „#“ zum Ausblenden." >}}

Der Editor ersetzt keine Entwicklungsumgebung. Er prüft keine Syntax, vervollständigt nichts und kennt keine Projektstruktur. Für die kleine Änderung an einer Konfiguration, ohne Terminal und ohne Synchronisation auf den eigenen Rechner, reicht er.

## Die README.md steht über dem Ordner

Wer Software auf GitHub oder GitLab ansieht, kennt das: Liegt in einem Ordner eine README, erscheint sie unter der Dateiliste und erklärt, was der Ordner enthält. OpenCloud macht das seit 4.1.0 ebenso, nur oben (web#1708). Enthält ein Ordner eine Datei namens `README.md`, zeigt OpenCloud ihren Inhalt formatiert über der Dateiliste. Groß- und Kleinschreibung spielen keine Rolle. Ist der Text höher als 300 Pixel, klappt OpenCloud ihn ein und bietet „Show more“ an. Die Anzeige ist nur zum Lesen da; zum Ändern öffnet man die Datei im Editor.

{{< figure src="/images/posts/texteditor/readme-offers.png" width="640" alt="Ordner Offers im Space Sales: oben die formatierte README mit Überschrift „Offers“, aktueller Vorlage und Zuständigkeit, darunter die Dateiliste mit Offer-2024.docx, Offer-2025.docx, Price-list-2025.xlsx und README.md." caption="Die README.md des Ordners „Offers“ steht formatiert über der Dateiliste (OpenCloud 4.1.0)." >}}

{{< klickstrecke "Lange README einklappen" >}}

{{< schritt src="/images/posts/texteditor/readme-eingeklappt.png" alt="Ordner Templates mit einer langen README, die nach Schritt 3 ausgeblendet wird, darunter „Show more“." >}}Ist die README länger, blendet OpenCloud den Rest aus und zeigt „Show more“.{{< /schritt >}}

{{< schritt src="/images/posts/texteditor/readme-aufgeklappt.png" alt="Dieselbe README vollständig mit 15 Schritten, darunter „Show less“ und die Dateiliste." >}}Aufgeklappt steht der ganze Text da, „Show less“ klappt ihn wieder ein (OpenCloud 4.1.0).{{< /schritt >}}

{{< /klickstrecke >}}

Damit wird aus einer Datei eine Gebrauchsanweisung für den Ordner: welche Vorlage für Angebote die aktuelle ist, wer für den Ordner zuständig ist, was ins Archiv gehört. Das funktioniert im persönlichen Bereich, in Unterordnern von Projekt-Spaces, in geteilten Ordnern und über öffentliche Links. In der obersten Ebene eines Projekt-Spaces erscheint stattdessen wie bisher die Space-Beschreibung, die ebenfalls in Markdown geschrieben wird. Andere Namen wie `README.txt` oder `readme.markdown` zeigt OpenCloud nicht an.

{{< figure src="/images/posts/texteditor/space-beschreibung.png" width="640" alt="Oberste Ebene des Spaces Sales: oben der Space-Kopf mit Bild, Name und der Beschreibung „Offers, price lists and customer templates of the sales team.“, darunter die Ordner Archive, Offers und Templates." caption="In der obersten Ebene des Spaces erscheint statt einer README die Space-Beschreibung (OpenCloud 4.1.0)." >}}

## Für Entwickler

Die drei Stellen, an denen OpenCloud Markdown zeigt, also Editor, Space-Beschreibung und README, nutzen dieselbe Komponente `TextEditor` aus `@opencloud-eu/web-pkg`. Sie baut auf der Open-Source-Bibliothek md-editor-v3 auf, die ihrerseits CodeMirror als Eingabefeld verwendet. Formeln (KaTeX), Mermaid-Diagramme und Diagramme über ECharts sind abgeschaltet. Die Liste der Endungen steht fest in `packages/web-app-text-editor/src/index.ts`. Die App liest zwar die Optionen `extraExtensions` und `primaryExtensions` aus ihrer Konfiguration, eine dokumentierte Möglichkeit, diese Optionen für die mitgelieferte App zu setzen, gibt es aber nicht. Wer eine Endung vermisst, öffnet am besten ein Issue im Repository opencloud-eu/web, so wie es bei web#839 passiert ist.

## Quellen

- [Allow edit and display of text files with non .txt extension (Issue #839)](https://github.com/opencloud-eu/web/issues/839), GitHub, 2026-12-04
- [Add toolbar with undo and next to text editor (#306)](https://github.com/opencloud-eu/web/pull/306), GitHub, 2026-12-04
- [feat: add more supported formats to text editor (#848)](https://github.com/opencloud-eu/web/pull/848), GitHub, 2026-12-04
- [feat: show line numbers in text/markdown editor, fix lists not rendered correctly (#1449)](https://github.com/opencloud-eu/web/pull/1449), GitHub, 2026-12-04
- [feat: markdown editor add line numbers toggle button (#1468)](https://github.com/opencloud-eu/web/pull/1468), GitHub, 2026-12-04
- [feat: render readme.md file at the top of folder (#1708)](https://github.com/opencloud-eu/web/pull/1708), GitHub, 2026-12-04
- [TextEditor.vue im Stand von Web 4.3.0](https://github.com/opencloud-eu/web/blob/v4.3.0/packages/web-pkg/src/components/TextEditor/TextEditor.vue), GitHub, 2026-12-04
- [Registrierung der Texteditor-App im Stand von Web 4.3.0](https://github.com/opencloud-eu/web/blob/v4.3.0/packages/web-app-text-editor/src/index.ts), GitHub, 2026-12-04
- [Release Notes OpenCloud 1.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v1.1.0), GitHub, 2026-12-04
- [Release Notes OpenCloud 3.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.1.0), GitHub, 2026-12-04
- [Release Notes OpenCloud 3.7.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.7.0), GitHub, 2026-12-04
- [Release Notes OpenCloud 4.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v4.1.0), GitHub, 2026-12-04
- [md-editor-v3](https://github.com/imzbf/md-editor-v3), GitHub, 2026-12-04
