---
date: 2026-10-28
title: "Whiteboard-Integration Excalidraw"
kicker: "OpenCloud · Whiteboard"
description: "Skizzen entstehen gemeinsam am Whiteboard, sind danach aber oft nur noch ein Handyfoto oder liegen bei einem fremden Onlinedienst. Seit OpenCloud 8.1.0 gibt es Excalidraw als Erweiterung: Im Menü „New“ legt man ein Whiteboard an, das als `.excalidraw`-Datei bei den übrigen Dateien liegt. Mehrere Personen zeichnen gleichzeitig darauf, sehen die Cursor der anderen und können einer Person über die Fläche folgen. Betreiber installieren die Erweiterung aus dem App Store, für das gemeinsame Zeichnen braucht es zusätzlich den Yjs-Server."
themen: [OpenCloud, UX]
image: images/posts/whiteboard.svg
slug: whiteboard
---

In vielen Besprechungen kommt der Moment, in dem jemand aufsteht und zum Stift greift. Ein paar Kästen, Pfeile dazwischen, eine Wolke für das, was noch unklar ist. Danach versteht der Raum, worüber er seit zwanzig Minuten redet. Was von dieser Skizze bleibt, ist meist ein schiefes Foto vom Whiteboard, das jemand in den Chat stellt und das in drei Wochen niemand mehr findet.

In verteilten Teams fehlt selbst das Whiteboard. Dort öffnet jemand einen Onlinedienst für Zeichenflächen, teilt den Link im Videocall, und alle zeichnen mit. Das funktioniert, nur liegt die Skizze danach bei diesem Dienst. Für die Bearbeitung braucht man dort meist ein Konto, oft mit Lizenz pro Kopf. Das Projekt selbst hat seine Unterlagen woanders. Wer später dazukommt, muss erst wissen, dass es die Skizze gibt und wo sie liegt.

## Whiteboards als .excalidraw-Datei

Mit der Excalidraw-Erweiterung steht im Menü „New“ der Eintrag „Whiteboard“. Er legt eine Datei mit der Endung `.excalidraw` an, im Ordner, in dem man gerade arbeitet, also etwa im Space des Projekts neben Protokoll und Planung. OpenCloud 8.1.0 zeigt solche Dateien in der Liste mit einem eigenen Symbol. Ein Klick öffnet die Zeichenfläche.

{{< klickstrecke "Ein Whiteboard anlegen" >}}
{{< schritt src="/images/posts/whiteboard/neu-1-menue.png" alt="Ordner „Sprint 42“ im Space „Produktteam“, geöffnetes Menü „New“ mit dem Eintrag „Whiteboard“ und der Endung excalidraw." >}}Im Menü „New“ den Eintrag „Whiteboard“ wählen.{{< /schritt >}}
{{< schritt src="/images/posts/whiteboard/neu-2-datei.png" alt="Kachelansicht des Ordners „Sprint 42“ mit Planung.csv, Protokoll.md und Retro.excalidraw; die Whiteboard-Datei hat ein eigenes rotes Symbol mit Pinsel." >}}Die neue Datei Retro.excalidraw liegt neben Protokoll und Planung, mit eigenem Symbol.{{< /schritt >}}
{{< schritt src="/images/posts/whiteboard/neu-3-flaeche.png" alt="Leere Excalidraw-Zeichenfläche mit Werkzeugleiste und dem Knopf „Library“, oben die Kopfleiste von OpenCloud mit dem Dateinamen Retro.excalidraw." >}}Ein Klick öffnet die leere Zeichenfläche.{{< /schritt >}}
{{< /klickstrecke >}}

Excalidraw ist ein Open-Source-Zeichenwerkzeug unter der MIT-Lizenz, dessen Striche wie von Hand gezeichnet aussehen. Es gibt Rechtecke, Ellipsen, Rauten, Pfeile, die an Formen haften bleiben, Freihandlinien und Text. Bilder lassen sich auf die Fläche ziehen.

Weil das Whiteboard eine gewöhnliche Datei ist, gelten für sie dieselben Regeln wie für jede andere Datei. Sie wird mit denselben Rechten geteilt wie ein Dokument, auch über einen öffentlichen Link. Wer nur lesen darf, sieht die Fläche im Ansichtsmodus und kann darin verschieben und zoomen, aber nichts zeichnen. Gespeichert wird im offenen Format von Excalidraw, einer JSON-Datei mit allen Elementen, eingefügten Bildern, Hintergrundfarbe und Raster. Dieselbe Datei öffnet auch excalidraw.com oder jedes andere Programm, das das Format liest. Wer sie herunterlädt, hat seine Skizze also nicht an OpenCloud gebunden.

{{< figure src="/images/posts/whiteboard/nur-ansehen.png" width="600" alt="Das Whiteboard Retro.excalidraw über einen Link mit Leserecht: Zeichnung sichtbar, keine Werkzeugleiste, kein Speichern-Knopf." caption="Mit Leserecht fehlen Werkzeugleiste und Speichern, verschieben und zoomen geht (Excalidraw 1.1.0 auf OpenCloud 8.1.0, Demodaten)." >}}

Für Präsentationen und Dokumente bietet Excalidraw den Export als PNG oder SVG, für Personen mit Schreibrechten. Die Menüpunkte zum Öffnen einer anderen Datei und zum Speichern unter einem neuen Namen hat die Erweiterung bewusst ausgeblendet. Die Datei in OpenCloud ist das Whiteboard, eine zweite Fassung soll nicht nebenher entstehen.

{{< figure src="/images/posts/whiteboard/hauptmenue-export.png" width="250" alt="Geöffnetes Hauptmenü von Excalidraw mit „Export image…“, „Find on canvas“, „Help“ und „Reset the canvas“; Einträge zum Öffnen oder Speichern unter fehlen." caption="Das Hauptmenü bietet „Export image…“, Öffnen und Speichern unter gibt es nicht." >}}

## Echtzeit-Collaboration und Follow-Modus

Öffnen mehrere Personen dasselbe Whiteboard, sieht jede die Striche der anderen, während sie entstehen, dazu deren Mauszeiger und Auswahl. Oben rechts zeigt Excalidraw die Anwesenden. Ein Klick auf eine Person lässt die eigene Ansicht ihrer folgen. Auf einer großen Fläche zeichnet jede Person schnell in einer anderen Ecke, und wer etwas erklären will, nimmt die anderen auf diese Weise mit, statt „weiter links, nein, darunter“ zu sagen.

{{< video src="/images/posts/whiteboard/gemeinsam-zeichnen.mp4" poster="/images/posts/whiteboard/gemeinsam-zeichnen-poster.png" >}}Links Anna Beispiel, rechts Ben Test auf demselben Whiteboard: Beide zeichnen, jede sieht die Striche und den beschrifteten Zeiger der anderen. Am Ende klickt Ben oben rechts auf Annas Avatar, Excalidraw meldet „Following Anna Beispiel“ (Excalidraw 1.1.0, Yjs-Server 1.1.0, OpenCloud 8.1.0, Demodaten).{{< /video >}}

Die Synchronisation läuft über denselben Yjs-Dienst, der seit OpenCloud 8.0.0 das gemeinsame Schreiben im Texteditor trägt. Yjs ist ein Verfahren, bei dem gleichzeitige Änderungen ohne Sperren zusammengeführt werden. Damit eine Erweiterung diesen Dienst nutzen kann, gibt die Weboberfläche ab 8.1.0 ihre Yjs-Bibliothek an Apps weiter. Zwei Kopien auf derselben Seite würden nicht zusammenarbeiten. Deshalb läuft die Erweiterung erst ab 8.1.0, und deshalb kam sie am selben Tag heraus wie diese Version. Der Yjs-Server prüft jede Verbindung gegen OpenCloud und setzt Schreibrechte pro Datei und Person durch. Über diesen Weg kann also niemand mit reinen Leserechten etwas ändern.

Gespeichert wird wie im Texteditor automatisch, standardmäßig alle 120 Sekunden. Der Abstand lässt sich mit `WEB_OPTION_EDITOR_AUTOSAVE_INTERVAL` ändern.

## Installation als Erweiterung

Excalidraw ist eine Web-Erweiterung aus dem Repository opencloud-eu/web-extensions und steht dort wie die übrigen Erweiterungen unter der AGPL-3.0. Sie steckt nicht im OpenCloud-Image. Nach dem Update auf 8.1.0 ist das Whiteboard also nicht automatisch da. Betreiber laden die App im App Store von OpenCloud herunter, entpacken sie in das Verzeichnis für Web-Apps (standardmäßig `$OC_DATA_DIR/web/assets/apps`, im Setup mit opencloud-compose `config/opencloud/apps`) und starten OpenCloud neu. Eine eigene Konfiguration braucht die App nicht.

Für das gemeinsame Zeichnen muss der Yjs-Server laufen und `WEB_OPTION_YJS_SERVER_URL` auf ihn zeigen. Im opencloud-compose-Setup reicht es, `yjs/yjs.yml` an `COMPOSE_FILE` anzuhängen. Ohne Yjs-Server funktioniert Excalidraw auch, dann zeichnet jede Person allein und speichert wie in einem gewöhnlichen Editor.

Dass ein Whiteboard als Erweiterung kommt, folgt dem Grundsatz, den OpenCloud in seinem Scope festhält: Spezialisierte Anwendungen werden über Erweiterungen eingebunden, damit der Kern stabil und überschaubar bleibt. Wer keine Whiteboards braucht, installiert nichts. Im Herbst kam auf demselben Weg der UML-Editor Apollon dazu. Er nutzt denselben Yjs-Dienst, ist aber für Diagramme gedacht, die den Regeln einer Notation folgen müssen. Excalidraw bleibt die freie Fläche für Ideen und erste Entwürfe.

## Grenzen

Der Yjs-Server hält keine Daten dauerhaft und schreibt nie selbst in die Datei. Das tun die geöffneten Browser. Schließen alle Beteiligten das Whiteboard zwischen zwei automatischen Speicherungen, sind die Änderungen seit der letzten Speicherung verloren. Der Server hält die Dokumente nur im Speicher, deshalb läuft er als einzelne Instanz.

Die Oberfläche von Excalidraw ist in dieser Erweiterung nur auf Englisch, auch wenn OpenCloud auf Deutsch eingestellt ist. Eingefügte Bilder landen eingebettet in der `.excalidraw`-Datei, die dadurch schnell groß werden kann.

Die erste Version 1.0.0 lud die Schriften von Excalidraw von einem externen Server, was die Content Security Policy von OpenCloud blockiert. Text erschien dann in einer Ersatzschrift. Version 1.1.0 der Erweiterung behebt das. Sie läuft ebenfalls mit 8.1.0 und ist für diese Version die richtige Wahl. Die aktuelle Version 1.2.0 setzt OpenCloud 9.0.0 voraus.

## Quellen

- [OpenCloud 8.1.0 Release Notes](https://github.com/opencloud-eu/opencloud/releases/tag/v8.1.0), GitHub, 2026-10-05
- [feat: add collaborative whiteboard app](https://github.com/opencloud-eu/web-extensions/pull/572), GitHub, 2026-10-05
- [Prepare excalidraw 1.0.0 release](https://github.com/opencloud-eu/web-extensions/pull/589), GitHub, 2026-10-05
- [fix(excalidraw): restore missing fonts](https://github.com/opencloud-eu/web-extensions/pull/619), GitHub, 2026-10-09
- [feat: share yjs with external apps](https://github.com/opencloud-eu/web/pull/3398), GitHub, 2026-09-22
- [feat: add icon for excalidraw files](https://github.com/opencloud-eu/web/pull/3483), GitHub, 2026-09-29
- [Port the excalidraw app to web-extensions](https://github.com/opencloud-eu/web/issues/3111), GitHub, 2026-12-04
- [web-app-excalidraw README](https://github.com/opencloud-eu/web-extensions/tree/main/packages/web-app-excalidraw), GitHub, 2026-12-04
- [Excalidraw](https://github.com/excalidraw/excalidraw), GitHub, 2026-12-04
- [Web Applications](https://docs.opencloud.eu/docs/admin/configuration/web-interface/web-applications), OpenCloud Docs, 2026-12-04
- [Collaborative Editing with the Yjs Server](https://docs.opencloud.eu/docs/admin/configuration/office-and-editing/collaborative-editing), OpenCloud Docs, 2026-12-04
- [SCOPE.md](https://github.com/opencloud-eu/.github/blob/main/SCOPE.md), GitHub, 2026-12-04
