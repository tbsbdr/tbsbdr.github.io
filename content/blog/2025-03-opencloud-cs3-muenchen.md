---
date: 2025-03-20
title: "Einführung in OpenCloud: Team, Funktionen und Pläne"
kicker: "Vortrag · CS3 2025"
description: "Drei Monate nach dem Start habe ich OpenCloud auf der CS3 2025 in München vorgestellt: wer dahintersteht, warum wir uns nach der UNIX-Philosophie auf Dateimanagement beschränken, und was das für Nutzer und Admins bedeutet. Dazu ein Link für interne und externe Nutzer, Spaces mit eigener Quota, Metadaten ohne Datenbank, zwei Release-Typen und die Services, mit denen wir Geld verdienen. Der Vortrag zum Nachlesen."
teaser: "Ein Link für interne und externe Nutzer, Spaces mit eigener Quota, Metadaten ohne Datenbank: OpenCloud drei Monate nach dem Start auf der CS3."
themen: [Vortrag, OpenCloud, Tech]
image: images/posts/opencloud-cs3-muenchen.svg
slug: opencloud-cs3-muenchen
---

> **Vortrag:** „Introduction to OpenCloud: Team, Key Features and Plans“, CS3 2025, München, 20. März 2025, 21 Minuten, Englisch. [Video auf CERN CDS](https://cds.cern.ch/record/2933632) · [Video auf videos.cern.ch](https://videos.cern.ch/record/3021392) · [Folien (PDF)](https://indico.cern.ch/event/1467643/contributions/6317021/attachments/3035372/5361189/2025-03-20%20Introduction%20to%20OpenCloud%20Team%20Key%20Features%20Future%20Plans%20-%20cs3.pdf) · [Programm](https://indico.cern.ch/event/1467643/contributions/6317021/)
{.vortrag}

Bevor es um Software ging, habe ich gefragt, wer der reichste fiktive Charakter ist. Es ist Smaug, der Drache aus dem Hobbit, geschätzt auf 62 Milliarden Dollar. Und doch ist er arm: Er hat nur ein Fünftel dessen, was der reichste reale Mensch besitzt. Für mich ist das ein Zeichen, dass wir auf Zentralisierung zusteuern, und jede Zentralisierung bedroht das freie Internet, wie wir es kennen. Offenheit und Dezentralisierung gehören zu seinen Grundpfeilern. Ausführlicher steht das im [Post zur SFSCON](/open-source-fehler/).

Deshalb spreche ich gern über OpenCloud als freie Software, frei wie in Freiheit, unter der Apache-2-Lizenz.

## Team und Mission

Die Heinlein-Gruppe hat OpenCloud gegründet, die Arbeit begann im Januar 2025. Zum Zeitpunkt des Vortrags, nach drei Monaten, waren bereits zwei Releases draußen, Version 1.1.0 war öffentlich. Wir haben mit rund 20 Leuten aus Entwicklung, Support, Produktmanagement und Vertrieb angefangen. Die Grundlage ist ausschließlich ein Fork des freien Codes von ownCloud Infinite Scale auf GitHub. Die Aufmerksamkeit hat mich überrascht: Nach meiner Zählung damals kamen in drei Monaten so viele GitHub-Sterne zusammen wie beim Upstream-Projekt in drei Jahren.

Im Kernteam saßen für die CS3-Community viele bekannte Gesichter. OpenCloud ist eine Firma mit Gewinnabsicht, kommerzielle Services und Support sollten bis Ende des ersten Quartals 2025 verfügbar sein. Gemacht ist OpenCloud für alle, die digitale Souveränität, Open-Source-Software, Skalierbarkeit und Datensicherheit brauchen.

## Eine Sache gut machen

Braucht es noch eine Dateicloud? Vor etwa sechs Jahren, beim Start des Projekts, haben wir ein Diagramm gezeichnet. Auf der x-Achse die Last: Nutzer, Datenmenge, Anfragen pro Sekunde. Auf der y-Achse die Gesamtkosten, mit Lizenzen und Personal. Mit der alten Architektur wuchs die Kurve irgendwann exponentiell. Unser Designziel war, daraus eine Gerade zu machen. Ich habe ausdrücklich gesagt: Da sind wir noch nicht, das ist das Ideal, auf das wir hinarbeiten.

Geholfen hat uns ein Grundsatz der UNIX-Philosophie von 1978: jedes Programm soll eine Sache gut machen, und für eine neue Aufgabe baut man lieber neu, statt alte Programme mit Features zu überladen. Wir haben uns daran orientiert. OpenCloud macht eine Sache sehr gut, und das ist Dateimanagement, keine eierlegende Wollmilchsau. Den Rest des Vortrags habe ich aus zwei Blickwinkeln erzählt: für Endnutzer und für Admins.

## Rollen und Passwortregeln

Für Endnutzer haben wir das Teilen stark vereinfacht. Rollen wie „Editor“ oder „Viewer“ bündeln Berechtigungen, damit niemand jede einzeln prüfen muss. Die Rollen lassen sich anpassen: Wer Collabora mit Secure View einbindet, kann eine eigene Rolle für sicheres Ansehen anlegen. Freigaben können nach einer bestimmten Zeit ablaufen, etwa nach 2 Wochen.

Pro Datei sind mehrere öffentliche Links möglich, mit Passwort und Ablaufdatum. Gilt eine Passwortrichtlinie, etwa mindestens 12 Zeichen, erzeugt der eingebaute Generator genau passende Passwörter. Eine Liste verbotener Passwörter wie „Password123!“ ist konfigurierbar. Das will sehen, wer einen Anruf vom BSI bekommt.

## Ein Link für alle

Bisher gab es zwei Arten von Links. Öffentliche Links brauchen keine Anmeldung, aber man bekommt nur die Rechte des Links, weiß nicht, wo die Datei im Baum liegt, und braucht ein Lesezeichen oder die alte Mail. Private Links verlangen eine Anmeldung, bringen dafür die Rechte des eigenen Kontos und zeigen den Ort im Baum.

In OpenCloud ist die Anmeldung bei öffentlichen Links optional. Wer sich anmeldet, bekommt alles, was sonst nur der private Link bot: die Rechte des Kontos, den Ort im Dateibaum, alle Aktionen. Ein Link funktioniert damit für interne und externe Nutzer. Private Links gibt es weiterhin.

## Live-Updates, Suche, Collabora

Die Weboberfläche nutzt Server-Sent Events. Benennt eine Nutzerin eine Datei um, sieht der andere das sofort, ohne den Browser neu zu laden, und das gilt auch für Uploads, Verschieben und Löschen. Dazu kommen gewohnte Bedienelemente vom Desktop: Drag-and-drop, Tastenkürzel, Rechtsklick.

Wer per Docker Compose installiert, bekommt die erweiterte Suche gleich mit. Apache Tika extrahiert die Inhalte, als Abfragesprache dient KQL, auch für eigene Clients. Die Suche liefert schon beim Tippen Treffer mit Vorschau, durchsucht den Volltext und hebt Fundstellen hervor, auch in gescannten Dokumenten und Bildern. Wer den Dateinamen vergessen hat, filtert nach Dokumenttyp, Änderungsdatum, Ort oder Tags.

Collabora ist über unseren Collaboration Service angebunden, der WOPI spricht. Diesen Dienst haben wir neu geschrieben.

## Spaces statt Spaghetti-Shares

Alan teilt den Ordner „Project“ mit Mary. Dann verlässt Alan die Organisation, seine Dateien werden gelöscht, und Mary hat keinen Zugriff mehr. Im besten Fall entsteht ein Support-Ticket für die Übertragung des Besitzes, im schlimmsten Datenverlust. Dazu zehrt das Projekt an Alans persönlicher Quota. Macht man das mit mehreren Leuten, entstehen Spaghetti-Shares, und in „Shared with me“ und „Shared with others“ herrscht Chaos.

In Spaces liegen gemeinsame Projektdateien nicht mehr im persönlichen Ordner, sondern an einem Ort, der der Organisation gehört. Ein Space kann mehrere Verwalter haben. Geht Alan, sind die nächsten schon da, und nichts bleibt verwaist. Und jeder Space hat eine eigene Quota, statt wie früher das Kontingent eines einzelnen Nutzers zu belasten.

## Metadaten auf dem Storage

Für Admins habe ich die Zuverlässigkeit mit dem Bild meiner Katze erklärt. Lädt man „My-cat.jpg“ in eine klassische Dateicloud hoch, werden Metadaten und Datei getrennt: die Metadaten in eine schnelle Datenbank, die Datei auf günstigen Storage. Das ist naheliegend. Laufen Datenbank und Storage aber auseinander, gibt es Inkonsistenzen und im schlimmsten Fall Datenverlust, ein klassisches Split-Brain-Problem mit zwei Single Points of Failure.

OpenCloud speichert die Metadaten direkt auf dem Storage statt in einer relationalen Datenbank. Das System wird sehr robust, es braucht keinen Datenbankexperten, skaliert mit dem Storage ohne zusätzliche Datenbank-Cluster wie Galera, und es gibt eine einzige Quelle der Wahrheit.

## Production alle 6 Monate, Rolling alle 3 Wochen

Es gibt zwei Release-Typen. Das Production Release erscheint alle 6 Monate, hat die volle Qualitätssicherung durchlaufen, wird kommerziell unterstützt und hat optional LTS: Wir portieren Sicherheits- und Stabilitätskorrekturen bis zu 2 Jahre zurück. Das Rolling Release erscheint alle 3 Wochen mit den neuesten Funktionen. Es ist „nur“ automatisch getestet, laut meinem Kollegen Michael damals mit einer Testabdeckung um die 90 Prozent, aber ohne kommerziellen Support. Wer zu Hause den neuesten Stand will, nimmt Rolling.

## Support, Services, Migration

Kommerziell bieten wir Support per Mail und Telefon und LTS über 2 Jahre. Dazu kommen Services: Branding, frühe Sicherheitshinweise vor dem Patch, Kubernetes-Charts, Integration in Storage-Cluster mit CephFS und GPFS (IBM Spectrum Scale) und Migration. Weil so viele danach gefragt hatten, gab es dazu eine eigene Folie: Migrationen machen wir mit dem Spezialisten audriga, in 8 Schritten, aus SharePoint, Dropbox, OneDrive, Google Drive, ownCloud oder Nextcloud. audriga hat dafür automatisierte Werkzeuge, große Migrationen brauchen trotzdem Handarbeit.

## Einstieg und Pläne

Am schnellsten geht es mit demo.opencloud.eu, die Zugangsdaten stehen auf der Anmeldeseite. Selbst ausprobieren lässt es sich mit einem curl-Befehl auf Bare Metal oder drei Befehlen für Docker Compose. Die Doku liegt unter docs.opencloud.eu, der Chat unter #opencloud:matrix.org, und die öffentliche Roadmap unter opencloud.eu/roadmap.

## Aus der Fragerunde

Werden die Dateien auf einem POSIX-Dateisystem eins zu eins abgebildet, sodass man sie auch sieht, wenn man den Storage anders einhängt? Ja, mit dem neuen POSIX-Treiber, den ein Kollege am Vortag vorgestellt hatte.

Ein Zuhörer aus der Storage-Welt merkte an, dass verteilte Dateisysteme Journale oder Changelogs haben, die Änderungen schnell liefern, auch bei Milliarden Dateien. Unsere Antwort: Die Architektur ist darauf vorbereitet, solche Funktionen des Dateisystems zu nutzen, für CephFS tun wir das bereits.

Diesen Vortrag habe ich auch gehalten: auf den [Grazer Linuxtagen](/opencloud-linuxtage-graz/) und auf der [SLAC in Berlin](/opencloud-slac-berlin/), beide Male mit Klaas Freitag, beim [Open Source Day der IHK Nürnberg](/opencloud-ihk-nuernberg/) und auf der [Open Source Experience in Paris](/opencloud-osxp-paris/).

## Quellen

- [Introduction to OpenCloud: Team, Key Features and Plans](https://indico.cern.ch/event/1467643/contributions/6317021/), CS3 2025, Indico
- [Aufzeichnung des Vortrags](https://videos.cern.ch/record/3021392), CERN
- [UNIX Time-Sharing System: Foreword](https://archive.org/details/bstj57-6-1899), M. D. McIlroy, E. N. Pinson, B. A. Tague, Bell System Technical Journal
- [OpenCloud Roadmap](https://opencloud.eu/roadmap), OpenCloud
- [OpenCloud Demo](https://demo.opencloud.eu), OpenCloud
