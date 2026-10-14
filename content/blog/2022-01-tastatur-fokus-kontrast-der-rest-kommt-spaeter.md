---
date: 2022-01-29
title: "Tastatur, Fokus, Kontrast – der Rest kommt später"
kicker: "Barrierefreie Oberflächen"
description: "Ein Vortrag zur barrierefreien ownCloud-Oberfläche und WebAIM-Zahlen zeigen: Tastatur, Fokus und Kontrast bringen mehr als ein vollständiges WCAG-Audit."
categories: [a11y, UX, Open Source]
slug: tastatur-fokus-kontrast-der-rest-kommt-spaeter
---

Ein halbes Prozent der Weltbevölkerung ist blind, während ein Viertel des Entwicklungsaufwands, so die zugespitzte Annahme, in die Barrierefreiheit fließt. Diese Gegenüberstellung stand auf einer Folie, mit der am 27. Januar auf der CS3 2022, einer Online-Konferenz rund um Cloud-Speicher, Synchronisation und Sharing, ein Vortrag über die Erfahrungen beim barrierefreien Umbau der neuen Weboberfläche von ownCloud begann. Die Rechnung ist absichtlich schief, denn sie zeigt das Bild, mit dem Barrierefreiheit in vielen Produktteams verhandelt wird: als teure Sonderanpassung für eine kleine Gruppe, die man umsetzt, weil ein Gesetz es verlangt, weshalb sie nicht zu den beliebtesten Aufgaben im UX-Backlog gehört. Auf der anderen Seite stehen die Fürsprecher, die mehr Einsatz fordern, ohne dass sich an der Zahl der Betroffenen etwas ändert, mit der die Skeptiker rechnen.

Beide Seiten teilen eine Annahme, die selten ausgesprochen wird. Sie stellen sich Barrierefreiheit als Projekt vor, das mit einem vollständigen Audit beginnt und mit einem Prüfsiegel endet. Wer die Web Content Accessibility Guidelines 2.1 aufschlägt, die das W3C im Juni 2018 verabschiedet hat, findet 78 Erfolgskriterien auf drei Konformitätsstufen. Als Einstieg wirkt diese Liste wie ein Gebirge. Ein Gebirge wird in einer Quartalsplanung zuverlässig auf das nächste Quartal verschoben.

## Was die Zahlen über den Zustand des Webs sagen

Wie weit der Alltag von einem Prüfsiegel entfernt ist, zeigt die jährliche Untersuchung der Organisation WebAIM, die im Februar 2021 die Startseiten der eine Million meistbesuchten Websites automatisiert geprüft hat. Auf 97,4 Prozent fanden sich erkennbare Verstöße gegen die WCAG. Die häufigsten Fehler sind dabei keine Spezialfälle. Zu geringer Kontrast zwischen Text und Hintergrund trat auf 86,4 Prozent der Seiten auf, fehlende Alternativtexte für Bilder auf 60,6 Prozent und Formularfelder ohne Beschriftung auf 54,4 Prozent. Die Autoren weisen darauf hin, dass die meisten Verstöße in wenige Kategorien fallen.

Aus diesem Befund lässt sich eine andere Reihenfolge ableiten als die des Audits. Wenn eine Handvoll Fehlertypen den größten Teil der Barrieren ausmacht, dann liegt der sinnvolle Startpunkt bei diesen Fehlertypen, nicht bei Kriterium 1.1.1. Der Vortrag hat diesen Gedanken als „Cherrypicking“ aus der WCAG beschrieben: Kontraste, Textgrößen, Tastaturbedienung, eine konsistente Navigation, ausreichend große Klickziele und verständliche Formulare. Das sind Anforderungen, die sich ohne Spezialwissen prüfen lassen und die sich weitgehend mit dem überschneiden, was ohnehin unter Usability verhandelt wird.

## Die Tastatur als Prüfstein

Wer eine Webanwendung ohne Maus bedienen will, bewegt sich mit der Tabulatortaste linear durch die Oberfläche, von links nach rechts und von oben nach unten. Dabei braucht er an jeder Stelle einen deutlich sichtbaren Fokus, der anzeigt, wo er sich befindet. Ein Team, das seine Anwendung eine Stunde lang auf diese Weise bedient, findet in dieser Stunde mehr Fehler als in einer Woche Lektüre der Richtlinien: Menüs, die sich nur mit der Maus öffnen lassen, Dialoge, aus denen der Fokus nicht mehr herausfindet, Schaltflächen, die zwar wie Schaltflächen aussehen, im Code aber als formatierte Textelemente angelegt sind und von der Tastatur übersprungen werden.

Beim Umbau hat sich deshalb gezeigt, wie viel Zugänglichkeit in den Elementen steckt, die HTML von sich aus bereitstellt: ein echter Button statt eines gestalteten Span, eine Navigation als Navigation, Überschriften als Überschriften. Ein Screenreader liest aus diesen Elementen ab, welche Rolle ein Bedienelement hat, in welchem Zustand es sich befindet und wie die Seite gegliedert ist. Nutzer, die nicht sehen, springen über sogenannte Landmarks und Überschriften durch eine Anwendung, ähnlich wie Sehende mit dem Blick. Fehlen diese Strukturen, bleibt ihnen nur der Weg Element für Element.

Dass sich solche Verbesserungen nicht auf blinde Nutzer beschränken, hatten die Folien an zwei Beispielen gezeigt. Wer nur eine Hand frei hat, profitiert von einer vollständigen Tastaturbedienung, wie sie das WCAG-Kriterium 2.1.1 verlangt. Wer übermüdet ist, profitiert von Oberflächen, die für Menschen mit kognitiven Einschränkungen gestaltet wurden. Behinderung erscheint in dieser Sicht weniger als Eigenschaft einer Person denn als Verhältnis zwischen einer Person und ihrer Situation, das dauerhaft, vorübergehend oder situativ sein kann. Die Zielgruppe, mit der die Skeptiker rechnen, ist damit erheblich größer als ein halbes Prozent.

## Der Einwand gegen das Rosinenpicken

Gegen diese Pragmatik lässt sich einwenden, dass sie die Schwierigen zurücklässt. Wer mit Kontrasten und Tastatur beginnt, erreicht schnell sichtbare Fortschritte, schiebt aber die aufwendigeren Fragen auf, etwa die korrekte Auszeichnung dynamischer Inhalte für Screenreader oder die Gestaltung komplexer Dialoge. Für blinde Nutzer kann eine Anwendung, die mit der Tastatur gut funktioniert, trotzdem unbrauchbar bleiben. Der Einwand ist berechtigt, er vergleicht aber mit der falschen Alternative. Neben dem pragmatischen Einstieg steht in den meisten Unternehmen weniger das vollständige Audit als der Zustand, den WebAIM Jahr für Jahr misst.

Die Empfehlung am Ende des Vortrags war deshalb bewusst bescheiden. Das Bild vom Rollstuhl soll aus dem Kopf, weil digitale Barrieren meist aus dem Kontext entstehen. Begonnen wird mit den Barrieren, die das eigene Team selbst betreffen könnten, während die schwierigeren Fragen folgen, sobald das Team mit dem Thema vertraut ist. Diese Reihenfolge ist weniger eine Kapitulation vor dem Aufwand als eine Annahme darüber, wie Teams lernen. Ein Entwickler, der einmal erlebt hat, wie ein Screenreader eine Reihe von Symbolschaltflächen als namenlose Buttons vorliest, braucht für den nächsten Schritt keine Überzeugungsarbeit mehr.

## Pflicht und Gewohnheit

Dass gesetzliche Pflichten dabei ein Treiber bleiben, wäre naiv zu bestreiten. Die EU-Richtlinie 2016/2102 verpflichtet öffentliche Stellen bereits, der European Accessibility Act erfasst ab 2025 Teile der Privatwirtschaft, vom Onlinehandel bis zum Bankgeschäft. Wer an Hochschulen, Verwaltungen oder Forschungseinrichtungen liefert, spürt diese Pflicht in Ausschreibungen. Eine Pflicht bringt das Thema auf die Roadmap. Ob es dort bleibt, entscheidet sich an der Erfahrung des Teams, die nicht aus einem Gutachten mit 78 Prüfpunkten entsteht, sondern aus der ersten Stunde ohne Maus.

Das Ziel des Umbaus, um den es im Vortrag ging, war eine Oberfläche, die alle nutzen können, ausdrücklich auch Menschen mit eingeschränktem Sehvermögen, Blinde, Farbenblinde und Menschen mit motorischen Einschränkungen. Fertig ist sie damit nicht. Was sich aus dem Umbau lernen lässt, ist bescheidener und deshalb übertragbar: Barrierefreiheit wird dort zur Gewohnheit, wo sie als Teil gewöhnlicher Qualitätsarbeit beginnt, mit Fokus, Kontrast und semantischem HTML. Wer dagegen auf das Budget für ein vollständiges Audit wartet, wartet in vielen Fällen bis zur Frist.

## Quellen

- [ownCloud Web UI: Lessons learned from implementing accessibility](https://indico.cern.ch/event/1075584/contributions/4659068/) (Programmseite mit Abstract), Tobias Baader, CS3 2022, Indico, 2022-01-27
- [web ui accessibility](https://indico.cern.ch/event/1075584/contributions/4659068/attachments/2379455/4065364/web%20ui%20accessibility.pdf) (Folien zum Vortrag: Tastatur, Landmarks, natives HTML, „Cherrypick from WCAG 2.1“, Takeaways), Tobias Baader, CS3 2022, 2022-01-27
- [4 Lessons learned from implementing accessibility - ownCloud Conference 2021](https://www.youtube.com/watch?v=fv2fN2GBpm4) (Vorläuferfassung des Vortrags), ownCloud, YouTube, 2021-09-29
- [The WebAIM Million - 2021 - An annual accessibility analysis of the top 1,000,000 home pages](https://webaim.org/projects/million/2021), WebAIM, 2021-04-30
- [Web Content Accessibility Guidelines (WCAG) 2.1](https://www.w3.org/TR/2018/REC-WCAG21-20180605/), W3C Recommendation, 2018-06-05
