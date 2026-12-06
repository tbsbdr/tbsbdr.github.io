---
date: 2025-07-02
title: "Scanner, Fachanwendungen, Spaces: OpenCloud aus Unternehmenssicht"
kicker: "Vortrag · Nürnberg Digital Festival 2025"
description: "Beim Open Source Day der IHK Nürnberg hatte ich 20 Minuten, um OpenCloud einem Publikum aus Unternehmen und Verwaltung vorzustellen. Meine These: Der Weg vom Mieter zum Eigentümer der eigenen Daten ist einfacher, als Big Tech uns glauben macht, wenn man Komplexität reduziert. Dafür sorgen Spaces statt persönlicher Freigaben, Metadaten ohne Datenbank und ein File Observer, über den Scanner und Fachanwendungen direkt in die Cloud schreiben. Der Vortrag zum Nachlesen."
teaser: "Vom Mieter zum Eigentümer der eigenen Daten: OpenCloud in 20 Minuten für Unternehmen, mit Spaces, Metadaten ohne Datenbank und Scanner-Anbindung."
themen: [Vortrag, OpenCloud, Souveränität]
image: images/posts/opencloud-ihk-nuernberg.svg
slug: opencloud-ihk-nuernberg
---

> **Vortrag:** „OpenCloud: Exzellentes Dateimanagement – Ein Use Case aus Unternehmenssicht“, Nürnberg Digital Festival, Open Source Day der IHK Nürnberg für Mittelfranken, Nürnberg, 2. Juli 2025, 30 Minuten mit Fragerunde, Deutsch. [Programm](https://nuernberg.digital/de/events/2025/open-source-digitale-souveraenitaet-tag)
{.vortrag}

Drei Fragen stehen im Mittelpunkt: Was ist OpenCloud, was ist das Besondere daran, und wie kann man es ausprobieren? Eine Aufzeichnung gibt es nicht, dieser Text folgt den Folien.

Wer ist der reichste fiktive Charakter? Smaug aus dem Hobbit, geschätzt auf 62 Milliarden Dollar. Der reichste reale Mensch besitzt 320 Milliarden. Die Zentralisierung der echten Welt übertrifft die Fiktion, und jede Form davon bedroht das freie Internet mit seiner Dezentralisierung, seinen offenen Formaten und seinem geteilten Wissen. Ausführlicher steht das im [Post zur SFSCON](/open-source-fehler/). OpenCloud sehen wir als einen Baustein dieses freien Internets: 100 Prozent freie Software unter Apache 2 und AGPLv3, entwickelt von einer Firma mit Gewinnabsicht, die mit Support und Services Geld verdient. Beiträge aus der Community sind willkommen.

## Dateien teilen mit OpenCloud

OpenCloud ist eine Dateicloud mit vier Versprechen:

- Überall verfügbar: Zugriff auf die eigenen Dateien im Büro, unterwegs oder im Homeoffice.
- Echtzeit-Bearbeitung: Dokumente teilen und gemeinsam direkt im Browser bearbeiten.
- Eine Wahrheit: eine aktuelle Fassung ohne Dubletten oder Versionschaos.
- Schutz vor Verlust: Die Sicherung in der Cloud schützt vor dem Ausfall des eigenen Rechners.

{{< diagramm src="/images/posts/opencloud-ihk-nuernberg/folie-1-filesharing.svg" alt="Filesharing mit OpenCloud. Überall verfügbar: Zugriff auf deine Dateien, egal ob im Büro, von unterwegs oder im Homeoffice. Echtzeit-Bearbeitung: Dokumente einfach teilen und in Echtzeit direkt im Browser bearbeiten. Eine Wahrheit: Eine aktuelle Quelle der Wahrheit ohne Dubletten oder Versionschaos. Schutz vor Verlust: Sicherung in der Cloud schützt vor Verlust und Ausfällen deines Rechners." >}}Folie aus dem Vortrag: die vier Versprechen einer Dateicloud{{< /diagramm >}}

Gemacht ist OpenCloud für alle, die digital selbstbestimmt sein wollen: freie Software, Service und Support über die OpenCloud GmbH und Partner, einfach für Nutzer und Admins, schnell, in Go geschrieben, skalierbar, cloud-native und secure by design.

## Die Codebasis

Ganz neu ist der Code nicht. Die Dateiclouds kommen aus zwei Linien: PHP und monolithisch mit ownCloud seit 2010 und Nextcloud seit 2016, Go und modular mit Infinite Scale seit 2019 und OpenCloud seit 2025. Dazu gehört ein Großprojekt mit 2 Millionen Nutzern.

## Vom Mieter zum Eigentümer

Braucht es noch eine Dateicloud? Ja, weil die Betriebskosten der alten Architektur mit der Last nicht linear, sondern immer steiler wachsen. Wie wird aus der Kurve eine Gerade? Die Antwort: Komplexität reduzieren. Das Designziel von OpenCloud ist, den Eigenbetrieb einer Cloud so einfach wie möglich zu machen, nach dem Motto „Simple Scales, Complex Fails“. Der Weg vom Mieter zum Eigentümer ist einfacher, als es uns Big Tech glauben macht.

Einfachheit hat zwei Seiten: Für Nutzer heißt sie einfach zu bedienen, für Admins einfach zu betreiben.

{{< diagramm src="/images/posts/opencloud-ihk-nuernberg/folie-2-komplexitaet.svg" alt="Komplexität reduzieren! Das Designziel von OpenCloud ist es, euch den Cloud-Eigenbetrieb so einfach wie möglich zu machen, nach dem Motto „Simple Scales, Complex Fails“. Der Weg vom Mieter zum Eigentümer ist einfacher, als es uns Big Tech glauben macht. Der Schlüssel ist: Komplexität reduzieren! Zwei Perspektiven, ein Ziel: Einfachheit: Für Nutzer: „Einfach zu bedienen“; Für Admins: „Einfacher Betrieb“." >}}Folie aus dem Vortrag: Komplexität reduzieren, für Nutzer und Admins{{< /diagramm >}}

## Freigaben, Links und Suche

Rollen wie „Editor“ oder „Viewer“ bündeln die Rechte beim Teilen, und jede Organisation kann sie an ihre Bedürfnisse anpassen. Freigaben laufen auf Wunsch ab, etwa nach 2 Wochen. Pro Datei gibt es mehrere öffentliche Links mit Passwort und Ablaufdatum. Admins legen Passwortregeln fest, ein Generator erzeugt passende Passwörter, und eine konfigurierbare Liste sperrt Passwörter wie „Password123!“.

Die Weboberfläche aktualisiert sich per Server-Sent Events: Benennt jemand eine Datei um, lädt etwas hoch oder löscht es, sehen die anderen das sofort. Drag-and-drop, Tastenkürzel und Rechtsklick funktionieren wie am Desktop. Die Suche liefert Treffer schon beim Tippen, durchsucht Volltext und Metadaten, auch in gescannten Dokumenten und Bildern. Wer den Dateinamen nicht mehr weiß, filtert nach Dokumenttyp, Änderungsdatum, Ort oder Tags. Texte, Tabellen, Präsentationen und Zeichnungen bearbeitet man gemeinsam im Browser mit Collabora.

## Spaces für Projekte

Bei klassischen Freigaben teilt Alan den Ordner „Project“ mit Mary. Verlässt Alan die Organisation, werden seine Dateien gelöscht, und Mary kommt nicht mehr an das Projekt. Das kann Datenverlust bedeuten, belastet Alans persönliche Quota und erzeugt Support-Tickets, um den Besitz zu übertragen. Mit mehr Leuten entstehen Spaghetti-Shares.

{{< diagramm src="/images/posts/opencloud-ihk-nuernberg/folie-3-klassische-freigaben.svg" alt="Das Problem klassischer Freigaben. Alan teilt den Ordner „Project“ mit Mary. Alan verlässt die Organisation, seine Dateien werden gelöscht. Mary kommt nicht mehr an das Projekt. Kann zu Datenverlust führen; Quota: Das Projekt zehrt an der persönlichen Quota; Erzeugt Support-Tickets, um den Besitz zu übertragen (occ files:transfer-ownership); Spaghetti-Shares: Chaos in „Mit mir geteilt“ und „Mit anderen geteilt“." >}}Folie aus dem Vortrag: das Problem klassischer Freigaben{{< /diagramm >}}

Spaces drehen das um. Sie gehören der Organisation, können von mehreren Leuten verwaltet werden und haben eine eigene Quota.

## Metadaten ohne Datenbank

Aus 10 Jahren Erfahrung mit PHP-Dateiclouds kannten wir die Komponente, die die meisten Supportfälle verursacht: Dateispeicher mit Datenbank. Beim Upload landen die Metadaten wie Name, Pfad, Freigaben, Änderungszeit und Größe in der Datenbank und der eigentliche Inhalt im Storage. Beides muss immer übereinstimmen, sonst droht Datenverlust. Das ist das Split-Brain-Problem.

{{< diagramm src="/images/posts/opencloud-ihk-nuernberg/folie-4-getrennte-speicherung.svg" alt="Unzuverlässig: File-Storage mit Datenbanken. Problem: Getrennte Speicherung: Beim Upload werden Metadaten und der File-Blob getrennt gespeichert. Metadaten → Datenbank, Blob → Storage. Split-Brain-Problem: Datenbank und Storage müssen immer konsistent sein, da sonst Datenverlust droht! Datei-Metadaten: Dateiname Mountains.jpg, Pfad /photos/, Geteilt mit Alan, Mary, mtime 179430, Größe 30424. Skizze: Datenbank und Storage, dazwischen ein Fragezeichen." >}}Folie aus dem Vortrag: Metadaten und Datei getrennt, das Split-Brain-Problem{{< /diagramm >}}

OpenCloud speichert die Metadaten auf dem Storage. Das System wird viel zuverlässiger, niemand braucht mehr Datenbankwissen, es skaliert mit dem Storage, und es gibt eine einzige Quelle der Wahrheit.

## Eine Quelle der Wahrheit, viele Anwendungen

Mit dem File Observer überwacht OpenCloud das Dateisystem in Echtzeit, über inotify, einen Systemaufruf des Linux-Kernels. Das ist effizient, weil es auf Ereignisse reagiert, statt das Dateisystem regelmäßig abzufragen. Für Unternehmen ergeben sich daraus viele Anwendungsfälle: Migration, Backup und Snapshots auf Dateiebene, ein Netzlaufwerk, Fachanwendungen, Automatisierung und der direkte Zugriff von Scannern, Mikroskopen oder Kopierern.

{{< diagramm src="/images/posts/opencloud-ihk-nuernberg/folie-5-file-observer.svg" alt="Eine Quelle der Wahrheit mit dem File Observer. File Observer: Überwachung des Dateisystems: OpenCloud überwacht das Dateisystem in Echtzeit auf Änderungen. Umsetzung via inotify als Kernel-Systemaufruf Sehr effizient, weil es eventbasiert ist, im Gegensatz zu periodischem Polling, das regelmäßig das Dateisystem abfragen müsste Eine Quelle der Wahrheit – viele Anwendungsfälle: Migration, Dateibasiertes Backup / Snapshots, Netzlaufwerk, Apps / Fachanwendungen, Automatisierung, Gerätezugriff von Scannern, Mikroskopen, Kopierern etc.." >}}Folie aus dem Vortrag: File Observer und Anwendungsfälle{{< /diagramm >}}

## Releases und Einstieg

Es gibt zwei Release-Typen. Das Production Release erscheint alle 6 Monate, enthält alle Funktionen der vorherigen Rolling Releases, hat die volle Qualitätssicherung durchlaufen, wird kommerziell unterstützt und bekommt auf Wunsch Long Term Support. Das Rolling Release erscheint alle 3 Wochen mit den neuesten Funktionen, ist automatisch getestet und hat keinen kommerziellen Support.

{{< diagramm src="/images/posts/opencloud-ihk-nuernberg/folie-6-releases.svg" alt="2 Release-Typen. Production Release: Alle 6 Monate; Alle Funktionen der vorherigen Rolling Releases; Hat den umfassenden Qualitätssicherungsprozess durchlaufen; Kommerziell unterstützt; LTS verfügbar. Rolling Release: Alle 3 Wochen; Die neuesten Funktionen; Gute Stabilität, „nur“ automatisiert getestet; Kein kommerzieller Support, keine Services." >}}Folie aus dem Vortrag: Production Release und Rolling Release{{< /diagramm >}}

Ausprobieren lässt sich OpenCloud auf demo.opencloud.eu, mit einem curl-Befehl auf Bare Metal oder mit Docker Compose. Doku, Helm-Charts, Chat und Roadmap sind öffentlich.

Diesen Vortrag habe ich auch gehalten: auf der [CS3 in München](/opencloud-cs3-muenchen/), auf den [Grazer Linuxtagen](/opencloud-linuxtage-graz/) und auf der [SLAC in Berlin](/opencloud-slac-berlin/), beide Male mit Klaas Freitag, und auf der [Open Source Experience in Paris](/opencloud-osxp-paris/).

## Quellen

- [Open Source Day: Digitale Souveränität](https://nuernberg.digital/de/events/2025/open-source-digitale-souveraenitaet-tag), Nürnberg Digital Festival
- [OpenCloud Roadmap](https://opencloud.eu/roadmap), OpenCloud
- [OpenCloud Demo](https://demo.opencloud.eu), OpenCloud
