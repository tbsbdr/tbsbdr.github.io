---
date: 2025-12-10
title: "Einfaches, zuverlässiges File-Sharing: 3 Lehren aus OpenCloud"
kicker: "Vortrag · Open Source Experience 2025"
description: "Auf der Open Source Experience 2025 in Paris hatte ich 20 Minuten für die Lehren hinter OpenCloud. Erstens: die Oberfläche auf das reduzieren, was zählt, und sie schnell machen. Zweitens: Klassische Freigaben schaffen Silos, Spaces gehören dem Team. Drittens: Self-Hosting muss so einfach und zuverlässig sein wie SaaS, deshalb liegen die Metadaten auf dem Storage statt in einer Datenbank. Der Vortrag zum Nachlesen."
teaser: "Schlanke Oberfläche, Freigaben für Teams, Self-Hosting so zuverlässig wie SaaS: 3 Lehren hinter OpenCloud aus 20 Minuten in Paris."
themen: [Vortrag, OpenCloud, Tech]
image: images/posts/opencloud-osxp-paris/opencloud-osxp-paris-titel.jpg
slug: opencloud-osxp-paris
---

> **Vortrag:** „OpenCloud: Introduction to Simple, Reliable File Sharing“, Open Source Experience 2025, Paris, Dezember 2025, 20 Minuten, Englisch. [Video auf YouTube](https://www.youtube.com/watch?v=Cg48rFNY0R4)
{.vortrag}

Wer ist der reichste fiktive Charakter: Dagobert Duck, Smaug, Montgomery Burns oder Batman? Es ist Smaug aus dem Hobbit, sein Schatz wird auf 62 Milliarden Dollar geschätzt. Und trotzdem ist er arm, denn der reichste reale Mensch besitzt fünfmal so viel. Die Zentralisierung der echten Welt hat die Fiktion überholt, sonst ist es meist umgekehrt. Jede Zentralisierung bedroht das freie Internet, wie wir es uns vor Jahrzehnten vorgestellt haben, mit Dezentralisierung, geteiltem Wissen und Netzneutralität. Mehr dazu im [Post zur SFSCON](/open-source-fehler/).

{{< figure src="/images/posts/opencloud-osxp-paris/video-1-freies-internet.jpg" width="800" alt="Folie „Every form of centralization threatens the free internet as we know it“ mit der Liste Decentralization, Open access, Open formats, Freedom of information, Net neutrality, Anonymity and privacy, Collective intelligence and collaboration, Shared Knowledge und einer Nyan Cat; rechts im Kamerabild Tobias Baader am Rednerpult." caption="Zentralisierung bedroht das freie Internet (Screenshot aus der Aufzeichnung, Open Source Experience, YouTube)" >}}

Für mich ist OpenCloud ein Baustein dieses freien Internets. Deshalb ist es zu 100 Prozent freie Software, unter Apache 2 und AGPLv3. Die Entwicklung treibt unsere Firma mit Gewinnabsicht voran, man kann es zu Hause ausprobieren, und Beiträge aus der Community sind willkommen, Issues und Kommentare auf GitHub inklusive.

## Eine Dateicloud wie OneDrive

OpenCloud ist eine Dateicloud, so etwas wie OneDrive, aber mit Fokus auf Self-Hosting, Datenschutz und Souveränität. Und sie soll für Admins wirklich einfach zu betreiben sein. Wir wollen, dass Admins diese Serveranwendung lieben, „On-prem, das so einfach ist wie SaaS“.

Angefangen haben wir nicht bei null, wir stehen auf den Schultern von Riesen. Die Geschichte der Dateiclouds beginnt 2010 mit ownCloud, 2016 kam Nextcloud dazu, das ist die PHP-Linie. 2019 entstand eine neue, modulare Anwendung in Go, Infinite Scale, angestoßen vom CERN. Die haben wir 2025 geforkt, das Ergebnis ist OpenCloud. Neu ist die Software also nicht: Die größte Installation mit 2 Millionen Nutzern und 51 Petabyte Speicher läuft seit 2022.

{{< diagramm src="/images/posts/opencloud-osxp-paris/folie-1-codebasis.svg" alt="Codebasis: Auf den Schultern von Riesen. PHP: ownCloud 2010, Nextcloud 2016. Go, modular: Infinite Scale 2019, OpenCloud 2025. 2022: Großes Produktiv-Deployment: 2 Mio. Nutzer · 51 Petabyte Speicher (und viele andere)." >}}Folie aus dem Vortrag: die Codebasis von ownCloud bis OpenCloud{{< /diagramm >}}

## Oberfläche aufs Wesentliche

Die erste Lehre: Die Oberfläche muss auf das reduziert sein, was zählt, und sie muss schnell sein. Beim Teilen gibt es eine einfache Wahl, standardmäßig „Can view“ oder „Can edit“, anpassbar. Erweiterte Optionen stecken im selben Dialog: ein Ablaufdatum, öffentliche Links, die ohne Anmeldung funktionieren, mit erzwingbarem Passwort und mehreren Links pro Datei, und ein Secret File Drop. Der funktioniert wie ein Briefkasten für Dateien: Man sammelt Urlaubsfotos oder Hausaufgaben ein, und niemand außer einem selbst sieht, was hochgeladen wurde.

{{< diagramm src="/images/posts/opencloud-osxp-paris/folie-2-teilen-links.svg" alt="Teilen und öffentliche Links. Ablaufdatum: Zugriff z. B. nach 2 Wochen entfernen, Konfigurierbar. Schneller Zugriff: „On the fly“, Keine Anmeldung nötig, Passwort erzwingbar, Mehrere Links pro Datei. Secret File Drop: Wie ein Briefkasten für Dateien, Dateien einsammeln, niemand außer dir sieht die hochgeladenen Dateien." >}}Folie aus dem Vortrag: Ablaufdatum, öffentliche Links und Secret File Drop{{< /diagramm >}}

Die Suche ist schnell und kommt mit, auch auf dem Raspberry Pi, ohne dass man Elasticsearch installieren muss. Sie durchsucht den Volltext aller Dateien. Wer den Namen vergessen hat, aber weiß, dass es letzte Woche eine Tabelle war, grenzt die Suche mit Filter-Chips ein. Das Web-Office kommt von Collabora. Die Bearbeitung läuft in Echtzeit, man sieht den Cursor der anderen, das ist zum Beispiel für Schülerinnen und Schüler praktisch.

## Freigaben für Teams

Die zweite Lehre: Klassische Freigaben schaffen Silos, und das muss man beheben. Alan startet ein Projekt, vielleicht für den Nobelpreis, und teilt den Projektordner mit Mary. Irgendwann passiert, was ständig passiert: Alan verlässt die Organisation, und seine Dateien werden gelöscht. Für Mary ist das Datenverlust, und wer eine Dateicloud baut, darf das nie zulassen. Vervielfacht man das Problem, entstehen Spaghetti-Shares: Schon mit 4 Leuten und 5 Ordnern verliert man den Überblick, wer was mit wem geteilt hat.

{{< figure src="/images/posts/opencloud-osxp-paris/video-2-spaghetti-sharing.jpg" width="800" alt="Folie „Spaghetti Sharing“: Eine Person teilt drei Ordner, deren Unterordner kreuz und quer mit vier anderen Personen geteilt sind; rechts im Kamerabild Tobias Baader am Rednerpult." caption="Spaghetti-Shares (Screenshot aus der Aufzeichnung, Open Source Experience, YouTube)" >}}

Deshalb gibt es in OpenCloud einen eigenen Bereich, die Spaces. Die Grundidee: Dateien, die man bei der Arbeit erstellt, gehören der Organisation und nicht einer Person. Ein Space kann mehrere Verwalter haben. Geht Alan, sind andere schon zuständig und kümmern sich um den Space. Und ein Space hat eine eigene Quota, denn ein Projekt sollte nicht das persönliche Kontingent aufbrauchen.

{{< diagramm src="/images/posts/opencloud-osxp-paris/folie-3-spaces.svg" alt="Dateiverwaltung, richtig gemacht: Spaces. 1. Spaces gehören der Organisation. 2. Ein Space kann von mehreren Leuten verwaltet werden. 3. Spaces haben eine eigene Quota. Skizze: persönliche Ordner durchgestrichen, daneben Spaces mit vier Projektordnern, jeder mit einer oder mehreren Personen, Kronen markieren die Verwalter." >}}Folie aus dem Vortrag: Spaces gehören der Organisation{{< /diagramm >}}

## Self-Hosting so einfach wie SaaS

Die dritte Lehre: Self-Hosting muss so einfach und zuverlässig sein wie SaaS. Nach 15 Jahren mit PHP-Clouds wissen wir, welche Komponente die meisten Störungen verursacht: die Datenbank.

Lädt man ein Bild in eine klassische Dateicloud hoch, wird es geteilt. Die eigentliche Datei landet im Storage, die Metadaten wie Name und Größe im Büro, also in der Datenbank. Das ist folgerichtig, denn der Storage ist langsam und groß, die Datenbank klein und schnell. Damit entsteht aber ein Split-Brain-Problem: Hat die Datenbank ein Problem, existiert die Datei im Storage für die Nutzer nicht mehr. Zwei Single Points of Failure sind nicht zuverlässig.

{{< diagramm src="/images/posts/opencloud-osxp-paris/folie-4-split-brain.svg" alt="Die meisten Störungen: File-Storage mit Datenbank. Split-Brain-Problem: Beim Upload werden Metadaten und der File-Blob getrennt gespeichert. Metadaten → Datenbank (~ Büro), Blob → Storage. Split-Brain-Problem: Datenbank und Storage müssen immer konsistent sein, da sonst Datenverlust droht! Datei-Metadaten: Dateiname Mountains.jpg, Pfad /photos/, Geteilt mit Alan, Mary, mtime 179430, Größe 30424. Skizze: Datenbank und Storage, dazwischen ein Fragezeichen." >}}Folie aus dem Vortrag: das Split-Brain-Problem{{< /diagramm >}}

Unsere Lösung: keine Datenbank mehr, die Metadaten liegen direkt auf dem Storage. Im Bild: Wir heften die Zettel aus dem Büro an die Pakete im Lager. Das System wird viel zuverlässiger, und statt Datenbank, Datenbankspezialist und Galera-Cluster liegen nur Dateien auf der Platte. Es skaliert mit dem Storage: Wer mit 50.000 Nutzern anfängt und bei einer Million landet, steckt vereinfacht gesagt mehr Platten rein, mit mehr RAM, wenn alle gleichzeitig arbeiten.

{{< diagramm src="/images/posts/opencloud-osxp-paris/folie-5-metadaten-storage.svg" alt="Lösung: Metadaten auf dem Storage speichern. Keine Datenbank mehr. System gewinnt massiv an Zuverlässigkeit; Kein Datenbankwissen mehr notwendig; System skaliert mit dem Storage; Eine Quelle der Wahrheit (man kann Dateien z. B. über die Kommandozeile bearbeiten und sieht die Änderungen in allen Clients). Skizze: Kisten im Lager, an jede ist ein Zettel mit den Metadaten geheftet." >}}Folie aus dem Vortrag: keine Datenbank mehr, Metadaten auf dem Storage{{< /diagramm >}}

Am wichtigsten ist für mich die eine Quelle der Wahrheit. Legt man eine Datei direkt auf die Platte, erscheint sie sofort auf dem Handy, im Web und in allen verbundenen Clients. Eine Migration heißt dann Dateien hineinkopieren. Die meisten nutzen das für Backups, vor allem per Snapshot, und für einen Restore kopiert man zurück, ohne das System anzuhalten oder Datenbank und Storage getrennt zu sichern. Automatisierungen etwa mit n8n und jede Anwendung, die Dateien liest oder schreibt, lassen sich anbinden, auch Kopierer: Man scannt, und das Dokument ist auf dem Smartphone. Integrationen werden damit sehr einfach.

{{< diagramm src="/images/posts/opencloud-osxp-paris/folie-6-anwendungen.svg" alt="Anwendungsbeispiele: Aufwand für Integrationen von Drittanbietern minimieren. Migration; Dateibasiertes Backup / Snapshots; Branchenspezifische Anwendungen auf Dateiebene integrieren (POSIX); Automatisierung, z. B. n8n; Gerätezugriff, etwa von Scannern, Mikroskopen, Kopierern usw.." >}}Folie aus dem Vortrag: Anwendungsbeispiele{{< /diagramm >}}

## Ausprobieren

OpenCloud hat also eine sehr einfache Oberfläche, Freigaben für Teams statt für Einzelne und ein System, das Admins lieben sollen. Installieren lässt sich OpenCloud mit einem einzigen Befehl auf Bare Metal, einem Bash-Skript, das man sich vorher ansehen kann, oder mit drei Befehlen für Docker. Ohne Shell geht es auf demo.opencloud.eu.

## Häufige Fragen

Beim Storage unterstützen wir S3, CephFS und IBM Spectrum Scale (GPFS). Das Projekt kommt aus dem Umfeld des CERN, praktische Grenzen sehe ich da nicht.

Nur indirekt ist OpenCloud ein Fork eines CERN-Projekts. Das CERN hat Infinite Scale angestoßen und an ownCloud übergeben. Nachdem ownCloud von einer US-Firma übernommen wurde, haben wir die ownCloud-Software geforkt. Mit dem CERN arbeiten wir auf verschiedenen Ebenen zusammen, etwa bei Standards.

Im Web-Office greifen mehrere Nutzer über WOPI gleichzeitig auf ein Dokument zu, einen Standard von Microsoft, den auch Office 365 nutzt. Wir halten uns an bestehende Standards und erfinden nichts neu.

In den erweiterten Attributen jeder Datei liegen die Metadaten, unter Linux mit dem Befehl `xattr` sichtbar, wie ein Rucksack an jeder Datei. Mit EXIF-Daten hat das nichts zu tun. Voraussetzung ist ein Dateisystem, das erweiterte Attribute unterstützt.

Für die Suche reichen Bleve und Tika bis etwa 50.000 Nutzer. Darüber lässt sich OpenSearch anschließen, und dort ist eine Datenbank sinnvoll.

Diesen Vortrag habe ich auch gehalten: auf der [CS3 in München](/opencloud-cs3-muenchen/), auf den [Grazer Linuxtagen](/opencloud-linuxtage-graz/) und auf der [SLAC in Berlin](/opencloud-slac-berlin/), beide Male mit Klaas Freitag, und beim [Open Source Day der IHK Nürnberg](/opencloud-ihk-nuernberg/).

## Quellen

- [OpenCloud: Introduction to Simple, Reliable File Sharing](https://www.youtube.com/watch?v=Cg48rFNY0R4), Open Source Experience, YouTube
- [OpenCloud Demo](https://demo.opencloud.eu), OpenCloud
