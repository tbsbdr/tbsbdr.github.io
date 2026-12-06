---
date: 2024-06-29
title: "Schnellstart mit ownCloud Infinite Scale"
kicker: "Vortrag · openSUSE Conference 2024"
description: "Wer selbst hostet, bezahlt mit Umstellungsaufwand für Nutzer und voller Verantwortung für Admins. ownCloud Infinite Scale sollte den Komfort von SaaS auf den eigenen Server bringen: eine Weboberfläche, die sich wie eine Desktop-App bedienen lässt und Änderungen sofort zeigt, Spaces, die beim Jobwechsel nicht verwaisen, und keine SQL-Datenbank. Mit Docker Compose läuft es in wenigen Minuten. Mein Vortrag auf der openSUSE Conference 2024 zum Nachlesen."
teaser: "Oberfläche ohne Neuladen, Spaces statt verwaister Dateien, Metadaten am Speicher und Docker Compose in Minuten: ownCloud Infinite Scale im Schnellstart."
themen: [Vortrag, Tech, Souveränität]
image: images/posts/infinite-scale-schnellstart/infinite-scale-schnellstart-titel.jpg
slug: infinite-scale-schnellstart
---

> **Vortrag:** „Quick Start with ownCloud Infinite Scale“, openSUSE Conference 2024, Nürnberg, 29. Juni 2024, 20 Minuten, Englisch. [Video bei media.ccc.de](https://media.ccc.de/v/4662-quick-start-with-owncloud-infinite-scale) · [Video auf YouTube](https://www.youtube.com/watch?v=sbi0ZQ94tas)
{.vortrag}

Damals war ich bei ownCloud Produktmanager für Infinite Scale. Infinite Scale ist eine Dateicloud zum Selbsthosten und der Nachfolger des PHP-basierten ownCloud, das sich eine Vorgeschichte mit Nextcloud teilt. Es ist komplett in Go neu geschrieben, mit einer Microservice-Architektur, unter der Apache-2-Lizenz. Hier geht es darum, was Infinite Scale anders macht und wie man startet.

## Der Preis des Selbsthostens

Ich betreibe zu Hause ein Homelab, vor allem aus Spaß. Selbsthosten bringt aber auch Privatsphäre, Unabhängigkeit und Compliance, allen voran die DSGVO. Gerade in Zeiten politischer Spannungen will man nicht aus einem SaaS-Dienst ausgesperrt werden.

Das hat einen Preis. Wenn ich meiner Familie meine eigene Cloud einrichte, sagt niemand danke für die neue Oberfläche. Es heißt: Warum sieht das nicht aus wie OneDrive oder Google Drive? Admins pflegen den ganzen LAMP-Stack und sind zu 100 Prozent verantwortlich, wenn etwas nicht läuft. Auf einen SaaS-Anbieter zeigen kann man dann nicht.

{{< diagramm src="/images/posts/infinite-scale-schnellstart/folie-1-preis.svg" alt="Folie: Aber alles unter Kontrolle zu haben, hat seinen Preis. Für Nutzer: Nutzer müssen etwas Neues lernen, aber: „Ich hasse Veränderung!“, sagen die meisten Nutzer. Für Admins: Wer das klassische PHP-basierte ownCloud 10 hostet, hat neue Pflichten gewonnen: Distribution pflegen, Webserver pflegen, Datenbank pflegen, PHP pflegen. Bonus: Als Admin bekommst du 100 % der Schuld, wenn etwas nicht läuft. Ideal: Den Komfort von SaaS auf das eigene, selbst gehostete System bringen." >}}Folie aus dem Vortrag: Der Preis des Selbsthostens für Nutzer und Admins{{< /diagramm >}}

Unser Ideal war deshalb, den Komfort von SaaS auf den eigenen Server zu bringen. Der Weg dahin heißt Einfachheit, ganz im Sinne der Unix-Philosophie von 1978: „Make each program do one thing well.“ Für uns hieß das Dateien teilen, und zwar gut, ohne Chat- oder Videofunktion.

{{< figure src="/images/posts/infinite-scale-schnellstart/video-1-buehne.jpg" width="800" alt="Tobias Baader mit Mikrofon auf der Bühne der openSUSE Conference 2024, daneben die Folie „But having everything under control comes at a price“ mit den Spalten „For users“ und „For admins“." caption="Auf der openSUSE Conference 2024 in Nürnberg (Screenshot aus der Aufzeichnung, media.ccc.de, CC BY 4.0)" >}}

## Bedienung wie auf dem Desktop

Die Weboberfläche haben wir komplett neu geschrieben, mit Fokus auf Barrierefreiheit. Die betrifft nicht nur Menschen im Rollstuhl oder Blinde. Wer ein Baby auf dem Arm hat und nur eine Hand für die Tastatur frei, profitiert genauso. Irgendwann sind wir alle betroffen.

Die Oberfläche ist API-getrieben und vom Server entkoppelt, nur ein weiterer Client wie die Desktop- und Mobil-Apps. Man könnte also auch einen eigenen schreiben, und ich kenne einen Fall, in dem das passiert ist.

Sie folgt vertrauten Mustern. Wer die Web-UI zum ersten Mal öffnet, probiert Drag and Drop und Tastenkürzel wie Kopieren und Einfügen. Dazu gehören Mehrfachauswahl mit Shift und Cmd, Auswahl per Tastatur, Strg+A, Drag and Drop auf die Brotkrümelnavigation und das Kontextmenü mit der rechten Maustaste. Das sind Grundlagen, aber sie machen den Unterschied.

## Rollen statt Häkchen

Früher konnte man beim Teilen jedes einzelne Recht setzen: ansehen, herunterladen, hochladen, bearbeiten. Wir haben das zu Rollen wie „Can view“ und „Can edit“ zusammengefasst. Das senkt die kognitive Last und verhindert Fehler.

Für Links gilt dasselbe. Ihre Passwortregeln lassen sich an die Vorgaben der eigenen Firma anpassen, ab Werk folgen sie den Empfehlungen des BSI. Dazu kommt eine Liste verbotener Passwörter, weil etwa „Password1!“ zwar jede Regel erfüllt, aber zu oft benutzt wird.

## Änderungen ohne Neuladen

Am meisten freut mich, dass Änderungen sofort ankommen. In ownCloud 10 dauerte es etwa 10 Sekunden, bis Änderungen anderer erschienen, oder man musste neu laden, was normale Nutzer nie tun. Lädt Albert eine Datei hoch und benennt sie um, ist bei Marie alles sofort da. Legt Marie eine Markdown-Datei an und speichert sie, aktualisiert sich bei Albert die Dateigröße.

{{< diagramm src="/images/posts/infinite-scale-schnellstart/folie-2-live-updates.svg" alt="Folie: Schnelle, reaktive Oberfläche. Vorher: Um Änderungen an Dateien zu sehen, musste man etwa 10 Sekunden warten. Oder neu laden. Stichwort „Polling“. Jetzt: Änderungen sind sofort zu sehen. Kein Warten, kein Neuladen nötig. Stichwort „SSE – Server-Sent Events“." >}}Folie aus dem Vortrag: Polling gegen Server-Sent Events{{< /diagramm >}}

{{< figure src="/images/posts/infinite-scale-schnellstart/video-2-live-updates.jpg" width="800" alt="Demo in zwei Browserfenstern: links Albert im Space „Marie and Albert“ mit den Dateien Albert.png und ideas.md, rechts Marie, die ideas.md im Texteditor mit dem Text „Hi Albert! How are you?“ speichert." caption="Albert und Marie im selben Space, Änderungen kommen ohne Neuladen an (Screenshot aus der Aufzeichnung, media.ccc.de, CC BY 4.0)" >}}

Auch die Suche reagiert mit jedem Tastendruck und zeigt eine Vorschau der Treffer. Ab Werk durchsucht sie auch Inhalte und hebt den Suchbegriff darin hervor. Filter grenzen ein: nur im Dateinamen, nur gestern geändert, nur Dokumente, nur im aktuellen Ordner oder in allen Dateien.

## Spaces statt verwaister Dateien

Die wichtigste Änderung für Nutzer betrifft das Teilen. Albert und Marie arbeiten am selben Projekt, Albert hat seine Dateien mit Marie geteilt. Dann wechselt Albert den Job, und Marie kommt nicht mehr an die Dateien. Das ist häufig, und genau hier wird Teilen kompliziert.

Deshalb gibt es Spaces, besondere Ordner mit einem oder mehreren Managern. Die Manager sind die Torwächter des Space und können weitere Manager ernennen, sodass die Verantwortung auf mehreren Schultern liegt. Geht Albert, macht er vorher Marie zur Managerin, und alles bleibt, wie es ist. Ein Ticket beim Admin braucht es dafür nicht. Spaces können außerdem eine eigene Quota haben.

{{< diagramm src="/images/posts/infinite-scale-schnellstart/folie-3-ordner-spaces.svg" alt="Folie: Ordner vs. Spaces, eine Tabelle. Beide können: Teilen und einen Besitzer haben. Nur Spaces können: mehrere Besitzer (Manager) haben, Dateien selbst übertragen (Self-Service), eine Quota setzen, eine Übersicht über alle Spaces bieten und sind personenunabhängig. Ordner können das nicht." >}}Folie aus dem Vortrag: Was Spaces können, was Ordner nicht können{{< /diagramm >}}

Bei Hunderten von Spaces will man irgendwann aufräumen. Dafür gibt es die Rolle Space Admin. Sie sieht alle Spaces, ihre Manager und das letzte Änderungsdatum, aber nicht den Inhalt. So kann man die Manager fragen, ob ein Space noch gebraucht wird.

## Metadaten am Speicher

Im Backend ist die Herausforderung das Datenwachstum, weltweit wachsen Daten exponentiell. Mit dem alten ownCloud stießen wir an die Grenzen der Datenbank und brauchten eine zweite Datenbank oder einen Galera-Cluster, dann Leute, die ihn betreiben können. Hat man sie nicht im Haus, muss man sie einstellen. Die Gesamtkosten steigen dabei mit der Last steil an, wobei Last die Zahl der Nutzer, Dateien oder Anfragen sein kann oder die Größe des Speichers. Infinite Scale sollte diese Kurve abflachen.

Der erste Schritt: keine SQL-Datenbank. Die Metadaten, etwa mit wem eine Datei geteilt ist, lagen früher in der Datenbank. Jetzt liegen sie direkt am Speicher. Man skaliert also mit dem Speicher, und wer wachsen will, hängt neue Platten an. Außerhalb des Speichers gibt es keinen Zustand, was die Architektur fit für Cloud-Umgebungen macht.

Weil wir alles in Go neu geschrieben haben, laufen Aufgaben asynchron und parallel. Lädt jemand Tausende Urlaubsfotos hoch, mussten früher alle Vorschaubilder erzeugt werden, und das konnte das ganze System bremsen. Jetzt passiert das in einem eigenen Prozess im Hintergrund. Man arbeitet weiter, und irgendwann sind die Vorschaubilder da.

Dazu kommt ein konsequent API-getriebenes Design: WebDAV, gRPC zwischen den Diensten, LibreGraph als Erweiterung der Microsoft Graph API, Open Cloud Mesh zum Teilen mit anderen Systemen, tus für fortsetzbare Uploads und WOPI von Microsoft für die gemeinsame Arbeit an Office-Dokumenten, das auch ONLYOFFICE und Collabora nutzen.

{{< diagramm src="/images/posts/infinite-scale-schnellstart/folie-4-backend.svg" alt="Folie: Infinite-Scale-Backend, drei Spalten. Erstens: Um nicht-exponentielle „Kosten“ zu erreichen, mussten wir die Komplexität des Backends senken. Lösungsansatz: Der Storage ist die einzige Quelle der Wahrheit, kein Zustand außerhalb des Storage. Metadaten liegen nicht mehr in einer SQL-Datenbank, um das Split-Brain-Problem zu vermeiden. Datenbank und Storage sind je ein Single Point of Failure. Fällt eines von beiden aus, fällt das ganze System aus. Ab einer gewissen Größe wird das System komplex, fehleranfällig und damit teuer. Zweitens, asynchrone Abläufe: Lass die Nutzer nicht warten, z. B. Virenscan oder Vorschaubilder asynchron im Hintergrund, während der Nutzer weiterarbeiten kann. Drittens, API-getrieben: WebDAV, gRPC, LibreGraph (erweitert die Microsoft Graph API), OCM (Open Cloud Mesh), TUS (fortsetzbare Uploads, tus.io), WOPI." >}}Folie aus dem Vortrag: Storage als einzige Quelle der Wahrheit, asynchron und API-getrieben{{< /diagramm >}}

## 1,6 Millionen Schüler

Ein großes Beispiel ist die bayerische Schulcloud. Zum Zeitpunkt des Vortrags waren dort 1,6 Millionen Schülerinnen und Schüler an 6.200 Schulen aktiv. Jede Klasse bekommt Spaces wie „Physik 8a“ oder „Sport 8a“. Zum neuen Schuljahr übernimmt die neue Lehrkraft einfach den Space. Viel genutzt werden die iPad-App und Web Office. Für das Projekt entstanden Integrationen mit dem Messenger Matrix, mit Moodle und GeoGebra. Sie arbeiten als Dateiauswahl, sodass man Dateien direkt aus der Cloud holt und dort ablegt, ohne sie herunterzuladen.

{{< diagramm src="/images/posts/infinite-scale-schnellstart/folie-5-schulcloud.svg" alt="Folie: Anwendungsfall Bayerische Schulcloud. Im Produktivbetrieb: 1.600.000 Schülerinnen und Schüler, 116.000 Lehrkräfte, 6.200 Schulen. Beliebte Anwendungen: Spaces zum Organisieren der Schulfächer, die ownCloud-iPad-App, Web Office. Integrationen: Matrix Messenger, Moodle, GeoGebra (Tafel)." >}}Folie aus dem Vortrag: Die bayerische Schulcloud in Zahlen{{< /diagramm >}}

## Start mit Docker Compose

Zum Ausprobieren haben Kollegen aus der Entwicklung ein Docker-Compose-Setup vorbereitet. Repository klonen, in der `.env` die eigene Domain eintragen, starten. Wer mit den Standardwerten zufrieden ist, muss sonst nichts ändern. Man bekommt Infinite Scale, Volltextsuche, Collabora als Web Office und ein Let's-Encrypt-Zertifikat, in wenigen Minuten. Wer es lokal ausprobiert, muss die Domain in `/etc/hosts` eintragen und die Zertifikatswarnung bestätigen.

{{< diagramm src="/images/posts/infinite-scale-schnellstart/folie-6-docker.svg" alt="Folie: Docker-Schnellstart für Infinite Scale. Befehle: git clone https://github.com/owncloud/ocis.git --depth 1, cd ocis/deployments/examples/ocis_full, nano .env, dort die eigene Domain eintragen, docker-compose up -d. Dann im Browser https://your-domain öffnen. Hinweis: Lokal muss man /etc/hosts anpassen und die Warnungen zum ungültigen Zertifikat akzeptieren. Mehr dazu unter https://owncloud.dev/ocis/deployment/ocis_full/. Ziel: ein guter Ausgangspunkt für einen Produktivbetrieb mit minimalem Aufwand, an die eigenen Bedürfnisse anpassbar. Standardkomponenten: Infinite Scale, Volltextsuche, Collabora Online als Web Office, Let's Encrypt für SSL-Zertifikate über den Reverse Proxy Traefik." >}}Folie aus dem Vortrag: Infinite Scale mit Docker Compose in wenigen Minuten{{< /diagramm >}}

Diesen Vortrag habe ich auch gehalten, ein Jahr zuvor in ähnlicher Form als ownCloud Expert Talk zu Version 3.0: [Spaces statt verwaister Dateien: ownCloud Infinite Scale 3.0](/infinite-scale-3/).

## Quellen

- [Quick Start with ownCloud Infinite Scale](https://media.ccc.de/v/4662-quick-start-with-owncloud-infinite-scale), openSUSE Conference 2024, media.ccc.de
- [Aufzeichnung auf YouTube](https://www.youtube.com/watch?v=sbi0ZQ94tas), openSUSE, YouTube
- [Unix-Philosophie](https://de.wikipedia.org/wiki/Unix-Philosophie), Wikipedia
