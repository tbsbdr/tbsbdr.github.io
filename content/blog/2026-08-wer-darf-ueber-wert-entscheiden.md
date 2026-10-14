---
date: 2026-08-30
title: "Wer darf über Wert entscheiden?"
kicker: "WSJF am Ende"
description: "Wenn KI jede Aufgabe fast gleich billig macht, versagen Formeln wie WSJF. Entscheidend wird, wer über Wert entscheiden darf, nicht der Rollentitel."
categories: [PM, Org]
slug: wer-darf-ueber-wert-entscheiden
---

Weighted Shortest Job First teilt die Kosten der Verzögerung durch die Größe der Aufgabe. Die Formel hat in vielen Unternehmen den Ruf, Priorisierung objektiv zu machen. Sie funktioniert, solange der Nenner eine Größe ist, in der sich die Aufgaben deutlich unterscheiden. Nähert sich die Größe jeder Aufgabe einem Nachmittag, weil ein Agent die Umsetzung übernimmt, wird der Quotient für fast alles groß. Die Formel sortiert dann nicht mehr, sie bestätigt nur, dass alles dringend ist.

Oliver und Dominique von den Produktwerkern haben diese Rechnung in ihrer Folge vom 24. August zum Ausgangspunkt genommen. Viele gängige Verfahren setzen den Aufwand in den Nenner, vom klassischen Vergleich von Wert und Aufwand bis zu WSJF. Überall steckt die Annahme darin, dass Entwicklungszeit knapp bleibt. Wenn diese Annahme fällt, verlieren die Formeln ihre Grundlage. Eine Reihenfolge bleibt trotzdem nötig, weil auch viele parallel arbeitende Agenten Ergebnisse erzeugen, die voneinander abhängen. Ohne den Aufwand als Korrektiv droht das Backlog nach ihrer Einschätzung zur To-do-Liste einer reinen Auslieferung zu werden, in der abgearbeitet wird, was sich schnell bauen lässt, bis das Produkt aus vielen kleinen, wirkungsarmen Ergänzungen besteht, die es schwer wartbar machen.

Als Ersatz greifen die beiden einen Vorschlag von Jeff Gothelf auf, der im Juli den Aufwand durch zwei andere Kriterien ersetzt hat: den Lernwert einer Umsetzung und ihre Umkehrbarkeit, angelehnt an die Unterscheidung von Türen, durch die man zurückgehen kann, gegenüber solchen, die sich nur in eine Richtung öffnen. Die Produktwerker fügen zwei Beobachtungen hinzu, die wichtiger sind als das Raster selbst. Wie schmerzhaft eine Umkehr ausfällt, lässt sich nur im Gespräch mit denjenigen beurteilen, die Architektur und technische Umsetzung im Detail kennen. Die neuen Kriterien lösen politische Auseinandersetzungen um laute Stimmen und große Budgets nicht auf, sie verschieben nur den Gegenstand dieser Gespräche. Am Ende steht ein Satz, der beiläufig klingt: Ob sich der Bau eines Eintrags lohnt, bleibe eine Entscheidung, die Product Owner weiterhin selbst treffen müssen.

## Der Aufwand als geliehene Autorität

Dieser Satz setzt voraus, was in vielen Organisationen im deutschsprachigen Raum nicht gegeben ist, nämlich dass der Product Owner diese Entscheidung treffen darf. Seit Scrum hierzulande zur Standardform der Softwareentwicklung geworden ist, wird darüber gestritten, ob der Product Owner ein Produktmanager ist oder ein Verwalter von Anforderungen, die andere stellen. In der zweiten Variante hatte die Aufwandsschätzung eine Funktion, die selten benannt wurde. Sie gab dem Product Owner ein Argument, das nicht von seiner Position abhing. Wenn ein Fachbereich eine Funktion verlangte, die das Team auf sechs Wochen schätzte, ließ sich der Wunsch mit Verweis auf die Zahl vertagen, ohne dass jemand über den Wert der Funktion streiten musste. Die Autorität dieser Ablehnung war geliehen, sie kam aus der Schätzung des Teams und nicht aus einem Recht, nein zu sagen.

Fällt der Aufwand als Argument weg, bleibt nur der Streit über den Wert. Ein solcher Streit wird in Organisationen nach Zuständigkeiten entschieden. Wo keine Zuständigkeit festgelegt ist, setzt sich durch, wer lauter ist, mehr Budget verantwortet oder näher am Vorstand sitzt. Die Produktwerker haben das in ihrer Bemerkung über politische Diskussionen angedeutet. Lernwert und Umkehrbarkeit sind sinnvolle Kriterien, aber sie beantworten nicht die Frage, wer am Ende die Bewertung vornimmt.

## Hundert Definitionen und eine Unterscheidung

Marty Cagan hat zwei Wochen vor der Produktwerker-Folge einen Text veröffentlicht, der dieselbe Lücke von der anderen Seite zeigt. Er schätzt, im Lauf der Jahre mindestens hundert Definitionen der Produktrolle gesehen zu haben. Als einen Grund nennt er, dass unterschiedliche Operating Models unterschiedliche Verantwortung und Fähigkeiten von der Person verlangen, die diese Rolle ausfüllt. Seine neue Definition übernimmt er vom Analysten Benedict Evans, der drei Fähigkeiten beschreibt: hinter einem Schmerz das allgemeinere Problem zu erkennen, eine Lösung zu finden, die das Problem löst, sowie das eigene Unternehmen gut genug zu kennen, damit die Lösung auch für Vertrieb, Recht, Finanzen und bestehende Systeme funktioniert. Evans fasst das in einem Satz zusammen, den Cagan zitiert: Der Code sei nicht der schwierige Teil, schwierig sei zu wissen, dass etwas existieren soll und wie es existieren soll, „and that's a different person“.

Bemerkenswert ist, was Cagan nebenbei einräumt. Vor gut einem Jahr hatte er die Ära des „Product Creator“ ausgerufen und erwartet, dass die neuen Werkzeuge viel mehr Menschen zu guten Produktentwicklern machen würden. Das sei vielleicht ein wenig eingetreten, schreibt er, aber nicht annähernd in dem Maß, auf das er gehofft habe.

Cagans Definition beschreibt Fähigkeiten. Ob diese Fähigkeiten wirksam werden, hängt allerdings von etwas ab, das in keiner Rollenbeschreibung steht, die nur Kompetenzen aufzählt. Eine Person kann das Problem hinter dem Schmerz erkennen und trotzdem keinen Einfluss darauf haben, welches Problem gelöst wird, wenn die Roadmap in einem Lenkungskreis beschlossen wird. Umgekehrt kann ein Product Owner, dem ausdrücklich das Recht übertragen wurde, Wünsche von Fachbereichen abzulehnen und über schwer umkehrbare Schritte zu entscheiden, Produktmanagement betreiben, auch wenn sein Titel aus dem Scrum Guide stammt.

## Was der Titel nicht regelt

Aus Sicht der Organisationssoziologie ist das wenig überraschend. Eine Stelle wird durch die Entscheidungen bestimmt, die ihr formal zugeordnet sind, sowie durch die Kommunikationswege, über die sie Entscheidungen anderer beeinflussen kann. Der Titel ist dabei die unwichtigste Angabe. Die jahrelange Debatte, ob der Product Owner ein Produktmanager sei, hat deshalb oft am falschen Gegenstand angesetzt, weil sie über Bezeichnungen und Zertifikate geführt wurde, während die entscheidende Frage in der Formalstruktur lag: Wer darf über das Produkt entscheiden, ohne seine Entscheidung gegenüber jedem Fachbereich rechtfertigen zu müssen?

Solange der Aufwand bremste, ließ sich diese Frage offen halten. Die Kapazität des Teams entschied mit. Die Unschärfe der Zuständigkeit fiel weniger auf, weil die Liste ohnehin nie vollständig abgearbeitet werden konnte. Wenn Agenten die Umsetzung übernehmen, fällt diese Pufferzone weg. Übrig bleiben Entscheidungen über Wert, über Lernen und über Schritte, die sich nicht zurücknehmen lassen, etwa Änderungen am Datenmodell, Zusagen an Kunden oder die Bindung an einen bestimmten Modellanbieter, dessen Preise und Bedingungen das eigene Produkt danach mitbestimmen. Für jede dieser Entscheidungen muss feststehen, wer sie trifft. Ist das nicht ausdrücklich geregelt, wird es trotzdem geregelt, nur informal und meist zugunsten derjenigen, die bereits Einfluss haben.

Unternehmen, die in diesen Monaten ihre Product Owner in Produktmanager umbenennen oder umgekehrt, ändern damit wenig. Wirksamer wäre es, die Entscheidungen aufzuschreiben, die mit der Rolle verbunden sind, um anschließend zu prüfen, ob die Person, die sie innehat, diese Entscheidungen auch gegen einen Fachbereich oder einen Bereichsleiter durchsetzen kann. Wo das der Fall ist, ist der Titel gleichgültig. Wo es nicht der Fall ist, wird ein Backlog ohne Aufwand im Nenner zu dem, was die Produktwerker befürchten.

## Quellen

- [Product Backlog Priorisierung, wenn Aufwand nicht mehr die Bremse ist?](https://produktwerker.de/product-backlog-priorisierung-wenn-aufwand-nicht-mehr-die-bremse-ist/), Die Produktwerker, 2026-08-24
- [A Fresh Definition of The Product Role](https://www.svpg.com/a-fresh-definition-of-the-product-role/), Marty Cagan, SVPG, 2026-08-10
- [How to prioritize your backlog when effort is no longer the constraint](https://jeffgothelf.com/blog/how-to-prioritize-your-backlog-when-effort-is-no-longer-the-constraint/), Jeff Gothelf, 2026-07-06
- [The Era of the Product Creator](https://www.svpg.com/the-era-of-the-product-creator/), Marty Cagan, SVPG, 2025-05-27
