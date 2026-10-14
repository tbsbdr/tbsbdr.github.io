---
date: 2023-07-01
title: "Wenn Mitarbeiter gehen, bleiben die Dateien"
kicker: "ownCloud Spaces"
description: "ownCloud Infinite Scale 3.0 zeigt mit Spaces, wie Dateien an Projekte statt an Mitarbeiterkonten gebunden werden, ohne Wissensverlust beim Weggang."
categories: [PM, Org, Souveränität]
slug: wenn-mitarbeiter-gehen-bleiben-die-dateien
---

Albert teilt einen Bericht mit drei Kolleginnen. In ihrer Ansicht der mit ihnen geteilten Dateien sehen sie das Dokument, aber nicht den Ordner, aus dem es stammt. Hat ihnen jemand aus einem anderen Projekt eine Datei mit demselben Namen geschickt, lassen sich beide nur über den Ablageort unterscheiden, den die Ansicht nicht zeigt. Verlässt Albert die Organisation ohne geordnete Übergabe, hängen seine Dateien an einem Konto, für das sich niemand mehr zuständig fühlt. In vielen Unternehmen sagt man dann, jemand sei mit seinem Projekt gegangen und habe die Dateien mitgenommen.

Albert ist eine Persona aus einem Expert Talk zur Version 3.0 von ownCloud Infinite Scale, die ownCloud am 12. Juni veröffentlicht hat. Die Aufzeichnung des Vortrags erschien am 28. Juni. Darin ging es um die Architektur der neuen Version und um die Frage, warum das Projekt auf Microservices umgestiegen ist, vor allem aber um Spaces, Bereiche für Projekte und Abteilungen, die nicht einer einzelnen Person gehören. Die Szene mit Albert stand am Anfang dieses Teils, weil sie ein Problem beschreibt, das fast jede Organisation kennt und kaum eine als Produktfrage betrachtet.

## Eine Entscheidung, die niemand getroffen hat

Wem eine Datei gehört, ist in den meisten Dateiablagen nicht entschieden worden. Es ist aus einem Vorbild übernommen. Das Vorbild ist das persönliche Verzeichnis auf einem Rechner. Jede Datei hat einen Eigentümer, nämlich das Konto, das sie angelegt hat. Wer anderen Zugriff geben will, teilt sie. Dieses Teilen ist ein persönlicher Akt, der vom Eigentümer ausgeht. Für den privaten Gebrauch passt das Modell. In einer Organisation beschreibt es die Verhältnisse falsch. Ein Angebot, ein Vertragsentwurf oder eine Projektplanung entsteht im Auftrag der Organisation, auf ihre Kosten und für ihre Zwecke. Die Person, die das Dokument anlegt, ist Mitglied auf Zeit.

Stefan Kühl zählt die geregelte Mitgliedschaft zu den drei Merkmalen, die ein soziales Gebilde zur Organisation machen, neben einem Zweck und einer Hierarchie. Mitglieder treten ein und wieder aus, während die Organisation bestehen bleibt. Gerhard Wohland formuliert denselben Gedanken in den „Denkwerkzeugen der Höchstleister“ noch grundsätzlicher, wenn er festhält, dass Systeme aus Kommunikation bestehen und nicht aus Menschen (S. 24 bis 27). Eine Dateiablage, die jedes Dokument an ein persönliches Konto bindet, macht das Gedächtnis der Organisation von der Frage abhängig, wer zu einem bestimmten Zeitpunkt zu ihren Mitgliedern gehört.

Wohland hat für das, was dabei verloren geht, eine präzise Unterscheidung. „Können ist das, was verschwindet, wenn erfahrene Mitarbeiter gehen. Wissen ist das, was sie dalassen können, wenn sie wollen“ (S. 28). Gegen den Verlust von Können hilft keine Software, weil es an der Person haftet. Beim Wissen kommt es auf den Nebensatz an. Im Modell des persönlichen Ordners bleibt ein Dokument nur dann in der Organisation, wenn sein Eigentümer vor dem Abschied etwas dafür tut: Dateien verschieben, Eigentumsrechte übertragen, Freigaben neu setzen. Wer im Streit geht, wer krank wird oder wer in den letzten Wochen andere Sorgen hat, tut das nicht. Die Voreinstellung ist der Verlust.

## Was Spaces anders machen

Spaces drehen diese Voreinstellung um. Ein Space ist vom persönlichen Bereich getrennt und gehört einem Zweck, etwa einem Projekt oder einer Abteilung. Er hat ein eigenes Speicherkontingent und eine oder mehrere Personen, die ihn verwalten. Diese Verwalter entscheiden, wer als Mitglied Zugriff erhält und wer außer ihnen den Space verwalten darf. Weil es mehrere Verwalter geben kann, lässt sich ein Projekt übergeben, wenn jemand die Organisation verlässt, ohne dass ein Administrator Dateien von einem Konto auf ein anderes umziehen muss. In der Ankündigung der Version 3.0 beschreibt ownCloud Spaces als personenunabhängige Datenräume. Neu sind Vorlagen, mit denen sich für jedes Projekt in Sekunden dieselbe Ordnerstruktur anlegen lässt, sodass die Ablage über Projekte hinweg vergleichbar bleibt.

Der Zeitpunkt, zu dem diese Frage an Gewicht gewinnt, ist kein Zufall. In diesem Jahr haben Google, Microsoft und Meta zusammen mehr als 30.000 Stellen gestrichen oder deren Abbau angekündigt. Jede Kündigung ist ein Offboarding. Bei jedem Offboarding entscheidet die Architektur der Dateiablage darüber, ob die Arbeit der vergangenen Jahre in der Organisation bleibt oder in einem gesperrten Konto liegt, das womöglich nach einer Frist gelöscht wird.

Damit die Ablage bei der Organisation liegen kann, muss die Software die ganze Organisation tragen. Auch darum ging es im Vortrag. Infinite Scale verteilt seine Aufgaben auf einzelne Dienste, sodass ein überlasteter Dienst für Vorschaubilder zwar Platzhalter anzeigt, aber nicht das ganze System blockiert. Die Metadaten liegen direkt beim Speicher statt in einer zentralen Datenbank, damit das System mit dem Speicher wächst, ohne dass ein Datenbankcluster mitwachsen muss. Ohne eine solche Grundlage bliebe der organisationsweite Space ein Versprechen für kleine Teams.

## Die Grenze der Software

Spaces lösen allerdings nur den technischen Teil der Frage. Welche Spaces es gibt, wer sie verwaltet und welche Dokumente dorthin gehören statt in den persönlichen Bereich, muss die Organisation selbst entscheiden. Unterbleibt diese Entscheidung, entstehen Spaces, wie in vielen Unternehmen Ordner auf Netzlaufwerken entstanden sind, nach den Vorlieben derer, die zuerst da waren. Die Schattenstrukturen, die agile Organisationen neben ihren Rollenkatalogen ausbilden, finden sich dann in der Dateiablage wieder. Eine Software kann die Frage stellen, wem eine Datei gehört. Beantworten muss sie die Organisation mit einer Entscheidung, die so verbindlich ist wie ihre übrigen Zuständigkeiten.

Der Gedanke reicht über die einzelne Person hinaus. Wenn Dateien nicht der Person gehören sollen, die sie angelegt hat, sollten sie auch nicht dem Anbieter gehören, auf dessen Servern sie liegen. Der Vortrag hat zu Beginn darauf hingewiesen, dass der Quellcode von Infinite Scale unter der Apache-2-Lizenz steht und sich auf eigener Infrastruktur betreiben lässt, sodass eine Organisation weder an die Entscheidungen noch an die wirtschaftliche Lage eines einzelnen Herstellers gebunden ist. Organisationen, die ihr Gedächtnis gegen den Abgang von Mitarbeitern sichern, ohne es gegen den Wechsel eines Anbieters zu sichern, haben das Problem nur verschoben.

## Quellen

- [Expert Talk - Infinite Scale 3.0 - Unleashing Scalability and Performance](https://www.youtube.com/watch?v=FUXss9VUUsM) (Aufzeichnung, 21 Minuten), ownCloud, YouTube, 2023-06-28
- [Expert Talk: Introducing ownCloud Infinite Scale 3.0](https://owncloud.com/blogs/expert-talk-introducing-owncloud-infinite-scale/), ownCloud, 2023-06-30
- [ownCloud releases Infinite Scale 3.0](https://owncloud.com/blogs/owncloud-infinite-scale-3/) (Seitentitel; Überschrift „ownCloud presents Infinite Scale 3.0: The new and most secure version of its real-time content collaboration platform“), ownCloud, 2023-06-12
- [#1 Woraus setzen sich Organisationen zusammen? Was davon ist "formaler Wahnsinn"?](https://creators.spotify.com/pod/profile/wahnsinn/episodes/1-Woraus-setzen-sich-Organisationen-zusammen--Was-davon-ist-formaler-Wahnsinn-e8r0ek), Stefan Kühl und Andreas Hermwille, Der ganz formale Wahnsinn (Podcast), 2019-11-05
- [Denkwerkzeuge der Höchstleister](https://www.kulturkaufhaus.de/de/detail/ISBN-9783934900110/Wohland-Gerhard/Denkwerkzeuge-der-H%C3%B6chstleister) (Verlagsangaben zur 3. Auflage; Seitenzahlen im Text nach dieser Auflage), Gerhard Wohland und Matthias Wiemeyer, UniBuch Verlag, 2012-10-20
- [A difficult decision to set us up for the future](https://blog.google/inside-google/message-ceo/january-update/), Sundar Pichai, Google (The Keyword), 2023-01-20
- [Subject: Focusing on our short- and long-term opportunity](https://blogs.microsoft.com/blog/2023/01/18/subject-focusing-on-our-short-and-long-term-opportunity/), Satya Nadella, The Official Microsoft Blog, 2023-01-18
- [Update on Meta’s Year of Efficiency](https://about.fb.com/news/2023/03/mark-zuckerberg-meta-year-of-efficiency/), Mark Zuckerberg, Meta Newsroom, 2023-03-14
