---
date: 2026-10-11
title: "Billiger Code, teure Entscheidungen"
kicker: "»Over my dead pencil«"
description: "David Heinemeier Hanssons Ansage, Code den Agenten zu überlassen, verschiebt die Produktarbeit zur Frage, wer entscheidet und wie der Nachwuchs das lernt."
categories: [PM, Org, Souveränität]
slug: billiger-code-teure-entscheidungen
---

Auf der Rails World Ende September hat David Heinemeier Hansson das Publikum gefragt, wer von den anwesenden Programmierern noch jede Woche nennenswerte Mengen Code von Hand schreibt. Nach dem Bericht von DevOps.com gingen fünf Hände hoch, Hansson selbst spricht von einer Handvoll. Bei 37signals sei das Schreiben von Code von Hand inzwischen die Ausnahme, sagte er in der Keynote. Am 6. Oktober hat er die Botschaft in einem kurzen Text wiederholt, der sich an seine Berufskollegen richtet: Es sei Zeit, die Bleistifte wegzulegen, weil Coding-Agenten so gut geworden seien, dass es sich wirtschaftlich nicht mehr trage, Menschen Zeilen in Ruby, Rust oder C++ tippen zu lassen. Er erwartet eine Blüte der Softwareentwicklung, weil der Preis der Entwicklung einbricht und alle merken, wie viel Automatisierung in der Welt noch aussteht.

Die Aussage hat Gewicht, weil sie vom Schöpfer von Ruby on Rails kommt, also von jemandem, der sein Ansehen dem Schreiben von Code verdankt. Sie beschreibt allerdings nur die eine Seite einer Verschiebung. Wenn der Preis der Entwicklung einbricht, wird nicht alles billiger, was mit Software zu tun hat. Teurer werden die Entscheidungen, die der Entwicklung vorausgehen und die bisher durch ihre Kosten gebremst wurden.

## Was Maschinen übernehmen

Gerhard Wohland und Matthias Wiemeyer haben in den „Denkwerkzeugen der Höchstleister“ eine Unterscheidung eingeführt, die diese Verschiebung genauer fasst als die Rede vom Ende des Programmierens. Mit Rot bezeichnen sie den lebendigen Anteil einer Funktion, der mit Überraschungen umgehen muss, mit Blau den formalen, der sich beschreiben und wiederholen lässt. „Rote Funktionen können nur von Menschen erfüllt werden, blaue auch von Maschinen“ (S. 15). Hanssons Beobachtung lässt sich in dieser Sprache als Feststellung lesen, dass ein großer Teil dessen, was Programmierer bisher getan haben, blau war, auch wenn es sich für viele wie Handwerk angefühlt hat.

Wohland beschreibt zudem, wie sich die Grenze zwischen beiden Bereichen bewegt. Abläufe, die sich im dynamischen Teil wiederholen, wandern in den formalen Teil, Standardabläufe, die laufend verändert werden müssen, wandern zurück. „Dieser Grenzverkehr bedarf des Managements und wird meist von Produktmanagern verantwortet“ (S. 198). Der Satz stammt aus dem Jahr 2012, als niemand an Coding-Agenten dachte. Er beschreibt die Lage im Oktober 2026 erstaunlich genau. Wenn Agenten den blauen Teil der Entwicklung übernehmen, wächst der Grenzverkehr, weil mehr Arbeit in kürzerer Zeit von der einen auf die andere Seite wechselt und jemand entscheiden muss, was ein Agent erledigen darf und wo ein Mensch urteilen muss.

## Wer entscheidet und wer es lernt

Die Produktwerker haben am 5. Oktober eine Folge veröffentlicht, die zeigt, wie konkret diese Verschiebung die Produktarbeit trifft. Recherche, Protokolle, die Pflege des Backlogs und erste Analysen erledigt eine KI inzwischen schnell und brauchbar. Genau diese Aufgaben waren lange der Einstieg für Berufsanfänger auf dem Weg zum Product Owner oder Produktmanager. An ihnen ließ sich eine Fähigkeit nach und nach durchdringen und beobachten, wie andere auf Grundlage der eigenen Arbeit entscheiden. Erfahrung wachse durch viele kleine Entscheidungen, durch Rückmeldungen und durch Fehler, heißt es in der Beschreibung der Folge. Wer neu im Beruf ist, erzeuge mit KI Stories und Konzepte, die gut aussehen, deren Qualität aber nur beurteilen könne, wer solche Arbeit selbst gemacht hat. Der Vorschlag der Produktwerker ist ein Wechsel von der Produktionskompetenz zur Entscheidungskompetenz: Berufseinsteiger sollen echte, klar begrenzte Probleme bekommen statt Zuarbeit, ihre Entscheidungen begründen und schrittweise mehr Verantwortung übernehmen.

Mit der Zuarbeit verschwindet auch die Tätigkeit, auf die der Product Owner in vielen Unternehmen reduziert worden ist. Ein Backlog zu pflegen ist blaue Arbeit. Es gibt keinen Grund anzunehmen, dass Agenten sie schlechter erledigen als Menschen. Was bleibt, ist das Urteil darüber, welches Problem gelöst werden soll. Dieses Urteil lässt sich nur dort lernen, wo jemand es tatsächlich fällen darf.

Wer es fällen darf, ist eine Frage der Organisation. Stefan Kühl und Andreas Hermwille haben am 6. Oktober ihre Staffel über Bürokratie mit einer Folge abgeschlossen, die nach dem fragt, was gegen Bürokratie hilft. Ihre Antwort ist bescheiden. Wer in Verwaltungen, Krankenhäusern oder Armeen arbeitet, weicht täglich von Regeln ab, weil die Organisation sonst nicht funktionieren würde. Diese brauchbare Illegalität ist für Kühl ein Kennzeichen von Professionalität. Wo alle von einer Regel abweichen, zeigt das, dass die Regel das Problem ist. Die Spitze einer Organisation kann nach Kühl nicht im klassischen Sinn steuern. Sie kann aber Räume absichern, in denen Abweichungen sichtbar gemacht und erprobt werden dürfen, statt mit dem Reflex der Compliance darauf zu reagieren.

Agenten weichen nicht in diesem Sinn ab. Sie führen aus, was ihnen aufgetragen wurde. Dass sie kaum widersprechen, hat Hansson bereits im Sommer als neues Problem der Produktentwicklung beschrieben. Je mehr Arbeit über Programme läuft, die Maschinen ausführen, desto mehr hängt an den Stellen, an denen Menschen abweichen, widersprechen und Nein sagen dürfen. Ein Team aus Agenten organisiert sich so wenig selbst wie ein Team aus Menschen. Wo niemand festlegt, wer über die Ergebnisse entscheidet, entscheidet die bestehende Hierarchie, nur weniger sichtbar.

Anja Hendel und Judith Muster beschreiben in ihrem Buch „Bits & Bolzen“, das am 9. Oktober bei Vahlen erschienen ist, eine verwandte Lage aus der Sicht der Industrie. Wenn Hardware-Unternehmen Software-Produkte entwickeln wollen, reicht es nach dem Verlagstext nicht, Methoden anzupassen, weil sich die Struktur einer Organisation in den Systemen widerspiegelt, die sie entwirft. Das gilt auch für Systeme, die Agenten bauen.

## Von wem man abhängt

Hansson vergleicht KI in seinem Text mit neuen Kollegen, die in vielen Aufgaben außergewöhnlich gut und schnell sind. Der Vergleich lässt einen Unterschied aus. Diese Kollegen sind bei wenigen Anbietern angestellt, die Preise und Bedingungen festlegen. Hansson selbst hat im Juli im REWORK-Podcast erklärt, dass 37signals bisher über Abonnements der Modellanbieter arbeite und er sich mehr Sorgen um die Kosten machen würde, sollte die Firma auf Abrechnung pro Token umsteigen müssen. Für ein Unternehmen, dessen Entwicklung zum größten Teil über Agenten läuft, bestimmt die Wahl des Anbieters deshalb, wer künftig über die Kosten und die Fähigkeiten des eigenen Produkts mitentscheidet, und sie lässt sich nur schwer zurücknehmen.

Die Wahl des Problems, die Verteilung der Entscheidungsrechte und die Frage, von wessen Agenten das eigene Produkt abhängt, waren auch vorher Aufgaben des Produktmanagements. Solange Entwicklung teuer war, schlossen ihre Kosten vieles davon von selbst aus. Dieser Filter fällt in diesem Herbst weg. Die Frage der Produktwerker, wer in drei bis fünf Jahren der Senior eines Unternehmens sein wird, ist deshalb auch eine Frage nach dem Produkt: wer dann noch beurteilen kann, was es nicht tun soll.

## Quellen

- [Over my dead pencil](https://world.hey.com/dhh/over-my-dead-pencil-fb0f3647), David Heinemeier Hansson, HEY World, 2026-10-06
- [DHH Declares End of Hand-Writing Code at Rails World 2026](https://devops.com/dhh-declares-end-of-hand-writing-code-at-rails-world-2026/), Jack Wallen, DevOps.com, 2026-09-28
- [Wenn KI unsere Juniors ersetzt, wo kommen dann zukünftige Seniors her?](https://produktwerker.de/wenn-ki-unsere-juniors-ersetzt-wo-kommen-dann-kuenftige-seniors-her/), Die Produktwerker, 2026-10-05
- [#122 Was doch gegen Bürokratie hilft - ein Blick aufs bescheidene Werkzeugset](https://podcasters.spotify.com/pod/show/wahnsinn/episodes/122-Was-doch-gegen-Brokratie-hilft---ein-Blick-aufs-bescheidene-Werkzeugset-e3pvrp9), Stefan Kühl und Andreas Hermwille, Der ganz formale Wahnsinn, 2026-10-06
- [Bits & Bolzen: Wenn Industriewelten verschmelzen](https://www.amazon.de/Bits-Bolzen-Industriewelten-Hardware-Logistik-Software-Welt/dp/3800679299) (Verlagstext und Erscheinungstermin), Anja Hendel und Judith Muster, Vahlen, 2026-10-09
- [AI Challenges in Software Development](https://www.buzzsprout.com/2260539/episodes/19428938), REWORK (37signals), Jason Fried und David Heinemeier Hansson, 2026-07-01
- [Denkwerkzeuge der Höchstleister](https://www.kulturkaufhaus.de/de/detail/ISBN-9783934900110/Wohland-Gerhard/Denkwerkzeuge-der-H%C3%B6chstleister) (Verlagsangaben zur 3. Auflage; Rot und Blau S. 15, Grenzverkehr S. 198), Gerhard Wohland und Matthias Wiemeyer, UniBuch Verlag, 2012-10-20
