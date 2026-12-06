---
date: 2026-03-28
title: "Filecloud ohne Datenbank und ohne Spaghetti-Shares"
kicker: "Vortrag · Chemnitzer Linux-Tage 2026"
description: "Klaas Freitag und ich haben eine Stunde lang erzählt, was wir aus 14 Jahren mit klassischen Fileclouds gelernt haben und was OpenCloud deshalb anders macht. Für Nutzer: Rollen beim Teilen, Desktop-Gewohnheiten im Browser und Spaces, die der Organisation gehören. Für Admins: keine Datenbank für Metadaten, Microservices und ein lesbarer Dateibaum, in den auch ein Mikroskop schreiben kann. Unser Vortrag von den Chemnitzer Linux-Tagen 2026 zum Nachlesen."
teaser: "Rollen statt Häkchen, Spaces statt Spaghetti-Shares, Metadaten ohne Datenbank: Learnings aus 14 Jahren Filecloud, von Klaas Freitag und mir."
themen: [Vortrag, Tech, UX]
image: images/posts/filecloud-learnings.svg
slug: filecloud-learnings
---

> **Vortrag:** „OpenCloud: Learnings für eine einfache, stabile Filecloud“, Chemnitzer Linux-Tage 2026, Chemnitz, 28. März 2026, mit Klaas Freitag, etwa 65 Minuten mit Fragerunde, Deutsch. [Video auf media.ccc.de](https://media.ccc.de/v/clt26-356-opencloud-learnings-fur-eine-einfache-stabile-filecloud) · [Video auf YouTube](https://www.youtube.com/watch?v=XUo7Z7JNvWc) · [Short Paper (PDF)](https://chemnitzer.linux-tage.de/2026/media/programm/shortpaper/356.pdf)
{.vortrag}

Klaas ist CTO der OpenCloud GmbH und hat schon ownCloud mitentwickelt, ich bin Produktmanager. Den Einstieg mit Smaug, dem reichsten fiktiven Charakter, und der Frage, warum Zentralisierung das freie Internet bedroht, habe ich im [Post zur SFSCON](/open-source-fehler/) aufgeschrieben. Kurz: Wir sehen OpenCloud als einen Baustein des freien Internets, deshalb ist sie vollständig freie Software.

Privat erkläre ich OpenCloud so: „Sowas wie OneDrive, nur ohne Schnüffeleien.“ Etwas förmlicher ist es eine Filecloud zum Synchronisieren und Teilen von Dateien, geschrieben in Go mit Microservices. Am häufigsten hören wir, dass die Oberfläche sehr schnell reagiert.

## Lineare Skalierung

Wichtiger als die schnelle Oberfläche ist, dass das Backend linear skaliert. Trägt man die Last gegen die Gesamtkosten aus CPU, Speicher und Schulung auf, schießt die Kurve bei klassischen PHP-Clouds irgendwann nach oben, und man beherrscht das System nicht mehr. Kontrolle über die eigenen Daten reicht nicht. Wer von 5.000 auf 500.000 oder 5 Millionen Nutzer wächst, muss sich darauf verlassen können, dass es weiter funktioniert.

Ist OpenCloud dafür nicht zu neu? Der Code ist älter, als der Name vermuten lässt. Neben dem PHP-Zweig aus ownCloud und Nextcloud gibt es einen Zweig in Go, der 2019 mit Infinite Scale begann, erster Commit von Hugo González Labrador vom CERN. Diesen Code haben wir Anfang 2025 geforkt. Laut Short Paper läuft die Codebasis seit 2022 in großen Installationen mit über 2 Millionen Nutzern und mehr als 50 Petabyte, aber auch auf einem Raspberry Pi.

## Kostenlose Software, bezahlter Service

Das erste Learning: das Geschäftsmodell klar sagen. Die gesamte Anwendung ist Open Source unter OSI-Lizenzen, ohne CLA, von Server und Web UI bis zu den Apps. Geld verdienen wir mit Service und Support, abgerechnet pro Nutzer, etwa für Hochverfügbarkeit, Branding oder große Rollouts. Davon bezahlen wir die Entwicklung. Und wer Beiträge will, sollte das sagen: Wir wollen sie, und ein Issue, ein Test oder ein Daumen hoch zählt genauso wie Code.

## Rollen beim Teilen

Das zweite Learning heißt KISS, Keep it simple, stupid, für Nutzer und für Admins. Die Web UI haben wir komplett neu gestaltet. Beim Teilen musste man früher für jede Berechtigung ein eigenes Häkchen setzen. Heute wählt man eine Rolle, unter der die Rechte zusammengefasst sind. Die Rollen sind ein sinnvoller Standard und lassen sich anpassen.

Dahinter steht Progressive Disclosure: Zuerst zeigen wir nur das Wesentliche, Details kommen, wenn man sie braucht. Die eigentliche Arbeit ist die Entscheidung, was wesentlich ist.

Auch Sicherheit muss einfach sein. Das BSI fordert für öffentliche Links oft ein Passwort, Admins können das erzwingen. Wenn es dann 12 Zeichen mit Sonderzeichen sein müssen, hilft ein eingebauter Passwortgenerator.

## Strg+A, Rechtsklick, Drag and Drop

„Ich hasse Veränderungen“, sagen alle Nutzer, ich eingeschlossen. Also soll man sich sofort zu Hause fühlen. Die meisten kennen Windows, und deshalb gibt es im Browser dieselbe Farbcodierung für Dateitypen, dieselben Tastenkürzel, Mehrfachauswahl mit Tastatur und Maus, Drag and Drop und den Rechtsklick. Ob sie im Browser sind oder auf dem Desktop, ist Nutzern egal.

## Suche, Live-Updates, Collabora

Auch die Suche braucht man jeden Tag. Sie liefert Ergebnisse bei jedem Tastendruck, durchsucht auch Inhalte und per OCR gescannte Dokumente, und wer den Dateinamen vergessen hat, grenzt mit Filter-Chips ein: „letzte Woche, PDF“.

Eine Lehre aus einer Schulklasse: F5 gibt es nicht. Die Lehrerin verteilt Arbeitsblätter über die Cloud, und die erste Hand geht hoch: „Ich hab nichts gekriegt.“ Niemand lädt neu. Deshalb schickt OpenCloud Änderungen per Server-Sent Events an alle offenen Browser.

Und wer Filecloud sagt, meint meist Web Office. Im Vortrag zog Alan ein Dokument hinein, Mary bearbeitete es gleichzeitig, beide sahen die Änderungen live. Dafür ist Collabora integriert, und das funktioniert ohne Zusatzarbeit.

## Barrierefreiheit für alle

Bei Barrierefreiheit, etwa genug Kontrast oder Bedienung ohne Maus, heißt es oft: viel Aufwand für wenige. Bei uns hat es Klick gemacht, als wir verstanden haben, dass sie alle betrifft. Die meisten Einschränkungen sind vorübergehend oder hängen von der Situation ab: ein gebrochener Arm, oder ein Kind auf dem Arm, sodass nur eine Hand frei ist. Die WCAG, in Deutschland die BITV, sind eine sehr gute Vorlage für gute Bedienbarkeit.

## Föderation wie bei E-Mail

Ein weiteres Learning: Tech-Narzissmus vermeiden. Würde man E-Mail heute erfinden, könnte Gmail wohl nur mit Gmail reden und Outlook nur mit Outlook, so wie bei vielen Messengern. Dass E-Mail föderiert ist, ist kein Zufall.

Föderation allein reicht aber nicht. In der Pandemie wollten Gesundheitsämter verschiedener Bundesländer täglich aktuelle Daten austauschen. Sie schickten E-Mails mit Anhang: nach 24 Stunden veraltet, und das Postfach wird zur Dateiablage. Besser ist eine Freigabe von Cloud zu Cloud. Das Protokoll dafür heißt Open Cloud Mesh (OCM) und wird unter anderem von ownCloud, Nextcloud, OpenCloud und CERNBox unterstützt. Man arbeitet wie in einer gemeinsamen Cloud, die Daten bleiben aber auf dem Ursprungsserver, und es gibt keinen zentralen Anbieter. Die Standardisierung bei der IETF hat Giuseppe Lo Presti vom CERN stark vorangetrieben.

## Spaces statt Spaghetti-Shares

Klassisches Teilen ist kaputt, und das war einer der Hauptgründe für den Neuanfang. Alan teilt den Ordner „Projekt“ mit Mary. Dann verlässt Alan die Organisation, und seine Dateien gehen mit. Für Mary ist das Datenverlust, für die Admins ein Support-Ticket. Mal vier genommen ergibt das, was wir Spaghetti-Shares nennen.

Unsere Antwort sind Spaces. Den persönlichen Bereich gibt es weiterhin, die gemeinsame Arbeit liegt in Spaces, und die gehören der Organisation. Jeder Space hat ein eigenes Speicherkontingent und kann mehrere Space-Manager haben statt eines einzigen Besitzers. Geht jemand, sind andere noch da und regeln das selbst, ohne Ticket.

Aus dem Publikum kam der Hinweis, dass persönliche Daten aus rechtlichen Gründen getrennt bleiben müssen. Dafür gibt es den persönlichen Space: Was dort liegt, behandeln wir als persönliche Daten.

## Metadaten auf der Festplatte

Self-Hosting muss so einfach sein wie SaaS, sonst wandern alle zu SaaS. Die Komponente, die im Betrieb die meisten Probleme macht, ist die Datenbank. Warum, und warum wir die Metadaten deshalb direkt auf dem Storage speichern, steht ausführlich im [SFSCON-Post](/open-source-fehler/).

Klaas ergänzte, was dabei oft untergeht. Eine Datenbank hat man weniger zum Speichern als zum Finden, und dieses Problem verschwindet nicht. OpenCloud baut deshalb dynamische Caches in einem NATS-Cluster auf. Andere Komponenten bringen ihre eigenen Datenbanken mit, etwa Keycloak mit Postgres. Die Metadaten lagen anfangs nur in erweiterten Dateiattributen, deren Größe je nach Dateisystem begrenzt ist. Deshalb schreibt OpenCloud zusätzlich pro Datei eine MessagePack-Datei, eine Art binäres JSON. Für Admins heißt das: Backups, Snapshots auf Dateisystemebene und Migrationen etwa per rclone, ohne Datenbank und Storage synchron halten zu müssen.

## Microservices mit festen APIs

In der PHP-Architektur, erklärte Klaas, konnte jeder Codepfad auf alle anderen Bereiche zugreifen, und Plugins liefen im selben Kontext. Eine veraltete App konnte das ganze System lahmlegen. OpenCloud besteht aus vielen kleinen Diensten mit klar abgegrenzten Aufgaben, die nur über definierte, versionierte APIs miteinander reden, die CS3 APIs. Fällt ein Dienst aus, bleibt der Rest stehen. Außerdem sind asynchrone, lang laufende Prozesse möglich, was in PHP schwierig ist.

## Lesbarer Dateibaum, direkter Zugriff

Klaas' Lieblingsthema. Früher speicherte OpenCloud Dateien im DecomposedFS: Ordner, die aus Datei-IDs gebildet werden, etwa `nodes/8c/9f/…`. Für die Maschine effizient, für Admins eine Zumutung, denn wo liegt mein Foto? Das Feedback war immer dasselbe: alles super, nur das proprietäre Format wollen wir nicht. Heute schreibt OpenCloud mit PosixFS einen menschenlesbaren Dateibaum. Fehlt eine Datei, kopiert man sie zurück. Die Auflösung von IDs zu Pfaden übernimmt ein eigener Index.

Damit kann unter kontrollierten Bedingungen auch ein Gerät an OpenCloud vorbei auf den Storage schreiben, zum Beispiel ein Mikroskop. OpenCloud bemerkt die neuen Dateien und zeigt sie sofort in Web UI und Clients. Auf lokalen Dateisystemen meldet inotify die Änderungen, bei GPFS und CephFS kommen die Ereignisse über Kafka, und unser Partner Leil hat SaunaFS angebunden. NFS unterstützen wir dafür nicht, weil das Protokoll kaum Benachrichtigungen erlaubt.

## Compose, Helm und ein Curl-Befehl

Danach stellte Klaas die Wege zur Installation vor. Für die meisten im Saal am interessantesten ist das offene Repository `opencloud-compose`: Dateien, Kalender, Web Office, Suche, OCR und Let's Encrypt, vorkonfiguriert, per `.env`-Datei ein- und ausschaltbar. Klonen, starten, läuft. Das passt für eine einzelne VM ohne Hochverfügbarkeit, und weil OpenCloud deutlich sparsamer ist als eine vergleichbare PHP-Plattform, reicht ein aktueller Raspberry Pi. Für große Installationen bekommen Kunden ein Helm-Chart für Kubernetes, mit dem sich einzelne Dienste nachskalieren lassen, etwa die rechenintensive Vorschaubilderzeugung bei einer Medienfirma. Zum Ausprobieren startet `curl -L https://opencloud.eu/install | /bin/bash` ohne sudo eine lokale Instanz.

## Erweiterungen und Release-Zyklus

Erweitern lässt sich OpenCloud vor allem im Web, als eigene App in der Web UI oder als Bereich in der Oberfläche. Aus der Community gibt es unter anderem einen NES-Emulator, Draw.io, einen DICOM-Viewer für Röntgenbilder und Pastebin.

Zum Schluss die zwei Release-Typen. Nach jedem dreiwöchigen Sprint erscheint ein Rolling Release mit den Neuerungen. Etwa alle sechs Monate kommt ein Production Release, das wir kommerziell unterstützen und länger pflegen. Kleine Instanzen und Community-Installationen fahren gut mit Rolling.

## Wesentliches, Teams, Zuverlässigkeit

Klaas fasste den Vortrag in drei Punkten zusammen:

1. Die Oberfläche auf das Wesentliche reduzieren.
2. Teilen für Teams denken, nicht für Einzelpersonen.
3. Dinge einfach und zuverlässig halten, statt sie ins Endlose zu verkünsteln.

## Aus der Fragerunde

Den letzten Verwalter eines Space kann man nicht entfernen, ohne vorher einen neuen einzusetzen. Ohne Datenbank bleibt OpenCloud schnell, wenn das Dateisystem genug IOPS liefert; den Rest erledigen Key-Value-Caches in NATS, die nicht dauerhaft gespeichert werden. Verschlüsselung auf dem Storage geschieht in der Schicht darunter, Klaas hat das etwa mit gocryptfs aufgesetzt.

Und warum liegt der Code eines Projekts, das für ein dezentrales Netz eintritt, auf GitHub? Das ist ein Kompromiss, mit dem wir nicht glücklich sind. Bisher fehlt eine Alternative mit der Kraft von GitHub, und das ist ein Baustein, der der Souveränität in Europa noch fehlt.

Diesen Vortrag habe ich auch gehalten: [auf der FrOSCon 2025](/filecloud-froscon/) und [beim WICMP11 in Erlangen](/filecloud-wicmp/).

## Quellen

- [OpenCloud: Learnings für eine einfache, stabile Filecloud](https://chemnitzer.linux-tage.de/2026/de/programm/beitrag/356), Chemnitzer Linux-Tage
- [Aufzeichnung Chemnitzer Linux-Tage 2026](https://media.ccc.de/v/clt26-356-opencloud-learnings-fur-eine-einfache-stabile-filecloud), media.ccc.de
- [Unsere Learnings für eine einfache, stabile Filecloud (Short Paper, PDF)](https://chemnitzer.linux-tage.de/2026/media/programm/shortpaper/356.pdf), Chemnitzer Linux-Tage
- [Open Cloud Mesh (Internet-Draft)](https://www.ietf.org/archive/id/draft-lopresti-open-cloud-mesh-00.html), IETF
- [opencloud-compose](https://github.com/opencloud-eu/opencloud-compose), OpenCloud, GitHub
