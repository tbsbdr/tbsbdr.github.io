---
date: 2023-06-28
title: "Spaces statt verwaister Dateien: ownCloud Infinite Scale 3.0"
kicker: "Vortrag · ownCloud Expert Talk 2023"
description: "Geht ein Kollege, verwaisen seine Dateien. Fotos vom Urlaub bremsen den ganzen Server. Wächst die Datenbank, wachsen die Kosten. ownCloud Infinite Scale 3.0 setzt dagegen Spaces mit mehreren Managern, Microservices und Metadaten direkt am Speicher. Dazu Rollen beim Teilen, Secret File Drop, Space-Vorlagen und eine Weboberfläche wie im Explorer. Mein Expert Talk von 2023 zum Nachlesen."
teaser: "Spaces mit mehreren Managern, Microservices, keine Datenbank, Space-Vorlagen und Secret File Drop: die Neuerungen von ownCloud Infinite Scale 3.0."
themen: [Vortrag, Tech, Souveränität]
image: images/posts/infinite-scale-3.svg
slug: infinite-scale-3
---

> **Vortrag:** „Introducing ownCloud Infinite Scale 3.0“, ownCloud Expert Talk, online, veröffentlicht am 28. Juni 2023, 21 Minuten, Englisch. [Video auf YouTube](https://www.youtube.com/watch?v=FUXss9VUUsM)
{.vortrag}

Damals war ich bei ownCloud Produktmanager für Infinite Scale, die in Go neu geschriebene Dateicloud zum Selbsthosten. In diesem Expert Talk habe ich die Neuerungen von Version 3.0 vorgestellt und erklärt, was Infinite Scale vom PHP-basierten ownCloud unterscheidet.

## Netzlaufwerk, FTP-Server, VPN

ownCloud soll die Arbeit mit Dateien einfacher machen: von überall darauf zugreifen, sie teilen und gemeinsam bearbeiten. Unsere Nutzer ersetzen damit zum Beispiel ein Windows-Netzlaufwerk oder einen alten FTP-Server, über den sie Dateien austauschen. Viele wollen den VPN-Client loswerden, den sie bisher brauchten, um an die Dateien der Organisation zu kommen. Und viele freuen sich, dass sie Office-Dokumente im Browser bearbeiten können, ohne Desktop-App.

Eine kurze Umfrage zu Beginn ergab, dass fast alle im Publikum schon eine solche Plattform nutzten. Die Frage war also: Was macht Infinite Scale anders?

## Apache 2 gegen Lock-in

Zuerst die Lizenz. Wer proprietäre Software einsetzt, riskiert einen Lock-in, also die Abhängigkeit von Produkten, Diensten und Systemen eines Anbieters. Der Code von Infinite Scale steht unter der Apache-2-Lizenz. Das macht unabhängig von einem einzelnen Anbieter. Open-Source-Software hängt nicht an der Finanzlage oder den strategischen Entscheidungen einer Firma: Hört der ursprüngliche Hersteller auf, kann die Community weiterentwickeln. Man kann den Code an die eigenen Bedürfnisse anpassen, und jeder kann ihn auf Sicherheitslücken prüfen und verstehen, wie die Software funktioniert.

Damit geht oft Datensouveränität einher. Man betreibt das System auf eigener Infrastruktur, als Managed Service oder in der Cloud seiner Wahl und behält die Kontrolle über seine Daten.

## 1000 Urlaubsfotos

Neu gegenüber dem PHP-basierten ownCloud, das es seit über 10 Jahren gab, ist die Cloud-native Architektur mit Microservices. Das Problem des alten Ansatzes kann jede monolithische Architektur treffen, ownCloud wie Nextcloud. Typisch ist ein Linux-Server mit Webserver, MySQL und PHP, der LAMP-Stack. Lädt jemand 1000 hochaufgelöste Urlaubsfotos hoch und will Vorschaubilder sehen, muss der Server von jedem Foto eine verkleinerte Kopie erzeugen. Das bremst Datenbank und PHP und damit alle Nutzer. Im schlimmsten Fall antwortet der Server gar nicht mehr.

In Infinite Scale sind Vorschaubilder, Suche und Virenscan eigene Dienste. Fällt der Vorschaudienst aus oder wird langsam, sieht man statt der Vorschaubilder Platzhalter, aber das System bleibt stabil und reagiert. Jeder Dienst lässt sich einzeln skalieren oder auf einem eigenen Server betreiben. In der Cloud, wo man pro Ressource zahlt, spart das Geld.

## Büro und Lager

Die zweite große Änderung: Infinite Scale läuft ohne Datenbank. Lädt man in einer Dateicloud mit Datenbank eine Datei hoch, wird sie zweimal erfasst. Ich vergleiche das mit einem Büro, das den Papierkram für ein Lager erledigt. Das Büro, die Datenbank, verwaltet die Metadaten, im Lager, dem Speicher, liegt der eigentliche Inhalt. Will jemand eine Datei herunterladen, prüft das Büro, ob es sie gibt, und lässt sie aus dem Lager holen. Fällt eines von beiden aus, steht alles.

Mit mehr Daten braucht man mehr Datenbanken. Ab einer gewissen Größe wird das System komplex, fehleranfällig und teuer, weil man viel Wartung und gute Leute dafür braucht. In Infinite Scale liegen die Metadaten deshalb direkt neben den Daten auf dem Speicher, als einzige Quelle der Wahrheit. Wer wachsen will, erweitert den Speicher und muss sich um keinen Datenbank-Cluster kümmern.

## Spaces mit mehreren Managern

Dann die Sicht der Nutzer. Wenn Albert bisher Dateien mit Kollegen teilte, sahen sie nur die Dateien, ohne die Ordner drumherum. Unter „Shared with me“ wurde es schnell chaotisch. Zwei Dateien mit demselben Namen ließen sich nur über den Pfad unterscheiden, und der war dort nicht zu sehen. Verlässt Albert die Organisation ohne saubere Übergabe, verwaisen seine Dateien. Die Leute gehen mit ihren Projekten und nehmen die Dateien mit.

Die Antwort sind Spaces. Sie sind vom persönlichen Bereich getrennt und der Ort für Projekte oder die Dateien einer Abteilung. Ein Space kann eine eigene Quota haben, damit man den Speicherverbrauch im Griff behält. Das Wichtigste: Ein Space hat einen oder mehrere Manager. Sie entscheiden, wer als Mitglied Zugriff bekommt und wer ebenfalls Manager wird. Mit mehreren Managern lässt sich ein Projekt einfach übergeben, wenn jemand geht. Das verhindert persönliche Datensilos, und die Nutzer verwalten ihre Spaces selbst. Genau das war unser Ziel: den Admins Arbeit abnehmen.

## Rollen, Links und Secret File Drop

Weitere Neuerungen in Kürze:

- 3 Integrationen für Web Office.
- Vordefinierte Rollen beim Teilen wie „Can view“ und „Can edit“, dazu eigene Rollen und fein abgestufte Rechte, wenn man sie braucht.
- Secret File Drop: Wer den Link hat, kann ohne Anmeldung Dateien in einen Ordner legen, etwa Hausaufgaben, Fotos oder Dokumente.
- Versionshistorie, mit der man den Stand einer Datei nachverfolgen und jede Version wiederherstellen kann.
- Links mit Ablaufdatum und Passwort. Für dieselbe Datei lassen sich mehrere Links anlegen, für verschiedene Empfänger, und einzeln widerrufen.
- Tags, um Dateien und Ordner unabhängig von Namen und Ordnerstruktur zu ordnen.
- Volltextsuche über viele Dokumentformate.

## Bedienung wie im Explorer

Besonders am Herzen lag mir die Usability. Drag and Drop und die gängigen Tastenkürzel funktionieren, sodass sich die Weboberfläche fast wie eine native Anwendung anfühlt, wie der Windows Explorer oder der Finder auf dem Mac. Man kann zwischen Listen- und Kachelansicht wechseln, die Kacheln sehr groß ziehen und auf einen hellen Modus umschalten.

## Space-Vorlagen

Als Bonus habe ich Space-Vorlagen gezeigt. Ich hatte einmal von Hand einen Ordner „Project Template“ mit der gewünschten Ordnerstruktur angelegt. Ein Klick auf „Create Space from selection“ fragt nach einem Namen, legt den Space an und kopiert alle Dateien und Ordner aus der Vorlage hinein, in der Demo in den neuen Space „Project Moonshot“. So entstehen in Sekunden viele Spaces mit einheitlicher Struktur in der ganzen Organisation.

## Firewall, Virenscan, WCAG

Zu Sicherheit und Compliance habe ich zwei Neuerungen aus dem aktuellen Release hervorgehoben, die File Firewall und den Virenscan. Stolz war ich außerdem darauf, dass Infinite Scale die Barrierefreiheitsrichtlinien der WCAG erfüllt und damit Menschen mit Einschränkungen guten Zugang bietet.

Zusammengefasst stehen hinter Infinite Scale vier Ziele: sicher und regelkonform, Cloud-nativ, kosteneffizient und einfach zu bedienen.

Diesen Vortrag habe ich auch gehalten, ein Jahr später in ähnlicher Form auf der openSUSE Conference 2024: [Schnellstart mit ownCloud Infinite Scale](/infinite-scale-schnellstart/).

## Quellen

- [Expert Talk: Introducing ownCloud Infinite Scale 3.0](https://owncloud.com/blogs/expert-talk-introducing-owncloud-infinite-scale/), ownCloud
- [Aufzeichnung des Expert Talks](https://www.youtube.com/watch?v=FUXss9VUUsM), ownCloud, YouTube
