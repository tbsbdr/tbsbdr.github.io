---
date: 2025-06-03
title: "PHP gegen Go, Spaces, Erweiterungen: OpenCloud in 90 Minuten"
kicker: "Vortrag · SLAC 2025"
description: "Auf der SLAC 2025 in Berlin hatten Klaas Freitag und ich 90 Minuten für OpenCloud. Es ging darum, für wen OpenCloud ist, welches Problem es löst und warum es ohne Datenbank auskommt, dazu Erweiterungen aus der Community vom DICOM-Viewer bis zum NES-Emulator. Der Vortrag zum Nachlesen."
teaser: "90 Minuten OpenCloud mit Klaas Freitag: PHP gegen Go Punkt für Punkt, Spaces statt Spaghetti-Shares, Metadaten ohne Datenbank und Erweiterungen aus der Community."
themen: [Vortrag, OpenCloud, Tech]
image: images/posts/opencloud-slac-berlin.svg
slug: opencloud-slac-berlin
---

> **Vortrag:** „OpenCloud: Exzellentes File-Management“, SLAC 2025, Berlin, 3. Juni 2025, Vortrag mit Workshop, 90 Minuten, Deutsch, mit Klaas Freitag. [Folien (PDF)](https://www.heinlein-support.de/sites/default/files/media/documents/2025-06/SLAC%202025_OpenCloud_Exzellentes_File-Management_Tobias_Baader_Klaas_Freitag.pdf) · [Programm](https://www.heinlein-support.de/slac/2025/vortrag/opencloud-exzellentes-file-management)
{.vortrag}

Drei Fragen stehen hier im Mittelpunkt: Für wen ist OpenCloud, welches Problem löst es, und was ist sein technisches Fundament? Eine Aufzeichnung gibt es nicht, der Text folgt den Folien.

Smaug, der reichste fiktive Charakter, kommt auf 62 Milliarden Dollar, der reichste reale Mensch auf 320 Milliarden. Die Zentralisierung der echten Welt übertrifft jede Fiktion, und jede Form davon bedroht das freie Internet, mit Dezentralisierung, offenen Formaten, Netzneutralität und geteiltem Wissen. Mehr dazu im [Post zur SFSCON](/open-source-fehler/). OpenCloud ist für uns ein Baustein dieses freien Internets: 100 Prozent freie Software unter Apache 2 und AGPLv3, getragen von einer Firma mit Gewinnabsicht, die mit Support und Services Geld verdient. Alles ist politisch, auch das Forken eines Softwareprojekts.

## Wer hinter OpenCloud steht

Die Heinlein-Gruppe hat OpenCloud im Januar 2025 gegründet, mit gut 20 Leuten aus Entwicklung, Support, Produktmanagement und Vertrieb. Die Grundlage ist ausschließlich ein Fork des freien Codes von ownCloud Infinite Scale. Das Team besteht aus langjährigen ownCloud-Entwicklern, einem erfahrenen Support-Team, früheren Solution Architects von ownCloud und erfahrenen Produktmanagern.

OpenCloud ist für alle, die mit guter Software digital selbstbestimmt sein wollen: komfortabel für Nutzer und Admins, schnell, in Go geschrieben, skalierbar, cloud-native und secure by design, frei, mit Service und Support über die OpenCloud GmbH und Partner.

## PHP gegen Go, Punkt für Punkt

Die Dateiclouds kommen aus zwei Linien. Die eine ist PHP und monolithisch: ownCloud seit 2010, Nextcloud seit 2016. Die andere ist Go und modular: Infinite Scale seit 2019, OpenCloud seit 2025. Aus dem Jahr 2022 stammt ein Großprojekt mit 2 Millionen Nutzern.

Was die neue Architektur unterscheidet:

- Zugriffskontrolle: Rollen statt Einzelrechte.
- Sicherheit: mehrere Prozesse statt eines gemeinsamen.
- Stabilität: Microservices statt Monolith.
- Performance: kompiliertes Go statt interpretiertem PHP.
- Einfachheit: keine Datenbank statt relationaler Datenbanken.
- Ausfallsicherheit: eine Quelle der Wahrheit statt Split-Brain.

{{< diagramm src="/images/posts/opencloud-slac-berlin/folie-1-architektur.svg" alt="Merkmale der neuen Architektur bei OpenCloud. Vergleich PHP und monolithisch / Neu: Go und modular: Zugriffskontrolle: Einzelrechte / Rollen; Sicherheit: Gemeinsamer Prozess / Multi-Prozess-Architektur; Stabilität: Monolithisch / Microservices; Performance: Interpretierte Sprache, z. B. PHP / Kompilierte Sprache: Go; KISS: Relationale Datenbanken / Keine Datenbank; Ausfallsicherheit: Split-Brain / Eine Quelle der Wahrheit." >}}Folie aus dem Vortrag: PHP und monolithisch gegen Go und modular{{< /diagramm >}}

## Simple Scales, Complex Fails

Noch eine Dateicloud? Ja, weil die Betriebskosten der alten Architektur mit der Last nicht linear wachsen, sondern immer steiler. Wie wird aus der Kurve eine Gerade? Mit „Simple Scales, Complex Fails“: Das Designziel von OpenCloud ist, den souveränen Betrieb so einfach wie möglich zu machen. Für Nutzer soll es einfach funktionieren, für Admins einfach zu betreiben sein.

{{< diagramm src="/images/posts/opencloud-slac-berlin/folie-2-betriebskosten.svg" alt="Noch eine Dateicloud? Ja! Weil … Diagramm: Gesamtbetriebskosten über der Last. Bei der alten Architektur steigen die Kosten mit der Last immer steiler, bei OpenCloud fast gerade. Architekturprinzip: Wie wird aus der Kurve eine Gerade?" >}}Folie aus dem Vortrag: Betriebskosten über der Last, alte Architektur gegen OpenCloud{{< /diagramm >}}

## Rollen, Links, Suche, Web-Office

Für Nutzer bündeln Rollen wie „Editor“ und „Viewer“ die Rechte, und jede Organisation kann sie anpassen. Freigaben laufen auf Wunsch ab, etwa nach 2 Wochen. Pro Datei gibt es mehrere öffentliche Links mit Passwort und Ablaufdatum, die Passwortregeln sind konfigurierbar, ein Generator hält sich daran, und eine Liste verbotener Passwörter sperrt Kandidaten wie „Password123!“.

Die Oberfläche aktualisiert sich per Server-Sent Events von selbst, wenn andere umbenennen, hochladen, verschieben oder löschen. Die Suche liefert Treffer beim Tippen, durchsucht Volltext und Metadaten, auch gescannte Dokumente und Bilder, mit Apache Tika und der Abfragesprache KQL. Wer den Namen vergessen hat, filtert nach Dokumenttyp, Änderungsdatum, Ort oder Tags. Im Browser bearbeiten mehrere Leute gemeinsam Texte, Präsentationen, Tabellen und Zeichnungen mit Collabora, angebunden über WOPI.

## Spaces gegen Spaghetti-Shares

Alan teilt den Ordner „Project“ mit Mary und verlässt dann die Organisation. Seine Dateien werden gelöscht, Mary kommt nicht mehr an das Projekt. Das kann Datenverlust bedeuten, das Projekt zehrt an Alans persönlicher Quota, und die Übertragung des Besitzes wird zum Support-Ticket. Mit mehr Leuten entstehen Spaghetti-Shares und Chaos in „Shared with me“.

{{< diagramm src="/images/posts/opencloud-slac-berlin/folie-3-klassische-freigaben.svg" alt="Das Problem klassischer Freigaben. Alan teilt den Ordner „Project“ mit Mary. Alan verlässt die Organisation, seine Dateien werden gelöscht. Mary kommt nicht mehr an das Projekt. Kann zu Datenverlust führen; Quota: Das Projekt zehrt an der persönlichen Quota; Erzeugt Support-Tickets, um den Besitz zu übertragen (occ files:transfer-ownership); Spaghetti-Shares: Chaos in „Mit mir geteilt“ und „Mit anderen geteilt“." >}}Folie aus dem Vortrag: das Problem klassischer Freigaben{{< /diagramm >}}

Spaces gehören der Organisation, können von mehreren Leuten verwaltet werden und haben eine eigene Quota.

{{< diagramm src="/images/posts/opencloud-slac-berlin/folie-4-spaces.svg" alt="Dateiverwaltung, richtig gemacht: Spaces. 1. Spaces gehören der Organisation. 2. Ein Space kann von mehreren Leuten verwaltet werden. 3. Spaces haben eine eigene Quota. Skizze: persönliche Ordner durchgestrichen, daneben Spaces mit vier Projektordnern, jeder mit einer oder mehreren Personen, Kronen markieren die Verwalter." >}}Folie aus dem Vortrag: Spaces statt persönlicher Ordner{{< /diagramm >}}

## Metadaten auf dem Storage

Aus 10 Jahren Erfahrung mit PHP-Dateiclouds wussten wir, welche Komponente die meisten Supportfälle verursacht: Dateispeicher mit Datenbank. Beim Upload werden die Metadaten in der Datenbank und der Datei-Blob im Storage getrennt abgelegt. Beides muss immer übereinstimmen, sonst droht Datenverlust, das Split-Brain-Problem.

{{< diagramm src="/images/posts/opencloud-slac-berlin/folie-5-split-brain.svg" alt="Unzuverlässig: File-Storage mit Datenbanken. Problem: Getrennte Speicherung: Beim Upload werden Metadaten und der File-Blob getrennt gespeichert. Metadaten → Datenbank, Blob → Storage. Split-Brain-Problem: Datenbank und Storage müssen immer konsistent sein, da sonst Datenverlust droht! Datei-Metadaten: Dateiname Mountains.jpg, Pfad /photos/, Geteilt mit Alan, Mary, mtime 179430, Größe 30424. Skizze: Datenbank und Storage, dazwischen ein Fragezeichen." >}}Folie aus dem Vortrag: Metadaten und Datei getrennt, das Split-Brain-Problem{{< /diagramm >}}

Unsere Lösung: Die Metadaten liegen auf dem Storage. Das System gewinnt massiv an Zuverlässigkeit, niemand braucht mehr Datenbankwissen, es skaliert mit dem Storage, und es gibt eine Quelle der Wahrheit.

{{< diagramm src="/images/posts/opencloud-slac-berlin/folie-6-metadaten-storage.svg" alt="Lösung: Metadaten auf dem Storage speichern. System gewinnt massiv an Zuverlässigkeit; Kein Datenbankwissen mehr notwendig; System skaliert mit dem Storage; Eine Quelle der Wahrheit. Skizze: Kisten im Lager, an jede ist ein Zettel mit den Metadaten geheftet." >}}Folie aus dem Vortrag: die Metadaten liegen auf dem Storage{{< /diagramm >}}

## File Observer und Erweiterungen

Der File Observer stellt die Nutzdaten als normalen Dateibaum dar und überwacht ihn per Dateisystem-Benachrichtigungen auf Änderungen. Das ist viel effizienter als Polling und für Nutzer sehr schnell. Daraus folgen Anwendungen: Migration, Backup und Snapshots auf Dateiebene, Netzlaufwerk, Fachanwendungen, Automatisierung und der Zugriff von Scannern, Mikroskopen oder Kopierern.

Web-Extensions gibt es als komplette Apps oder als Erweiterungen der Oberfläche. Aus der Community kamen bis dahin unter anderem Entpacken von Archiven, ein E-Book-Reader, eine Vorschau für Röntgenbilder (DICOM), die Einbindung von draw.io für Diagramme, ein Viewer für 3D-Modelle, ein GPX-Viewer für Koordinaten auf einer Karte und eine Chromecast-Anbindung. Dazu zwei Spaßprojekte: ein Ladebalken als Nyan Cat und Arcade, mit dem man NES-Spiele in OpenCloud spielt.

## Verfügbar seit 2025

Ist OpenCloud schon eine Alternative? Die Entwicklung begann 2019, OpenCloud startete am 1. Januar 2025. Der Stand im Juni 2025: Quellcode öffentlich, Release 2.0, Desktop-Client und iOS-App verfügbar, die Android-App für den Sommer 2025 angekündigt.

Es gibt zwei Release-Typen. Das Production Release kommt alle 6 Monate, mit allen Funktionen der vorherigen Rolling Releases, voller Qualitätssicherung, kommerziellem Support und LTS. Das Rolling Release kommt alle 3 Wochen, mit den neuesten Funktionen, automatisch getestet, ohne kommerziellen Support. Kommerziell bieten wir Support per Mail und Telefon, 2 Jahre LTS, Branding, frühe Sicherheitshinweise, Kubernetes-Charts, Integration in Storage-Cluster mit CephFS und GPFS und Migration. Beiträge sind willkommen.

Zum Ausprobieren gibt es demo.opencloud.eu, einen curl-Befehl für Bare Metal und Docker Compose, außerdem Doku, Helm-Charts und den Chat unter #opencloud:matrix.org.

Diesen Vortrag habe ich auch gehalten: auf der [CS3 in München](/opencloud-cs3-muenchen/), auf den [Grazer Linuxtagen](/opencloud-linuxtage-graz/) mit Klaas, beim [Open Source Day der IHK Nürnberg](/opencloud-ihk-nuernberg/) und auf der [Open Source Experience in Paris](/opencloud-osxp-paris/).

## Quellen

- [OpenCloud: Exzellentes File-Management](https://www.heinlein-support.de/slac/2025/vortrag/opencloud-exzellentes-file-management), SLAC 2025, Heinlein Support
- [Folien des Vortrags (PDF)](https://www.heinlein-support.de/sites/default/files/media/documents/2025-06/SLAC%202025_OpenCloud_Exzellentes_File-Management_Tobias_Baader_Klaas_Freitag.pdf), Heinlein Support
- [OpenCloud Demo](https://demo.opencloud.eu), OpenCloud
