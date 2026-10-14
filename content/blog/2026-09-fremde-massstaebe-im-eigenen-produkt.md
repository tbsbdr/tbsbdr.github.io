---
date: 2026-09-13
title: "Fremde Maßstäbe im eigenen Produkt"
kicker: "Evals"
description: "Teresa Torres zeigt an Beispielen, wie Teams KI-Ergebnisse mit Evals prüfen. Wer Kriterien nicht festlegt, übernimmt die Maßstäbe der Modellanbieter."
categories: [PM, KI, Org]
slug: fremde-massstaebe-im-eigenen-produkt
---

Woran erkennt man, ob eine Software funktioniert, die auf dieselbe Frage nicht jedes Mal dieselbe Antwort gibt? Teresa Torres beginnt ihren Leitfaden zu KI-Evals, den sie am 2. September veröffentlicht hat, mit einem Beispiel, das absichtlich banal ist. Eine Funktion, die zwei Zahlen addiert, lässt sich mit Unit Tests prüfen. Wer ihr 2 und 3 übergibt, erwartet 5. Besteht der Test einmal, besteht er bei unverändertem Code immer. Ein Sprachmodell, dem man dieselbe Aufgabe stellt, kann beim ersten Mal 5 antworten und beim zweiten Mal 4. Ein einzelner Test sagt darüber wenig. Eine Eval misst deshalb nicht, ob ein Ergebnis richtig ist, sondern wie oft das Modell richtig liegt.

Schwieriger wird es bei den Aufgaben, für die Sprachmodelle eingesetzt werden, weil es dort selten eine einzige richtige Antwort gibt. Torres beschreibt, wie sie aus Interviews, die sie selbst geführt hatte, mit ChatGPT kurze Fallgeschichten erstellen ließ. Bevor sie den Ergebnissen trauen konnte, musste sie festlegen, was eine gute Geschichte ausmacht: Sie folgt der Erzählung des Interviewpartners, enthält die wichtigen Momente und erfindet keine Zitate. Aus dieser Festlegung entstanden zwei Prüfungen. Die eine sucht jedes Zitat wörtlich im Transkript und meldet einen Fehler, wenn es dort nicht vorkommt. Die andere übergibt jede Behauptung einem zweiten Modell, das beurteilen soll, ob sie durch das Transkript gedeckt ist. Torres unterscheidet vier Arten solcher Evals, von festen Datensätzen mit bekannten Antworten über programmierte Prüfregeln und Modelle als Gutachter bis zur Rückmeldung von Kunden. Sie rät, wo immer es geht, mit der schlichtesten und billigsten Form zu beginnen.

## Die Voreinstellung als Maßstab

Der wichtigste Abschnitt des Leitfadens ist kurz. Anbieter von Eval-Werkzeugen liefern vorgefertigte Prüfungen mit, etwa für Knappheit oder Hilfsbereitschaft einer Antwort, in denen ihre eigenen Vorstellungen davon stecken, was richtig ist. Eine Studentin, die Astrophysik lernen will, braucht ausführliche, erklärende Antworten, ein Professor, der eine ähnliche Frage stellt, braucht sie nicht. „Correctness is context dependent“, schreibt Torres. „Don't let a vendor define correctness for your product. This is the product team's job.“

Wie dringend dieser Rat ist, zeigt eine Folge der Produktwerker vom 10. August, in der Alexander Sprogis Frameworks für die Arbeit mit Coding-Agenten vorstellt. Am ausführlichsten geht es um die BMad-Methode, die ein komplettes Team aus neun Personas bereitstellt. Eine Business-Analystin erstellt mit dem Nutzer ein Product Brief, ein Produktmanager übersetzt es in ein Anforderungsdokument, ein Architekt plant Technik und Stack, am Ende stehen Epics und User Stories mit Akzeptanzkriterien. Die Beschreibung der Folge vergleicht das mit einem Team, das sich Dokumente zuwirft. Die Agenten selbst beschreibt er als hastige Junior-Entwickler, die schnell liefern, zu Überarchitektur neigen und selten widersprechen. Leichtere Ansätze wie Superpowers arbeiten testgetrieben, damit nur so viel Code entsteht wie nötig.

User Stories verschwinden in solchen Abläufen also nicht. Sie werden von Agenten für Agenten geschrieben, während die Menschen, die früher Stories formuliert haben, vor einer anderen Aufgabe stehen. Sie müssen festlegen, woran die Ergebnisse dieser Kette gemessen werden.

## Formalstruktur im Produkt

Aus organisationssoziologischer Sicht beschreibt Torres damit etwas Vertrautes. Organisationen steuern ihr Handeln über Entscheidungsprämissen, also über Festlegungen, die vielen späteren Entscheidungen zugrunde liegen, ohne dass sie jedes Mal neu getroffen werden müssen. Dazu gehören Programme, die bestimmen, was unter welchen Bedingungen zu tun ist. Stefan Kühl hat im Juli in seinem Podcast mit Andreas Hermwille vorgeschlagen, Bürokratie auf ein einziges Merkmal zurückzuführen, nämlich auf Wenn-Dann-Regeln. Die Digitalisierung versteht er als deren konsequente Weiterführung. Eine Eval ist eine solche Regel, nur dass sie nicht das Verhalten von Mitarbeitern programmiert, sondern das eines Produkts: Wenn ein Zitat nicht im Transkript steht, ist die Antwort fehlerhaft. Wenn die Fehlerquote eine Schwelle überschreitet, wird die Änderung nicht ausgeliefert.

Das ist kein Einwand gegen Evals. Formale Regeln haben den Vorzug, dass sie sichtbar sind, dass man über sie streiten und sie ändern kann und dass sie für alle Fälle gleich gelten. Ein Produktteam, das seine Qualitätsmaßstäbe als Evals aufschreibt, macht eine Entscheidung explizit, die vorher im Kopf einzelner Tester, Designer oder Entwickler lag. Dadurch wird sie überprüfbar.

Problematisch wird es dort, wo diese Entscheidung nicht getroffen wird. Die Maßstäbe verschwinden dann nicht, sie werden von anderen gesetzt. Ein Modell bringt Vorlieben mit, etwa für eine bestimmte Länge, einen bestimmten Ton oder eine bestimmte Vorsicht bei heiklen Fragen. Ein Eval-Werkzeug bringt Prüfungen mit, deren Definitionen der Hersteller festgelegt hat. Ein Agenten-Framework entscheidet, welche Dokumente entstehen und welche Akzeptanzkriterien als erfüllt gelten. Für die eigene Organisation wirken diese Festlegungen wie informale Erwartungen. Sie steuern das Ergebnis, ohne dass jemand im Haus sie beschlossen hätte. Weil niemand sie beschlossen hat, fühlt sich auch niemand zuständig, sie zu ändern. Ein Unternehmen, das Kundenanfragen von einem Agenten beantworten lässt und dessen Qualität mit vorgefertigten Prüfungen auf Hilfsbereitschaft misst, hat seinen Qualitätsbegriff an einen Anbieter abgegeben, der seine Kunden nicht kennt.

## Kein Lastenheft

Es liegt nahe, Evals als Rückkehr des Lastenhefts zu lesen, also als Versuch, vorab vollständig festzulegen, was ein Produkt leisten soll. Torres beschreibt allerdings eine andere Praxis. Am Anfang steht bei ihr keine Spezifikation, sondern die Fehleranalyse: Man liest die Ergebnisse des Modells, notiert, was schiefgeht, ordnet die Fehler und entscheidet erst danach, welche eine Eval verdienen. Für ihren Interview-Coach hat sie Hunderte Fälle geprüft und tut das nach eigenen Angaben bis heute. Feste Datensätze müssen laufend gepflegt werden, weil sich die Eingaben im Betrieb verändern. Modelle, die als Gutachter eingesetzt werden, müssen an das Urteil des Teams angeglichen werden. Auch dann machen sie Fehler, die man in die Fehlerquote einrechnen muss.

Damit gilt für Evals, was für jede Formalstruktur gilt. Sie decken nicht alles ab, sie müssen gepflegt werden und sie ersetzen das Urteil derer nicht, die sie schreiben. Sie verschieben es an eine andere Stelle, von der einzelnen Abnahme zur Festlegung der Kriterien. Wer diese Kriterien festlegt, bestimmt, was das Produkt ist. Es lohnt sich deshalb, das in der Organisation genauso ausdrücklich zu regeln wie die Frage, wer über die Roadmap entscheidet. Teams, die in diesen Wochen mit agentischen Frameworks experimentieren, werden folglich weniger Zeit in die Auswahl des richtigen Frameworks investieren müssen als in die Frage, welche Fehler ihre Kunden nicht hinnehmen würden. Die Antwort darauf kennt kein Modellanbieter.

## Quellen

- [AI Evals: A Hands-On Guide for Product Teams](https://www.producttalk.org/ai-evals/), Teresa Torres, Product Talk, 2026-09-02
- [Produktentwicklung mit einem agentischen Team – BMad, GSD, Superpowers](https://produktwerker.de/produktentwicklung-mit-einem-agentischen-team-bmad-gsd-superpowers/), Die Produktwerker, 2026-08-10
- [#110 Die Wenn-Dann-isierung der Organisation](https://podcasters.spotify.com/pod/show/wahnsinn/episodes/110-Die-Wenn-Dann-isierung-der-Organisation-e3lq4it), Stefan Kühl und Andreas Hermwille, Der ganz formale Wahnsinn, 2026-07-08
