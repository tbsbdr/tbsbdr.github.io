---
date: 2026-12-03
title: "Weniger Klicks, mehr Klarheit: 10 Erleichterungen in der OpenCloud Web UI"
kicker: "OpenCloud · Files und Editor"
description: "OpenCloud soll sich ohne Handbuch bedienen lassen. Version 9.3.0 bringt dafür Schaltflächen zum direkten Anlegen von Dateien, Favoriten für Spaces und geteilte Ordner, Löschen per Ziehen in den Papierkorb, Duplizieren und fortlaufendes Scrollen. Dazu zeigt die Oberfläche mehr von dem, was sie weiß: wer einen Link erstellt hat, neue Metadaten ohne Neuladen und im Editor einen unauffälligen Speicherstatus."
themen: [OpenCloud, UX]
image: images/posts/files-und-editor.svg
slug: files-und-editor
---

Das Handbuch einer Dateiablage liest kaum jemand. Wer es doch öffnet, sucht meist einen Handgriff, der offensichtlich hätte sein sollen. OpenCloud hat sich deshalb vorgenommen, ohne Handbuch benutzbar zu sein. Gemeint ist eine Oberfläche, die sich so verhält, wie man es aus dem Dateimanager des eigenen Rechners kennt. An jeder Stelle soll sie zeigen, was im Moment geschieht. Messen lässt sich dieser Anspruch an den kleinen Handgriffen, die in einem Team hundertfach am Tag vorkommen, weil jede Abweichung dort zu einer Frage an die Kollegin oder den Support wird. OpenCloud 9.3.0 räumt eine Reihe solcher Stellen auf.

## Was man tun will, liegt dort, wo man es sucht

Wer eine neue Notiz anlegen will, fand den Weg bisher über das Menü „Neu“, was sich herumsprechen musste. Jetzt bietet eine Zeile über der Dateiliste die häufigsten Dateitypen direkt an, Notiz, Textdokument und Präsentation. Ein Klick öffnet die neue Datei. Die Zeile erscheint nur dort, wo man Dateien anlegen darf. Auf dem Smartphone zeigt sie Symbole statt Beschriftungen. Für Entwickler ist sie zugleich ein Erweiterungspunkt, an dem sich Apps mit ihren Dateitypen eintragen können; das Whiteboard Excalidraw wird das als Nächstes tun.

Aus dem Dateimanager des Betriebssystems ist man gewohnt, Dinge in den Papierkorb zu ziehen. In OpenCloud funktioniert das jetzt ebenso: Wer Dateien auf „Gelöschte Dateien“ in der linken Seitenleiste zieht, verschiebt sie in den Papierkorb ihres Spaces, mit denselben Rechten und derselben Möglichkeit zum Rückgängigmachen wie über das Kontextmenü. Ein neuer Eintrag „Duplizieren“ legt eine Kopie im selben Ordner an, was dort hilft, wo Teams mit Vorlagen für Angebote oder Protokolle arbeiten.

Favoriten waren bisher nur für Dateien und Ordner im eigenen Bereich möglich, sodass ausgerechnet die Orte, an denen Zusammenarbeit stattfindet, aus der Liste herausfielen. Wer täglich in drei von zwanzig Projekt-Spaces arbeitet, kann diese jetzt als Favoriten markieren, ebenso wie Ordner, die andere mit ihm geteilt haben. Spaces erscheinen dort mit ihrem Bild, ein Klick öffnet sie.

In Ordnern mit Hunderten oder Tausenden Dateien lässt sich die Seitennavigation durch fortlaufendes Scrollen ersetzen, wie man es von Webseiten und Apps kennt, indem man in den Ansichtsoptionen bei „Einträge pro Seite“ die Option „Alle“ wählt. Standard bleibt die Seitennavigation, weil Screenreader mit ihr besser zurechtkommen. Der Beitrag kam aus der Community, von @eriktews.

## Die Oberfläche sagt, was sie weiß

Ein Handbuch wird auch dort nötig, wo eine Software Informationen hat, sie aber nicht zeigt. Öffentliche Links haben einen Eintrag „Details“ erhalten, der anzeigt, wann ein Link angelegt wurde, ob er ein Passwort hat, wann er abläuft und vor allem, wer ihn erstellt hat. Wer in einem Team-Space aufräumt und auf einen alten Link stößt, weiß damit, wen er fragen kann, statt den Link im Zweifel zu löschen oder aus Unsicherheit bestehen zu lassen.

Metadaten, die der Server nach einem Upload ausliest, etwa der Aufnahmeort eines Fotos, erscheinen in der Dateiliste und in der Detailansicht, sobald sie vorliegen. Bisher erschienen sie erst nach dem Neuladen der Seite. Dasselbe gilt für Tags, die eine andere Person setzt.

Im Texteditor stand bisher alle zwei Minuten unten rechts eine Meldung, dass automatisch gespeichert wurde. Sie verdeckte gelegentlich genau den Text, an dem man arbeitete. Jetzt läuft beim Speichern oben ein schmaler Fortschrittsbalken durch. Das Symbol für die Verbindung zum Server, das viele für eine WLAN-Anzeige hielten, ist in eine Anzeige übergegangen, die den Verbindungsstatus mit den Avataren der Mitbearbeitenden zusammenfasst: Ein Punkt zeigt an, dass gemeinsames Bearbeiten läuft, bei einer Unterbrechung erscheint in Rot „Offline“. Dazu kommt ein Button, der ausgewählten Text als Code markiert; in technischen Notizen ging das bisher nur über Codeblöcke oder Markdown-Zeichen, die man kennen musste.

## Quellen

- [Product Scope: What OpenCloud Is and What It Isn't](https://github.com/opencloud-eu/.github/blob/261b9b475c4e896eb94bbe6d76e25b4f6ff701ee/SCOPE.md), GitHub, 2026-09-29
- [feat: add quick-create buttons above the file list](https://github.com/opencloud-eu/web/pull/4655), GitHub, 2026-12-02
- [feat: add favorites for project spaces and share roots](https://github.com/opencloud-eu/web/pull/4547), GitHub, 2026-11-18
- [feat: drag files and folders into the trash](https://github.com/opencloud-eu/web/pull/4643), GitHub, 2026-11-27
- [feat: add duplicate action for files and folders](https://github.com/opencloud-eu/web/pull/4534), GitHub, 2026-11-18
- [feat: files infinite scroll](https://github.com/opencloud-eu/web/pull/4429), GitHub, 2026-11-25
- [feat: show details for public links](https://github.com/opencloud-eu/web/pull/4654), GitHub, 2026-11-27
- [feat: reload resources on item-metadata-changed SSE events](https://github.com/opencloud-eu/web/pull/3973), GitHub, 2026-12-03
- [feat: show a save indicator instead of a toast when saving](https://github.com/opencloud-eu/web/pull/4644), GitHub, 2026-11-27
- [feat: show the editor sync state as a presence pill](https://github.com/opencloud-eu/web/pull/4653), GitHub, 2026-11-27
- [feat: add inline code to the ocnote toolbar](https://github.com/opencloud-eu/web/pull/4649), GitHub, 2026-11-27
