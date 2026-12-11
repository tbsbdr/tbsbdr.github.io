---
draft: true # temporär ausgeblendet
date: 2026-11-26
title: "Uploads mit 10.000 Dateien: von 11 Sekunden auf Millisekunden"
kicker: "OpenCloud · Upload-Performance"
description: "Bei Uploads mit 10.000 Dateien fror die Weboberfläche von OpenCloud sekundenlang ein, weil mehrere Stellen im Browser quadratisch viel Arbeit erzeugten. Sammelaufrufe statt Einzelschritten, Namensverzeichnisse statt verschachtelter Schleifen und ein gedrosseltes Neuzeichnen bringen einzelne Schritte von über 11 Sekunden auf wenige Millisekunden. Die Muster dahinter finden sich in vielen Single-Page-Apps."
teaser: "10.000 Dateien hochladen, ohne dass der Browser einfriert: 3 Muster, mit denen OpenCloud einzelne Schritte von 11 Sekunden auf Millisekunden brachte."
themen: [OpenCloud, Tech]
image: images/posts/upload-performance.svg
slug: upload-performance
aliases: [/2026/11/upload-performance/]
---

Anlass war ein Issue aus dem November: Wer einen Ordner mit 10.000 Dateien in OpenCloud zog, sah die Übertragung durchlaufen und anschließend eine Seite, die sekundenlang nicht reagierte, als wäre sie abgestürzt. An Netzwerk und Server lag es nicht. Die Zeit ging im Browser verloren, in Code, der neben dem eigentlichen Upload lief und dessen Aufwand mit jeder zusätzlichen Datei nicht linear, sondern quadratisch wuchs. Ein offensichtlicher Fehler war keine der Stellen, die sich am Ende fanden. Mit ein paar Dutzend Dateien liefen sie alle unauffällig.

Gefunden wurden sie mit Benchmarks in Vitest, die gegen echte Pinia-Stores laufen statt gegen Mocks, ergänzt um Messungen in Headless Chromium, deren Ergebnisse in den Pull Requests stehen:

| Schritt | vorher | nachher |
|---|---:|---:|
| 10.000 Dateien nach dem Upload abschließen | 11,6 s | 3,7 ms |
| Konflikte prüfen, 10.000 Dateien in Ordner mit 10.000 Einträgen | 11,5 s | 4,0 ms |
| Kontingent prüfen, gleiche Größe | 11,6 s | 11,9 ms |
| 5.000 Konflikte mit „Keep both“ auflösen | 1,7 s | 8,4 ms |
| Fortschrittsanzeige mit 1.000 Einträgen, Rechenzeit | 3,5 s | 6 ms |
| Ordner mit 100 × 100 Dateien einlesen | 1,3 s | 0,7 s |

## Sammelaufrufe statt Einzelschritte in Uppy

Der teuerste Posten lag am Ende des Uploads. Nach einer erfolgreichen Übertragung entfernte die Weboberfläche jede Datei einzeln aus der Upload-Bibliothek Uppy. Jeder dieser Schritte kopierte den gesamten Zustand der Bibliothek. 10.000 Dateien bedeuteten damit 10.000 Kopien eines Objekts mit 10.000 Einträgen. Ein einziger Aufruf, der alle Dateien auf einmal entfernt, bringt den Schritt von 11,6 Sekunden auf 3,7 Millisekunden. 5.000 Namenskonflikte mit „Keep both“ aufzulösen dauerte aus verwandten Gründen 1,7 Sekunden und braucht jetzt 8,4 Millisekunden.

## Namensverzeichnis statt verschachtelter Schleifen

Vor dem Upload prüft die Weboberfläche, ob Dateien gleichen Namens im Ziel bereits existieren und ob das Kontingent reicht. Die Konfliktprüfung verglich dafür jede neue Datei mit dem gesamten Inhalt des Zielordners, was bei 10.000 Dateien in einen ebenso großen Ordner auf 100 Millionen Vergleiche hinauslief. Ein Verzeichnis der vorhandenen Namen, einmal pro Upload angelegt, macht daraus 10.000 Nachschlagevorgänge. Die Prüfung des Kontingents greift auf dasselbe Verzeichnis zurück, statt den Ordner ihrerseits für jede Datei zu durchsuchen. Dateien innerhalb eines gezogenen Ordners überspringen die Suche vollständig, weil sie im Ziel noch nicht existieren können. Nach demselben Muster prüft die Weboberfläche jetzt, ob eine Datei, die während eines laufenden Uploads hinzukommt, bereits übertragen wird.

## Seltener neu zeichnen

Während des Uploads löste jedes Fortschrittsereignis ein Neuzeichnen der gesamten Liste aus, obwohl sich höchstens eine Zeile geändert hatte, wobei Uppy solche Ereignisse für jede Datei und jedes übertragene Stück feuert. Die Anzeige aktualisiert sich jetzt höchstens alle 500 Millisekunden, dem Takt, in dem Uppy selbst den Gesamtfortschritt meldet und der für das menschliche Auge ausreicht. Jede Zeile ist zudem eine eigene Komponente, die sich nur neu zeichnet, wenn sich ihr eigener Upload ändert; bei 1.000 Einträgen sank die Zahl der Neuzeichnungen in der Messung von 200.000 auf null. Einen gezogenen Ordner liest die Weboberfläche jetzt nebenläufig statt nacheinander ein, mit bis zu 50 Zugriffen auf das Dateisystem zugleich und in unveränderter Reihenfolge, was die Zeit für einen Baum aus 100 Ordnern mit je 100 Dateien fast halbiert.

## Weniger Last für den Server

2 Änderungen betreffen das Verhältnis zwischen Browser und Server. Ein gezogener Ordnerbaum muss auf dem Server angelegt werden, bevor die Dateien folgen. Bisher entstanden alle Unterordner einer Ebene gleichzeitig, was Hunderte paralleler Anfragen und eine Welle von Ereignissen an alle verbundenen Clients auslösen konnte. Die Weboberfläche legt jetzt höchstens 5 Ordner zugleich an. Nach dem Upload lädt sie zudem nicht mehr den ganzen Zielordner neu, sondern fragt nur die hochgeladenen Einträge der obersten Ebene ab, sodass ein gezogener Ordner mit Tausenden Dateien am Ende eine einzige Anfrage auslöst. Den vollständigen Abgleich behält sie für die Fälle, in denen er günstiger oder notwendig ist: bei mehr als 20 Einträgen auf der obersten Ebene, bei abgebrochenen Uploads und in verschlüsselten Tresoren.

Die Muster dahinter kommen in vielen Single-Page-Apps vor. Wer eine Web-Extension für OpenCloud oder eine andere Anwendung mit langen Listen baut, findet sie vermutlich auch im eigenen Code: Schleifen über Listen innerhalb von Schleifen über Listen, Zustandsänderungen pro Element statt im Stapel und Neuzeichnen bei jedem Ereignis statt im Takt dessen, was ein Mensch wahrnehmen kann. Sichtbar werden sie erst mit Testdaten in realistischer Größe.

## Quellen

- [Improve performance of uploads with many files](https://github.com/opencloud-eu/web/issues/4426), GitHub
- [perf: avoid quadratic work when uploading many files](https://github.com/opencloud-eu/web/pull/4617), GitHub
- [perf: throttle upload info and read dropped folders concurrently](https://github.com/opencloud-eu/web/pull/4626), GitHub
- [perf: limit parallel folder create requests, prevent folder reload after upload](https://github.com/opencloud-eu/web/pull/4628), GitHub
