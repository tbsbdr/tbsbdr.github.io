---
date: 2022-01-27
title: "Ohne Maus, ohne Sehvermögen: Learnings aus ownCloud Web"
kicker: "Vortrag · CS3 2022"
description: "Wie bedient jemand ohne Maus eine Dateicloud, und was hört jemand, der nichts sieht? An ownCloud Web zeige ich, warum ein sichtbarer Fokus, ein Link „Skip to main“, Landmarks, Überschriften und echte HTML-Elemente den Unterschied machen. Barrierefreiheit betrifft nicht nur wenige, denn digitale Barrieren entstehen oft aus der Situation. Mein Vortrag auf der CS3 2022 zum Nachlesen."
teaser: "Sichtbarer Fokus, „Skip to main“, Landmarks und echte HTML-Listen: wie Menschen ohne Maus oder ohne Sehvermögen ownCloud Web bedienen."
themen: [Vortrag, a11y, UX]
image: images/posts/barrierefreiheit-screenreader.svg
slug: barrierefreiheit-screenreader
---

> **Vortrag:** „ownCloud Web UI: Lessons learned from implementing accessibility“, CS3 2022, online, 27. Januar 2022, 16 Minuten, Englisch. [Video bei CERN](https://videos.cern.ch/record/3008848) · [Folien (PDF)](https://indico.cern.ch/event/1075584/contributions/4659068/attachments/2379455/4065364/web%20ui%20accessibility.pdf)
{.vortrag}

Damals bei ownCloud haben wir eine neue Weboberfläche gebaut, ownCloud Web, als Nachfolger der klassischen Oberfläche. Unser Ziel: Sie sollte für alle nutzbar sein, auch für Menschen, die schlecht oder gar nicht sehen oder Farben nicht unterscheiden. Auf der CS3 2022 habe ich in einer kurzen Fassung gezeigt, was das in der Praxis bedeutet, an zwei Beispielen: jemand ohne Maus und jemand, der nichts sieht.

## Ohne Maus durch die Dateiliste

Das erste Beispiel ist ein Nutzer mit motorischer Einschränkung. Er kann keine Maus bedienen und steuert alles mit Tab, Pfeiltasten, Enter und Leertaste. Er will ein Dokument teilen.

Beim Öffnen von ownCloud Web steht der Fokus oben links. Er drückt Tab und wandert durch die Elemente der oberen Leiste, bis er beim Ordner „Documents“ ist. Enter öffnet ihn. Danach springt der Fokus wieder nach oben links, und dort erscheint ein Link „Skip to main“. Er ist nur sichtbar, wenn man mit der Tastatur arbeitet, und springt direkt zur Dateiliste. So muss er sich nicht noch einmal durch die obere Leiste und die Seitenleiste tabben. In der Liste wählt er das Dokument, fügt Marie Curie als Empfängerin hinzu, gibt ihr Bearbeitungsrechte und teilt.

Daraus habe ich vier Punkte mitgenommen:

- Die Bedienung mit der Tastatur ist linear. Anders als mit der Maus kommt man nicht wahlfrei an jede Stelle.
- Die erwartete Reihenfolge geht von links nach rechts und von oben nach unten, zumindest in westlichen Kulturen, wie in einem Buch.
- Der Fokus muss immer gut sichtbar sein. Ohne ihn verliert man komplett die Orientierung.
- Gute Tastaturbedienung verbessert die Usability für alle. Ein Formular, in dem Tab nicht zum nächsten Feld führt, oder ein Dialog, der sich nicht mit Escape schließen lässt, macht jeden Power-User verrückt.

## Lesebrille und Sonne

Bei Sehbehinderungen unterscheide ich drei Arten: situativ, vorübergehend und dauerhaft. Mich selbst betreffen die ersten beiden. Ich brauche eine Lesebrille, und manchmal scheint die Sonne direkt auf mein Display. Hohe Kontraste und eine Schrift, die man im Browser vergrößern kann, helfen mir dann sehr. Barrierefrei heißt aber, dass auch Menschen die Oberfläche nutzen können, die fast nichts oder gar nichts sehen.

## Was der Screenreader vorliest

Das zweite Beispiel ist ein blinder Nutzer. Er arbeitet nur mit der Tastatur und einem Screenreader, der ihm die Oberfläche vorliest. Er beginnt wieder oben links und hört: „Application Switcher, collapsed, button, Main navigation, navigation“. Im echten Leben spricht der Screenreader so schnell, dass man als Ungeübter kaum etwas versteht. Ich empfehle, es selbst auszuprobieren.

Die Ansage im Einzelnen:

- „Application Switcher“ steht nirgends sichtbar in der Oberfläche. Der Name kommt aus einem `aria-label`, einem zusätzlichen Text, der die Funktion eines Icons ohne Beschriftung maschinenlesbar macht.
- „collapsed“ ist der Zustand, das Menü ist zugeklappt.
- „button“ ist die Rolle. Das ist eine nützliche Information, denn ein Button ändert etwas auf der aktuellen Seite, ein Link führt auf eine neue. Button und Link richtig einzusetzen ist schon ein Beitrag zur Barrierefreiheit.
- „Main navigation“ ist der Name der Navigation.
- „navigation“ kommt vom HTML-Element `nav`, einer sogenannten Landmark.

## Landmarks und Überschriften

Landmarks wie `header`, `nav`, `main`, `aside` und `footer` gliedern die Oberfläche in ihre Hauptbereiche. Screenreader-Nutzer können direkt zu einer Landmark springen, statt sich vom Anfang durch alles hindurchzutabben. In VoiceOver auf dem Mac öffnet Ctrl + Option + U den Rotor, dort gibt es eine Liste aller Landmarks der Seite.

Dasselbe gilt für Überschriften. In ownCloud Web gibt es eine H1 „All files“ und darin eine H2 „Details“. Die Zahlen davor in der Rotor-Liste stehen für die Ebene der Überschrift. Das funktioniert nur, wenn Überschriften und ihre Hierarchie sauber umgesetzt sind. Ein gutes Beispiel ist Wikipedia: Dort springt man als Screenreader-Nutzer über die Überschriftenliste direkt zum gesuchten Abschnitt.

## 6 Einträge in der Liste

Weiter links in der Navigation hört der Nutzer: „current page, visited, link, All files, list 6 items“. Dass dieser Eintrag die aktuelle Seite ist, sehen Sehende an der blauen Hinterlegung. Blinde erfahren es über das Attribut `aria-current`. „visited“ heißt, dass der Link schon einmal angeklickt wurde, „link“ ist die Rolle, „All files“ der Linktext.

Der letzte Teil ist für Blinde besonders nützlich: Die Liste hat 6 Einträge. Das sagt der Screenreader nur, weil die Navigation eine echte ungeordnete Liste mit `ul` ist. Aus einer Ansammlung von `span`s oder `div`s könnte er die Anzahl nicht ablesen.

Meine Punkte für Screenreader:

- Landmarks und Überschriften richtig einsetzen, damit man direkt zum gewünschten Bereich springen kann.
- Native HTML-Elemente verwenden, also `button` statt eines als Button gestalteten `span`, dazu `ul`, `nav`, `h1`. Sie bringen ihre Rolle und weitere Metadaten mit.
- Selbst lernen, nur mit Tastatur und Screenreader zu navigieren. Für den Anfang reichen Tab für vorwärts und Shift + Tab für rückwärts.

## Richtlinien aus der EU

Mit Barrierefreiheit befassen wir uns, weil wir müssen: Die rechtlichen Vorgaben werden verbindlicher. Die EU-Richtlinie 2016/2102 verlangt, dass öffentliche Stellen wie Schulen, Krankenhäuser, Ämter und Universitäten ihre Angebote barrierefrei machen. Mit dem European Accessibility Act gilt das ab 2025 auch für Teile der Privatwirtschaft, etwa Banken mit ihren Geldautomaten, den Personenverkehr, Onlinehandel und Gastgewerbe.

## 0,5 gegen 25 Prozent

Auf meiner Folie standen zwei Diagramme. Links der Anteil blinder Menschen weltweit, nach Zahlen der WHO etwa 0,5 Prozent. Rechts der Anteil des Aufwands, den wir in Barrierefreiheit gesteckt haben, rund 25 Prozent. Daraus entsteht oft der Satz: Das betrifft nur wenige, der Aufwand lohnt sich nicht.

Dem widerspreche ich entschieden, das linke Diagramm stimmt so nicht. Wir alle stoßen auf digitale Barrieren, es hängt nur von der Situation ab. Wer gerade Eltern geworden ist, bedient die Oberfläche vielleicht nur mit der Tastatur, weil auf dem anderen Arm das Baby liegt. Das entspricht dem Erfolgskriterium 2.1.1 der WCAG: Alle Funktionen müssen per Tastatur bedienbar sein. Oder man ist extrem müde und dankbar für einfache, verständliche Sprache. Dafür hat das W3C eigene Empfehlungen für Menschen mit kognitiven Einschränkungen.

## Checkliste statt Last

Was ich mir wünsche: Barrierefreiheit nicht als Last fürchten, sondern als gute Checkliste sehen, um die Usability für alle zu verbessern. Barrierefreiheit und Usability haben eine große Schnittmenge. Aus den Web Content Accessibility Guidelines (WCAG 2.1) kann man sich Punkte herauspicken, die allen helfen: Kontraste, Schriftgrößen, Tastaturbedienung, einheitliche Navigation, ausreichend große Klickflächen und Formulare. Die konzeptionelle Arbeit ist damit erledigt, für diesen ersten Schritt braucht man keine Usability-Tests.

Für einen Schnellstart:

1. Das Rollstuhl-Piktogramm aus dem Kopf streichen.
2. Digitale Barrieren entstehen oft aus der Situation.
3. Auf der To-do-Liste mit den Barrieren anfangen, die einen selbst betreffen.
4. Die schweren Punkte später angehen, wenn man das Thema besser kennt.

Aus dem Publikum kam die Frage, ob man nicht eigene Tastenkürzel einbauen könne, etwa um direkt ins Hauptmenü zu springen. Meine Antwort: vorsichtig sein, weil man leicht Kürzel des Betriebssystems oder des Screenreaders überschreibt. Besser an die Standards halten, also Navigation über Überschriften und die Struktur der Seite.

Diesen Vortrag habe ich auch gehalten, in einer längeren Fassung zusammen mit Benedikt Kulmann auf der ownCloud Conference 2021: [5 Learnings aus der Barrierefreiheit in ownCloud Web](/barrierefreiheit-lehren/).

## Quellen

- [ownCloud Web UI: Lessons learned from implementing accessibility](https://indico.cern.ch/event/1075584/contributions/4659068/), CS3 2022, Indico
- [Aufzeichnung des Vortrags auf der CS3 2022](https://videos.cern.ch/record/3008848), CERN
- [Richtlinie (EU) 2016/2102 über den barrierefreien Zugang zu Websites und mobilen Anwendungen öffentlicher Stellen](https://eur-lex.europa.eu/eli/dir/2016/2102/oj), EUR-Lex
- [European Accessibility Act, Richtlinie (EU) 2019/882](https://eur-lex.europa.eu/eli/dir/2019/882/oj), EUR-Lex
- [Blindness and vision impairment](https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment), WHO
- [Web Content Accessibility Guidelines (WCAG) 2.1](https://www.w3.org/TR/WCAG21/), W3C
- [Understanding Success Criterion 2.1.1: Keyboard](https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html), W3C
- [Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/), W3C
