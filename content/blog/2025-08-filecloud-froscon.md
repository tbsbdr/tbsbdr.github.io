---
date: 2025-08-16
title: "Vom Fork bis zum File Observer: 9 Learnings für eine stabile Filecloud"
kicker: "Vortrag · FrOSCon 2025"
description: "Auf der FrOSCon 2025 haben Klaas Freitag und ich neun Learnings aus 14 Jahren Filecloud vorgestellt, ein halbes Jahr nach dem Fork von OpenCloud. Es ging um einen Fork, der Arbeitsplätze gerettet hat, um eine Oberfläche, die erst auf Klick ins Detail geht, um Spaces gegen Spaghetti-Shares und um Metadaten auf dem Storage statt in der Datenbank. Klaas zeigte, wie Dateien an OpenCloud vorbei auf den Storage kommen und trotzdem sofort im Browser erscheinen. Am Ende ein Ausblick auf eine souveräne Groupware."
teaser: "Ein Fork, der Arbeitsplätze rettet, Spaces gegen Spaghetti-Shares, Metadaten ohne Datenbank: 9 Learnings aus 14 Jahren Filecloud, auf der FrOSCon 2025."
themen: [Vortrag, Tech, UX]
image: images/posts/filecloud-froscon.svg
slug: filecloud-froscon
---

> **Vortrag:** „OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud“, FrOSCon 2025, Sankt Augustin, 16. August 2025, mit Klaas Freitag, etwa 60 Minuten, Deutsch. [Video auf media.ccc.de](https://media.ccc.de/v/froscon2025-3287-opencloud_unsere_learnings_fur_eine_einfache_stabile_filecloud) · [Video auf YouTube](https://www.youtube.com/watch?v=mryL22AgXaI)
{.vortrag}

Klaas ist CTO von OpenCloud, ich bin Produktmanager. Den Einstieg mit Smaug, dem reichsten fiktionalen Charakter, habe ich im [Post zur SFSCON](/open-source-fehler/) aufgeschrieben. Auf der FrOSCon riefen die Leute zuerst Dagobert Duck und Lara Croft. Kurz: Die Realität hat die Fiktion überholt, diese Zentralisierung bedroht ein freies, dezentrales Internet, und OpenCloud ist für mich einer von vielen Bausteinen dagegen. Das ist auch ein politisches Statement.

Deshalb steht OpenCloud unter freien Lizenzen. Geld verdienen wir mit Support und Services. Auf Mastodon hat sich neulich jemand entschuldigt, dass er „nur“ testet und Feedback gibt. Genau solche Beiträge brauchen wir, nicht nur Code.

Privat sage ich: OpenCloud ist sowas wie OneDrive, nur ohne Schnüffeleien. Sie soll für Sysadmins einfach zu installieren und zu pflegen sein. Für mich sind sie die Helden, weil die ganze Last des Systems auf ihnen liegt.

## Neu, aber seit 2019 im Code

Die häufigste Frage: OpenCloud ist ganz neu, kann ich das schon produktiv einsetzen? Ja. Die Filesharing-Szene hat zwei Linien. Die PHP-Linie beginnt 2010 mit ownCloud und dem Fork Nextcloud 2016. Die Go-Linie begann 2019 mit Infinite Scale, angestoßen vom CERN, das die ersten Zeilen geschrieben hat. Diesen Code haben wir geforkt. 2022 hatte er seine Feuertaufe in einer Installation mit 2 Millionen Nutzern und 51 Petabyte Speicher, die heute noch läuft.

## Ein Fork, der Arbeitsplätze rettet

Das erste Learning: Open Source hat meinen Arbeitsplatz „gerettet“. Wird eine Firma verkauft, ist es plötzlich nicht mehr die Firma, bei der man sich beworben hat. Weil der Code offen ist, konnten wir ihn kopieren und weiterarbeiten, unter dem Dach von Heinlein, die auch mailbox.org und OpenTalk machen. Heute sind es über 20 Entwicklerinnen und Entwickler, dazu Support, Produktmanagement und Vertrieb.

Hier unterbrach mich Klaas, weil der Gründer von ownCloud im Saal saß. 2010 erzählte er zum ersten Mal von der Idee, mindestens vier Firmen sind daraus entstanden. Für Klaas der Beweis, dass aus einem winzigen Kern etwas werden kann, das einen Unterschied macht.

## Details erst auf Klick

Learning zwei heißt KISS, Keep it simple, stupid. Beim Teilen steht in der Liste, dass Mary eine Datei mit „Can view“ sieht. Was das bedeutet, nämlich ansehen und herunterladen, sieht man erst auf Klick. Das Prinzip heißt Progressive Disclosure: Was eine normale Nutzerin beim ersten Besuch braucht, steht vorn, mehr gibt es auf Klick, etwa über die drei Punkte im Kontextmenü.

Aus dem Publikum kam die Frage, was dann mit Power-Usern ist. Sie können in ihren Einstellungen zum Beispiel WebDAV-Pfade einblenden lassen. Der Standard geht aber davon aus, dass man kein Power-User ist.

Zu KISS gehört Secure by Design. Öffentliche Links landen in Logdateien oder im Browserverlauf, das BSI fordert deshalb ein Passwort. Dafür bedankt sich keine Nutzerin, also erzeugt OpenCloud auf Knopfdruck eines, das den Regeln entspricht.

## Suche mit OCR und Filter-Chips

Die Suche aktualisiert die Treffer bei jedem Tastendruck, durchsucht auch den Inhalt und per Texterkennung gescannte Dokumente. Wer den Dateinamen vergessen hat, filtert mit Chips nach „letzte Woche bearbeitet“ oder „Tabelle“. Das alles kommt ohne zusätzliches Elasticsearch. Für Web Office ist Collabora integriert, man sieht den Cursor der anderen Nutzerin live im Browser.

## F5 gibt es nicht

Learning drei kam aus der Schule. Die Lehrerin teilt digital Arbeitsblätter aus, und die ersten Hände gehen hoch: „Ich hab nichts bekommen.“ Sie hätten F5 drücken müssen, aber das macht niemand, schon gar nicht auf dem Tablet. Deshalb abonniert der Browser Server-Sent Events, und neue Dateien erscheinen beim anderen Nutzer ohne Neuladen.

## Rechtsklick wie auf dem Desktop

Learning vier: Nutzerinnen hassen Veränderungen, ich auch. Über ein eigenes Kontextmenü im Browser kann man endlos diskutieren. Entschieden haben es die Nutzer, denen egal ist, ob sie im Browser oder auf dem Desktop sind. Also gibt es Rechtsklick, dieselben Tastenkürzel, Mehrfachauswahl mit Shift und Maus, Drag and Drop und die gewohnten Farben, Tabellen grün, PDF rot.

## Barrierefreiheit betrifft alle

Learning fünf: Barrierefreiheit ist dein Freund. Gemeint sind etwa hoher Kontrast oder Bedienung ohne Maus. Die häufigste Reaktion, auch meine: viel Aufwand für wenige. Geholfen hat die Unterscheidung zwischen dauerhaften, vorübergehenden und situativen Einschränkungen. Ein gebrochener Arm ist vorübergehend, ein Baby auf dem Arm situativ. Wer im Saal eine Brille trägt und mit Strg und Plus zoomt, nutzt Barrierefreiheit. Die WCAG beschreiben, wie es geht. Man muss das Rad nicht neu erfinden.

## Spaces gegen Spaghetti-Shares

Learning sechs war eines der härtesten: Dateifreigaben sind kaputt. Alan legt ein Projekt in seinem persönlichen Ordner an und teilt es mit Mary. Dann verlässt Alan die Organisation, und seine Dateien werden gelöscht. Für Mary ist das Datenverlust. Dazu belastet das Projekt Alans persönliches Kontingent, und die Übertragung erzeugt Support-Tickets. Vier Dateien mit vier Personen ergeben Spaghetti-Shares, bei 500 Dateien und 100 Personen blickt niemand mehr durch.

Neben dem persönlichen Ordner gibt es deshalb Spaces. Dort sollten 99 Prozent der Arbeitsdateien liegen, denn Spaces gehören der Organisation. Alan kann selbst weitere Verwalter benennen, ohne Admin. Ist er weg, kümmern sich die anderen. Jeder Space hat ein eigenes Kontingent. Und im persönlichen Bereich kann man in Ruhe Bilder von englischen Motorrädern sammeln.

## Aus der Kurve eine Gerade

Braucht es noch eine Filecloud? Wir haben Last gegen Gesamtkosten aufgetragen, von Hardware bis zur Schulung, etwa für einen Galera-Cluster. Mit der PHP-Architektur stiegen die Kosten irgendwann exponentiell. Daher der Name Infinite Scale: Das System soll linear skalieren.

Die Komponente mit den meisten Problemen war klar die Datenbank. Beim Upload gehen die Metadaten in die Datenbank und die Datei selbst auf den Storage. Sind beide nicht konsistent, ist die Datei aus Sicht der Anwendung verloren. Wir speichern die Metadaten deshalb direkt auf dem Storage. Eine Datenbank gibt es noch, aber nur als Cache, der sich neu aufbauen lässt. Man braucht kein Datenbankwissen mehr, das System wächst mit dem Storage, und es gibt nur eine Quelle der Wahrheit.

Danach fragte jemand, wie ausgereift das Ganze sei. Meine Antwort vom Anfang: Die Codebasis ist fast 5 Jahre alt, die große Installation läuft seit 2022.

## Microservices statt Monolith

Ab hier übernahm Klaas. Learning neun: Unsere monolithische Architektur hat ihre Schwierigkeiten. In PHP baut jede Anfrage einen gemeinsamen Codebaum im Speicher, und jeder Codepfad kommt an alles heran. Ein Fehler in einem Plugin kann das ganze System stören. OpenCloud trennt die Aufgaben in einzelne Dienste. Hat einer ein Problem, fällt nur er aus, was bei einem zentralen Dienst natürlich relativ ist, wie Klaas einräumte. Und weil die Dienste langlebig sind, wird Asynchronität einfacher.

## File Observer

Zu ownCloud-Zeiten war es „bei Todesstrafe verboten“, im Dateisystem herumzufummeln, und das hat Klaas immer gestört. OpenCloud schreibt einen menschenlesbaren Dateibaum, und in einer kontrollierten Umgebung können Admins und Skripte Dateien direkt in Spaces legen. Für Klaas war es ein Meilenstein, auf der Konsole zu kopieren und die Dateien im Browser auftauchen zu sehen, ohne Reload.

Lokal meldet inotify die Änderungen, wobei etwa ein Verschieben aus den Meldungen zu erkennen Bastelei braucht. GPFS und CephFS schicken ihre Meldungen über Kafka. Klaas hat so seine alte ownCloud in Minuten umgezogen. Backups werden einfacher: Ein Snapshot des Dateisystems reicht, beim Restore kopiert man die Datei zurück. Auch Fachanwendungen oder Geräte, die nur Dateien schreiben, lassen sich so anbinden.

Schon vorher kam die Frage nach der Migration aus PHP-Clouds. Klaas: Das hängt von Datenmenge, Nutzerzahl und Organisation ab. Es geht über WebDAV oder per Kopie in den neuen Dateibaum, man muss sich beide Systeme ansehen.

## Compose, Helm und Raspberry Pi

Die Empfehlung ist Docker Compose mit dem vorkonfigurierten Beispiel samt Identity Management, Web Office und OCR. Der beliebteste Fehler ist eine falsch eingerichtete Namensauflösung. Das passt für eine VM ohne Hochverfügbarkeit, die man laut Klaas selten wirklich braucht. Für Kubernetes gibt es Helm-Charts, für Kunden ausgefeiltere als die der Community. Automatisch herunterzuskalieren war ein eigenes Learning. Zum Ausprobieren startet ein `curl`-Befehl ohne sudo eine lokale Instanz.

Und obwohl wir ständig von 2 Millionen Nutzern reden: OpenCloud läuft auch auf einem Raspberry Pi oder einem Celeron J5105 mit etwa 5 Watt im Leerlauf.

## Erweiterungen und Releases

Erweiterungen gibt es als ganze Apps, etwa Spiele, oder als Infos in der Seitenleiste, etwa Bild-Metadaten. Aus der Community kommen unter anderem ein E-Book-Reader und ein DICOM-Viewer. Wichtig ist uns ein Qualitätsstandard, denn schlecht gepflegte Erweiterungen schaden allen.

Production Releases erscheinen zweimal im Jahr mit voller Qualitätssicherung, auf Wunsch als LTS. Rolling Releases kommen nach jedem dreiwöchigen Sprint und reichen für zu Hause. Kunden zahlen für Support, Helm-Charts für Hochverfügbarkeit, LTS, Branding, Setup und Migration.

## Souveräne Groupware

Zum Schluss der Ausblick: eine souveräne Groupware aus einem Guss, als Ersatz für Outlook und Teams. Mail, Kalender, Kontakte, Videokonferenz, Dateien und Chat sollen technisch und in der Oberfläche zusammenpassen, statt wie Frankenstein zusammengestöpselt zu sein, mit einer gemeinsamen Datenbasis. OpenCloud ist dafür die unterste Schicht. Für Fragen am Ende blieben 15 Sekunden.

Diesen Vortrag habe ich auch gehalten: [bei den Chemnitzer Linux-Tagen 2026](/filecloud-learnings/) und [beim WICMP11 in Erlangen](/filecloud-wicmp/).

## Quellen

- [OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud](https://media.ccc.de/v/froscon2025-3287-opencloud_unsere_learnings_fur_eine_einfache_stabile_filecloud), FrOSCon, media.ccc.de
- [Aufzeichnung auf YouTube](https://www.youtube.com/watch?v=mryL22AgXaI), FrOSCon, YouTube
- [opencloud-compose](https://github.com/opencloud-eu/opencloud-compose), OpenCloud, GitHub
- [OpenCloud Helm Charts](https://github.com/opencloud-eu/helm), OpenCloud, GitHub
