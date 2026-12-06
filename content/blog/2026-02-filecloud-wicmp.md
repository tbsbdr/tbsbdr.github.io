---
date: 2026-02-28
title: "Kalender, Locking, Backups: Filecloud-Learnings aus Erlangen"
kicker: "Vortrag · WICMP 2026"
description: "Beim WICMP11 in Erlangen haben Klaas Freitag und ich ein Jahr nach dem Fork erzählt, was wir aus über zehn Jahren Filecloud gelernt haben: Rollen beim Teilen, Live-Updates ohne F5, Spaces statt Spaghetti-Shares, Metadaten auf dem Storage. Klaas erklärte, warum der erste, unlesbare Dateibaum keine Akzeptanz fand und was man beim Backup beachten muss. In 17 Minuten Fragerunde ging es um Kalender und Kontakte mit Radicale und um Locking beim lokalen Bearbeiten."
teaser: "Radicale für Kalender, Locking beim lokalen Bearbeiten, Backups mit erweiterten Attributen: unsere Filecloud-Learnings vom WICMP11."
themen: [Vortrag, Tech, OpenCloud]
image: images/posts/filecloud-wicmp/filecloud-wicmp-titel.jpg
slug: filecloud-wicmp
---

> **Vortrag:** „OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud“, WICMP11, Erlangen, 28. Februar 2026, mit Klaas Freitag, etwa 55 Minuten mit Fragerunde, Deutsch. [Video auf media.ccc.de](https://media.ccc.de/v/wicmp11-65-opencloud-unsere-learnings-fur-eine-einfache-stabile-filecloud) · [Video auf YouTube](https://www.youtube.com/watch?v=D7Y2ISRPEJ8)
{.vortrag}

Klaas war lange bei SUSE und lange Entwickler bei KDE, ist im Herzen C++-Entwickler, arbeitet seit vielen Jahren an File Sync and Share, war lange für den Desktop-Client verantwortlich und ist heute CTO von OpenCloud. Ich arbeite seit sechs Jahren daran, Open-Source-Software so zu machen, dass sie für alle gut funktioniert, und werde dafür bezahlt.

Was Smaug, der reichste fiktionale Charakter, damit zu tun hat, steht im [Post zur SFSCON](/open-source-fehler/). Kurz: Diese Zentralisierung gefährdet ein freies Internet, und das ist mein Antrieb, an OpenCloud als freier Software zu arbeiten.

Wenn mich jemand fragt, sage ich: Das ist sowas wie OneDrive, nur ohne Schnüffeleien. Unser Ziel ist, dass Administratorinnen sie einfach betreiben können. Das sind die Leute, die schlecht schlafen, wenn auf dem Server schlechte Software läuft, an der die Dateien von tausend Menschen hängen.

## Ein Jahr alt, seit 2019 im Code

Kann man OpenCloud produktiv einsetzen, wenn sie erst ein Jahr alt ist? Ja. Die PHP-Linie mit ownCloud aus Nürnberg und dem Fork Nextcloud ist über zehn Jahre alt. 2019 kam der erste Commit für Infinite Scale in Go, das wir vor einem Jahr als OpenCloud geforkt haben. 2022 lief der Code in einer Installation mit 2 Millionen Nutzern und 51 Petabyte.

## Rollen statt Häkchen

Das erste Learning heißt KISS. Früher musste man beim Teilen genau überlegen, was jemand darf: teilen, bearbeiten und so weiter. Heute wählt man eine Rolle, etwa nur ansehen oder bearbeiten. Man kann das wieder beliebig komplex machen, aber ausgeliefert wird die einfache Fassung. Dahinter steht Progressive Disclosure: erst das Wichtigste, die Funktionen für Fortgeschrittene weiter hinten. Schwierig ist herauszufinden, was das Wichtige ist.

Öffentliche Links brauchen standardmäßig ein Passwort. Muss es zwölf Zeichen mit Sonderzeichen haben, scheitern viele, und nicht jeder hat einen Passwortmanager. Deshalb gibt es einen Passwortgenerator.

{{< figure src="/images/posts/filecloud-wicmp/video-1-passwortgenerator.jpg" width="800" alt="OpenCloud-Weboberfläche mit dem Dialog „Copy link for „Cosmic Images 1.png““: ein Pflichtfeld „Password“ mit den Regeln 8 Letters, Uppercase letter und Special character, daneben der Knopf „Generate password“." caption="Der Passwortgenerator erfüllt die Regeln auf Knopfdruck (Screenshot aus der Aufzeichnung, media.ccc.de, CC BY 4.0)" >}}

Die Suche schlägt bei jedem Tastendruck neue Treffer vor, durchsucht auch Inhalte und filtert etwa nach Dokumenttyp. Collabora ist als Web Office dabei, mit Live-Bearbeitung.

## Kein F5 im Klassenzimmer

Die Lehrerin verteilt Arbeitsblätter, die Schüler warten im Ordner, und die erste Hand geht hoch: „Ich habe nichts bekommen.“ Wir in der Entwicklung drücken F5, draußen macht das niemand, gerade auf Tablets. Mit Server-Sent Events aktualisiert sich die Oberfläche selbst.

{{< diagramm src="/images/posts/filecloud-wicmp/folie-1-live-updates.svg" alt="UI-Änderungen werden in Echtzeit geladen. Live-Updates über Server-Sent Events, kein manuelles Aktualisieren nötig. Beispiel: Änderungen durch andere User, wie Umbenennungen, Uploads, Verschiebungen oder Löschungen, werden sofort angezeigt. Implementierung via Server-Sent Events (SSE), ähnlich wie WebSockets. Schema: Der Client (Browser) abonniert beim Server, danach sendet der Server einen fortlaufenden Strom von Events, Event 1, Event 2, Event 3." >}}Folie aus dem Vortrag: Live-Updates per Server-Sent Events.{{< /diagramm >}}

Dazu kommt, dass alle Nutzerinnen Veränderungen hassen. Die Oberfläche muss sich sofort vertraut anfühlen: dieselben Farben für Dateitypen wie unter Windows, Drag and Drop, Mehrfachauswahl, Strg+A. Wie lange wir über den Rechtsklick diskutiert haben! Dabei ist er ein No-Brainer, denn die Leute unterscheiden nicht zwischen Browser und Desktop. Das erste Feedback ist meist: „Wow, das ist ganz schön schnell.“

{{< figure src="/images/posts/filecloud-wicmp/video-2-mehrfachauswahl.jpg" width="800" alt="OpenCloud-Weboberfläche im Space „Moon Shot“, Ordner Photos: alle Dateien „Cosmic Images“ sind per Mehrfachauswahl markiert, oben die Aktionen Download, Cut, Copy und Delete." caption="Mehrfachauswahl wie im Dateimanager (Screenshot aus der Aufzeichnung, media.ccc.de, CC BY 4.0)" >}}

## Barrierefreiheit nach WCAG

Auch wir dachten zuerst, Barrierefreiheit sei viel Aufwand für eine kleine Gruppe. Dann hat es Klick gemacht: Jeder ist irgendwann eingeschränkt. Ich trage Brille, ein Vater hat das Kind auf dem Arm, wer in der U-Bahn nicht hören kann, braucht Untertitel. OpenCloud lässt sich komplett mit der Tastatur bedienen. Und die WCAG sind eine Vorlage für gute Usability, noch bevor man Usability-Tests macht. Wer sie nach Schema F abarbeitet, hat ein gut bedienbares Interface. Hübsch ist es dann noch nicht.

## Spaces mit Hausmeister

Klassische Freigaben sind kaputt. Alan teilt ein Projekt mit Mary, dann geht Alan in Elternzeit oder verlässt die Organisation, und die Datei ist weg. Für Mary ist das Datenverlust, für die Admins ein Ticket. Teilt Alan mit vier Personen, entstehen Spaghetti-Shares, und das ist auch ein Sicherheitsproblem: Wer nicht mehr weiß, mit wem er was geteilt hat, hat keine Kontrolle mehr.

{{< diagramm src="/images/posts/filecloud-wicmp/folie-2-freigaben.svg" alt="Klassische Dateifreigaben sind kaputt: Sie können zu Datenverlust führen. Quota: Das persönliche Kontingent wird durch das Projekt belastet. Sie erzeugen Support-Tickets zur Übertragung der Eigentümerschaft (occ files:transfer-ownership). Spaghetti-Shares: Chaos in „Mit mir geteilt“ und „Von mir geteilt“. Daneben zwei Szenen: Alan teilt einen Ordner mit Mary, die Freigabe funktioniert. Ist Alan weg, ist auch der Ordner weg und die Freigabe an Mary durchgestrichen." >}}Folie aus dem Vortrag: warum klassische Freigaben kaputt sind.{{< /diagramm >}}

Projektdateien liegen deshalb in Spaces, die der Organisation gehören. Alan kann Leute auf Augenhöhe benennen, eine Art Hausmeisterin, die sich um Zugriffe kümmert, so viele er will. In der Schule übergibt eine Lehrerin beim Wechsel von der sechsten in die siebte Klasse den Fachordner an die Nachfolgerin, im Self-Service, ohne Ticket. Und jeder Space hat sein eigenes Kontingent.

## Metadaten an der Datei

Warum noch eine Filecloud? Trägt man Last gegen Aufwand auf, stieg der Aufwand mit der alten Architektur irgendwann so stark, dass niemand das System mehr pflegen wollte, Stichwort Galera-Cluster. OpenCloud soll linear skalieren. Die meisten Supportfälle verursachte die Datenbank. Metadaten im „Büro“, Dateien im „Lager“, beide müssen immer synchron sein, sonst existiert die Datei für die Nutzerin nicht mehr. Wir kleben die Metadaten deshalb wie Zettel direkt an die Dateien auf dem Storage. Eine Datenbank gibt es noch, aber sie speichert nichts dauerhaft. Wer von 5.000 auf 50.000 Nutzer wächst, schiebt mehr Platten rein.

{{< diagramm src="/images/posts/filecloud-wicmp/folie-3-datenbank.svg" alt="Unzuverlässig: File-Storage mit Datenbanken. Problem: getrennte Speicherung. Beim Upload werden Metadaten und der File-Blob getrennt gespeichert, die Metadaten in der Datenbank, der Blob im Storage. Split-Brain-Problem: Datenbank und Storage müssen immer konsistent sein, da sonst Datenverlust droht. Beispiel rechts: In der Datenbank liegen die File Metadata mit Filename Mountains.jpg, Path /photos/, Shared with Alan, Mary, mtime 179430 und size 30424, im Storage das Bild selbst; die Verbindung dazwischen ist mit einem Fragezeichen markiert." >}}Folie aus dem Vortrag: das Split-Brain-Problem mit Datenbank und Storage.{{< /diagramm >}}

## Caches, die die Datenbank ersetzen

In PHP startet jede Anfrage einen Prozess, in dem jeder Code an alles herankommt, auch Plugins. Ein Fehler in einer App führte oft zu Abstürzen. OpenCloud besteht aus gekapselten Diensten mit definierten Schnittstellen. Auch das ist nicht schwarz-weiß, man kann auch hier unpassende Schnittstellen bauen. Aber die Architektur lässt sich besser beherrschen.

{{< diagramm src="/images/posts/filecloud-wicmp/folie-4-architektur.svg" alt="OpenCloud-Architektur: 3-Tier-Architektur, Microservices, asynchrone Verarbeitung. Client Tier mit Web Browser, Mobile Apps, Desktop App und Third-Party Systems, alle über ein API Gateway / Proxy Service angebunden. Darunter der Service Tier (Microservices) mit Authentifizierung, Sharing Services, Users Storage und System Storage, jeweils mit API, Business Logic und Data Access, dazu ein Message Broker / Event Bus und ein Caching Layer. Ganz unten der Storage Tier mit Users Storage und System Storage." >}}Folie aus dem Vortrag: die drei Schichten von OpenCloud.{{< /diagramm >}}

Für die Benutzerverwaltung nutzt OpenCloud vorhandene Software. Der Nachteil ohne Datenbank: Ein Dateisystem kann man nicht durchsuchen, ein `find` über alles geht nicht. Deshalb baut OpenCloud Caches in NATS und anderen In-Memory-Key-Value-Stores auf.

## Vom UUID-Baum zum lesbaren Dateibaum

In ownCloud und Nextcloud kann man Dateien im Dateisystem nicht einfach ändern, nur mit einem Werkzeug und der Hoffnung, dass der Abgleich klappt. OpenCloud hatte anfangs DecomposedFS: Dateien unter UUIDs in verschachtelten Bäumen, technisch interessant und schnell beim Nachschlagen. Es fand aber keinerlei Akzeptanz. Kein Admin will ein Dateisystem, in dem er sein JPEG nicht findet.

Heute ist der Baum lesbar, und in einer kontrollierten Umgebung kann man live darin arbeiten. Ändert man eine Datei, bekommt sie im Browser einen neuen Zeitstempel und wird auf den Desktop synchronisiert. Lokal hilft inotify, GPFS und CephFS bringen eigene Benachrichtigungen mit. Alle Ereignisse landen in einer Warteschlange, werden entprellt und abgearbeitet, und dabei muss man auf gleichzeitige Änderungen achten.

Für eine Migration aus Nextcloud heißt das: OpenCloud installieren, Dateibaum kopieren. Für Backups reicht ein Snapshot, statt Datenbank und Dateisystem passend zueinander zu sichern. Wichtig ist, die erweiterten Attribute mitzusichern.

{{< diagramm src="/images/posts/filecloud-wicmp/folie-5-anwendungen.svg" alt="Beispiele für Anwendungen eines lesbaren Dateibaums: Migration, file-native Backup und Snapshots, Apps und Fachanwendungen, Automatisierung, Device-Zugriff von Scannern, Mikroskopen, Kopierern etc. Daneben ein Ordnerbaum und ein Browserfenster in der Cloud, mit Pfeilen in beide Richtungen." >}}Folie aus dem Vortrag: was ein lesbarer Dateibaum möglich macht.{{< /diagramm >}}

## Compose, Kubernetes, curl

Die Vielfalt an Deployments kann ein Team killen. Gut unterstützt ist Docker Compose: alles drin, modular ein- und ausschaltbar, mit Web Office und OCR, in zehn Minuten aufgesetzt, aber ohne Hochverfügbarkeit. Für Kubernetes bekommen Kunden von uns unterstützte Helm-Charts, die Community pflegt eigene. Die Vielfalt der Community-Charts konnten wir nicht mehr managen.

Erweiterungen gibt es als ganze Apps, etwa einen Konsolen-Emulator mit Super Mario, oder als Teil der Oberfläche, etwa Bild-Metadaten in der Vorschau, inzwischen standardmäßig aktiv. Rolling Releases kommen nach jedem dreiwöchigen Sprint, Production Releases alle sechs Monate mit LTS. Dank großer automatischer Tests gab es laut Klaas im ganzen Jahr kein Rolling Release, das ernsthaft kaputt war oder Daten verloren hat.

{{< diagramm src="/images/posts/filecloud-wicmp/folie-6-release-typen.svg" alt="Zwei Release-Typen. Production Release: alle 6 Monate, alle Features der vorherigen Rolling Releases, hat den umfassenden Qualitätssicherungsprozess durchlaufen, kommerziell unterstützt, LTS verfügbar. Rolling Release: alle 3 Wochen, neueste Features, gute Stabilität, „nur“ automatisiert getestet, kein kommerzieller Support und keine Services." >}}Folie aus dem Vortrag: Production und Rolling Release im Vergleich.{{< /diagramm >}}

Alles ist unter Apache 2 oder AGPL lizenziert. Die Helm-Charts für Kunden sind nicht öffentlich, dafür suchen wir noch eine sinnvolle Lösung. Die Roadmap ist öffentlich. Und weil auf der FOSDEM jemand sagte, wer Beiträge wolle, müsse es laut sagen: Wir wollen sie, und es gibt kein CLA.

## Kalender und lokales Bearbeiten

Für Kalender und Kontakte bringt OpenCloud eine Integration mit Radicale mit, einem Kalender- und Kontakte-Backend in Python. Eine Web-Oberfläche gibt es nicht, aber mit den Kalendern auf Handy und Tablet funktioniert es. Im Compose-Setup schaltet man Radicale in der `.env` dazu. Weil Kalender-Clients kein OpenID Connect können, legt man in OpenCloud ein App-Token an.

{{< figure src="/images/posts/filecloud-wicmp/video-3-fragerunde.jpg" width="800" alt="Klaas Freitag und Tobias Baader stehen auf der Bühne des WICMP11, vor einem Pult mit Laptop." caption="Klaas Freitag und ich beim WICMP11 in Erlangen (Screenshot aus der Aufzeichnung, media.ccc.de, CC BY 4.0)" >}}

Kann jemand im Web live sehen, was ein anderer lokal ändert? Das sind zwei Schritte. Locking beherrscht OpenCloud über WebDAV, die Clients nutzen es noch nicht, und das wollen wir angehen. Der zweite Schritt wäre, mit lokalen Programmen kollaborativ zu bearbeiten. Klaas hält Locking für den richtigen Anfang. Über das Dateiformat führt der Weg nicht, gezippte Office-Dateien geben das nicht her. Konzepte gibt es, das muss aber von Collabora kommen. Wer Collabora von früher kennt, sollte es erneut ansehen, das gemeinsame Bearbeiten ist deutlich besser geworden. Wichtig für Admins: Schriften installieren, sonst verzerrt das Layout.

Diesen Vortrag habe ich auch gehalten: [auf der FrOSCon 2025](/filecloud-froscon/) und [bei den Chemnitzer Linux-Tagen 2026](/filecloud-learnings/).

## Quellen

- [OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud](https://media.ccc.de/v/wicmp11-65-opencloud-unsere-learnings-fur-eine-einfache-stabile-filecloud), WICMP, media.ccc.de
- [Aufzeichnung auf YouTube](https://www.youtube.com/watch?v=D7Y2ISRPEJ8), WICMP, YouTube
- [Radicale](https://radicale.org/), Radicale
- [opencloud-compose](https://github.com/opencloud-eu/opencloud-compose), OpenCloud, GitHub
