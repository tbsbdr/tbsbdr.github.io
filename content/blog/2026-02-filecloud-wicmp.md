---
date: 2026-02-28
title: "Kalender, Locking, Backups: Filecloud-Learnings aus Erlangen"
kicker: "Vortrag · WICMP 2026"
description: "Beim WICMP11 in Erlangen haben Klaas Freitag und ich ein Jahr nach dem Fork erzählt, was wir aus über zehn Jahren Filecloud gelernt haben: Rollen beim Teilen, Live-Updates ohne F5, Spaces statt Spaghetti-Shares, Metadaten auf dem Storage. Klaas erklärte, warum der erste, unlesbare Dateibaum keine Akzeptanz fand und was man beim Backup beachten muss. In 17 Minuten Fragerunde ging es um Kalender und Kontakte mit Radicale und um Locking beim lokalen Bearbeiten."
teaser: "Radicale für Kalender, Locking beim lokalen Bearbeiten, Backups mit erweiterten Attributen: unsere Filecloud-Learnings und die Fragerunde beim WICMP11."
themen: [Vortrag, Tech, OpenCloud]
image: images/posts/filecloud-wicmp.svg
slug: filecloud-wicmp
---

> **Vortrag:** „OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud“, WICMP11, Erlangen, 28. Februar 2026, mit Klaas Freitag, etwa 55 Minuten mit Fragerunde, Deutsch. [Video auf media.ccc.de](https://media.ccc.de/v/wicmp11-65-opencloud-unsere-learnings-fur-eine-einfache-stabile-filecloud) · [Video auf YouTube](https://www.youtube.com/watch?v=D7Y2ISRPEJ8)
{.vortrag}

Klaas stellte sich selbst vor: lange bei SUSE, lange Entwickler bei KDE, im Herzen C++-Entwickler, seit vielen Jahren bei File Sync and Share und lange verantwortlich für den Desktop-Client, heute CTO von OpenCloud. Ich arbeite seit sechs Jahren daran, Open-Source-Software so zu machen, dass sie für alle gut funktioniert, und werde dafür bezahlt.

Den Einstieg mit Smaug, dem reichsten fiktionalen Charakter, habe ich im [Post zur SFSCON](/open-source-fehler/) aufgeschrieben. In Erlangen rief die erste Reihe Dagobert Duck, Batman, Lara Croft und Mr. Burns. Kurz: Diese Zentralisierung gefährdet ein freies Internet, und das ist mein Antrieb, an OpenCloud als freier Software zu arbeiten.

Wenn mich jemand fragt, sage ich: Das ist sowas wie OneDrive, nur ohne Schnüffeleien. Unser Ziel ist, dass Administratorinnen sie einfach betreiben können. Das sind die Leute, die schlecht schlafen, wenn auf dem Server schlechte Software läuft, an der die Dateien von tausend Menschen hängen.

## Ein Jahr alt, seit 2019 im Code

Kann man OpenCloud produktiv einsetzen, wenn sie erst ein Jahr alt ist? Ja. Die PHP-Linie mit ownCloud aus Nürnberg und dem Fork Nextcloud ist über zehn Jahre alt. 2019 kam der erste Commit für Infinite Scale in Go, das wir vor einem Jahr als OpenCloud geforkt haben. 2022 lief der Code in einer Installation mit 2 Millionen Nutzern und 51 Petabyte.

Das erste Learning: Open Source hat meinen Arbeitsplatz gerettet. Die alte Firma wurde gekauft, ich wollte nicht bleiben, und wir konnten die Software forken. Was ich bis dahin gebaut hatte, gehörte nicht allein der Firma. Ich konnte es mitnehmen und unter neuem Dach weitermachen.

## Rollen statt Häkchen

Das zweite Learning heißt KISS. Früher musste man beim Teilen genau überlegen, was jemand darf: teilen, bearbeiten und so weiter. Heute wählt man eine Rolle, etwa nur ansehen oder bearbeiten. Man kann das wieder beliebig komplex machen, aber ausgeliefert wird die einfache Fassung. Dahinter steht Progressive Disclosure: erst das Wichtigste, die Funktionen für Fortgeschrittene weiter hinten. Schwierig ist herauszufinden, was das Wichtige ist.

Öffentliche Links brauchen standardmäßig ein Passwort. Muss es zwölf Zeichen mit Sonderzeichen haben, scheitern viele, und nicht jeder hat einen Passwortmanager. Deshalb gibt es einen Passwortgenerator.

Die Suche schlägt bei jedem Tastendruck neue Treffer vor, durchsucht auch Inhalte und filtert etwa nach Dokumenttyp. Collabora ist als Web Office dabei, mit Live-Bearbeitung.

## Kein F5 im Klassenzimmer

Die Lehrerin verteilt Arbeitsblätter, die Schüler warten im Ordner, und die erste Hand geht hoch: „Ich habe nichts bekommen.“ Wir in der Entwicklung drücken F5, draußen macht das niemand, gerade auf Tablets. Mit Server-Sent Events aktualisiert sich die Oberfläche selbst.

Dazu kommt, dass alle Nutzerinnen Veränderungen hassen. Die Oberfläche muss sich sofort vertraut anfühlen: dieselben Farben für Dateitypen wie unter Windows, Drag and Drop, Mehrfachauswahl, Strg+A. Wie lange wir über den Rechtsklick diskutiert haben! Dabei ist er ein No-Brainer, denn die Leute unterscheiden nicht zwischen Browser und Desktop. Das erste Feedback ist meist: „Wow, das ist ganz schön schnell.“

## Barrierefreiheit nach WCAG

Auch wir dachten zuerst, Barrierefreiheit sei viel Aufwand für eine kleine Gruppe. Dann hat es Klick gemacht: Jeder ist irgendwann eingeschränkt. Ich trage Brille, ein Vater hat das Kind auf dem Arm, wer in der U-Bahn nicht hören kann, braucht Untertitel. OpenCloud lässt sich komplett mit der Tastatur bedienen. Und die WCAG sind eine Vorlage für gute Usability, noch bevor man Usability-Tests macht. Wer sie nach Schema F abarbeitet, hat ein gut bedienbares Interface. Hübsch ist es dann noch nicht.

## Spaces mit Hausmeister

Klassische Freigaben sind kaputt. Alan teilt ein Projekt mit Mary, dann geht Alan in Elternzeit oder verlässt die Organisation, und die Datei ist weg. Für Mary ist das Datenverlust, für die Admins ein Ticket. Teilt Alan mit vier Personen, entstehen Spaghetti-Shares, und das ist auch ein Sicherheitsproblem: Wer nicht mehr weiß, mit wem er was geteilt hat, hat keine Kontrolle mehr.

Projektdateien liegen deshalb in Spaces, die der Organisation gehören. Alan kann Leute auf Augenhöhe benennen, eine Art Hausmeisterin, die sich um Zugriffe kümmert, so viele er will. In der Schule übergibt eine Lehrerin beim Wechsel von der sechsten in die siebte Klasse den Fachordner an die Nachfolgerin, im Self-Service, ohne Ticket. Und jeder Space hat sein eigenes Kontingent.

## Metadaten an der Datei

Warum noch eine Filecloud? Trägt man Last gegen Aufwand auf, stieg der Aufwand mit der alten Architektur irgendwann so stark, dass niemand das System mehr pflegen wollte, Stichwort Galera-Cluster. OpenCloud soll linear skalieren. Die meisten Supportfälle verursachte die Datenbank. Metadaten im „Büro“, Dateien im „Lager“, beide müssen immer synchron sein, sonst existiert die Datei für die Nutzerin nicht mehr. Wir kleben die Metadaten deshalb wie Zettel direkt an die Dateien auf dem Storage. Eine Datenbank gibt es noch, aber sie speichert nichts dauerhaft. Wer von 5.000 auf 50.000 Nutzer wächst, schiebt mehr Platten rein.

## Caches, die die Datenbank ersetzen

Klaas übernahm mit der Architektur. In PHP startet jede Anfrage einen Prozess, in dem jeder Code an alles herankommt, auch Plugins. Ein Fehler in einer App führte oft zu Abstürzen. OpenCloud besteht aus gekapselten Diensten mit definierten Schnittstellen. Auch das sei nicht schwarz-weiß, räumte Klaas ein, man kann auch hier unpassende Schnittstellen bauen. Aber die Architektur lässt sich besser beherrschen.

Für die Benutzerverwaltung nutzt OpenCloud vorhandene Software. Der Nachteil ohne Datenbank: Ein Dateisystem kann man nicht durchsuchen, ein `find` über alles geht nicht. Deshalb baut OpenCloud Caches in NATS und anderen In-Memory-Key-Value-Stores auf.

## Vom UUID-Baum zum lesbaren Dateibaum

In ownCloud und Nextcloud kann man Dateien im Dateisystem nicht einfach ändern, nur mit einem Werkzeug und der Hoffnung, dass der Abgleich klappt. OpenCloud hatte anfangs DecomposedFS: Dateien unter UUIDs in verschachtelten Bäumen, technisch interessant und schnell beim Nachschlagen. Es fand aber keinerlei Akzeptanz. Kein Admin will ein Dateisystem, in dem er sein JPEG nicht findet.

Heute ist der Baum lesbar, und in einer kontrollierten Umgebung kann man live darin arbeiten. Ändert man eine Datei, bekommt sie im Browser einen neuen Zeitstempel und wird auf den Desktop synchronisiert. Lokal hilft inotify, GPFS und CephFS bringen eigene Benachrichtigungen mit. Alle Ereignisse landen in einer Warteschlange, werden entprellt und abgearbeitet, und dabei muss man auf gleichzeitige Änderungen achten.

Für eine Migration aus Nextcloud heißt das: OpenCloud installieren, Dateibaum kopieren. Für Backups reicht ein Snapshot, statt Datenbank und Dateisystem passend zueinander zu sichern. Klaas' wichtigster Hinweis: die erweiterten Attribute mitsichern.

## Compose, Kubernetes, curl

Die Vielfalt an Deployments kann ein Team killen, sagte Klaas. Gut unterstützt ist Docker Compose: alles drin, modular ein- und ausschaltbar, mit Web Office und OCR, in zehn Minuten aufgesetzt, aber ohne Hochverfügbarkeit. Für Kubernetes bekommen Kunden von uns unterstützte Helm-Charts, die Community pflegt eigene. Die Vielfalt der Community-Charts konnten wir nicht mehr managen. Den `curl`-Installer hatte Klaas am Morgen noch repariert.

Erweiterungen gibt es als ganze Apps, etwa einen Konsolen-Emulator mit Super Mario, oder als Teil der Oberfläche, etwa Bild-Metadaten in der Vorschau, inzwischen standardmäßig aktiv. Rolling Releases kommen nach jedem dreiwöchigen Sprint, Production Releases alle sechs Monate mit LTS. Dank großer automatischer Tests gab es laut Klaas im ganzen Jahr kein Rolling Release, das ernsthaft kaputt war oder Daten verloren hat.

Alles ist unter Apache 2 oder AGPL lizenziert. Die Helm-Charts für Kunden sind nicht öffentlich, dafür suchen wir noch eine sinnvolle Lösung. Die Roadmap ist öffentlich. Und weil auf der FOSDEM jemand sagte, wer Beiträge wolle, müsse es laut sagen: Wir wollen sie, und es gibt kein CLA.

## Aus der Fragerunde

Eine Installationsparty? Gern, wenn Interesse besteht.

Kalender und Kontakte hatten wir im Vortrag vergessen. OpenCloud bringt eine Integration mit Radicale mit, einem Kalender- und Kontakte-Backend in Python. Eine Web-Oberfläche gibt es nicht, aber mit den Kalendern auf Handy und Tablet funktioniert es. Im Compose-Setup schaltet man Radicale in der `.env` dazu. Weil Kalender-Clients kein OpenID Connect können, legt man in OpenCloud ein App-Token an.

Die nächste Frage betraf lokales Bearbeiten: Kann jemand im Web live sehen, was ein anderer lokal ändert? Klaas trennte zwei Schritte. Locking beherrscht OpenCloud über WebDAV, die Clients nutzen es noch nicht, und das wollen wir angehen. Der nächste Schritt wäre, mit lokalen Programmen kollaborativ zu bearbeiten. Klaas vermutete, dass mir diese Variante lieber wäre. Er hält Locking für den richtigen ersten Schritt. Ein Zuhörer hielt dagegen, Dateiformate wie gezippte Office-Dateien gäben das nicht her. Klaas stimmte zu, dass es über das Dateiformat ein Holzweg sei. Konzepte gebe es, das müsse aber von Collabora kommen. Ergänzt wurde: Wer Collabora von früher kennt, sollte es erneut ansehen, das gemeinsame Bearbeiten ist deutlich besser geworden. Wichtig für Admins: Schriften installieren, sonst verzerrt das Layout.

Diesen Vortrag habe ich auch gehalten: [auf der FrOSCon 2025](/filecloud-froscon/) und [bei den Chemnitzer Linux-Tagen 2026](/filecloud-learnings/).

## Quellen

- [OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud](https://media.ccc.de/v/wicmp11-65-opencloud-unsere-learnings-fur-eine-einfache-stabile-filecloud), WICMP, media.ccc.de
- [Aufzeichnung auf YouTube](https://www.youtube.com/watch?v=D7Y2ISRPEJ8), WICMP, YouTube
- [Radicale](https://radicale.org/), Radicale
- [opencloud-compose](https://github.com/opencloud-eu/opencloud-compose), OpenCloud, GitHub
