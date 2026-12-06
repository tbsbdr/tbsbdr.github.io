---
date: 2025-04-26
title: "Exzellentes Filemanagement mit OpenCloud: File Observer und Web-Extensions"
kicker: "Vortrag · Grazer Linuxtage 2025"
description: "Auf den Grazer Linuxtagen 2025 habe ich OpenCloud zusammen mit Klaas Freitag vorgestellt. Unser Ziel: Betriebskosten, die mit der Last linear wachsen statt exponentiell. Dafür ersetzen Spaces die persönlichen Freigaben, und die Metadaten liegen im Storage statt in einer Datenbank. Klaas zeigte, was daraus folgt: einen File Observer, Backups per Kopie und Erweiterungen bis zum Nintendo-Emulator. Der Vortrag zum Nachlesen."
teaser: "Spaces gegen Spaghetti-Shares, Metadaten ohne Datenbank, ein File Observer und Nintendo als Extension: OpenCloud mit Klaas Freitag in Graz."
themen: [Vortrag, OpenCloud, Tech]
image: images/posts/opencloud-linuxtage-graz.svg
slug: opencloud-linuxtage-graz
---

> **Vortrag:** „OpenCloud - Exzellentes Filemanagement“, Grazer Linuxtage 2025, Graz, 26. April 2025, 45 Minuten, Deutsch, mit Klaas Freitag. [Video auf media.ccc.de](https://media.ccc.de/v/glt25-587-opencloud-exzellentes-filemanagement) · [Video auf YouTube](https://www.youtube.com/watch?v=LkvPg5INfq0) · [Programm](https://pretalx.linuxtage.at/glt25/talk/AHB7VK/)
{.vortrag}

Im Januar 2025 hat die Heinlein-Gruppe, bekannt durch mailbox.org und OpenTalk, die OpenCloud GmbH gegründet. Wir sind eine Firma mit Gewinnabsicht, aber die Software ist zu 100 Prozent frei, und Geld verdienen wir mit Support und Services. OpenCloud ist für alle, die ihre Daten selbstbestimmt hosten wollen, und es soll auf beiden Seiten einfach sein: für die Admins beim Betrieb und für die Nutzer im Alltag. Den Einstieg über Smaug, den reichsten fiktiven Charakter, und die Frage, warum Zentralisierung das freie Internet bedroht, habe ich im [Post zur SFSCON](/open-source-fehler/) aufgeschrieben.

## Zwei Linien seit 2010

In der Welt der Dateiclouds gibt es zwei große Linien. Die eine ist PHP und monolithisch: ownCloud seit 2010, Nextcloud als Fork seit 2016. Die andere ist in Go geschrieben und modular aufgebaut: Infinite Scale seit 2019, und seit Anfang 2025 unser Fork OpenCloud. Das wichtigste Merkmal der neuen Architektur: keine Datenbank und eine einzige Quelle der Wahrheit.

## Betriebskosten unter Last

Braucht es wirklich noch eine Dateicloud? Wir sagen ja, und der Grund ist ein Diagramm, das wir uns 2019 aufgemalt haben. Auf der x-Achse steht die Last: Nutzer, Anfragen pro Sekunde, Dateigrößen. Die y-Achse zeigt die Betriebskosten, also Lizenzen, Energie und Personal, etwa wenn man einen Datenbankspezialisten braucht. Mit der PHP-Architektur stiegen die Kosten bei wachsender Last exponentiell. Unser Ziel ist eine Gerade.

Der Weg dahin heißt „Simple Scales, Complex Fails“: radikal vereinfachen, für Nutzerinnen und für Admins.

## Rollen, Links und Passwortregeln

In der PHP-Welt setzt man beim Teilen einzelne Rechte: lesen, schreiben, herunterladen. In OpenCloud sind diese Rechte zu Rollen gebündelt, und die lassen sich anpassen. Ein Verein kann sich etwa eine Rolle für den Vorstand und eine für Mitglieder bauen. Freigaben können ablaufen. Öffentliche Links funktionieren ohne Anmeldung, und ein eingebauter Generator erzeugt Passwörter dafür. Das ist besonders interessant, wenn das BSI einen Blick darauf wirft.

## Live-Updates, Suche, Web-Office

Am häufigsten hören wir, dass die Weboberfläche sehr schnell reagiert. Sie nutzt Server-Sent Events (SSE). Teilt Klaas eine Datei mit mir, taucht die Freigabe bei mir sofort auf, ohne Neuladen. Das haben wir an Schulen beobachtet: Die Lehrerin lädt ein Arbeitsblatt hoch, und früher meldeten sich danach die Kinder, die es noch nicht sahen.

Die Suche schlägt schon beim Tippen Treffer vor und durchsucht auch den Volltext: Wer „Rabbit“ eingibt, sieht das Wort in „Alice im Wunderland“ hervorgehoben. Wer den Dateinamen vergessen hat, filtert nach Änderungsdatum oder Dokumenttyp.

Das Web-Office kommt von Collabora und ist mit Docker Compose gleich dabei. Mehrere Leute bearbeiten ein Dokument gleichzeitig und sehen die Cursor der anderen.

## Spaces mit eigener Quota

Das Problem klassischer Freigaben zeige ich mit Alan und Mary. Alan teilt eine Projektdatei mit Mary. Dann verlässt Alan die Organisation, seine Dateien gehen mit, und für Mary ist das Datenverlust. Bei den Admins geht ein Ticket auf. Teilt Alan mit vier Leuten vier Ordner, entstehen Spaghetti-Shares, und niemand blickt mehr durch.

Spaces lösen das. Dateien, die eigentlich der Organisation gehören, etwa die Protokolle der Vorstandssitzung im Verein, liegen in einem Space statt im persönlichen Bereich. Ein Space kann mehrere Verwalter haben, die Alan selbst einträgt, ohne die Admins anzurufen. Geht Alan, bleibt die Verantwortung geklärt. Und ein Space hat eine eigene Quota, die nicht das persönliche Kontingent aufbraucht.

## Metadaten im Storage

Für Admins haben wir gefragt, was in über 10 Jahren PHP-Dateiclouds die meisten Supportfälle verursacht hat. Die Antwort: die Datenbank. Beim Upload landet die Datei als Blob im Storage, die Metadaten wie Name, Pfad, Größe und Änderungsdatum in der Datenbank. Büro und Lager müssen immer zusammenpassen. Hat die Datenbank ein Problem, ist die Datei für die Nutzer weg.

OpenCloud schreibt die Metadaten mit in den Storage und braucht für die Persistenz keine Datenbank. Gegen Datenbanken haben wir nichts, wir wollen hier nur eine einzige Quelle der Wahrheit. Das System wird zuverlässiger, niemand muss eine Datenbank pflegen, und es wächst mit dem Storage: Wer mit 100 Leuten angefangen hat und plötzlich 1.000 hat, schiebt vereinfacht gesagt mehr Platten rein.

Was wir aus 14 Jahren Filecloud über Datenbank, Spaces und Teilen gelernt haben, steht ausführlicher im [Post zu unseren Filecloud-Learnings](/filecloud-learnings/).

## File Observer und Backup per Kopie

Was daraus folgt, zeigte Klaas. Der File Observer überwacht den Storage, über inotify oder vergleichbare Mechanismen. Legt jemand dort direkt eine Datei an, erscheint sie sofort im Browser. In PHP-Clouds geraten dabei Datenbank und Dateisystem auseinander, und man muss einen Scan anstoßen; periodisches Polling hat nie richtig funktioniert. Der File Observer läuft auf lokalen Dateisystemen wie XFS, ext4 oder Btrfs. Mit einem Partner hatten wir ihn in Ceph integriert, und mit GPFS lief zum Zeitpunkt des Vortrags ein Prototyp, der die Events über Kafka bekommt.

Damit wird ein Restore trivial: Datei zurückkopieren, fertig. Backups sind Kopien oder Snapshots, ohne die Datenbank anzuhalten oder zu dumpen. Netzlaufwerke, Fachanwendungen, die nur Dateien schreiben können, Automatisierung und Geräte liefern direkt in die Cloud. Klaas warnte allerdings: Das ist eine Funktion für Admins und ein spezielles Setup, nicht für jeden Nutzer.

## Web-Extensions bis zum Nintendo-Emulator

Dann die Web-Extensions, in zwei Arten. Ganze Apps bekommen die komplette Fläche, meist als Viewer oder Editor für einen Dateityp; denkbar wäre ein LaTeX-Editor, der sich beim Klick auf eine .tex-Datei öffnet. Kleine Erweiterungen fügen einen Menüeintrag oder ein Infofeld hinzu, etwa die Metadaten eines Bildes oder die Kerndaten einer Rechnung. Anmeldung, Farben und Formen bringt das System mit, man schreibt nur die eigentliche Funktion.

Klaas zeigte einen Emulator, der Nintendo-ROMs direkt in OpenCloud startet, dazu E-Book-Reader, Entpacken und einen DICOM-Viewer für Röntgen- und MR-Serien. Eine fehlerhafte oder bösartige Erweiterung kann anders als im PHP-Stack nicht den ganzen Server mitreißen, weil sie nicht im selben Adressraum läuft.

## Stand im April 2025

Die Go-Implementierung hat ihren ersten Commit 2019. Nach dem Debranding haben wir den Code veröffentlicht, dann das erste Rolling Release und kurz darauf das erste Production Release. In der Woche des Vortrags erschien der Desktop-Client, die iOS-App sollte kurz danach folgen, die Android-App später.

Nach jedem Sprint von 3 Wochen erscheint ein Rolling Release, automatisch getestet, frei für alle. Alle 6 Monate gibt es ein Production Release mit längerer Qualitätssicherung, für Kunden mit 2 Jahren Long Term Support. Klaas betonte: Production enthält keine zusätzlichen Funktionen, wir machen kein Open Core. Beiträge sind willkommen, von Doku bis Helm-Charts, und ein Contributor License Agreement gibt es nicht.

Zum Ausprobieren gibt es demo.opencloud.eu, die stündlich zurückgesetzt wird, einen Installationsbefehl per curl und Docker Compose.

## Aus der Fragerunde

Wie funktioniert die Volltextsuche? Apache Tika indiziert die Dokumente, PDFs sehr detailliert, Bilder per OCR. Was wie stark indiziert wird, ist einstellbar, auf einem Raspberry Pi lässt sich die Volltextindizierung ganz abschalten.

Klappt ein Cluster mit mehreren Rechnern, Storages und Anmeldesystemen? Ja, gerade dafür ist die Architektur aus Go-Microservices ohne Datenbank gebaut. Am anderen Ende läuft OpenCloud als einzelnes Binary auf einem Raspberry Pi 4 mit 2 oder 4 GB, auch mit 20 Nutzern.

Jemand mit Kamerasystemen und Terabytes an Daten wollte wissen, ob er die Platte einfach in eine andere Maschine stecken kann. Klaas: im Prinzip ja, weil Konfiguration, Metadaten und Nutzdaten unter einem Wurzelverzeichnis liegen; etwas Scripting braucht es.

Und die Benutzerverwaltung? OpenCloud setzt auf OpenID Connect und einen externen Identity Provider wie Keycloak, am besten mit LDAP dahinter, schreibbar oder nur lesbar, auch mit mehreren LDAP-Servern.

Diesen Vortrag habe ich auch gehalten: auf der [CS3 in München](/opencloud-cs3-muenchen/), auf der [SLAC in Berlin](/opencloud-slac-berlin/) mit Klaas, beim [Open Source Day der IHK Nürnberg](/opencloud-ihk-nuernberg/) und auf der [Open Source Experience in Paris](/opencloud-osxp-paris/).

## Quellen

- [OpenCloud - Exzellentes Filemanagement](https://pretalx.linuxtage.at/glt25/talk/AHB7VK/), Grazer Linuxtage
- [Aufzeichnung des Vortrags](https://media.ccc.de/v/glt25-587-opencloud-exzellentes-filemanagement), media.ccc.de
- [OpenCloud Demo](https://demo.opencloud.eu), OpenCloud
