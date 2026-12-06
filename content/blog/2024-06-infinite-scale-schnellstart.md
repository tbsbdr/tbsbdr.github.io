---
date: 2024-06-29
title: "Schnellstart mit ownCloud Infinite Scale"
kicker: "Vortrag · openSUSE Conference 2024"
description: "Wer selbst hostet, bezahlt mit Umstellungsaufwand für Nutzer und voller Verantwortung für Admins. ownCloud Infinite Scale sollte den Komfort von SaaS auf den eigenen Server bringen: eine Weboberfläche, die sich wie eine Desktop-App bedienen lässt und Änderungen sofort zeigt, Spaces, die beim Jobwechsel nicht verwaisen, und keine SQL-Datenbank. Mit Docker Compose läuft es in wenigen Minuten. Mein Vortrag auf der openSUSE Conference 2024 zum Nachlesen."
teaser: "Oberfläche ohne Neuladen, Spaces statt verwaister Dateien, Metadaten am Speicher und Docker Compose in Minuten: ownCloud Infinite Scale im Schnellstart."
themen: [Vortrag, Tech, Souveränität]
image: images/posts/infinite-scale-schnellstart.svg
slug: infinite-scale-schnellstart
---

> **Vortrag:** „Quick Start with ownCloud Infinite Scale“, openSUSE Conference 2024, Nürnberg, 29. Juni 2024, 20 Minuten, Englisch. [Video bei media.ccc.de](https://media.ccc.de/v/4662-quick-start-with-owncloud-infinite-scale) · [Video auf YouTube](https://www.youtube.com/watch?v=sbi0ZQ94tas)
{.vortrag}

Damals war ich bei ownCloud Produktmanager für Infinite Scale. Infinite Scale ist eine Dateicloud zum Selbsthosten und der Nachfolger des PHP-basierten ownCloud, das sich eine Vorgeschichte mit Nextcloud teilt. Es ist komplett in Go neu geschrieben, mit einer Microservice-Architektur, unter der Apache-2-Lizenz. Auf der openSUSE Conference habe ich erklärt, was es anders macht und wie man startet.

## Der Preis des Selbsthostens

Ich betreibe zu Hause ein Homelab, vor allem aus Spaß. Selbsthosten bringt aber auch Privatsphäre, Unabhängigkeit und Compliance, allen voran die DSGVO. Gerade in Zeiten politischer Spannungen will man nicht aus einem SaaS-Dienst ausgesperrt werden.

Das hat einen Preis. Wenn ich meiner Familie meine eigene Cloud einrichte, sagt niemand danke für die neue Oberfläche. Es heißt: Warum sieht das nicht aus wie OneDrive oder Google Drive? Admins pflegen den ganzen LAMP-Stack und sind zu 100 Prozent verantwortlich, wenn etwas nicht läuft. Auf einen SaaS-Anbieter zeigen kann man dann nicht.

Unser Ideal war deshalb, den Komfort von SaaS auf den eigenen Server zu bringen. Der Weg dahin heißt Einfachheit, und auf der Folie stand ein Satz aus der Unix-Philosophie von 1978: „Make each program do one thing well.“ Für uns hieß das Dateien teilen, und zwar gut, ohne Chat- oder Videofunktion.

## Bedienung wie auf dem Desktop

Die Weboberfläche haben wir komplett neu geschrieben, mit Fokus auf Barrierefreiheit. Die betrifft nicht nur Menschen im Rollstuhl oder Blinde. Wer ein Baby auf dem Arm hat und nur eine Hand für die Tastatur frei, profitiert genauso. Irgendwann sind wir alle betroffen.

Die Oberfläche ist API-getrieben und vom Server entkoppelt, nur ein weiterer Client wie die Desktop- und Mobil-Apps. Man könnte also auch einen eigenen schreiben, und ich kenne einen Fall, in dem das passiert ist.

Sie folgt vertrauten Mustern. Wer die Web-UI zum ersten Mal öffnet, probiert Drag and Drop und Tastenkürzel wie Kopieren und Einfügen. Im Video habe ich gezeigt: Mehrfachauswahl mit Shift und Cmd, Auswahl per Tastatur, Strg+A, Drag and Drop auf die Brotkrümelnavigation, Kontextmenü mit der rechten Maustaste. Das sind Grundlagen, aber sie machen den Unterschied.

## Rollen statt Häkchen

Früher konnte man beim Teilen jedes einzelne Recht setzen: ansehen, herunterladen, hochladen, bearbeiten. Wir haben das zu Rollen wie „Can view“ und „Can edit“ zusammengefasst. Das senkt die kognitive Last und verhindert Fehler.

Für Links gilt dasselbe. Ihre Passwortregeln lassen sich an die Vorgaben der eigenen Firma anpassen, ab Werk folgen sie den Empfehlungen des BSI. Dazu kommt eine Liste verbotener Passwörter, weil etwa „Password1!“ zwar jede Regel erfüllt, aber zu oft benutzt wird.

## Änderungen ohne Neuladen

Am meisten freut mich, dass Änderungen sofort ankommen. In ownCloud 10 dauerte es etwa 10 Sekunden, bis Änderungen anderer erschienen, oder man musste neu laden, was normale Nutzer nie tun. In der Demo lädt Albert eine Datei hoch und benennt sie um, und bei Marie ist alles sofort da. Marie legt eine Markdown-Datei an, und als sie speichert, aktualisiert sich bei Albert die Dateigröße.

Auch die Suche reagiert mit jedem Tastendruck und zeigt eine Vorschau der Treffer. Ab Werk durchsucht sie auch Inhalte und hebt den Suchbegriff darin hervor. Filter grenzen ein: nur im Dateinamen, nur gestern geändert, nur Dokumente, nur im aktuellen Ordner oder in allen Dateien.

## Spaces statt verwaister Dateien

Die wichtigste Änderung für Nutzer betrifft das Teilen. Albert und Marie arbeiten am selben Projekt, Albert hat seine Dateien mit Marie geteilt. Dann wechselt Albert den Job, und Marie kommt nicht mehr an die Dateien. Das ist häufig, und genau hier wird Teilen kompliziert.

Deshalb gibt es Spaces, besondere Ordner mit einem oder mehreren Managern. Die Manager sind die Torwächter des Space und können weitere Manager ernennen, sodass die Verantwortung auf mehreren Schultern liegt. Geht Albert, macht er vorher Marie zur Managerin, und alles bleibt, wie es ist. Ein Ticket beim Admin braucht es dafür nicht. Spaces können außerdem eine eigene Quota haben.

Bei Hunderten von Spaces will man irgendwann aufräumen. Dafür gibt es die Rolle Space Admin. Sie sieht alle Spaces, ihre Manager und das letzte Änderungsdatum, aber nicht den Inhalt. So kann man die Manager fragen, ob ein Space noch gebraucht wird.

## Metadaten am Speicher

Im Backend ist die Herausforderung das Datenwachstum, weltweit wachsen Daten exponentiell. Mit dem alten ownCloud stießen wir an die Grenzen der Datenbank und brauchten eine zweite Datenbank oder einen Galera-Cluster, dann Leute, die ihn betreiben können. Hat man sie nicht im Haus, muss man sie einstellen. Auf meiner Folie stiegen die Gesamtkosten mit der Last steil an, wobei Last die Zahl der Nutzer, Dateien oder Anfragen sein kann oder die Größe des Speichers. Infinite Scale sollte diese Kurve abflachen.

Der erste Schritt: keine SQL-Datenbank. Die Metadaten, etwa mit wem eine Datei geteilt ist, lagen früher in der Datenbank. Jetzt liegen sie direkt am Speicher. Man skaliert also mit dem Speicher, und wer wachsen will, hängt neue Platten an. Außerhalb des Speichers gibt es keinen Zustand, was die Architektur fit für Cloud-Umgebungen macht.

Weil wir alles in Go neu geschrieben haben, laufen Aufgaben asynchron und parallel. Lädt jemand Tausende Urlaubsfotos hoch, mussten früher alle Vorschaubilder erzeugt werden, und das konnte das ganze System bremsen. Jetzt passiert das in einem eigenen Prozess im Hintergrund. Man arbeitet weiter, und irgendwann sind die Vorschaubilder da.

Dazu kommt ein konsequent API-getriebenes Design: WebDAV, gRPC zwischen den Diensten, LibreGraph als Erweiterung der Microsoft Graph API, Open Cloud Mesh zum Teilen mit anderen Systemen, tus für fortsetzbare Uploads und WOPI von Microsoft für die gemeinsame Arbeit an Office-Dokumenten, das auch ONLYOFFICE und Collabora nutzen.

## 1,6 Millionen Schüler

Als großes Beispiel habe ich die bayerische Schulcloud gezeigt. Zum Zeitpunkt des Vortrags waren dort 1,6 Millionen Schülerinnen und Schüler an 6.200 Schulen aktiv. Jede Klasse bekommt Spaces wie „Physik 8a“ oder „Sport 8a“. Zum neuen Schuljahr übernimmt die neue Lehrkraft einfach den Space. Viel genutzt werden die iPad-App und Web Office. Für das Projekt entstanden Integrationen mit dem Messenger Matrix, mit Moodle und GeoGebra. Sie arbeiten als Dateiauswahl, sodass man Dateien direkt aus der Cloud holt und dort ablegt, ohne sie herunterzuladen.

## Start mit Docker Compose

Zum Ausprobieren haben Kollegen aus der Entwicklung, die im Publikum saßen, ein Docker-Compose-Setup vorbereitet. Repository klonen, in der `.env` die eigene Domain eintragen, starten. Wer mit den Standardwerten zufrieden ist, muss sonst nichts ändern. Man bekommt Infinite Scale, Volltextsuche, Collabora als Web Office und ein Let's-Encrypt-Zertifikat, in wenigen Minuten. Wer es lokal ausprobiert, muss die Domain in `/etc/hosts` eintragen und die Zertifikatswarnung bestätigen.

Diesen Vortrag habe ich auch gehalten, ein Jahr zuvor in ähnlicher Form als ownCloud Expert Talk zu Version 3.0: [Spaces statt verwaister Dateien: ownCloud Infinite Scale 3.0](/infinite-scale-3/).

## Quellen

- [Quick Start with ownCloud Infinite Scale](https://media.ccc.de/v/4662-quick-start-with-owncloud-infinite-scale), openSUSE Conference 2024, media.ccc.de
- [Aufzeichnung auf YouTube](https://www.youtube.com/watch?v=sbi0ZQ94tas), openSUSE, YouTube
- [Unix-Philosophie](https://de.wikipedia.org/wiki/Unix-Philosophie), Wikipedia
