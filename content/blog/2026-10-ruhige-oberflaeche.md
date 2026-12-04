---
date: 2026-10-20
title: "Hell, ruhig, aufgeräumt: Das neue Gesicht der OpenCloud Web UI"
kicker: "OpenCloud · Web UI"
description: "In OpenCloud war die Kopfleiste bisher dunkel, und Rahmen und Abstände umgaben den eigentlichen Inhalt. Den wichtigsten Knopf, „New“, übersahen manche. Zwischen 7.3.0 und 8.1.0 ist die Weboberfläche deshalb ruhiger geworden: helle Kopfleiste, ein deutlich sichtbarer Neu-Knopf, Stapelaktionen an einer festen Stelle, ein deutlich flacherer Space-Kopf und neue Seiten für alle, die über einen öffentlichen Link kommen. In 8.1.0 lässt sich ein Space mit Bild, Beschreibung, Quota und Mitgliedern in einem einzigen Dialog anlegen."
themen: [OpenCloud, UX, a11y]
image: images/posts/ruhige-oberflaeche.svg
slug: ruhige-oberflaeche
---

Wer täglich mit einer Dateiablage arbeitet, schaut auf Dateinamen, nicht auf Rahmen, Farbflächen und Leisten. Jedes Element, das um Aufmerksamkeit konkurriert, kostet einen kurzen Moment der Orientierung, und bei hundert Handgriffen am Tag summiert sich das. In OpenCloud kam eine konkrete Rückmeldung dazu: Nutzer übersahen den Knopf „New“ oder hielten ihn für einen Navigationspunkt, weil die dunkle Kopfleiste und der Rahmen um den Inhalt ihn optisch mit der Navigation verbanden. In Editoren wirkte die Kopfleiste zu hoch, obwohl sie kaum höher war als bei OneDrive; die schwere Farbe ließ sie größer erscheinen. Daraus entstand über mehrere Releases eine Reihe von Änderungen, die alle in dieselbe Richtung gehen.

## Weniger Rahmen, mehr Inhalt (7.3.0)

Die Kopfleiste ist nicht mehr dunkel petrolfarben, sondern nimmt die helle Flächenfarbe der Seitenleiste an. Das Logo erscheint im hellen Theme in Petrol, im dunklen in Flieder. Damit sehen helles und dunkles Theme in der Struktur gleich aus, und der Inhaltsbereich hebt sich als einzige weiße Fläche ab. Der Knopf „New“ hat einen Farbverlauf und einen Schatten bekommen und sieht damit wieder wie ein Knopf aus statt wie eine Überschrift. In der öffentlichen Diskussion zum zugehörigen Issue war der Verlauf umstritten; einem Teilnehmer war er zu verspielt, ein anderer fühlte sich an das ältere oCIS erinnert.

{{< klickstrecke "Die Kopfleiste vor und nach 7.3.0" >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/kopfleiste-1-7-2.png" alt="OpenCloud 7.2.0: dunkle petrolfarbene Kopfleiste mit fliederfarbenem Logo, der Inhalt sitzt in einem Rahmen, darin der Ordner „Entwürfe“ im Space „Marketing“ mit zwei Bildern und einem Dokument." >}}Vorher (7.2.0): dunkle Kopfleiste, der Inhalt sitzt in einem Rahmen.{{< /schritt >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/kopfleiste-2-7-3.png" alt="OpenCloud 7.3.0: dieselbe Ansicht mit heller Kopfleiste und petrolfarbenem Logo, der Knopf „New“ mit Farbverlauf und Schatten, neue Dateityp-Icons." >}}Nachher (7.3.0): helle Kopfleiste, „New“ mit Verlauf, neue Dateityp-Icons.{{< /schritt >}}
{{< /klickstrecke >}}

Für Admins mit eigenem Theme ist wichtig: Die neue Farbe kommt aus dem mitgelieferten Theme. Wer in seiner `theme.json` die Rolle `chrome` setzt, behält seine Farbe. Fehlt sie, nimmt die Weboberfläche `surfaceContainer`.

Die Leiste über einer geöffneten Datei, etwa im Editor oder in Collabora, hat ein neues Layout ohne Rahmen bekommen. Auf Seiten mit Filtern oder Suchfeld ist ein Streifen Leerraum verschwunden, weil Filter und Stapelaktionen sich jetzt dieselbe Zeile teilen. Und die Dateityp-Icons wurden neu gezeichnet und in allen Ansichten auf einheitliche Größen gebracht: in der Dateiliste, im Neu-Menü, in der Seitenleiste, in der Leiste geöffneter Dateien und im Typfilter der Suche. 7.5.0 hat weitere Icons ergänzt, unter anderem für `.drawio`, `.ifc`, `.odg`, `.oform`, `.root`, `.bpmn` und `.dcm`.

{{< figure src="/images/posts/ruhige-oberflaeche/editor-leiste.png" width="650" alt="Zwei Ausschnitte der Leiste über der geöffneten Datei Protokoll.md: oben in 7.2.0 als umrahmter Kasten auf dunkler Kopfleiste mit Dateiname und Ordner „Personal“, unten in 7.3.0 als helle Zeile ohne Rahmen mit Schließen-Kreuz links, Dateiname und Symbolen." caption="Die Leiste über einer geöffneten Datei, oben in 7.2.0, unten in 7.3.0 (Demodaten)." >}}

## Auswählen, filtern, Platz sparen (7.3.0 und 7.5.0)

Sind mehrere Dateien markiert, stehen die passenden Aktionen jetzt immer an derselben Stelle: in einer Leiste über der Liste, die die normalen Aktionen dieser Zeile solange ersetzt. Rechts zeigt sie, wie viele Elemente ausgewählt sind, und ein Klick auf das Kreuz daneben hebt die ganze Auswahl auf. Auf schmalen Bildschirmen blendet die Leiste die Beschriftungen aus und zeigt nur Symbole, damit alle Aktionen in eine Zeile passen.

Die Favoritenansicht hat in 7.5.0 dieselben Filter bekommen wie die Suchergebnisse: nach Typ, etwa Ordner, Dokument, Tabelle oder PDF, und nach Änderungsdatum, etwa „last 7 days“ oder „last year“. Technisch ist die Favoritenliste eine Suche, und die Filter landen in der Adresse der Seite, sodass man eine gefilterte Ansicht als Lesezeichen speichern kann.

Ebenfalls in 7.5.0 ist der Kopf eines Spaces geschrumpft. Das Bild ist im eingeklappten Zustand höchstens 180 mal 100 Pixel groß statt bis zu 320 mal 160, und eine lange Beschreibung wird schon ab 60 statt ab 150 Pixeln Höhe eingeklappt. Bild und Beschreibung lassen sich weiterhin ausklappen. Der Wunsch kam aus der Community: Ein Nutzer hatte schon im April 2025 darauf hingewiesen, dass der Kopf auch ohne Beschreibung viel Platz belegt.

{{< klickstrecke "Der Kopf eines Space vor und nach 7.5.0" >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/space-kopf-1-alt.png" alt="Space „Marketing“ in 7.4.0: großes Bild links, daneben Titel, Untertitel und die vollständige dreiteilige Beschreibung; die Ordnerkacheln beginnen erst weiter unten." >}}Vorher (7.4.0): großes Bild, die Beschreibung steht vollständig da.{{< /schritt >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/space-kopf-2-neu.png" alt="Derselbe Space in 7.5.0: kleineres Bild, die Beschreibung ist nach dem ersten Absatz eingeklappt und endet mit „Show more“; die Ordnerkacheln rücken nach oben." >}}Nachher (7.5.0): kleineres Bild, die Beschreibung klappt früh ein, „Show more“ öffnet sie.{{< /schritt >}}
{{< /klickstrecke >}}

## Die erste Seite für Gäste (8.0.0)

Wer einen öffentlichen Link öffnet, sieht OpenCloud oft zum ersten Mal. Weil öffentliche Links standardmäßig ein Passwort brauchen (`OC_SHARING_PUBLIC_SHARE_MUST_HAVE_PASSWORD` ist im Code auf `true` gesetzt), ist das in den meisten Fällen die Passwortseite. Sie zeigt jetzt eine aufgeräumte Karte mit Schloss-Symbol, einem kurzen Hinweis, dass man das erhaltene Passwort eingeben soll, und einem deutlicheren Knopf. Die Seite „Access denied“ und die Seiten beim An- und Abmelden nutzen dasselbe Layout. Beim An- und Abmelden flackert die Seite weniger, weil Ladeanzeige und Hintergrundfarbe vom ersten Bild an zum geladenen Theme passen.

{{< figure src="/images/posts/ruhige-oberflaeche/passwortseite.png" width="450" alt="Passwortseite eines öffentlichen Links: über einer weißen Karte das OpenCloud-Logo, in der Karte ein Schloss-Symbol, die Überschrift „This link is password-protected“, der Hinweis „Enter the password you received to open this link.“, ein Passwortfeld und der Knopf „Continue“." caption="Die Passwortseite eines öffentlichen Links in 8.0.0 (Demodaten)." >}}

Die geheime Dateiablage, ein Link, über den Externe nur hochladen und nichts sehen können, sah bisher nach Angaben eines Community-Mitglieds aus „wie eine kaputte Seite“, ohne erkennbaren Upload-Knopf. Jetzt steht in der Mitte eines gestrichelten Ablagebereichs, für wen man hochlädt, darunter die Knöpfe „Select files“ und „Select folder“. Nach dem Hochladen bestätigt eine Meldung, wie viele Dateien angekommen sind, und bietet an, weitere hochzuladen. Ein Hinweis auf der Seite nennt auch die Grenze: Ordnerstrukturen werden nicht übertragen, die Dateien aus Unterordnern landen einzeln in der Ablage.

{{< klickstrecke "Die geheime Dateiablage vor und nach 8.0.0" >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/dateiablage-alt.png" alt="Dateiablage in 7.5.0: Überschrift „alan shared this folder with you for uploading“, darunter nur eine Textzeile „Drop files here to upload or click to select file“ und der Hinweis zu Ordnerstrukturen, kein Knopf." >}}Vorher (7.5.0): eine Textzeile, kein erkennbarer Knopf.{{< /schritt >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/dateiablage-neu.png" alt="Dateiablage in 8.0.0: gestrichelter Ablagebereich mit Upload-Symbol, Überschrift „Upload files for alan“, Knopf „Select files“, Link „Select folder“ und der Hinweis, dass Ordnerstrukturen nicht übertragen werden." >}}Nachher (8.0.0): Ablagebereich, „Select files“ und „Select folder“, der Hinweis zu Ordnern bleibt sichtbar.{{< /schritt >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/dateiablage-erfolg.png" alt="Erfolgsmeldung mit grünem Haken: „3 files transferred“, „alan has successfully received your files.“ und Knopf „Upload more files“." >}}Nach dem Hochladen: „3 files transferred“ und „Upload more files“.{{< /schritt >}}
{{< /klickstrecke >}}

## Ein Space in einem Schritt, eine Sprache überall (8.1.0)

Einen Space anzulegen hieß bisher: Namen vergeben, anlegen, danach Bild, Beschreibung und Mitglieder einzeln nachtragen. Der Dialog „Create a new space“ hat jetzt wie der Dialog für öffentliche Links einen Knopf „Options“. Er öffnet zwei Gruppen: „Customize“ mit Bild oder Emoji, Untertitel und Beschreibung, „Advanced“ mit Quota und Mitgliedern samt Rolle. Das Feld für die Quota erscheint nur für Personen, die Quotas setzen dürfen. Ohne geöffnete Optionen bleibt der Dialog so knapp wie bisher. Schlägt ein Teilschritt fehl, etwa das Hochladen des Bildes, bleibt der Space bestehen, und eine Meldung fasst zusammen, was nachzuholen ist.

{{< klickstrecke "Einen Space in einem Schritt anlegen" >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/space-1-knapp.png" alt="Dialog „Create a new space“ mit dem Namen „Marketing“, oben rechts „Options“, darunter der Schalter „End-to-end encrypt this space“ und der Knopf „Create“." >}}Ohne Optionen bleibt der Dialog knapp.{{< /schritt >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/space-2-anpassen.png" alt="Aufgeklappte Gruppe „Customize“: links ein Megafon-Emoji als Bild, Knöpfe „Upload“, „Icon“, „Remove“, Untertitel „Kampagnen, Messen, Pressematerial“ und eine Beschreibung im Editor." >}}„Customize“: Emoji oder Bild, Untertitel, Beschreibung.{{< /schritt >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/space-3-erweitert.png" alt="Aufgeklappte Gruppe „Advanced“: Quota „10 GB“, unter „Members“ Anna Beispiel mit der Rolle „Can edit“." >}}„Advanced“: Quota und Mitglieder samt Rolle.{{< /schritt >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/space-4-fertig.png" alt="Der neue Space „Marketing“ mit Megafon, Untertitel, Beschreibung und „2 members“." >}}Der Space steht mit Kopf und Mitgliedern bereit.{{< /schritt >}}
{{< /klickstrecke >}}

Daneben hat 8.1.0 viele kleine Unterschiede zwischen den Teilen der Oberfläche beseitigt. Die rechte Seitenleiste sieht in der Dateiansicht und in den Admin-Einstellungen gleich aus. Das Panel „Actions“ darin ist entfallen, weil es nur das Kontextmenü wiederholte. Aktivitäten und Versionen erscheinen als ruhigere Zeitleiste, die mehr Einträge auf einen Bildschirm bringt. Ordner stehen beim Sortieren nach Namen immer oben, auch in absteigender Richtung. Die Ansichten heißen jetzt „Grid“ und „List“, wie bei anderen Dateidiensten. Ist der Knopf „New“ in einer Ansicht ausgegraut, etwa in den Favoriten oder im Papierkorb, erklärt ein Tooltip, warum, und was man stattdessen tun kann.

{{< figure src="/images/posts/ruhige-oberflaeche/neu-ausgegraut.png" width="400" alt="Seitenleiste in der Ansicht „Deleted files“: der Knopf „New“ ist ausgegraut, ein Tooltip darüber sagt „To create or upload files, switch to Personal or a Space“." caption="Im Papierkorb ist „New“ ausgegraut, der Tooltip nennt den Weg (OpenCloud 8.1.0)." >}}

## Und die Barrierefreiheit?

Eine ruhigere Oberfläche darf nicht auf Kosten der Lesbarkeit gehen. In 8.0.0 wurden Rahmen von Kontrollkästchen und Platzhaltertexte bewusst etwas blasser gestellt. Nachgerechnet mit den Farben des mitgelieferten hellen Themes liegt der Rahmen eines Kontrollkästchens auf weißem Grund bei etwa 3,1:1. Das ist knapp über den 3:1, die WCAG für Bedienelemente verlangt. Platzhaltertext im Suchfeld erreicht 4,5:1, genau die Grenze für normalen Text. Spielraum nach unten gibt es damit nicht.

An anderer Stelle hilft die Überarbeitung direkt. In der Rasteransicht ist der Bereich zum Auswählen einer Kachel auf 44 mal 44 Pixel gewachsen und wird beim Überfahren sichtbar; ein knapper Fehlklick öffnet nicht mehr die Datei. Das entspricht der Zielgröße, die WCAG auf der strengsten Stufe AAA für Klickziele nennt. Der Knopf zum Aufheben der Auswahl hat eine Beschriftung für Screenreader, die Erfolgsmeldung der Dateiablage wird vorgelesen, und gestapelte Dialoge beim Anlegen eines Space halten den Tastaturfokus im jeweils obersten Fenster.

## Quellen

- [Make the topbar less prominent](https://github.com/opencloud-eu/web/issues/2348), GitHub, 2026-04-10
- [feat: adjust theme chrome colors and logos](https://github.com/opencloud-eu/opencloud/pull/2599), GitHub, 2026-07-01
- [feat: add gradient to new fab button](https://github.com/opencloud-eu/web/pull/2783), GitHub, 2026-07-01
- [feat: redesign app top bar](https://github.com/opencloud-eu/web/pull/2797), GitHub, 2026-07-03
- [feat: remove unnecessary white spaces](https://github.com/opencloud-eu/web/pull/2806), GitHub, 2026-07-07
- [feat: new file type icons](https://github.com/opencloud-eu/web/pull/2822), GitHub, 2026-07-07
- [feat: redesign batch actions](https://github.com/opencloud-eu/web/pull/2589), GitHub, 2026-06-29
- [fix: batch actions space issues](https://github.com/opencloud-eu/web/pull/2852), GitHub, 2026-07-13
- [feat: update more resource icons](https://github.com/opencloud-eu/web/pull/2898), GitHub, 2026-08-11
- [feat: add filters to favorites view](https://github.com/opencloud-eu/web/pull/3087), GitHub, 2026-08-14
- [feat: make space header more compact](https://github.com/opencloud-eu/web/pull/3173), GitHub, 2026-08-20
- [[FR] Space description optional / compact space view](https://github.com/opencloud-eu/web/issues/588), GitHub, 2025-04-24
- [feat: redesign plain layout pages](https://github.com/opencloud-eu/web/pull/3232), GitHub, 2026-08-27
- [feat: redesign secret file drop](https://github.com/opencloud-eu/web/pull/3238), GitHub, 2026-08-27
- [UI Improvements](https://github.com/opencloud-eu/web/issues/1891), GitHub, 2025-11-11
- [feat: improve shares navigation, checkbox contrast, search drop](https://github.com/opencloud-eu/web/pull/3290), GitHub, 2026-09-02
- [feat: create a space with quota, subtitle, description, image and members](https://github.com/opencloud-eu/web/pull/3413), GitHub, 2026-09-22
- [feat: harmonize the right sidebar panels](https://github.com/opencloud-eu/web/pull/3470), GitHub, 2026-09-28
- [feat: remove actions panel from right sidebar](https://github.com/opencloud-eu/web/pull/3484), GitHub, 2026-09-29
- [feat: improve readability of the activities and versions timelines](https://github.com/opencloud-eu/web/pull/3423), GitHub, 2026-09-25
- [feat: add hoverable selection zone to tile checkboxes](https://github.com/opencloud-eu/web/pull/3471), GitHub, 2026-09-28
- [feat: always sort folders above files](https://github.com/opencloud-eu/web/pull/3411), GitHub, 2026-09-21
- [feat: rename view mode labels to grid and list](https://github.com/opencloud-eu/web/pull/3486), GitHub, 2026-09-29
- [feat: explain why the new button is disabled in unsupported views](https://github.com/opencloud-eu/web/pull/3443), GitHub, 2026-09-30
- [Release Notes OpenCloud 7.3.0](https://github.com/opencloud-eu/opencloud/releases/tag/v7.3.0), GitHub, 2026-07-14
- [Release Notes OpenCloud 7.5.0](https://github.com/opencloud-eu/opencloud/releases/tag/v7.5.0), GitHub, 2026-08-25
- [Release Notes OpenCloud 8.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v8.0.0), GitHub, 2026-09-15
- [Release Notes OpenCloud 8.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v8.1.0), GitHub, 2026-10-05
