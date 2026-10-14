---
date: 2017-03-25
title: "Zurück ins eigene Rechenzentrum? Lieber nicht"
kicker: "S3-Ausfall bei Amazon"
description: "Ein Tippfehler legte im Februar 2017 Teile von Amazons S3-Speicherdienst lahm. Der Artikel zeigt, warum das kein Grund für ein eigenes Rechenzentrum ist."
categories: [Tech, Cloud]
slug: zurueck-ins-eigene-rechenzentrum-lieber-nicht
---

Um 9.37 Uhr Ortszeit gab am 28. Februar ein Mitarbeiter von Amazon Web Services in Nord-Virginia einen Befehl ein, der eine kleine Zahl von Servern aus dem Betrieb nehmen sollte. Das Team des Speicherdienstes S3 suchte nach der Ursache dafür, dass das Abrechnungssystem langsamer arbeitete als erwartet. Es folgte dabei einem eingeübten Ablauf. Einer der Parameter war falsch eingegeben. Statt weniger Server verschwand ein großer Teil der Kapazität zweier Subsysteme, von denen eines Metadaten und Speicherort sämtlicher S3-Objekte der Region verwaltet. Ohne dieses Subsystem kann S3 keine Datei ausliefern, auflisten, speichern oder löschen. Erst um 13.54 Uhr arbeitete der Dienst wieder normal, einige abhängige Dienste brauchten länger.

In Europa war es zu diesem Zeitpunkt Abend, in den Vereinigten Staaten Arbeitszeit. Snapchat, das Reiseportal Expedia, Buzzfeed und Medium hatten nach einer Meldung, die heise online am folgenden Morgen verbreitete, stundenlang Probleme. Auch Amazons Sprachassistent Alexa soll betroffen gewesen sein. Am anschaulichsten war ein Detail, das Amazon selbst in seinem Bericht einräumt. Das Service Health Dashboard, auf dem Kunden sich über Störungen informieren, ließ sich bis 11.37 Uhr nicht aktualisieren, weil seine Verwaltungskonsole ebenfalls von S3 abhing. Amazon informierte über Twitter.

## Ein Bericht, den kaum ein Rechenzentrum schreiben würde

Der Bericht, den Amazon wenige Tage später veröffentlichte, ist in seiner Offenheit bemerkenswert. Die betroffenen Subsysteme seien so gebaut, dass sie den Wegfall großer Kapazitäten ohne spürbare Folgen für Kunden verkraften. Sie seien in den großen Regionen aber seit vielen Jahren nicht mehr vollständig neu gestartet worden. Durch das starke Wachstum von S3 hätten Neustart und Integritätsprüfungen länger gedauert als erwartet. Daraus zieht das Unternehmen konkrete Konsequenzen. Das Werkzeug, mit dem Kapazität entfernt wird, arbeitet künftig langsamer und verweigert Befehle, die ein Subsystem unter seine Mindestkapazität drücken würden. Andere Betriebswerkzeuge werden auf vergleichbare Lücken geprüft. Die Aufteilung des Index-Subsystems in kleinere Zellen, die Ausfälle begrenzen sollen, zieht Amazon vor. Das Dashboard läuft nun über mehrere Regionen.

Die naheliegende Reaktion auf einen solchen Vorfall ist der Ruf nach Unabhängigkeit. Wenn ein einzelner Tippfehler in Virginia einen spürbaren Teil des Netzes lahmlegt, scheint es vernünftig, wieder eigene Server zu betreiben oder die Last auf mehrere Anbieter zu verteilen. Für die meisten mittelständischen Unternehmen wäre diese Folgerung ein Fehler, weil sie den Vorfall mit dem falschen Maßstab misst.

Der richtige Maßstab ist nicht eine Cloud, die nie ausfällt, sondern die Alternative, die ein Unternehmen tatsächlich hätte. Ein mittelständischer Softwareanbieter mit eigenem Serverraum verfügt in der Regel über eine Handvoll Administratoren, die auch für Arbeitsplätze, Telefonanlage und Lizenzverwaltung zuständig sind. Bereitschaft in der Nacht ist dort Verhandlungssache, ein zweiter Standort ein Posten, der in jeder Budgetrunde gestrichen wird. Neugestartet wird ein solches System selten, weil jeder Neustart ein Risiko ist. Dokumentiert wird ein Ausfall meist nur in der E-Mail an die Geschäftsführung. Dass ein Bediener sich vertippt, ist dort nicht seltener als bei Amazon. Seltener ist nur, dass jemand das Werkzeug ändert, damit derselbe Fehler kein zweites Mal Schaden anrichten kann.

## Schale kaufen

Gerhard Wohland bietet in seinen „Denkwerkzeugen der Höchstleister“ eine Unterscheidung an, die diese Abwägung nüchterner macht als die übliche Debatte über Abhängigkeit. Er trennt Kern- und Schalenkompetenz und lässt die Grenze nicht vom Management festlegen, sondern vom Markt. Schalenkompetenz ist, was sich über eine Marktschnittstelle kaufen lässt, also dort, wo viele anbieten und viele nachfragen und beide Seiten Alternativen haben. Kernkompetenz ist der Rest. „Was Schale und was Kern ist, entscheidet also der Markt, nicht das Unternehmen.“ (S. 63) Schale zu kaufen ist nach Wohland der unproblematische Fall (S. 62). Wer Schale selbst herstellt, betreibt Verschwendung (S. 63).

Speicherplatz, Rechenleistung und der Betrieb von Rechenzentren sind in diesem Sinne Schale. Es gibt mehrere große Anbieter, deren Preise sich unter Konkurrenz bilden. Selbst innerhalb eines Anbieters lassen sich Regionen wählen, wobei die Störung nach Amazons Bericht auf eine einzige beschränkt blieb. Ein Unternehmen, das solche Leistungen selbst produziert, investiert in eine Kompetenz, mit der es sich am Markt nicht unterscheidet. Das Geld und die Aufmerksamkeit fehlen dann an der Stelle, an der es sich unterscheiden könnte.

Wohlands Unterscheidung hat eine zweite Seite, die den Vorfall vom 28. Februar interessanter macht als die Frage nach dem Anbieter. Zum Kern gehört, was sich nicht über einen Markt beziehen lässt. Dazu zählt das Wissen darüber, wie das eigene Produkt sich verhält, wenn ein Dienst, auf dem es aufbaut, ausfällt. Ob eine Anwendung bei fehlendem Speicherzugriff eine verständliche Meldung zeigt, ob zwischengespeicherte Daten weiter lesbar bleiben oder ob alles stillsteht, entscheidet kein Anbieter. Das entscheiden die, die das Produkt bauen, oft ohne zu bemerken, dass sie entschieden haben.

## Die versteckte Abhängigkeit

Amazons eigenes Dashboard ist dafür das beste Beispiel. Ein Team, das Ausfälle anderer Dienste melden soll, hatte seine Verwaltung auf einen Dienst gestellt, dessen Ausfall es melden müsste. Niemand dürfte das so beschlossen haben. Es ergab sich aus vielen einzelnen Entscheidungen, von denen jede für sich vernünftig war. Viele Produkte enthalten Abhängigkeiten dieser Art, die erst sichtbar werden, wenn der Fall eintritt, für den sie nie geprüft wurden.

Daraus folgt kein Argument gegen die Cloud, sondern eine Aufgabe innerhalb der Cloud. Ein Produktteam, das S3 nutzt, wird sich fragen müssen, welche Funktionen ohne den Speicherdienst weiterlaufen sollen, welche Daten zusätzlich in einer zweiten Region liegen und welche Ausfallzeit den eigenen Kunden zuzumuten ist. Diese Fragen lassen sich nicht an Amazon delegieren. Sie lassen sich aber ebenso wenig lösen, indem man den Betrieb zurück in den eigenen Keller holt, weil dort dieselben Fragen auftauchen, nur mit weniger Mitteln, um sie zu beantworten.

Vier Stunden und siebzehn Minuten hat die Störung gedauert. Das ist für jedes betroffene Unternehmen ärgerlich, für manche teuer. Gemessen an der Zuverlässigkeit, die ein mittelständischer Betrieb mit eigenem Rechenzentrum über ein Jahr erreicht, ist es kein Grund zur Umkehr. Wer aus dem 28. Februar etwas mitnehmen will, prüft nicht den Vertrag mit seinem Anbieter, sondern die Annahmen im eigenen Produkt.

## Quellen

- [Summary of the Amazon S3 Service Disruption in the Northern Virginia (US-EAST-1) Region](https://aws.amazon.com/message/41926/), Amazon Web Services, 2017-03-02 (frühester Archivstand; Ereignis am 2017-02-28)
- [Störung bei Amazons Web-Service behindert viele Websites](https://www.heise.de/news/Stoerung-bei-Amazons-Web-Service-behindert-viele-Websites-3639678.html), dpa, heise online, 2017-03-01
- [Tippfehler für Störungen von Amazons S3 verantwortlich](https://www.heise.de/news/Tippfehler-fuer-Stoerungen-von-Amazons-S3-verantwortlich-3644371.html), Julia Schmidt, heise online, 2017-03-04
- [Denkwerkzeuge der Höchstleister](https://www.kulturkaufhaus.de/de/detail/ISBN-9783934900110/Wohland-Gerhard/Denkwerkzeuge-der-H%C3%B6chstleister) (Verlagsangaben zur 3. Auflage; Seitenzahlen im Text nach dieser Auflage), Gerhard Wohland und Matthias Wiemeyer, UniBuch Verlag, 2012-10-20
