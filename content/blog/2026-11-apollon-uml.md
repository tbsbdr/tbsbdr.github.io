---
date: 2026-11-03
title: "Ein Diagramm für das ganze Team, ohne extra Konto"
kicker: "OpenCloud · Apollon"
description: "Klassendiagramme, Abläufe und Geschäftsprozesse entstehen selten allein, liegen aber oft in einem eigenen Werkzeug mit eigenem Konto, getrennt von den Dokumenten, zu denen sie gehören. Mit OpenCloud 9.0.0 wurde Apollon vorgestellt, lauffähig ist es schon ab 8.1.0: ein Editor für 13 Diagrammtypen von UML bis BPMN, der an der TU München entsteht. Die Diagramme liegen als Dateien in OpenCloud, mehrere Personen bearbeiten sie gleichzeitig und sehen dabei die Cursor der anderen. Apollon ist eine Erweiterung, die Betreiber im App Store herunterladen und installieren."
themen: [OpenCloud, UX]
image: images/posts/apollon-uml.svg
slug: apollon-uml
---

Ein Diagramm ist selten das Werk einer einzelnen Person. Das Klassenmodell für ein neues Modul entsteht in der Besprechung, in der drei Entwickler darüber streiten, wo eine Beziehung hingehört. Den Bestellprozess zeichnet eine Fachabteilung, nachdem sie mit Einkauf und Buchhaltung geklärt hat, wer wann freigibt. Im Seminar modellieren Studierende in Gruppen ein Anwendungsfalldiagramm. Trotzdem liegt das Ergebnis oft an einem Ort, an dem nur eine Person bequem arbeiten kann.

Die üblichen Wege haben jeweils einen Haken. Ein Desktop-Programm erzeugt eine Datei, die per E-Mail herumgeht und in mehreren Fassungen zurückkommt. Ein Online-Dienst für Diagramme löst das Problem der gemeinsamen Bearbeitung, verlangt aber für jede beteiligte Person ein Konto bei einem weiteren Anbieter, oft mit eigener Lizenz pro Kopf. Die Diagramme liegen dann dort und nicht neben dem Pflichtenheft, dem Prozesshandbuch oder den Seminarunterlagen, zu denen sie gehören. Wer das Projekt verlässt, nimmt den Zugang mit, und wer neu dazukommt, muss erst wissen, dass es dieses zweite Werkzeug überhaupt gibt.

## Diagramme liegen bei den Dateien

Apollon dreht diese Anordnung um. Im Menü „New“ steht der Eintrag „UML diagram“, der eine Datei mit der Endung `.apollon` anlegt. Beim ersten Öffnen wählt man den Diagrammtyp aus einer Galerie mit Vorschaubildern, gegliedert in vier Gruppen: UML-Struktur (Klassen-, Objekt-, Komponenten- und Verteilungsdiagramm), UML-Verhalten (Aktivitäts-, Anwendungsfall- und Kommunikationsdiagramm), Petrinetze mit Erreichbarkeitsgraph sowie Prozesse und Logik mit Flussdiagramm, BPMN, Ablaufsprache und Syntaxbaum. Den Typ eines bestehenden Diagramms kann man später nicht mehr ändern.

{{< klickstrecke "Ein neues Diagramm anlegen" >}}
{{< schritt src="/images/posts/apollon-uml/neu-1-menue.png" alt="Geöffnetes Menü „New“ im Ordner „Modul Bestellung“ mit dem Eintrag „UML diagram“ und der Endung apollon; daneben die Datei Pflichtenheft.docx." >}}Im Menü „New“ den Eintrag „UML diagram“ wählen.{{< /schritt >}}
{{< schritt src="/images/posts/apollon-uml/neu-2-galerie.png" alt="Galerie „New diagram“ mit Filterfeld und den Gruppen „UML structure (4)“ und „UML behavior (3)“, jeweils mit Vorschaubildern." >}}Beim ersten Öffnen den Diagrammtyp aus der Galerie wählen.{{< /schritt >}}
{{< schritt src="/images/posts/apollon-uml/neu-3-leer.png" alt="Leeres Klassendiagramm „Klassenmodell.apollon“ mit der Palette „Package“, „Class“, „Abstract“, „Enumeration“, „Interface“ und „Description“." >}}Das leere Klassendiagramm mit der Palette am Rand.{{< /schritt >}}
{{< /klickstrecke >}}

{{< figure src="/images/posts/apollon-uml/klassendiagramm.png" width="640" alt="Klassendiagramm mit den Klassen Beleg, Bestellung, Position und Artikel samt Attributen und Methoden; Bestellung erbt von Beleg, Bestellung und Position sind per Komposition verbunden, Position verweist auf Artikel." caption="Ein Klassendiagramm in Apollon: Vererbung, Komposition und gerichtete Assoziation mit Multiplizitäten (Apollon 1.1.0 auf OpenCloud 9.0.0, Demodaten)." >}}

Weil das Diagramm eine gewöhnliche Datei ist, gilt für sie alles, was für andere Dateien in OpenCloud auch gilt. Sie liegt im Projektordner oder im Space der Abteilung, wird mit denselben Rechten geteilt und lässt sich auch über einen öffentlichen Link zum Ansehen oder Bearbeiten weitergeben, ohne dass die Empfänger ein Konto brauchen. Mit Leserechten öffnet sich das Diagramm nur zum Ansehen. Speichern und die Warnung vor ungespeicherten Änderungen funktionieren wie in den übrigen Editoren von OpenCloud. Das Dateiformat ist das Apollon-Modell als JSON, dasselbe Format, das die Apollon-Erweiterung für VS Code liest und schreibt. Ein Diagramm lässt sich also auch neben dem Code weiterbearbeiten.

{{< figure src="/images/posts/apollon-uml/nur-ansehen.png" width="560" alt="Dasselbe Klassendiagramm über einen öffentlichen Link mit Leserecht geöffnet: keine Palette, kein Speichern-Knopf in der Kopfleiste." caption="Über einen Link mit Leserecht fehlen Palette und Speichern, das Diagramm lässt sich nur ansehen." >}}

## Gleichzeitig am selben Modell

Öffnen mehrere Personen dasselbe Diagramm, sehen alle die Änderungen der anderen sofort, dazu deren Cursor, die markierten Elemente und eine Leiste mit den Anwesenden. Ein Klick auf eine Person zeigt ihren Ausschnitt und folgt ihm. Das hilft, wenn jemand in einem großen Diagramm etwas erklärt. Die Synchronisation läuft über den Yjs-Dienst von OpenCloud, den auch der Texteditor und die Excalidraw-Erweiterung aus OpenCloud 8.1.0 nutzen. Der Yjs-Server prüft jede Verbindung gegen OpenCloud und setzt die Schreibrechte pro Datei und Person durch, deshalb kann jemand mit reinen Leserechten über diesen Weg nichts ändern.

{{< video src="/images/posts/apollon-uml/gemeinsam-folgen.mp4" poster="/images/posts/apollon-uml/gemeinsam-folgen-poster.png" >}}Links Anna Beispiel, rechts Ben Test im selben Diagramm: Anna verschiebt „Position“, Ben verschiebt „Artikel“, beide sehen die Änderung sofort. Dann klickt Ben in der Anwesenheitsleiste auf Anna („Following Anna Beispiel“) und seine Ansicht folgt ihrem Zoom (Apollon 1.1.0, Yjs-Server 1.1.1, OpenCloud 9.0.0, Demodaten).{{< /video >}}

Excalidraw und Apollon ergänzen sich. Excalidraw ist eine freie Zeichenfläche im Stil einer Handskizze, für Ideen und erste Entwürfe. Apollon kennt die Elemente und Beziehungen der jeweiligen Notation: Eine Klasse hat Attribute und Methoden, eine Vererbung ist etwas anderes als eine Assoziation. Die Skizze an der Tafel gehört nach Excalidraw, das Modell, das den Regeln von UML folgen muss, nach Apollon.

## Gebaut an der TU München, eingebunden als Erweiterung

Apollon wird an der TU München entwickelt und steht unter der MIT-Lizenz. An der TUM steckt es in der Lernplattform Artemis, auf der Studierende in großen Lehrveranstaltungen UML-Aufgaben bearbeiten. OpenCloud bettet den Editor ein, statt einen eigenen zu schreiben. Die nötigen Anpassungen für die gemeinsame Bearbeitung hat ein OpenCloud-Entwickler als Beiträge an das Apollon-Projekt geschickt, das sie in Version 5.4.0 veröffentlicht hat. Die OpenCloud-Erweiterung selbst steht wie die übrigen Web-Erweiterungen unter der AGPL-3.0.

Dass Apollon eine Erweiterung ist und nicht Teil des Kerns, folgt dem Grundsatz, den OpenCloud in seinem Scope festhält: Wo es sinnvoll ist, spezialisierte Anwendungen einzubinden, geschieht das über Erweiterungen, damit der Kern stabil und überschaubar bleibt. Nach einem Update ist Apollon deshalb nicht automatisch da, und wer keine Diagramme braucht, installiert nichts. Betreiber laden die App im App Store von OpenCloud herunter, entpacken sie in das Verzeichnis für Web-Apps (standardmäßig `$OC_DATA_DIR/web/assets/apps`, im Setup mit opencloud-compose `config/opencloud/apps`) und starten OpenCloud neu. Für die gemeinsame Bearbeitung muss der Yjs-Server laufen und `WEB_OPTION_YJS_SERVER_URL` auf ihn zeigen. Im opencloud-compose-Setup genügt es, `yjs/yjs.yml` an `COMPOSE_FILE` anzuhängen. Ohne Yjs-Server funktioniert Apollon auch, jede Person bearbeitet das Diagramm dann allein.

## Was noch fehlt

Ändern zwei Personen im selben Moment dasselbe Element, gilt die letzte Änderung, Änderungen an verschiedenen Elementen werden zusammengeführt. Die Beschriftungen im Editor selbst sind nur auf Englisch, auch wenn die Oberfläche von OpenCloud auf Deutsch eingestellt ist. Ein Export als SVG, PNG oder PDF fehlt in der OpenCloud-App bisher, obwohl der Apollon-Editor ihn grundsätzlich kann. Wer ein Diagramm in eine Präsentation oder ein Dokument übernehmen will, braucht vorerst einen Umweg. Für BPMN gibt es außerdem eine eigene Erweiterung auf Basis von bpmn-js, die das Standardformat `.bpmn` liest und schreibt und als SVG exportiert. Apollon speichert BPMN-Diagramme dagegen in seinem eigenen Format.

## Quellen

- [OpenCloud 9.0.0 Release Notes](https://github.com/opencloud-eu/opencloud/releases/tag/v9.0.0), GitHub, 2026-10-27
- [feat(apollon): add collaborative Apollon UML editor app](https://github.com/opencloud-eu/web-extensions/pull/598), GitHub, 2026-10-13
- [feat(apollon): grouped gallery for picking the diagram type](https://github.com/opencloud-eu/web-extensions/pull/636), GitHub, 2026-10-26
- [web-app-apollon README](https://github.com/opencloud-eu/web-extensions/tree/main/packages/web-app-apollon), GitHub, 2026-12-04
- [web-app-excalidraw README, Setup for collaboration](https://github.com/opencloud-eu/web-extensions/tree/main/packages/web-app-excalidraw#setup-for-collaboration), GitHub, 2026-12-04
- [OpenCloud 8.1.0 Release Notes](https://github.com/opencloud-eu/opencloud/releases/tag/v8.1.0), GitHub, 2026-10-05
- [Apollon, UML Modeling Editor](https://github.com/ls1intum/Apollon), GitHub, 2026-12-04
- [Web Applications](https://docs.opencloud.eu/docs/admin/configuration/web-interface/web-applications), OpenCloud Docs, 2026-12-04
- [Collaborative Editing with the Yjs Server](https://docs.opencloud.eu/docs/admin/configuration/office-and-editing/collaborative-editing), OpenCloud Docs, 2026-12-04
- [SCOPE.md](https://github.com/opencloud-eu/.github/blob/main/SCOPE.md), GitHub, 2026-12-04
