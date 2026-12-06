---
date: 2025-04-26
title: "Exzellentes Filemanagement mit OpenCloud: File Observer und Web-Extensions"
kicker: "Vortrag · Grazer Linuxtage 2025"
description: "Auf den Grazer Linuxtagen 2025 habe ich OpenCloud zusammen mit Klaas Freitag vorgestellt. Unser Ziel: Betriebskosten, die mit der Last linear wachsen statt exponentiell. Dafür ersetzen Spaces die persönlichen Freigaben, und die Metadaten liegen im Storage statt in einer Datenbank. Daraus folgen ein File Observer, Backups per Kopie und Erweiterungen bis zum Nintendo-Emulator. Der Vortrag zum Nachlesen."
teaser: "Spaces gegen Spaghetti-Shares, Metadaten ohne Datenbank, ein File Observer und Nintendo als Extension: OpenCloud mit Klaas Freitag in Graz."
themen: [Vortrag, OpenCloud, Tech]
image: images/posts/opencloud-linuxtage-graz/opencloud-linuxtage-graz-titel.jpg
slug: opencloud-linuxtage-graz
---

> **Vortrag:** „OpenCloud - Exzellentes Filemanagement“, Grazer Linuxtage 2025, Graz, 26. April 2025, 45 Minuten, Deutsch, mit Klaas Freitag. [Video auf media.ccc.de](https://media.ccc.de/v/glt25-587-opencloud-exzellentes-filemanagement) · [Video auf YouTube](https://www.youtube.com/watch?v=LkvPg5INfq0) · [Programm](https://pretalx.linuxtage.at/glt25/talk/AHB7VK/)
{.vortrag}

Im Januar 2025 hat die Heinlein-Gruppe, bekannt durch mailbox.org und OpenTalk, die OpenCloud GmbH gegründet. Wir sind eine Firma mit Gewinnabsicht, aber die Software ist zu 100 Prozent frei, und Geld verdienen wir mit Support und Services. OpenCloud ist für alle, die ihre Daten selbstbestimmt hosten wollen, und es soll auf beiden Seiten einfach sein: für die Admins beim Betrieb und für die Nutzer im Alltag. Warum Zentralisierung das freie Internet bedroht und was Smaug, der reichste fiktive Charakter, damit zu tun hat, steht im [Post zur SFSCON](/open-source-fehler/).

{{< figure src="/images/posts/opencloud-linuxtage-graz/video-1-buehne.jpg" width="800" alt="Tobias Baader und Klaas Freitag auf der Bühne der Grazer Linuxtage 2025 vor einer grünen Tafel, Klaas spricht ins Mikrofon, Tobias steht neben dem Pult." caption="Mit Klaas Freitag auf den Grazer Linuxtagen 2025 (Screenshot aus der Aufzeichnung, media.ccc.de, CC BY 4.0)" >}}

## Zwei Linien seit 2010

In der Welt der Dateiclouds gibt es zwei große Linien. Die eine ist PHP und monolithisch: ownCloud seit 2010, Nextcloud als Fork seit 2016. Die andere ist in Go geschrieben und modular aufgebaut: Infinite Scale seit 2019, und seit Anfang 2025 unser Fork OpenCloud. Das wichtigste Merkmal der neuen Architektur: keine Datenbank und eine einzige Quelle der Wahrheit.

{{< diagramm src="/images/posts/opencloud-linuxtage-graz/folie-1-codebase.svg" alt="Folie: Einordnung der OpenCloud Codebase, ein Zeitstrahl. Unten die Linie PHP und monolithisch: ownCloud 2011, davon zweigt Nextcloud 2016 ab. Oben die Linie Go und modular: Infinite Scale 2019, mit Sternchen für den großen Rollout mit 2 Mio. Nutzern 2022, davon zweigt OpenCloud 2025 ab." >}}Folie aus dem Vortrag: Zwei Linien, PHP und monolithisch gegen Go und modular{{< /diagramm >}}

## Betriebskosten unter Last

Braucht es wirklich noch eine Dateicloud? Wir sagen ja, und der Grund ist ein Diagramm, das wir uns 2019 aufgemalt haben. Auf der x-Achse steht die Last: Nutzer, Anfragen pro Sekunde, Dateigrößen. Die y-Achse zeigt die Betriebskosten, also Lizenzen, Energie und Personal, etwa wenn man einen Datenbankspezialisten braucht. Mit der PHP-Architektur stiegen die Kosten bei wachsender Last exponentiell. Unser Ziel ist eine Gerade.

Der Weg dahin heißt „Simple Scales, Complex Fails“: radikal vereinfachen, für Nutzerinnen und für Admins.

{{< diagramm src="/images/posts/opencloud-linuxtage-graz/folie-2-merkmale.svg" alt="Folie: Merkmale der neuen Architektur bei OpenCloud, eine Tabelle, links alt (PHP und monolithisch), rechts neu (Go und modular). Zugriffskontrolle: Einzelrechte gegen Rollen. Sicherheit: 2-Tier- gegen 3-Tier-Architektur. Stabilität: monolithisch gegen Microservices. Performance: interpretierte Sprache, z. B. PHP, gegen kompilierte Sprache Go. Skalierbarkeit: relationale Datenbanken gegen keine Datenbank. Ausfallsicherheit: Split-Brain gegen eine Quelle der Wahrheit." >}}Folie aus dem Vortrag: Alt gegen neu, Merkmal für Merkmal{{< /diagramm >}}

## Rollen, Links und Passwortregeln

In der PHP-Welt setzt man beim Teilen einzelne Rechte: lesen, schreiben, herunterladen. In OpenCloud sind diese Rechte zu Rollen gebündelt, und die lassen sich anpassen. Ein Verein kann sich etwa eine Rolle für den Vorstand und eine für Mitglieder bauen. Freigaben können ablaufen. Öffentliche Links funktionieren ohne Anmeldung, und ein eingebauter Generator erzeugt Passwörter dafür. Das ist besonders interessant, wenn das BSI einen Blick darauf wirft.

## Live-Updates, Suche, Web-Office

Am häufigsten hören wir, dass die Weboberfläche sehr schnell reagiert. Sie nutzt Server-Sent Events (SSE). Teilt Klaas eine Datei mit mir, taucht die Freigabe bei mir sofort auf, ohne Neuladen. Das haben wir an Schulen beobachtet: Die Lehrerin lädt ein Arbeitsblatt hoch, und früher meldeten sich danach die Kinder, die es noch nicht sahen.

Die Suche schlägt schon beim Tippen Treffer vor und durchsucht auch den Volltext: Wer „Rabbit“ eingibt, sieht das Wort in „Alice im Wunderland“ hervorgehoben. Wer den Dateinamen vergessen hat, filtert nach Änderungsdatum oder Dokumenttyp.

Das Web-Office kommt von Collabora und ist mit Docker Compose gleich dabei. Mehrere Leute bearbeiten ein Dokument gleichzeitig und sehen die Cursor der anderen.

## Spaces mit eigener Quota

Alan teilt eine Projektdatei mit Mary. Dann verlässt Alan die Organisation, seine Dateien gehen mit, und für Mary ist das Datenverlust. Bei den Admins geht ein Ticket auf. Teilt Alan mit vier Leuten vier Ordner, entstehen Spaghetti-Shares, und niemand blickt mehr durch.

Spaces lösen das. Dateien, die eigentlich der Organisation gehören, etwa die Protokolle der Vorstandssitzung im Verein, liegen in einem Space statt im persönlichen Bereich. Ein Space kann mehrere Verwalter haben, die Alan selbst einträgt, ohne die Admins anzurufen. Geht Alan, bleibt die Verantwortung geklärt. Und ein Space hat eine eigene Quota, die nicht das persönliche Kontingent aufbraucht.

## Metadaten im Storage

Die meisten Supportfälle in über 10 Jahren PHP-Dateiclouds hat die Datenbank verursacht. Beim Upload landet die Datei als Blob im Storage, die Metadaten wie Name, Pfad, Größe und Änderungsdatum in der Datenbank. Büro und Lager müssen immer zusammenpassen. Hat die Datenbank ein Problem, ist die Datei für die Nutzer weg.

{{< diagramm src="/images/posts/opencloud-linuxtage-graz/folie-3-datenbanken.svg" alt="Folie: Unzuverlässig, File-Storage mit Datenbanken. Problem: getrennte Speicherung. Beim Upload werden Metadaten und der File-Blob getrennt gespeichert: Metadaten in die Datenbank, der Blob in den Storage. Split-Brain-Problem: Datenbank und Storage müssen immer konsistent sein, da sonst Datenverlust droht! Daneben eine Skizze: ein kleines Büro (Office) neben einer großen Lagerhalle (Storage) voller Kisten." >}}Folie aus dem Vortrag: Büro und Lager müssen immer zusammenpassen{{< /diagramm >}}

OpenCloud schreibt die Metadaten mit in den Storage und braucht für die Persistenz keine Datenbank. Gegen Datenbanken haben wir nichts, wir wollen hier nur eine einzige Quelle der Wahrheit. Das System wird zuverlässiger, niemand muss eine Datenbank pflegen, und es wächst mit dem Storage: Wer mit 100 Leuten angefangen hat und plötzlich 1.000 hat, schiebt vereinfacht gesagt mehr Platten rein.

Was wir aus 14 Jahren Filecloud über Datenbank, Spaces und Teilen gelernt haben, steht ausführlicher im [Post zu unseren Filecloud-Learnings](/filecloud-learnings/).

## File Observer und Backup per Kopie

Daraus ergibt sich der File Observer. Er überwacht den Storage, über inotify oder vergleichbare Mechanismen. Legt jemand dort direkt eine Datei an, erscheint sie sofort im Browser. In PHP-Clouds geraten dabei Datenbank und Dateisystem auseinander, und man muss einen Scan anstoßen; periodisches Polling hat nie richtig funktioniert. Der File Observer läuft auf lokalen Dateisystemen wie XFS, ext4 oder Btrfs. Mit einem Partner hatten wir ihn in Ceph integriert, und mit GPFS lief im April 2025 ein Prototyp, der die Events über Kafka bekommt.

{{< diagramm src="/images/posts/opencloud-linuxtage-graz/folie-4-file-observer.svg" alt="Folie: File Observer, Überwachung des Dateisystems. OpenCloud überwacht das Dateisystem in Echtzeit auf Änderungen. Umsetzung via file system notifications. Sehr effizient, weil es event-basiert ist, im Gegensatz zu einem periodischen Polling, das regelmäßig das Dateisystem abfragen müsste. Daneben ein Verzeichnisbaum mit /dir1, file2, file1.txt, subdir/ mit file3.txt und /dir2 mit file3.txt, dazu eine Wolke mit Funkwellen." >}}Folie aus dem Vortrag: Der File Observer reagiert auf Events statt zu pollen{{< /diagramm >}}

Damit wird ein Restore trivial: Datei zurückkopieren, fertig. Backups sind Kopien oder Snapshots, ohne die Datenbank anzuhalten oder zu dumpen. Netzlaufwerke, Fachanwendungen, die nur Dateien schreiben können, Automatisierung und Geräte liefern direkt in die Cloud. Allerdings ist das eine Funktion für Admins und ein spezielles Setup, nichts für jeden Nutzer.

{{< diagramm src="/images/posts/opencloud-linuxtage-graz/folie-5-anwendungen.svg" alt="Folie: Beispiele für Anwendungen. File Native Backup / Snapshots, Netzlaufwerk, Apps / Fachanwendungen, Automatisierung, Device-Zugriff von Scannern, Mikroskopen, Kopierern etc. Daneben eine Skizze: ein Ordnerbaum, ein Pfeil zur Cloud mit einem Bildfenster und ein Pfeil zurück." >}}Folie aus dem Vortrag: Was direkt auf dem Storage möglich wird{{< /diagramm >}}

## Web-Extensions bis zum Nintendo-Emulator

Web-Extensions gibt es in zwei Arten. Ganze Apps bekommen die komplette Fläche, meist als Viewer oder Editor für einen Dateityp; denkbar wäre ein LaTeX-Editor, der sich beim Klick auf eine .tex-Datei öffnet. Kleine Erweiterungen fügen einen Menüeintrag oder ein Infofeld hinzu, etwa die Metadaten eines Bildes oder die Kerndaten einer Rechnung. Anmeldung, Farben und Formen bringt das System mit, man schreibt nur die eigentliche Funktion.

Beispiele sind ein Emulator, der Nintendo-ROMs direkt in OpenCloud startet, ein E-Book-Reader, Entpacken und ein DICOM-Viewer für Röntgen- und MR-Serien. Eine fehlerhafte oder bösartige Erweiterung kann anders als im PHP-Stack nicht den ganzen Server mitreißen, weil sie nicht im selben Adressraum läuft.

{{< diagramm src="/images/posts/opencloud-linuxtage-graz/folie-6-web-extensions.svg" alt="Folie: Web Extensions für den Browser aus der Community. Unzip-Funktion für Dateiarchive, Ebook-Reader, Röntgenbild-Vorschau (.dicom), Draw.io-Integration als freier Editor für Diagramme, 3D-Model-Viewer für 3D-Drucker, GPX-Viewer zur Anzeige von Koordinaten auf einer Karte. Dazu ChromeCast-Integration, um Videos oder Musik aus OpenCloud an einen Chromecast zu streamen, Nyan Cat Progress bar, ein Fun Project, das den Ladebalken als Nyan-Katze darstellt, und Arcade, ein Fun Project, um NES-Nintendo-Spiele in OpenCloud zu spielen." >}}Folie aus dem Vortrag: Web-Extensions aus der Community{{< /diagramm >}}

{{< figure src="/images/posts/opencloud-linuxtage-graz/video-2-nintendo.jpg" width="800" alt="OpenCloud im Browser: Die Arcade-Erweiterung spielt die Datei „Super Mario Bros. 3 (Europe).nes“ aus dem Ordner roms ab, zu sehen ist der Titelbildschirm des Spiels." caption="Ein NES-Spiel läuft direkt in OpenCloud (Screenshot aus der Aufzeichnung, media.ccc.de, CC BY 4.0)" >}}

## Stand im April 2025

Die Go-Implementierung hat ihren ersten Commit 2019. Nach dem Debranding haben wir den Code veröffentlicht, dann das erste Rolling Release und kurz darauf das erste Production Release. Ende April 2025 erschien der Desktop-Client, die iOS-App sollte kurz danach folgen, die Android-App später.

Nach jedem Sprint von 3 Wochen erscheint ein Rolling Release, automatisch getestet, frei für alle. Alle 6 Monate gibt es ein Production Release mit längerer Qualitätssicherung, für Kunden mit 2 Jahren Long Term Support. Production enthält keine zusätzlichen Funktionen, wir machen kein Open Core. Beiträge sind willkommen, von Doku bis Helm-Charts, und ein Contributor License Agreement gibt es nicht.

Zum Ausprobieren gibt es demo.opencloud.eu, die stündlich zurückgesetzt wird, einen Installationsbefehl per curl und Docker Compose.

## Häufige Fragen

Die Volltextsuche nutzt Apache Tika. Es indiziert PDFs sehr detailliert, Bilder per OCR. Was wie stark indiziert wird, ist einstellbar, auf einem Raspberry Pi lässt sich die Volltextindizierung ganz abschalten.

Ein Cluster mit mehreren Rechnern, Storages und Anmeldesystemen ist möglich, gerade dafür ist die Architektur aus Go-Microservices ohne Datenbank gebaut. Am anderen Ende läuft OpenCloud als einzelnes Binary auf einem Raspberry Pi 4 mit 2 oder 4 GB, auch mit 20 Nutzern.

Eine Platte mit Terabytes an Daten, etwa aus Kamerasystemen, lässt sich im Prinzip einfach in eine andere Maschine stecken. Konfiguration, Metadaten und Nutzdaten liegen unter einem Wurzelverzeichnis, etwas Scripting braucht es trotzdem.

Für die Benutzerverwaltung setzt OpenCloud auf OpenID Connect und einen externen Identity Provider wie Keycloak, am besten mit LDAP dahinter, schreibbar oder nur lesbar, auch mit mehreren LDAP-Servern.

Diesen Vortrag habe ich auch gehalten: auf der [CS3 in München](/opencloud-cs3-muenchen/), auf der [SLAC in Berlin](/opencloud-slac-berlin/) mit Klaas, beim [Open Source Day der IHK Nürnberg](/opencloud-ihk-nuernberg/) und auf der [Open Source Experience in Paris](/opencloud-osxp-paris/).

## Quellen

- [OpenCloud - Exzellentes Filemanagement](https://pretalx.linuxtage.at/glt25/talk/AHB7VK/), Grazer Linuxtage
- [Aufzeichnung des Vortrags](https://media.ccc.de/v/glt25-587-opencloud-exzellentes-filemanagement), media.ccc.de
- [OpenCloud Demo](https://demo.opencloud.eu), OpenCloud
