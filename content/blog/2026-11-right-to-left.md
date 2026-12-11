---
draft: true # temporär ausgeblendet
date: 2026-11-30
title: "RTL-Support für Arabisch und Hebräisch"
kicker: "OpenCloud Feature Drop · Right-to-Left"
description: "Arabisch, Persisch, Hebräisch und Uigurisch ließen sich in OpenCloud wählen, die Oberfläche blieb aber linksläufig. Ab 9.3.0 spiegelt sich in diesen Sprachen das ganze Layout, während Dateinamen, Größen und Passwörter ihre Leserichtung behalten. Die Umsetzung beruht auf logischen CSS-Angaben, die auch Entwickler von Erweiterungen nutzen sollten."
teaser: "Ab OpenCloud 9.3.0 spiegelt sich die ganze Oberfläche für Arabisch und Hebräisch. Was Entwickler von Erweiterungen dabei beachten sollten."
themen: [OpenCloud, a11y, UX]
image: images/posts/right-to-left.svg
slug: right-to-left
aliases: [/2026/11/right-to-left/]
---

Bei Barrierefreiheit geht es meist um Screenreader, Kontraste und Tastaturbedienung. Hürden entstehen aber auch dort, wo eine Oberfläche gegen die Leserichtung ihrer Nutzer gebaut ist. Hunderte Millionen Menschen lesen und schreiben von rechts nach links, auf Arabisch, Persisch, Hebräisch oder Uigurisch. Für sie ist eine Oberfläche, die von links nach rechts gebaut ist, mehr als eine Frage des Geschmacks: Der Blick sucht den Anfang einer Zeile auf der falschen Seite, Pfeile zeigen in die falsche Richtung, die Navigation steht dort, wo das Auge zuletzt hinschaut. Wer täglich mit einer solchen Oberfläche arbeitet, leistet eine ständige Übersetzung, die Konzentration kostet und den Eindruck hinterlässt, dass die Software nicht für einen selbst gemacht wurde.

OpenCloud hat sich vorgenommen, dass alle gemeinsam an Inhalten arbeiten und sie teilen können, unabhängig von Budget, Fähigkeiten oder Firmenkonten, ausdrücklich auch jene, die sonst nicht mitgedacht werden. Für Menschen, die von rechts nach links lesen, galt das bisher nur halb. Arabisch, Persisch, Hebräisch und Uigurisch ließen sich seit Langem als Sprache wählen. Die übersetzten Texte erschienen auch in der richtigen Richtung. Die Oberfläche um sie herum blieb dagegen europäisch: Navigation links, Seitenleisten rechts, ein Pfeil nach rechts für „weiter“.

## Gespiegeltes Layout für Arabisch und Hebräisch

Mit OpenCloud 9.3.0 dreht sich in diesen Sprachen das gesamte Layout. Die Navigation steht rechts, Seitenleisten gleiten von links herein, Menüs öffnen sich zur anderen Seite, Schalter bewegen sich in die andere Richtung. Symbole, die eine Richtung ausdrücken, sind gespiegelt, darunter Zurück, Weiter, Antworten und Weiterleiten. Manches bleibt, wie es ist, weil eine Spiegelung es verfälschen würde: Dateinamen mit ihren Endungen, Dateigrößen und Link-Passwörter behalten ihre Leserichtung von links nach rechts auch mitten in arabischem Text. Die Seitennavigation im E-Book-Reader folgt dem Buch statt der Oberfläche. Muttersprachler haben das Ergebnis begutachtet. Der Beitrag kam aus der Community, von @xhzeem. Er berührt beinahe jede Komponente der Weboberfläche.

{{< figure src="/images/posts/right-to-left/arabisch.jpg" width="800" alt="OpenCloud auf Arabisch: Die Navigation steht rechts, die Seitenleiste mit den Freigaben öffnet sich links. Dateinamen wie „Meeting notes 2026-12-01.md“ und Größen wie „151 kB“ laufen weiter von links nach rechts. Einige Beschriftungen sind noch nicht übersetzt und erscheinen auf Englisch." caption="Die gespiegelte Oberfläche auf Arabisch, Dateinamen und Größen behalten ihre Leserichtung" >}}

Ein eigenes Stylesheet für die rechtsläufige Darstellung braucht die Umsetzung nicht. OpenCloud setzt beim Laden und bei jedem Sprachwechsel das Attribut `dir` am Dokument. Alle Abstände, Ränder, Positionen und Ausrichtungen beziehen sich seitdem auf Anfang und Ende einer Zeile, die der Browser je nach Schreibrichtung einordnet, statt auf links und rechts. In den Tailwind-Klassen wird aus `ml-2` dann `ms-2` und aus `text-left` wird `text-start`, im CSS aus `margin-left` ein `margin-inline-start`. In linksläufigen Sprachen sieht danach alles aus wie vorher. Richtungssymbole spiegelt das Design-System über eine einzige Klasse, Popover tauschen ihre Seite, Dateinamen und andere technische Werte stehen in eigenen Elementen mit fester Leserichtung, damit der Unicode-Algorithmus für gemischten Text sie nicht mit dem umgebenden Arabisch vermischt. Weil die Lösung auf Mitteln beruht, die Browser mitbringen, bleibt sie auch dann korrekt, wenn neue Komponenten hinzukommen, sofern diese dieselben logischen Angaben verwenden.

## Logical Properties für Erweiterungen

Daraus ergibt sich eine Aufgabe für alle, die Erweiterungen bauen. Eine Erweiterung, die eigene Oberflächen mitbringt und dort mit physischen Angaben wie `ml-2` oder `left: 0` arbeitet, bleibt in einer ansonsten gespiegelten Oberfläche als linksläufiger Fremdkörper stehen. Wer die logischen Varianten verwendet und für Symbole und Popover auf die Komponenten des Design-Systems zurückgreift, bekommt die Spiegelung ohne weiteren Code. Weil sich in linksläufigen Sprachen nichts ändert, birgt die Umstellung kein Risiko. Für einen Test genügt es, in den eigenen Einstellungen Arabisch oder Hebräisch zu wählen.

Texte, die noch nicht übersetzt sind, erscheinen weiterhin auf Englisch und laufen von links nach rechts.

## Quellen

- [Product Scope: What OpenCloud Is and What It Isn't](https://github.com/opencloud-eu/.github/blob/261b9b475c4e896eb94bbe6d76e25b4f6ff701ee/SCOPE.md), GitHub
- [feat: add right-to-left layout support](https://github.com/opencloud-eu/web/pull/3540), GitHub
