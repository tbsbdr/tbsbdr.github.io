---
date: 2025-08-16
title: "Vom Fork bis zum File Observer: 8 Learnings für eine stabile Filecloud"
kicker: "Vortrag · FrOSCon 2025"
description: "Auf der FrOSCon 2025 haben Klaas Freitag und ich acht Learnings aus 14 Jahren Filecloud vorgestellt, ein halbes Jahr nach dem Fork von OpenCloud. Es ging um eine Oberfläche, die erst auf Klick ins Detail geht, um Spaces gegen Spaghetti-Shares und um Metadaten auf dem Storage statt in der Datenbank. Klaas zeigte, wie Dateien an OpenCloud vorbei auf den Storage kommen und trotzdem sofort im Browser erscheinen. Am Ende ein Ausblick auf eine souveräne Groupware."
teaser: "Details erst auf Klick, Spaces gegen Spaghetti-Shares, Metadaten ohne Datenbank: 8 Learnings aus 14 Jahren Filecloud, auf der FrOSCon 2025."
themen: [Vortrag, Tech, UX]
image: images/posts/filecloud-froscon/filecloud-froscon-titel.jpg
slug: filecloud-froscon
---

> **Vortrag:** „OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud“, FrOSCon 2025, Sankt Augustin, 16. August 2025, mit Klaas Freitag, etwa 60 Minuten, Deutsch. [Video auf media.ccc.de](https://media.ccc.de/v/froscon2025-3287-opencloud_unsere_learnings_fur_eine_einfache_stabile_filecloud) · [Video auf YouTube](https://www.youtube.com/watch?v=mryL22AgXaI)
{.vortrag}

Klaas ist CTO von OpenCloud, ich bin Produktmanager. Was Smaug, der reichste fiktionale Charakter, damit zu tun hat, steht im [Post zur SFSCON](/open-source-fehler/). Kurz: Die Realität hat die Fiktion überholt, diese Zentralisierung bedroht ein freies, dezentrales Internet, und OpenCloud ist für mich einer von vielen Bausteinen dagegen. Das ist auch ein politisches Statement.

Deshalb steht OpenCloud unter freien Lizenzen. Geld verdienen wir mit Support und Services. Auf Mastodon hat sich neulich jemand entschuldigt, dass er „nur“ testet und Feedback gibt. Genau solche Beiträge brauchen wir, nicht nur Code.

Privat sage ich: OpenCloud ist sowas wie OneDrive, nur ohne Schnüffeleien. Sie soll für Sysadmins einfach zu installieren und zu pflegen sein. Für mich sind sie die Helden, weil die ganze Last des Systems auf ihnen liegt.

## Neu, aber seit 2019 im Code

Die häufigste Frage: OpenCloud ist ganz neu, kann ich das schon produktiv einsetzen? Ja. Die Filesharing-Szene hat zwei Linien. Die PHP-Linie beginnt 2010 mit ownCloud und dem Fork Nextcloud 2016. Die Go-Linie begann 2019 mit Infinite Scale, angestoßen vom CERN, das die ersten Zeilen geschrieben hat. Diesen Code haben wir geforkt. 2022 hatte er seine Feuertaufe in einer Installation mit 2 Millionen Nutzern und 51 Petabyte Speicher, die heute noch läuft.

{{< diagramm src="/images/posts/filecloud-froscon/folie-1-codebase.svg" alt="Zeitleiste der Codebasis in zwei Bändern. Unten PHP: ownCloud 2011, davon abgezweigt Nextcloud 2016. Oben Go, modular: Infinite Scale 2019, davon als Fork „Copy Paste“ abgezweigt OpenCloud 2025. Hinweis an der Infinite-Scale-Linie: 2022 erstes großes Produktiv-Deployment mit 2 Mio. Usern und 51 Petabyte Storage, und viele andere." >}}Folie aus dem Vortrag: die beiden Linien der Codebasis, PHP und Go.{{< /diagramm >}}

## Details erst auf Klick

Das erste Learning heißt KISS, Keep it simple, stupid. Beim Teilen steht in der Liste, dass Mary eine Datei mit „Can view“ sieht. Was das bedeutet, nämlich ansehen und herunterladen, sieht man erst auf Klick. Das Prinzip heißt Progressive Disclosure: Was eine normale Nutzerin beim ersten Besuch braucht, steht vorn, mehr gibt es auf Klick, etwa über die drei Punkte im Kontextmenü.

{{< figure src="/images/posts/filecloud-froscon/video-1-teilen-rollen.jpg" width="800" alt="OpenCloud-Weboberfläche: Dateiliste im persönlichen Ordner, rechts das Teilen-Panel für „Cosmic Images 1.png“. Mary Kenneth Keller hat die Rolle „Can view“, im aufgeklappten Menü steht darunter „View and download“, als Alternative „Can edit“ mit „View, download and edit“." caption="Was „Can view“ bedeutet, steht erst im aufgeklappten Menü (Screenshot aus der Aufzeichnung, media.ccc.de, CC BY 4.0)" >}}

Power-User können in ihren Einstellungen zum Beispiel WebDAV-Pfade einblenden lassen. Der Standard geht aber davon aus, dass man kein Power-User ist.

Zu KISS gehört Secure by Design. Öffentliche Links landen in Logdateien oder im Browserverlauf, das BSI fordert deshalb ein Passwort. Dafür bedankt sich keine Nutzerin, also erzeugt OpenCloud auf Knopfdruck eines, das den Regeln entspricht.

## Suche mit OCR und Filter-Chips

Die Suche aktualisiert die Treffer bei jedem Tastendruck, durchsucht auch den Inhalt und per Texterkennung gescannte Dokumente. Wer den Dateinamen vergessen hat, filtert mit Chips nach „letzte Woche bearbeitet“ oder „Tabelle“. Das alles kommt ohne zusätzliches Elasticsearch. Für Web Office ist Collabora integriert, man sieht den Cursor der anderen Nutzerin live im Browser.

{{< figure src="/images/posts/filecloud-froscon/video-2-web-office.jpg" width="800" alt="Folie zu Web Office mit Collabora (Writer, Impress, Calc, Draw, Anbindung über WOPI), daneben ein in OpenCloud geöffnetes Dokument mit „Hello World! Hello Alan!“ und dem Cursor einer zweiten Person mit Namensschild." caption="Gemeinsam bearbeiten in Collabora, der Cursor der anderen Person ist live zu sehen (Screenshot aus der Aufzeichnung, media.ccc.de, CC BY 4.0)" >}}

## F5 gibt es nicht

Learning zwei kam aus der Schule. Die Lehrerin teilt digital Arbeitsblätter aus, und die ersten Hände gehen hoch: „Ich hab nichts bekommen.“ Sie hätten F5 drücken müssen, aber das macht niemand, schon gar nicht auf dem Tablet. Deshalb abonniert der Browser Server-Sent Events, und neue Dateien erscheinen beim anderen Nutzer ohne Neuladen.

## Rechtsklick wie auf dem Desktop

Learning drei: Nutzerinnen hassen Veränderungen, ich auch. Über ein eigenes Kontextmenü im Browser kann man endlos diskutieren. Entschieden haben es die Nutzer, denen egal ist, ob sie im Browser oder auf dem Desktop sind. Also gibt es Rechtsklick, dieselben Tastenkürzel, Mehrfachauswahl mit Shift und Maus, Drag and Drop und die gewohnten Farben, Tabellen grün, PDF rot.

## Barrierefreiheit betrifft alle

Learning vier: Barrierefreiheit ist dein Freund. Gemeint sind etwa hoher Kontrast oder Bedienung ohne Maus. Die häufigste Reaktion, auch meine: viel Aufwand für wenige. Geholfen hat die Unterscheidung zwischen dauerhaften, vorübergehenden und situativen Einschränkungen. Ein gebrochener Arm ist vorübergehend, ein Baby auf dem Arm situativ. Wer eine Brille trägt und mit Strg und Plus zoomt, nutzt Barrierefreiheit. Die WCAG beschreiben, wie es geht. Man muss das Rad nicht neu erfinden.

## Spaces gegen Spaghetti-Shares

Learning fünf war eines der härtesten: Dateifreigaben sind kaputt. Alan legt ein Projekt in seinem persönlichen Ordner an und teilt es mit Mary. Dann verlässt Alan die Organisation, und seine Dateien werden gelöscht. Für Mary ist das Datenverlust. Dazu belastet das Projekt Alans persönliches Kontingent, und die Übertragung erzeugt Support-Tickets. Vier Dateien mit vier Personen ergeben Spaghetti-Shares, bei 500 Dateien und 100 Personen blickt niemand mehr durch.

Neben dem persönlichen Ordner gibt es deshalb Spaces. Dort sollten 99 Prozent der Arbeitsdateien liegen, denn Spaces gehören der Organisation. Alan kann selbst weitere Verwalter benennen, ohne Admin. Ist er weg, kümmern sich die anderen. Jeder Space hat ein eigenes Kontingent. Und im persönlichen Bereich kann man in Ruhe Bilder von englischen Motorrädern sammeln.

{{< diagramm src="/images/posts/filecloud-froscon/folie-3-spaces.svg" alt="Dateien richtig teilen mit Spaces. 1) Spaces gehören der Organisation. 2) Spaces können von mehreren Personen verwaltet werden. 3) Spaces haben ein eigenes Speicherkontingent. Daneben ein durchgestrichener persönlicher Ordner und, davon getrennt, vier Spaces mit ihren Mitgliedern; Kronen markieren die Verwalter, mal eine, mal zwei Personen pro Space." >}}Folie aus dem Vortrag: Spaces gehören der Organisation und haben mehrere Verwalter.{{< /diagramm >}}

## Aus der Kurve eine Gerade

Braucht es noch eine Filecloud? Wir haben Last gegen Gesamtkosten aufgetragen, von Hardware bis zur Schulung, etwa für einen Galera-Cluster. Mit der PHP-Architektur stiegen die Kosten irgendwann exponentiell. Daher der Name Infinite Scale: Das System soll linear skalieren.

Die Komponente mit den meisten Problemen war klar die Datenbank. Beim Upload gehen die Metadaten in die Datenbank und die Datei selbst auf den Storage. Sind beide nicht konsistent, ist die Datei aus Sicht der Anwendung verloren. Wir speichern die Metadaten deshalb direkt auf dem Storage. Eine Datenbank gibt es noch, aber nur als Cache, der sich neu aufbauen lässt. Man braucht kein Datenbankwissen mehr, das System wächst mit dem Storage, und es gibt nur eine Quelle der Wahrheit.

{{< diagramm src="/images/posts/filecloud-froscon/folie-4-metadaten.svg" alt="Lösung: Metadaten auf dem Storage speichern. Das System gewinnt massiv an Zuverlässigkeit, es ist kein Datenbankwissen mehr notwendig, das System skaliert mit dem Storage, und es gibt eine Quelle der Wahrheit. Daneben eine Lagerhalle mit langen Regalreihen." >}}Folie aus dem Vortrag: die Metadaten liegen auf dem Storage.{{< /diagramm >}}

Ausgereift ist das trotzdem: Die Codebasis ist fast 5 Jahre alt, die große Installation läuft seit 2022.

## Microservices statt Monolith

Learning acht: Unsere monolithische Architektur hat ihre Schwierigkeiten. In PHP baut jede Anfrage einen gemeinsamen Codebaum im Speicher, und jeder Codepfad kommt an alles heran. Ein Fehler in einem Plugin kann das ganze System stören. OpenCloud trennt die Aufgaben in einzelne Dienste. Hat einer ein Problem, fällt nur er aus, was bei einem zentralen Dienst natürlich relativ ist. Und weil die Dienste langlebig sind, wird Asynchronität einfacher.

{{< figure src="/images/posts/filecloud-froscon/video-3-buehne.jpg" width="800" alt="Klaas Freitag und Tobias Baader auf der Bühne der FrOSCon, daneben die Folie „9. Learning: Unsere monolithische Architektur skaliert nicht“." caption="Klaas Freitag und ich beim letzten Learning (Screenshot aus der Aufzeichnung, media.ccc.de, CC BY 4.0)" >}}

## File Observer

Zu ownCloud-Zeiten war es „bei Todesstrafe verboten“, im Dateisystem herumzufummeln, und das hat Klaas immer gestört. OpenCloud schreibt einen menschenlesbaren Dateibaum, und in einer kontrollierten Umgebung können Admins und Skripte Dateien direkt in Spaces legen. Für Klaas war es ein Meilenstein, auf der Konsole zu kopieren und die Dateien im Browser auftauchen zu sehen, ohne Reload.

Lokal meldet inotify die Änderungen, wobei etwa ein Verschieben aus den Meldungen zu erkennen Bastelei braucht. GPFS und CephFS schicken ihre Meldungen über Kafka. Klaas hat so seine alte ownCloud in Minuten umgezogen. Backups werden einfacher: Ein Snapshot des Dateisystems reicht, beim Restore kopiert man die Datei zurück. Auch Fachanwendungen oder Geräte, die nur Dateien schreiben, lassen sich so anbinden.

{{< diagramm src="/images/posts/filecloud-froscon/folie-5-file-observer.svg" alt="File System Notifications. Lokales Dateisystem: Inotify. Netzwerk-Dateisysteme: GPFS mit Watchfolder via Kafka, CephFS mit FCN via Kafka, NFS hat kein File-Observer-Feature. OpenCloud arbeitet die Warteschlange ab und aktualisiert Metadaten und Clients. Diagramm: Ein Laptop greift auf OpenCloud zu, OpenCloud schreibt auf den Storage (Ceph, GPFS), der Storage meldet Änderungen an Kafka, und Kafka tauscht sich mit OpenCloud aus." >}}Folie aus dem Vortrag: wie Änderungen im Dateisystem bei OpenCloud ankommen.{{< /diagramm >}}

Und die Migration aus PHP-Clouds? Das hängt von Datenmenge, Nutzerzahl und Organisation ab. Es geht über WebDAV oder per Kopie in den neuen Dateibaum, man muss sich beide Systeme ansehen.

## Compose, Helm und Raspberry Pi

Die Empfehlung ist Docker Compose mit dem vorkonfigurierten Beispiel samt Identity Management, Web Office und OCR. Der beliebteste Fehler ist eine falsch eingerichtete Namensauflösung. Das passt für eine VM ohne Hochverfügbarkeit, die man laut Klaas selten wirklich braucht. Für Kubernetes gibt es Helm-Charts, für Kunden ausgefeiltere als die der Community. Automatisch herunterzuskalieren war ein eigenes Learning. Zum Ausprobieren startet ein `curl`-Befehl ohne sudo eine lokale Instanz.

Und obwohl wir ständig von 2 Millionen Nutzern reden: OpenCloud läuft auch auf einem Raspberry Pi oder einem Celeron J5105 mit etwa 5 Watt im Leerlauf.

## Erweiterungen und Releases

Erweiterungen gibt es als ganze Apps, etwa Spiele, oder als Infos in der Seitenleiste, etwa Bild-Metadaten. Aus der Community kommen unter anderem ein E-Book-Reader und ein DICOM-Viewer. Wichtig ist uns ein Qualitätsstandard, denn schlecht gepflegte Erweiterungen schaden allen.

Production Releases erscheinen zweimal im Jahr mit voller Qualitätssicherung, auf Wunsch als LTS. Rolling Releases kommen nach jedem dreiwöchigen Sprint und reichen für zu Hause. Kunden zahlen für Support, Helm-Charts für Hochverfügbarkeit, LTS, Branding, Setup und Migration.

## Souveräne Groupware

Das nächste Ziel ist eine souveräne Groupware aus einem Guss, als Ersatz für Outlook und Teams. Mail, Kalender, Kontakte, Videokonferenz, Dateien und Chat sollen technisch und in der Oberfläche zusammenpassen, statt wie Frankenstein zusammengestöpselt zu sein, mit einer gemeinsamen Datenbasis. OpenCloud ist dafür die unterste Schicht.

{{< diagramm src="/images/posts/filecloud-froscon/folie-6-groupware.svg" alt="Ausblick 2026+: Souveräne Groupware aus einem Guss, mit funktional integrierten Komponenten, einem Look-and-Feel und gemeinsamer Datenbasis. Bausteine: Mail, Kalender, Kontakte, Videokonferenz, Dateien, Chat, Knowledge Management." >}}Folie aus dem Vortrag: Ausblick auf eine souveräne Groupware.{{< /diagramm >}}

Diesen Vortrag habe ich auch gehalten: [bei den Chemnitzer Linux-Tagen 2026](/filecloud-learnings/) und [beim WICMP11 in Erlangen](/filecloud-wicmp/).

## Quellen

- [OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud](https://media.ccc.de/v/froscon2025-3287-opencloud_unsere_learnings_fur_eine_einfache_stabile_filecloud), FrOSCon, media.ccc.de
- [Aufzeichnung auf YouTube](https://www.youtube.com/watch?v=mryL22AgXaI), FrOSCon, YouTube
- [opencloud-compose](https://github.com/opencloud-eu/opencloud-compose), OpenCloud, GitHub
- [OpenCloud Helm Charts](https://github.com/opencloud-eu/helm), OpenCloud, GitHub
