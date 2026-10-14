---
date: 2022-12-17
title: "Vom Schreiben zum Prüfen"
kicker: "ChatGPT"
description: "ChatGPTs rasante Verbreitung und der Streit bei Stack Overflow zeigen: Produktarbeit verschiebt sich vom Herstellen von Text zum Prüfen der Ergebnisse."
categories: [KI, Tech, PM]
slug: vom-schreiben-zum-pruefen
---

Die naheliegenden Reaktionen auf ChatGPT sind Ironie und Abwinken. Logbuch:Netzpolitik hat seine Sendung vom 12. Dezember mit dem Hinweis angekündigt, sie sei diesmal leicht zu machen gewesen, weil sie komplett von einer AI erzeugt worden sei. heise erinnert in einem Fragenkatalog daran, dass eine solche KI nicht selbst denkt, sondern Muster erkennt und die Antwort errät, die am wahrscheinlichsten zur Eingabe passt. Technisch ist an dem System, das OpenAI am 30. November als kostenlose Vorschau freigegeben hat, wenig neu. Es beruht auf der Modellreihe GPT-3.5, einer Weiterentwicklung des zwei Jahre alten GPT-3. Mit menschlichen Bewertungen wurde es zusätzlich darauf trainiert, Dialoge zu führen, Folgefragen zu beantworten und Fehler einzuräumen.

Die Skeptiker haben in allen Einzelheiten recht und verfehlen trotzdem den Punkt. Fünf Tage nach dem Start meldete OpenAI-Chef Sam Altman, dass ChatGPT eine Million Nutzer erreicht hat. Ben Thompson hat am selben Tag auf Stratechery beschrieben, warum dieser Ansturm mit einem Modell gelingt, dessen Grundlage seit 2020 existiert. Beispiele für die Ausgaben einer KI zu lesen, sei etwas anderes, als sie selbst zu erzeugen. ChatGPT ist leicht zu bedienen und kostet nichts. Damit ist eine Technik, über die seit Jahren in Fachkreisen gesprochen wird, in einer Woche zum Alltagswerkzeug geworden.

## Eine erwartete Zäsur

Überraschend ist daran weniger die Fähigkeit als der Zeitpunkt. Als Tim Urban 2015 auf Wait But Why die Entwicklung künstlicher Intelligenz als Exponentialkurve beschrieb, auf der Menschen den nächsten Sprung notorisch unterschätzen, klang das für viele nach Science-Fiction. Zwei Jahre später lernte AlphaGo Zero Go ohne menschliche Partien und schlug seine Vorgänger. Die Sprachmodelle, deren Texte 2020 in Foren als menschlich durchgingen, blieben dagegen Werkzeuge für Entwickler mit Zugang zu einer Programmierschnittstelle. Mit ChatGPT erreicht diese Entwicklung die Menschen, die Produkte planen, nutzen und kaufen. Die Zäsur, die sich seit Jahren abzeichnete, ist jetzt da.

Thompson zitiert dazu eine Beobachtung des früheren GitHub-Chefs Nat Friedman, die für Produktorganisationen wichtiger ist als jede Demonstration. Die Forschung sei vorausgerannt und habe eine Fülle neuer Fähigkeiten geliefert, während Unternehmer und Produktleute erst begonnen hätten, diese zu verarbeiten und zu fragen, welches Produkt sich nun bauen lässt, das sich vorher nicht bauen ließ. Friedman spricht von einem Überhang an Fähigkeiten, der über der Welt hängt. ChatGPT macht diesen Überhang für jeden sichtbar, der fünf Minuten mit dem System verbringt.

## Wo die Arbeit sich verschiebt

Für die Produktarbeit hat das drei Folgen, die sich bereits nach zwei Wochen abzeichnen. Die erste betrifft das Produkt selbst. Wenn ein Programm Anweisungen in natürlicher Sprache versteht und in Dialogen nachfragt, wird Sprache zu einer Bedienoberfläche. Formulare, Menüs und Suchmasken, die heute den Großteil vieler Unternehmensanwendungen ausmachen, sind Übersetzungen menschlicher Absichten in Felder und Knöpfe. Ein Teil dieser Übersetzungsarbeit wird künftig das Modell übernehmen. Teams, die ihre Roadmap aus dem heute Machbaren ableiten, werden Funktionen planen, die in zwei Jahren niemand mehr so bauen würde.

Die zweite Folge betrifft die eigene Arbeit von Produktteams. Ein großer Teil davon besteht aus Texten, die Mustern folgen: Anforderungen, Akzeptanzkriterien, Zusammenfassungen von Interviews, Entwürfe für Release Notes, Antworten auf Rückfragen aus dem Vertrieb. Wer ChatGPT um einen ersten Entwurf bittet, bekommt in Sekunden etwas, das brauchbar aussieht. Ob es brauchbar ist, steht auf einem anderen Blatt.

Damit ist die dritte und wichtigste Folge benannt. Thompson hat seine erste Frage an ChatGPT für die Geschichtshausaufgabe seiner Tochter gestellt. Die Maschine hat mit großer Sicherheit, mit Belegen und einem Verweis auf Hobbes' Werk geantwortet. Die Antwort war vollständig falsch, weil sie Hobbes eine Position zuschrieb, die von Locke stammt. Thompson erklärt das mit dem Unterschied zwischen deterministischen und probabilistischen Systemen. Ein Taschenrechner liefert immer dasselbe richtige Ergebnis, ein Sprachmodell liefert die wahrscheinlichste Fortsetzung eines Textes. Die Fähigkeit, auf die es nun ankommt, liegt darin, den Fehler zu erkennen. OpenAI räumt in seiner Ankündigung selbst ein, dass ChatGPT manchmal plausibel klingende, aber falsche oder unsinnige Antworten schreibt.

## Prüfen als Kernkompetenz

Wie schnell das praktisch wird, zeigt Stack Overflow. Die Plattform, auf der Entwickler einander Fragen beantworten, hat Anfang Dezember Antworten aus ChatGPT vorübergehend verboten. Die Begründung, die heise wiedergibt, beschreibt das Problem genau. Die Antworten seien oft falsch, sähen aber so aus, als könnten sie richtig sein, während sie sich sehr leicht erzeugen ließen. Viele, die sie veröffentlichen, hätten weder das Wissen noch den Willen, sie vorher zu prüfen. Tausende solcher Beiträge hätten die freiwillige Qualitätssicherung überfordert, weil jede einzelne Antwort von jemandem mit Fachwissen gelesen werden muss, um ihren Fehler zu finden.

Was Stack Overflow im Großen erlebt, wird in jedem Produktteam im Kleinen geschehen. Wenn das Herstellen von Text, Code und Konzepten fast nichts mehr kostet, wird das Beurteilen zum Engpass. Thompson beschreibt den Arbeitsablauf, der sich daraus ergibt, als Sandwich: Ein Mensch gibt den Anstoß, die Maschine erzeugt Varianten, ein Mensch wählt aus, korrigiert und ergänzt. Für Produktmanagement heißt das, dass zwei Tätigkeiten an Gewicht gewinnen, die bisher oft als lästige Pflicht galten. Wer präzise beschreiben kann, welches Problem gelöst werden soll, bekommt bessere Entwürfe. Wer prüfen kann, ob ein Entwurf das Problem löst, schützt das Team vor plausiblem Unsinn. Beides verlangt Wissen über Nutzer, Markt und Technik, das kein Modell aus dem Internet ersetzt.

Dass ChatGPT nichts versteht, wie die Skeptiker betonen, stimmt. Es ändert wenig an der Zäsur, weil ein großer Teil der Arbeit, die in Organisationen mit Sprache geleistet wird, ebenfalls ohne tiefes Verständnis auskommt. Produktorganisationen werden sich in diesem Winter deshalb fragen müssen, welche ihrer eigenen Tätigkeiten im Kern Musterarbeit sind, welche Produkte ihrer Kunden durch einen Dialog leichter zu bedienen wären und wer im Team die Urteilskraft hat, die Ergebnisse zu prüfen. Wer diese Fragen ins nächste Jahr verschiebt, weil die Antworten des Systems heute noch unzuverlässig sind, wird feststellen, dass sich der Stand schneller ändert als seine Planung.

## Quellen

- [ChatGPT: Optimizing Language Models for Dialogue](https://web.archive.org/web/20221130180912/https://openai.com/blog/chatgpt/), OpenAI, 2022-11-30
- [Interaktives Sprachmodell nach GPT-3: ChatGPT steht allen Interessierten offen](https://www.heise.de/news/Interaktives-Sprachmodell-nach-GPT-3-ChatGPT-steht-allen-Interessierten-offen-7364694.html), Rainald Menge-Sonnentag, heise online, 2022-12-02
- [AI Homework](https://stratechery.com/2022/ai-homework/), Ben Thompson, Stratechery, 2022-12-05
- [KI-Bann: Entwicklerplattform Stack Overflow sperrt ChatGPT aus](https://www.heise.de/news/KI-Bann-Entwicklerplattform-Stack-Overflow-sperrt-ChatGPT-aus-7367239.html), Rainald Menge-Sonnentag, heise online, 2022-12-06
- [KI ChatGPT: Die wichtigsten Fragen und Antworten zum neuen Chatbot](https://www.heise.de/news/ChatGPT-Die-wichtigsten-Fragen-und-Antworten-zum-neuen-Chatbot-7394494.html), Marvin Strathmann, heise online, 2022-12-15
- [LNP447 Videorekorder fürs Internet](https://logbuch-netzpolitik.de/lnp447-videorekorder-fuers-internet), Logbuch:Netzpolitik, 2022-12-12
- [The AI Revolution: The Road to Superintelligence](https://waitbutwhy.com/2015/01/artificial-intelligence-revolution-1.html), Tim Urban, Wait But Why, 2015-01-22
- [AlphaGo Zero: Starting from scratch](https://deepmind.google/discover/blog/alphago-zero-starting-from-scratch/), DeepMind, 2017-10-18
