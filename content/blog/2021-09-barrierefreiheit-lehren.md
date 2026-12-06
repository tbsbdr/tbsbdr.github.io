---
date: 2021-09-27
title: "5 Learnings aus der Barrierefreiheit in ownCloud Web"
kicker: "Vortrag · ownCloud Conference 2021"
description: "Barrierefreiheit gilt vielen als teurer Aufwand für wenige Menschen. Beim Umbau von ownCloud Web haben wir gelernt, dass die meisten Barrieren aus der Situation entstehen: ein Kind auf dem Arm, Sonne auf dem Display, 40 offene Tabs. Eindeutige Seitentitel, sichtbare Formularhinweise, Bestätigung vor dem Löschen, volle Tastaturbedienung und gute Kontraste helfen allen. Unser Vortrag auf der ownCloud Conference 2021 zum Nachlesen."
teaser: "Eindeutige Seitentitel, sichtbare Formularhinweise, Löschen mit Rückfrage, Tastatur und Kontrast: 5 Learnings aus ownCloud Web, die allen helfen."
themen: [Vortrag, a11y, UX]
image: images/posts/barrierefreiheit-lehren.svg
slug: barrierefreiheit-lehren
---

> **Vortrag:** „4 Lessons learned from implementing accessibility“, ownCloud Conference 2021, online, 27. September 2021, 40 Minuten, Englisch, mit Benedikt Kulmann. [Video auf YouTube](https://www.youtube.com/watch?v=fv2fN2GBpm4) · [Folien](https://cloud.owncloud.com/s/Z4jM6raDcc3Rdxs)
{.vortrag}

Damals bei ownCloud haben wir eine neue Weboberfläche gebaut, ownCloud Web, als Nachfolger der klassischen Oberfläche. Sie sollte für alle nutzbar sein, auch für Menschen, die schlecht oder gar nicht sehen oder keine Maus bedienen können. Unsere Erfahrungen damit haben Benedikt Kulmann und ich, beide im Web-Team, auf der ownCloud Conference 2021 vorgestellt: warum wir uns mit Barrierefreiheit befassen und was wir konkret geändert haben.

## Rampe und Richtlinie

Barrierefreiheit kennt jeder aus dem Alltag, etwa als Rampe an der Straßenbahn, über die man mit dem Rollstuhl einsteigt. Im Web sind die Barrieren weniger sichtbar. Eine zu kleine Schrift ist eine für alle, die schlecht sehen.

Warum wir uns damit befasst haben, ist schnell gesagt: weil wir mussten. Die EU-Richtlinie 2016/2102 verlangt, dass die digitalen Angebote öffentlicher Stellen barrierefrei sind. Mit dem European Accessibility Act gilt das ab 2025 auch für Teile der Privatwirtschaft, etwa Banken mit ihren Geldautomaten oder den Personenverkehr. Viele unserer Kunden kamen aus dem öffentlichen Sektor.

## Viel Aufwand für wenige?

Bei der Umsetzung trafen wir auf zwei Lager, die man auch in jedem Chatroom zum Thema findet. Die einen sagten: Super, machen wir die Welt ein bisschen besser. Die anderen: So viel Aufwand für so wenige Leute. Das ist ein Problem, denn Barrierefreiheit ist ein langes Projekt. Wer nicht überzeugt ist, bringt es nicht zu Ende.

Die Einwände, die ich am häufigsten gehört habe: Es rechne sich nicht, weil es viel Aufwand für wenige Menschen sei. Es mache das Design hässlich. Und motiviert sei niemand, weil es nur das Gesetz vorschreibe.

{{< diagramm src="/images/posts/barrierefreiheit-lehren/folie-1-einwaende.svg" alt="Folie: Einwände gegen Barrierefreiheit. Unwirtschaftlich: schlechtes Kosten-Nutzen-Verhältnis, hoher Entwicklungsaufwand, wenig Umsatz, betrifft nur wenige. Hässlich: macht das Design hässlich, Kontraste, keine kleinen Schriften, keine schönen Farben. Keine Motivation: vom Gesetz verordnet, „Ich will Raumschiffe bauen, keine Rollstuhlrampen“." >}}Folie aus dem Vortrag: die häufigsten Einwände gegen Barrierefreiheit.{{< /diagramm >}}

Andere Pflichten lösten weniger Widerstand aus. Um 2010 kamen die mobilen Websites, plötzlich brauchte man ein zweites Frontend. Ab etwa 2018 wurde HTTPS zum Standard, getrieben von DSGVO, Google und den Browsern. Beides war Mehraufwand, ebenso jedes Software-Update, und kaum jemand hat sich innerlich dagegen gewehrt. Meine Vermutung: Bei Behinderung denken die meisten an das Rollstuhl-Piktogramm, an einen persönlichen Gesundheitszustand. Daraus folgt: Das betrifft mich nicht.

## Behinderung als Situation

Dem widerspreche ich. Im Sinne der Barrierefreiheit hängt Behinderung von der Situation ab, in der man gerade digitale Medien nutzt. Wer gerade Eltern geworden ist, ist oft extrem müde und bedient den Laptop mit einer Hand, weil auf dem anderen Arm das Baby liegt. Das passt genau zu den Anforderungen der Barrierefreiheit. Andere Beispiele sind eine Fahrt im Auto oder Sonne, die aufs Display scheint, sodass schwache Kontraste nicht mehr lesbar sind.

{{< diagramm src="/images/posts/barrierefreiheit-lehren/folie-2-behinderung.svg" alt="Folie mit 2 Kreisen: Behinderung ist ungleich persönlicher Gesundheitszustand. Behinderung ist gleich deine jeweilige Situation." >}}Folie aus dem Vortrag: Behinderung hängt von der Situation ab.{{< /diagramm >}}

Mein Vorschlag für einen Schnellstart:

1. Das Rollstuhl-Piktogramm aus dem Kopf streichen.
2. Digitale Barrieren entstehen oft aus der Situation.
3. Auf der To-do-Liste mit den Barrieren anfangen, die einen selbst betreffen. So bekommt man einen persönlichen Bezug.
4. Die schweren Punkte später angehen, wenn man das Thema besser kennt.

## Zertifizierung nach BITV 2.0

Anfang 2021 setzten wir uns das Ziel, die Web Content Accessibility Guidelines (WCAG 2.1) und die deutsche BITV 2.0 zu erfüllen und uns das zertifizieren zu lassen. Zuerst prüfte ein Accessibility-Experte ownCloud Web und hinterließ eine lange Liste von GitHub-Issues. Danach folgten zwei Arbeitssitzungen mit einer Prüfagentur, jeweils mit neuer To-do-Liste. Den eigentlichen Test macht die Agentur in einem Durchgang auf einem Demosystem, ohne dass man eingreifen kann.

Im Bericht standen 89 Prozent der Kriterien als erfüllt. Für ein Zertifikat braucht man 100 Prozent. Der zweite Versuch stand zum Zeitpunkt des Vortrags noch aus, weil andere Prioritäten dazwischenkamen. Unser Rat daraus: Nicht alles auf einmal versuchen, sondern mit den leichten Punkten anfangen und das Thema dabei kennenlernen. Die folgenden Punkte zeigen jeweils den Stand vom Jahresanfang und den vom September 2021.

{{< diagramm src="/images/posts/barrierefreiheit-lehren/folie-3-vorgehen.svg" alt="Folie „Was wir gemacht haben“ mit 10 Schritten: 1. Ziel WCAG 2.1 AA / BITV 2.0. 2. Beratung durch einen Accessibility-Experten, daraus GitHub-Issues. 3. Viele Issues behoben. 4. Agentur für die Zertifizierung (BITV-2.0-Test) kontaktiert. 5. Arbeitssitzung mit der Agentur, To-do-Liste. 6. Viele Issues behoben. 7. Zweite Arbeitssitzung, nächste To-do-Liste. 8. Issues aus 5 und 7 behoben. 9. Zertifizierungsversuch: 89 Prozent erfüllt, GitHub-Issues mit den restlichen Verstößen. 10. Zweiter Versuch steht noch aus." >}}Folie aus dem Vortrag: unser Weg zur Zertifizierung in 10 Schritten.{{< /diagramm >}}

## Eindeutige Seitentitel

In einer Testversion von Januar 2021 trugen alle Tabs von ownCloud Web denselben Titel. Wer den Ordner „Marketing“, den Papierkorb und die mit ihm geteilten Dateien in drei Tabs öffnete, konnte sie nicht unterscheiden. Das trifft nicht nur Menschen mit Screenreader, sondern alle, die viele Tabs offen haben, und manche haben 40.

Die Lösung war ein festes Schema: aktives Element, Seite, Marke, also etwa „Marketing - All files - ownCloud“. Die Marke kommt aus dem Theming. Technisch war das einfach, weil jede App im Erweiterungssystem einen Titel für die H1 angeben muss. Ein Watcher auf die Route setzt bei jedem Wechsel den Dokumenttitel, geschätzt 30 bis 40 Zeilen Code.

{{< diagramm src="/images/posts/barrierefreiheit-lehren/folie-4-seitentitel.svg" alt="Folie „Eindeutige Seitentitel“. Lösung: Seitentitel eindeutig machen, ein Format festlegen und konsequent einhalten: aktives Element, Seite, Marke. Darunter eine Browser-Tableiste mit „Marketing - All files - ownCloud“, „Deleted files - ownCloud“, zwei Google-Suchen und „Files shared with me - ownCloud“. Dazu Vue-Code: ein Watcher auf $route ruft bei jedem Wechsel announceRouteChange auf und setzt document.title = this.extractPageTitleFromRoute(to)." >}}Folie aus dem Vortrag: Schema für Seitentitel und der Watcher, der sie setzt.{{< /diagramm >}}

## Hinweise unter dem Formularfeld

Im Freigabedialog stand die Anleitung als Platzhalter im Eingabefeld. Sobald man tippt, ist sie weg. Wer kurz vom Kind im Nebenzimmer abgelenkt wird, weiß danach nicht mehr, was in das Feld gehört. Das betrifft Menschen mit Einschränkungen des Kurzzeitgedächtnisses, aber eben auch alle anderen. Im Web weit verbreitet ist eine schlimmere Variante: Der Platzhalter ersetzt die Beschriftung. Dann muss man bei vorausgefüllten Feldern erst den Wert löschen, um zu sehen, wofür das Feld da ist.

Jetzt steht über dem Feld eine Beschriftung und darunter eine dauerhaft sichtbare Beschreibung. Die überraschendste Erkenntnis: Richtig eingesetztes HTML löst vieles von selbst. Das `label` mit `for` an die ID des Felds hängen, die Beschreibung per `aria-describedby` verbinden. Ein zusätzliches `aria-label` braucht es nicht, es würde nur Vorhandenes überschreiben.

## Bestätigung vor dem Löschen

Ein Klick auf das Löschsymbol eines öffentlichen Links löschte ihn sofort. Im ruckelnden Bus passiert das schnell aus Versehen, und Menschen mit motorischen Einschränkungen, etwa bei Parkinson, klicken öfter ungewollt. Der Link ist danach unwiederbringlich weg, man muss neu teilen und den neuen Link an alle schicken.

Seitdem fragt ein Dialog nach und sagt dabei auch, dass sich derselbe Link nicht wiederherstellen lässt. Zum Dialog gehört eine Fokusfalle, damit die Tab-Taste nicht aus ihm herausführt. Nach „Cancel“ springt der Fokus zurück auf den auslösenden Button, nach dem Löschen auf den nächsten Link in der Liste.

## Alles mit der Tastatur

Eigentlich sollte sich die ganze Anwendung nur mit der Tastatur bedienen lassen. Als wir es versuchten, ging es nicht. Gute Tastaturbedienung brauchen Power-User, die produktiv arbeiten wollen, und Menschen, die keine Maus nutzen können, etwa Blinde mit Screenreader.

Die Regeln sind überschaubar. Mit Tab erreicht man jedes bedienbare Element, ohne Ausnahme. Der Fokus ist immer gut sichtbar, bei uns als blaue Umrandung, die das Designsystem für alle Komponenten mitbringt. Wer eine Erweiterung für ownCloud Web schreibt, muss sich darum nicht kümmern. Escape bricht ab, Enter und Leertaste lösen aus, Pfeiltasten in Listen sind ein Bonus.

{{< diagramm src="/images/posts/barrierefreiheit-lehren/folie-5-tastatur.svg" alt="Folie „Bessere Tastaturbedienung“. Sicherstellen: Tab für den Fokus-Durchlauf, jedes interaktive Element erreichbar; einheitlicher Fokus-Stil; Escape zum Abbrechen; Enter und Leertaste zum Auslösen; Pfeiltasten in Listen. Daneben Beispiele: ein Button „primary“ mit deutlich umrandetem Fokus und ein fokussierter Icon-Button mit Tooltip „Open sidebar to view details“." >}}Folie aus dem Vortrag: was die Tastaturbedienung können muss.{{< /diagramm >}}

Auch hier hilft HTML. Am als Button gestalteten `span` funktioniert oft nur der Klick-Handler, fokussierbar wird er erst mit einem `tabindex`. Ein echter `button` bringt Tastatur und Fokus von selbst mit.

## Kontrast 4,5 zu 1

Schwerer umzusetzen als die anderen vier ist der fünfte Punkt. Das Kontrastverhältnis vergleicht die Helligkeit von Vorder- und Hintergrund, von 1:1 bei gleichen Farben bis 21:1 bei Schwarz auf Weiß. Ein Grün auf Blau etwa sieht unterscheidbar aus, erreicht aber nur 1,12:1 und ist kaum lesbar. Die WCAG verlangen mindestens 4,5:1 für Text und 3:1 für Bedienelemente gegenüber ihrem Hintergrund. Die Primärfarbe unseres Designsystems kam auf 4,68:1 gegen Weiß.

{{< diagramm src="/images/posts/barrierefreiheit-lehren/folie-6-kontrast.svg" alt="Folie „Farbkontraste“. Anforderungen: mindestens 3 zu 1 zwischen bedienbaren oder Nicht-Text-Elementen, mindestens 4,5 zu 1 für Text gegenüber dem Hintergrund. Beispiel aus dem WebAIM-Kontrastprüfer: Kontrastverhältnis 4,68 zu 1. Normaler Text: WCAG AA bestanden, AAA nicht bestanden. Großer Text: AA und AAA bestanden. Daneben zwei Buttons „primary“ in der Primärfarbe, umrandet und gefüllt." >}}Folie aus dem Vortrag: Mindestkontraste nach WCAG, geprüft an unserer Primärfarbe.{{< /diagramm >}}

Schlechte Kontraste treffen Menschen, die bestimmte Farben schlecht sehen, aber auch alle mit dem Laptop auf dem Schoß in der Sonne. Selbst im ruhigen Büro schonen gute Kontraste die Augen.

Der Weg dahin war mühsam, Farben von Hand auszuprobieren führte zu nichts. Also bauten wir ins Designsystem ein Werkzeug, das Kontraste gegen die Richtlinien prüft und bei Verstößen passende Farben vorschlägt. Wer eine Erweiterung für ownCloud Web mit den Komponenten des Designsystems baut, bekommt diese Arbeit geschenkt.

Diesen Vortrag habe ich auch gehalten, in einer kürzeren Fassung allein auf der CS3 2022 mit Schwerpunkt auf Tastatur und Screenreader: [Ohne Maus, ohne Sehvermögen: Learnings aus ownCloud Web](/barrierefreiheit-screenreader/).

## Quellen

- [4 Lessons learned from implementing accessibility](https://www.youtube.com/watch?v=fv2fN2GBpm4), ownCloud, YouTube
- [Richtlinie (EU) 2016/2102 über den barrierefreien Zugang zu Websites und mobilen Anwendungen öffentlicher Stellen](https://eur-lex.europa.eu/eli/dir/2016/2102/oj), EUR-Lex
- [European Accessibility Act, Richtlinie (EU) 2019/882](https://eur-lex.europa.eu/eli/dir/2019/882/oj), EUR-Lex
- [Web Content Accessibility Guidelines (WCAG) 2.1](https://www.w3.org/TR/WCAG21/), W3C
