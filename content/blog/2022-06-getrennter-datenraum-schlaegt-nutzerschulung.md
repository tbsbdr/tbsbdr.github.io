---
date: 2022-06-18
title: "Getrennter Datenraum schlägt Nutzerschulung"
kicker: "Teams und Schrems II"
description: "Eine ownCloud-Integration in Microsoft Teams zeigt: Nach Schrems II schützt ein getrennter Datenraum sensible Daten besser als Nutzerregeln."
categories: [Souveränität, Plattformen, PM]
slug: getrennter-datenraum-schlaegt-nutzerschulung
---

Seit der Europäische Gerichtshof im Juli 2020 den Privacy Shield für ungültig erklärt hat, liegt für Organisationen eine Reaktion auf die Unsicherheit bei der Datenübermittlung in die USA nahe: Regeln für die eigenen Beschäftigten. Personenbezogene Daten gehören nicht in den Chat, vertrauliche Verträge nicht in den gemeinsamen Kanal, Patientenakten nicht in den Cloud-Speicher des Kollaborationswerkzeugs. Solche Regeln sind gut gemeint und schwer einzuhalten, weil sie von jedem Einzelnen verlangen, bei jeder Datei neu zu entscheiden, ob sie in das Werkzeug darf, in dem er den ganzen Tag arbeitet. Eine Regel, die gegen die Bequemlichkeit des Werkzeugs steht, verliert diesen Wettbewerb an einem gewöhnlichen Dienstagnachmittag.

In einem Tech Talk, der am 1. Juni als Aufzeichnung erschienen ist, ging es um einen anderen Ansatz. Gezeigt wurde, wie sich ownCloud in Microsoft Teams einbinden lässt, sodass Dateien in einem separaten „Safehouse“ parallel zu Microsofts OneDrive liegen, während die Zusammenarbeit an Word-, PowerPoint- und Excel-Dateien in der vertrauten Oberfläche von Teams stattfindet. Freigaben und öffentliche Links bleiben unter der Kontrolle der Nutzer, Zugriffe auf die Dateien sind nachvollziehbar und prüfbar. Begründet wird das mit der Datenschutz-Grundverordnung. Für die Frage, wie Organisationen mit sensiblen Daten in Plattformen umgehen, die sie nicht kontrollieren, ist die Integration ein Beispiel für eine allgemeinere Entscheidung.

## Ein Versprechen und eine Grundsatzeinigung

Die Lage hat sich in den vergangenen zwölf Monaten an zwei Stellen bewegt, ohne sich zu klären. Im Mai 2021 hat Microsofts Präsident Brad Smith angekündigt, dass Microsoft alle Daten seiner Geschäfts- und Behördenkunden in der EU auf deren Wunsch in der EU speichern und verarbeiten werde, für Azure, Microsoft 365 und Dynamics 365, einschließlich Diagnosedaten und Daten aus dem Support. Die technische Arbeit an dieser „EU Data Boundary“ soll bis Ende dieses Jahres abgeschlossen sein. Am 25. März haben Kommissionspräsidentin Ursula von der Leyen und Präsident Joe Biden eine Grundsatzeinigung über einen neuen transatlantischen Rahmen für den Datenaustausch verkündet.

Max Schrems, dessen Klagen die beiden vorherigen Abkommen zu Fall gebracht haben, hat am selben Tag für seine Organisation noyb festgehalten, dass es zu dieser Einigung bisher keinen Text gibt, den man analysieren könnte. Nach allem, was noyb höre, wollten die USA ihre Überwachungsgesetze nicht ändern, sondern nur Zusicherungen auf dem Verordnungsweg geben. Ein neuer Angemessenheitsbeschluss werde Monate dauern, Unternehmen könnten sich bis dahin nicht darauf stützen. Zudem rechne noyb damit, einen Beschluss, der dem EU-Recht nicht genügt, binnen Monaten wieder vor den Gerichtshof zu bringen.

Für ein Unternehmen, das heute entscheidet, wo seine sensiblen Daten liegen, bedeutet das zweierlei. Der Speicherort in Europa, den Microsoft zusagt, verringert ein Risiko, löst aber nicht die Frage, welchem Recht der Anbieter unterliegt. Und die politische Lösung, auf die viele warten, ist bestenfalls ein Zwischenstand, dessen Haltbarkeit nach zwei gescheiterten Vorgängern niemand garantieren kann. Wer seine Architektur auf diesen Zwischenstand baut, wird sie womöglich ein drittes Mal umbauen müssen.

## Die Entscheidung gehört in die Architektur

Ein separater Datenraum neben der Kollaborationsplattform verlagert die Entscheidung über den Speicherort von der Nutzerin zur Organisation. Die Nutzerin muss nicht bei jeder Datei abwägen, ob sie in OneDrive darf, weil der Ort, an dem sie arbeitet, bereits festgelegt ist. Die Organisation bestimmt, auf welchem Server die Dateien liegen, wer ihn betreibt und welche Protokolle über Zugriffe geführt werden. Teams bleibt das Werkzeug, in dem kommuniziert wird, der Datenraum ist der Ort, an dem die Daten liegen. Das ist kein Argument gegen Schulungen, die weiterhin nötig sind. Es ist ein Argument dafür, den sicheren Weg zum bequemen Weg zu machen, statt den bequemen Weg mit Verboten zu versperren.

Für Produktverantwortliche liegt darin eine Unterscheidung, die über das Beispiel hinausreicht. Datenschutz, der als Regel für Nutzer formuliert ist, bleibt eine Eigenschaft des Verhaltens und damit so verlässlich wie das Verhalten selbst. Datenschutz, der in die Architektur eines Produkts eingebaut ist, wird zur Eigenschaft des Produkts. Wo eine Datei gespeichert wird, wer sie sehen darf und ob sich ein Zugriff nachträglich belegen lässt, sind Entscheidungen, die beim Entwurf eines Produkts fallen und sich später nur mühsam ändern lassen. Wer sie dem Nutzer überlässt, hat sie in Wahrheit nicht getroffen.

## Der Einwand der Plattform

Gegen diesen Ansatz lässt sich einwenden, dass er die Plattform stärkt, deren Risiken er begrenzen soll. Eine Integration in Teams macht Teams nützlicher und die Organisation abhängiger von einer Oberfläche, deren Regeln Microsoft bestimmt. Wer Souveränität ernst nimmt, müsste demnach den Ausstieg planen und nicht die Einbindung. Der Einwand trifft einen wunden Punkt, er unterschätzt aber, wie Organisationen Werkzeuge wechseln. Menschen bleiben in den Werkzeugen, die sie kennen. Ein Verbot, das ihnen das vertraute Werkzeug nimmt, ohne ihnen ein gleichwertiges zu geben, endet erfahrungsgemäß in Ausweichlösungen, die niemand mehr überblickt.

Die Trennung von Werkzeug und Datenablage verschiebt die Abhängigkeit an eine Stelle, an der sie sich leichter lösen lässt. Liegen die Daten in einem Speicher, den die Organisation selbst kontrolliert, ist ein späterer Wechsel des Kollaborationswerkzeugs eine Frage der Oberfläche und keine Datenmigration. In dieselbe Richtung weist die LibreGraph-Initiative, die ownCloud und Kopano im November vorgestellt haben, eine offene Schnittstelle, die mit Microsofts Graph API kompatibel ist und deren Endpunkt die Organisation selbst betreibt. Nach der Ankündigung soll sie es erleichtern, proprietäre und offene Dienste zu kombinieren und Entscheidungen für einzelne Bausteine später wieder umzukehren.

Ein geschützter Datenraum neben Teams ist damit kein Endzustand, sondern eine Architekturentscheidung, die Optionen offenhält. Sie verlangt von der Organisation, einen eigenen Speicher zu betreiben oder betreiben zu lassen. Von den Produkten, die sie ermöglichen, verlangt sie eine Integration, die sich für Nutzer nicht wie ein Umweg anfühlt. Beides ist Aufwand. Er ist geringer als der Aufwand, der entsteht, wenn sich nach dem nächsten Urteil aus Luxemburg herausstellt, dass die Daten am falschen Ort liegen und niemand mehr weiß, wo überall.

## Quellen

- [Tech Talk: ownCloud Integration with Microsoft Teams](https://owncloud.com/blogs/tech-talk-integration-with-microsoft-teams/) (Seitentitel „Tech Talk: Integrate Microsoft Teams for safe collaboration“), Anwesha Ray, ownCloud Blog, 2022-06-01
- [Integration with Microsoft Teams](https://www.youtube.com/watch?v=ofTePe5h-t8) (Webinar-Aufzeichnung mit Tobias Baader, „safehouse“ parallel zu OneDrive), ownCloud, YouTube, 2022-06-01
- [PRESS RELEASE No 91/20: The Court of Justice invalidates Decision 2016/1250 on the adequacy of the protection provided by the EU-US Data Protection Shield](https://curia.europa.eu/site/upload/docs/application/pdf/2020-07/cp200091en.pdf) (Rs. C-311/18), Gerichtshof der Europäischen Union, 2020-07-16
- [Answering Europe's Call: Storing and Processing EU Data in the EU](https://blogs.microsoft.com/eupolicy/2021/05/06/eu-data-boundary/), Brad Smith, Microsoft EU Policy Blog, 2021-05-06
- ["Privacy Shield 2.0"? - First Reaction by Max Schrems](https://noyb.eu/en/privacy-shield-20-first-reaction-max-schrems), noyb, 2022-03-25
- [LibreGraph: An open cloud API for privacy and sovereignty](https://owncloud.com/de/news/libregraph-initiative-kopano/) (Seitentitel; Überschrift „Kopano and ownCloud launch the LibreGraph initiative“), ownCloud, 2021-11-10
