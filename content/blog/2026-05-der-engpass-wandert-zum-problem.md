---
date: 2026-05-30
title: "Der Engpass wandert zum Problem"
kicker: "Programmieren mit KI"
description: "Wenn KI das Programmieren übernimmt, verschiebt sich der Engpass der Produktarbeit zur Wahl des richtigen Problems, zeigt Wohlands Rot-Blau-Modell."
categories: [PM, KI]
slug: der-engpass-wandert-zum-problem
---

Was geschieht mit einer Produktorganisation, deren knappste Ressource plötzlich nicht mehr knapp ist? Über Jahrzehnte war Entwicklungskapazität der Faktor, um den herum Unternehmen ihre Produktarbeit gebaut haben. Backlogs, Refinements, Schätzrunden, Priorisierungsmodelle und die sorgfältige Übergabe von Anforderungen an Entwicklungsteams dienten alle demselben Zweck: die wenigen Stunden, in denen Code entstehen konnte, nicht an das Falsche zu verschwenden. Wenn Sprachmodelle einen großen Teil dieses Codes schreiben, verliert diese Ordnung ihren Grund.

Markus Andrezak hat diese Verschiebung am 11. Mai im Podcast der Produktwerker beschrieben. Viele Produktmenschen arbeiteten noch mit Routinen aus einer Zeit, in der Entwicklungskapazität der knappste Faktor war, weshalb sich ihre Prozesse um Priorisierung, politische Absicherung und detaillierte Übergaben drehten. Wenn Teams in kürzester Zeit Prototypen bauen oder Ideen testen können, verliere das aufwendige Verwalten von Anforderungen an Bedeutung. In den Vordergrund rückten andere Fragen: welche Probleme relevant sind, wo echter Nutzen entsteht und woran ein Team früh erkennt, ob eine Idee trägt. Andrezak warnt zugleich davor, Geschwindigkeit mit Qualität zu verwechseln, weil viele Teams plötzlich mehr Ideen, Konzepte und Artefakte produzierten, ohne klarer zu verstehen, welches Problem sie lösen wollen.

Inhaltlich überrascht die Diagnose wenig, an Dringlichkeit hat sie in diesem Frühjahr gewonnen. Ben Thompson hat im Februar geschrieben, das Schreiben von Code passe nahezu perfekt zu den Eigenschaften der Modelle, weil probabilistische Eingaben auf deterministische Ergebnisse treffen: Der Code muss laufen und lässt sich testen. Er halte es deshalb nur für eine Frage der Zeit, bis der weitaus größte Teil der Software von KI geschrieben wird. Wer diese Erwartung teilt, wird sich fragen müssen, was von der Produktarbeit übrig bleibt, wenn der Teil, um den sie sich am meisten gekümmert hat, kaum noch Aufwand verursacht.

## Eine Unterscheidung aus der Zeit vor den Sprachmodellen

Eine Antwort findet sich in einem Buch, das 2012 in seiner dritten Auflage erschienen ist und von Software kaum handelt. Gerhard Wohland und Matthias Wiemeyer führen in den „Denkwerkzeugen der Höchstleister“ als erstes Werkzeug die Unterscheidung zwischen Rot und Blau ein. Rot bezeichnet den lebendigen Anteil einer Unternehmensfunktion, der mit Überraschungen umgehen muss, Blau den formalen Anteil, der sich in Regeln und Methoden fassen lässt. „Rote Funktionen können nur von Menschen erfüllt werden, blaue auch von Maschinen.“ (S. 15)

Als der Satz geschrieben wurde, dachte niemand an Programme, die Programme schreiben. Er beschreibt aber recht genau, was sich derzeit beobachten lässt. Sprachmodelle übernehmen die Teile der Softwareentwicklung, die sich aus vorhandenem Wissen ableiten lassen: Muster, die tausendfach gelöst wurden, Schnittstellen, die einer Dokumentation folgen, Tests, deren Erwartung sich formulieren lässt. Das ist kein abwertendes Urteil über diese Arbeit, die Generationen von Entwicklern beschäftigt hat und weiterhin Sorgfalt verlangt. Es bedeutet nur, dass sie zu dem Anteil gehört, den Wohland blau nennt. Ihr Preis fällt deshalb mit jeder Generation der Modelle.

Was dabei nicht billiger wird, beschreibt Wohland unter dem Begriff der Problemtransformation. Probleme kommen in Unternehmen als scheinbar einheitliche Aufgaben an und werden aus Gewohnheit so bearbeitet, als bestünden sie nur aus ihrem blauen Teil. Wohlands Beispiel ist die Suche nach dem Seeweg nach Indien: Schiffstechnik, Navigation und Verpflegung verlangten bestes Wissen, während es für Disziplin, Mut und Zuversicht einen Menschen wie Kolumbus brauchte (S. 161). Erst wenn ein Problem in diese beiden Anteile zerlegt ist, lassen sich die passenden Fragen stellen. Für den blauen Anteil lautet sie „Wie?“, für den roten „Wer?“.

## Die Verschiebung bestätigt die Unterscheidung

Die Wahl des Problems ist in diesem Sinn rot. Welche Not eines Kunden ein Produkt lindern soll, welche von zwanzig plausiblen Chancen das Geschäft trägt und welche Idee ein Team besser verwirft, bevor es sie baut, lässt sich nicht aus einer Regel ableiten, weil jeder Markt anders reagiert und jede Antwort neue Überraschungen erzeugt. Ein Modell kann Varianten erzeugen, Annahmen auflisten und Interviews zusammenfassen. Die Entscheidung, auf welches Problem sich ein Team in den kommenden Monaten einlässt, verlangt jemanden, der die Folgen trägt und der beurteilen kann, ob eine Antwort aus dem Markt eine Bestätigung ist oder ein Zufall.

Die rote Arbeit ist durch die Modelle nicht größer geworden. Sie wird sichtbarer, weil die blaue Arbeit, die sie bisher umgab, schrumpft. Solange ein Feature Wochen an Entwicklung kostete, verdeckte der Aufwand die Frage, ob es das richtige war, denn wer lange auf Umsetzung wartet, verbringt seine Zeit mit Warten und Verwalten. Wenn ein Prototyp in einem Nachmittag entsteht, steht die Frage nach dem Problem unmittelbar im Raum. Andrezaks Beobachtung, dass Teams mehr Artefakte produzieren, ohne das Problem besser zu verstehen, beschreibt Organisationen, die diese Frage noch nicht beantworten können und deshalb mit dem antworten, was billig geworden ist.

Wohland warnt vor einer naheliegenden Reaktion. Unternehmen, die neue Dynamik als Druck spüren, beginnen fast immer mit der Sanierung ihrer Prozesse, nach der Regel „Zuerst Blau als Pflicht, dann Rot als Kür“. Das hält er für einen Irrtum. Prozesse unter dynamischem Druck zu optimieren, sei wie Löschen mit Benzin (S. 86). Auf die Produktarbeit übertragen heißt das: Wer den neuen Engpass mit mehr Bewertungsschemata, automatisch berechneten Prioritäten oder zusätzlichen Gremien für die Ideenauswahl bearbeitet, behandelt ein rotes Problem mit blauen Mitteln. Das Ergebnis wäre eine Priorisierungsbürokratie, die schneller Entscheidungen erzeugt, ohne dass irgendjemand sie trifft.

Für die Rolle des Produktmanagements folgt daraus eine Umkehr der gewohnten Gewichte. Ein großer Teil dessen, was in vielen Unternehmen unter dieser Bezeichnung lief, war Koordination rund um die knappe Entwicklung: Tickets schreiben, Abhängigkeiten verwalten, Termine absichern. Diese Arbeit war blau und wird es bleiben, nur in kleinerem Umfang. Übrig bleibt der Teil, der in den Stellenbeschreibungen oft nur am Rand stand, nämlich die Auswahl der Probleme und das Urteil darüber, welche Lösung ein Problem tatsächlich löst. Wer diesen Teil bisher anderen überlassen hat, wird feststellen, dass er ihn nicht an ein Modell abgeben kann, weil die Frage nach dem „Wer?“ keine Maschine beantwortet.

## Quellen

- [Was kann AI im Produktmanagement heute schon wirklich?](https://produktwerker.de/was-kann-ai-im-produktmanagement-heute-schon-wirklich/), Produktwerker, 2026-05-11
- [Microsoft and Software Survival](https://stratechery.com/2026/microsoft-and-software-survival/), Ben Thompson, Stratechery, 2026-02-03
- [Denkwerkzeuge der Höchstleister](https://www.kulturkaufhaus.de/de/detail/ISBN-9783934900110/Wohland-Gerhard/Denkwerkzeuge-der-H%C3%B6chstleister) (Verlagsangaben zur 3. Auflage; Seitenzahlen im Text nach dieser Auflage), Gerhard Wohland und Matthias Wiemeyer, UniBuch Verlag, 2012-10-20
