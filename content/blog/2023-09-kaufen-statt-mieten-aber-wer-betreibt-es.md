---
date: 2023-09-30
title: "Kaufen statt mieten – aber wer betreibt es?"
kicker: "ONCE von 37signals"
description: "37signals verkauft mit ONCE Software zum Kauf statt im Abo, verlagert damit aber Betriebsaufwand auf Kunden, denen die IT-Kapazität dafür oft fehlt."
categories: [Markt, Souveränität]
slug: kaufen-statt-mieten-aber-wer-betreibt-es
---

Dieselbe Firma, die Anfang der Nullerjahre zu den Ersten gehörte, die Unternehmenssoftware als Abonnement im Browser verkauften, will jetzt den Weg hinaus weisen. „Now, 20 years later, we intend to help lead the way out“, schreibt Jason Fried, Chef von 37signals, auf der Seite once.com, die seit Anfang September online ist. Unter dem Namen ONCE kündigt das Unternehmen, das mit Basecamp groß geworden ist, eine neue Produktlinie an: Software, die man einmal bezahlt, auf eigenen Servern betreibt und deren Code man einsehen kann. Das erste Produkt soll Ende des Jahres erscheinen, weitere sollen 2024 folgen. Am 27. September haben Fried und David Heinemeier Hansson das Vorhaben im Podcast REWORK ausführlicher erklärt.

Frieds Begründung ist eine Abrechnung mit dem Geschäftsmodell, das 37signals selbst mit groß gemacht hat. Wer heute Software kaufe, schließe einen dauerhaften Mietvertrag ab, zahle jeden Monat für dasselbe wie im Vormonat und werde vor die Tür gesetzt, sobald er aufhöre zu zahlen. Früher habe man besessen, wofür man bezahlt habe. Man habe auch kontrolliert, wovon man abhing. Die Installation sei damals hoffnungslos kompliziert gewesen, doch die Technik für den Selbstbetrieb sei heute einfacher und deutlich besser. Viele IT-Abteilungen wollten ihre IT wieder selbst betreiben.

## Ein Pendel mit Vorgeschichte

Das Argument fällt auf fruchtbaren Boden, weil die Abonnements in den vergangenen zwölf Jahren fast jede Kategorie von Unternehmenssoftware erfasst haben. Microsoft hat mit Office 365 im Sommer 2011 die Büroprogramme für Unternehmen zum Monatsbeitrag gemacht, Adobe hat zwei Jahre später angekündigt, keine neuen Versionen seiner Creative Suite mehr zu entwickeln. Die neuen Profiwerkzeuge gibt es seitdem nur noch zur Miete. Für die Hersteller war das wirtschaftlich folgerichtig, weil wiederkehrende Umsätze planbar sind und an der Börse höher bewertet werden als einmalige. Für die Kunden bedeutete es, dass sie die Kontrolle über den Zeitpunkt von Updates, über den Funktionsumfang und am Ende auch über den Preis an den Hersteller abgegeben haben. Jede Preiserhöhung trifft einen Bestand, der sich nicht ohne Weiteres umziehen lässt.

37signals hat diese Rechnung im eigenen Betrieb bereits einmal umgedreht. Im Juni hat Heinemeier Hansson gemeldet, dass das Unternehmen seine Anwendungen aus der Cloud von Amazon auf eigene Server geholt hat. Er beziffert die Ersparnis auf mindestens 1,5 Millionen Dollar im Jahr. Bemerkenswert an diesem Bericht ist ein Satz, der in der Begeisterung über die Zahl leicht untergeht: Der Umzug sei gelungen, ohne die Größe des Betriebsteams zu verändern. 37signals hatte also ein Betriebsteam, bevor es die Cloud verließ. Es hatte auch Leute, die mit KVM, Docker und dem Auslieferungswerkzeug Kamal umgehen können. ONCE überträgt dieses Modell auf die Kunden. Hier beginnt das Problem.

## Wer den Betrieb übernimmt

Ein Abonnement für eine Software als Dienst bezahlt nicht nur die Nutzung des Programms. Im Preis stecken Sicherheitsupdates, Datensicherung, Überwachung, Verfügbarkeit in der Nacht und am Wochenende, die Wiederherstellung nach einem Ausfall und das Wissen der Menschen, die all das erledigen. Wer stattdessen eine Lizenz kauft und die Software auf eigenen Servern betreibt, spart die Miete, übernimmt aber diese Aufgaben. Für ein Unternehmen mit eigener IT-Abteilung und Erfahrung im Betrieb von Linux-Servern kann das günstiger sein. Ein Handwerksbetrieb, ein Ingenieurbüro oder ein Mittelständler mit sechzig Beschäftigten und einem Administrator, der nebenbei die Telefonanlage betreut, kauft sich damit eine Verantwortung ein, die er bisher bewusst abgegeben hatte.

Gerhard Wohland und Matthias Wiemeyer haben in den „Denkwerkzeugen der Höchstleister“ eine Unterscheidung beschrieben, die diese Abwägung schärfer fasst als die Debatte über Mieten und Besitzen. Schale ist für sie alles, was sich über eine Marktschnittstelle kaufen lässt, Kern der Rest. Welche Leistung wohin gehört, entscheidet der Markt und nicht das Unternehmen (S. 63). Schale zu kaufen und Kern selbst zu machen, ist der Idealfall. Schale selbst zu produzieren, ist nach Wohland in der Regel Verschwendung (S. 62 bis 64). Der Betrieb eines Werkzeugs für Chat oder Projektverwaltung ist für fast jedes Unternehmen Schale, weil es für ihn einen funktionierenden Markt gibt. Was in diesen Werkzeugen liegt, die Daten, die Projektgeschichte, das Wissen der Organisation, kann dagegen Kern sein. Für die Werkzeuge selbst spricht deshalb in den meisten Fällen die Miete, für die Daten die Frage, ob man sie jederzeit vollständig mitnehmen kann.

ONCE wird deshalb vor allem dort Kunden finden, wo der Betrieb ohnehin zum Alltag gehört oder wo die Kontrolle über Daten wichtiger ist als die Bequemlichkeit. Das sind IT-Abteilungen größerer Unternehmen, Hochschulen, Verwaltungen und Organisationen mit besonderen Vertraulichkeitsanforderungen, die ihre Daten nicht bei einem amerikanischen Anbieter wissen wollen. Diese Kundschaft gibt es. Nach den Debatten der vergangenen Jahre über die Rechtsgrundlagen der Datenübermittlung in die USA ist sie eher gewachsen. Ein Massenmarkt ist sie nicht. Die meisten kleineren Unternehmen haben die Cloud nicht gewählt, weil sie gern Miete zahlen, sondern weil sie keinen Betrieb wollen.

## Die Lücke zwischen Kaufen und Betreiben

Interessant wird das Modell an einer Stelle, die Fried und Heinemeier Hansson nur andeuten. Im Podcast sprechen sie über die Reparierbarkeit von Produkten, die neueren Geräten abhandengekommen sei, sowie über den Wert, den offen einsehbarer Code dafür hat. Software, die man besitzt und deren Code man lesen kann, ließe sich auch von jemand anderem betreiben als vom Hersteller. Zwischen dem Abonnement beim Hersteller und dem Selbstbetrieb liegt eine dritte Möglichkeit, die lange aus der Mode war: Ein Unternehmen kauft die Lizenz und beauftragt einen Dienstleister in seiner Nähe mit dem Betrieb, den es bei Unzufriedenheit wechseln kann, ohne die Software zu verlieren. Damit entstünde ein Markt für den Betrieb, wo es heute nur die Abhängigkeit von einem einzigen Anbieter gibt.

Ob sich ein solcher Markt bildet, hängt weniger von 37signals ab als von den Systemhäusern und Hostern, die ihn bedienen müssten. Die Ankündigung ist dennoch mehr als ein Werbegag einer Firma, die gern gegen den Strom schwimmt. Sie stellt eine Frage, die in vielen Einkaufsabteilungen seit Jahren nicht mehr gestellt wird, nämlich was ein Unternehmen nach dem Ende eines Vertrags noch in der Hand hält. Wer Software einkauft, wird diese Frage künftig neben dem Preis beantworten müssen, auch wenn die Antwort für die meisten am Ende doch ein Abonnement ist.

## Quellen

- [Introducing ONCE](https://web.archive.org/web/20230907003520/https://once.com/), Jason Fried, once.com (37signals), 2023-09-06
- [37signals Introduces ONCE](https://37signals.com/podcast/37signals-introduces-once/), Kimberly Rhodes mit Jason Fried und David Heinemeier Hansson, REWORK, 2023-09-27
- [Microsoft Launches Office 365 Globally](https://news.microsoft.com/source/2011/06/28/microsoft-launches-office-365-globally/), Microsoft News Center, 2011-06-28
- [Adobe Accelerates Shift to the Cloud](https://web.archive.org/web/20130507031731/http://www.adobe.com/aboutadobe/pressroom/pressreleases/201305/050613AdobeAcceleratesShifttotheCloud.html), Adobe, 2013-05-06
- [We have left the cloud](https://world.hey.com/dhh/we-have-left-the-cloud-251760fb), David Heinemeier Hansson, HEY World, 2023-06-23
- [Denkwerkzeuge der Höchstleister](https://www.kulturkaufhaus.de/de/detail/ISBN-9783934900110/Wohland-Gerhard/Denkwerkzeuge-der-H%C3%B6chstleister) (Verlagsangaben zur 3. Auflage; Kaufen oder selbst machen S. 59 bis 65), Gerhard Wohland und Matthias Wiemeyer, UniBuch Verlag, 2012-10-20
