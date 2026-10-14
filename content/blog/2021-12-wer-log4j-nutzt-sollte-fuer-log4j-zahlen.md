---
date: 2021-12-26
title: "Wer Log4j nutzt, sollte für Log4j zahlen"
kicker: "Log4Shell"
description: "Die von sechs unbezahlten Freiwilligen gepflegte Bibliothek Log4j und die Lücke Log4Shell zeigen, warum Open-Source-Nutzer für deren Pflege zahlen müssen."
categories: [Tech, Open Source, Souveränität]
slug: wer-log4j-nutzt-sollte-fuer-log4j-zahlen
---

Ceki Gülcü hat Log4j 1996 und 1997 mit zwei Kollegen im Forschungslabor von IBM in Rüschlikon geschrieben, weil es für Java noch kein brauchbares Werkzeug gab, mit dem ein Programm festhält, was während seines Laufs geschieht. Der Neuen Zürcher Zeitung hat er Mitte Dezember erzählt, dass er sechs Monate lang bei IBM werben musste, bevor er den Code veröffentlichen durfte. Im Jahr 2000 ging das Projekt an die Apache Software Foundation. Gülcü hat es danach jahrelang in seiner Freizeit betreut, er schätzt den Aufwand auf zehn- oder zwanzigtausend Stunden. Dass viele Menschen unbezahlt an Code arbeiten, mit dem Firmen Milliarden verdienen, nennt er unfair. Bezahlung zu fordern sei aber, als lade man einen Freund zum Essen ein und verlange anschließend Geld. Ein Geschenk könne man nicht zurückfordern.

Die Version 2 der Bibliothek, die mit Gülcüs ursprünglichem Code wenig gemein hat, steckt in einer unbekannten Zahl von Produkten. Am 11. Dezember hat das Bundesamt für Sicherheit in der Informationstechnik seine Warnung vor einer Schwachstelle darin auf Warnstufe Rot hochgestuft. Die Lücke, die inzwischen Log4Shell heißt, sei trivial auszunutzen, eine erfolgreiche Ausnutzung ermögliche die vollständige Übernahme des betroffenen Systems, es gebe weltweite Massenscans und erste erfolgreiche Angriffe. Für die Bibliothek selbst lag ein Update vor. Alle Produkte, die Log4j verwenden, müssten allerdings ebenfalls angepasst werden, schrieb das BSI. Welche das sind, sei derzeit nicht vollständig überschaubar.

## Wer das Fundament pflegt

Drei Tage später hat der Tagesspiegel aufgeschrieben, wer hinter der Bibliothek steht, auf der ein beachtlicher Teil der deutschen Unternehmens-IT läuft. Log4j werde von sechs Privatpersonen geschrieben und gewartet, unbezahlt, nach Feierabend und am Wochenende. Nach Angaben des Sicherheitsunternehmens Check Point waren zu diesem Zeitpunkt 45 Prozent der von ihm erfassten Firmennetze in Deutschland Ziel von Angriffen. Die Zeitung erinnert daran, dass die EU nach der Heartbleed-Lücke in OpenSSL 2014 einen Fonds für Sicherheitsprüfungen offener Software aufgelegt hat, der später nicht fortgeführt wurde. Die Open Knowledge Foundation hat vor Kurzem die Idee eines Sovereign Tech Fund vorgestellt, der die Arbeit an offener Infrastruktur mit Bundesmitteln verstetigen soll. Tim Pritlove und Linus Neumann haben im Logbuch:Netzpolitik vom 20. Dezember ausführlich besprochen, was ein fehlgeleitetes „Feature“ in einer Logging-Bibliothek anrichten kann und was sich tun ließe, um solche Desaster künftig zu vermeiden.

Heartbleed liegt mehr als sieben Jahre zurück. Die Struktur des Problems hat sich seither nicht verändert. Eine Bibliothek, die in Tausenden von Produkten steckt, wird von wenigen Menschen gepflegt, deren Arbeit niemand bezahlt, bis sie versagt. Dann richten sich alle Blicke auf diese wenigen, die in ihrer Freizeit Patches schreiben, während die Unternehmen, deren Produkte betroffen sind, ihre Kunden beruhigen.

## Das Geschenk und der Weiterverkauf

Gülcüs Bild vom Geschenk beschreibt das Verhältnis zwischen einem Entwickler und den Menschen, die seine Software nutzen, recht genau. Wer offene Software schreibt, schenkt sie her. Es gehört zu den Stärken dieses Modells, dass niemand vorher fragen muss, wer sie verwenden darf. Für das Verhältnis zwischen dem Projekt und den Herstellern, die es in ihre Produkte einbauen, taugt das Bild nicht. Ein Hersteller, der Log4j in eine Anwendung packt und diese Anwendung an Kunden verkauft, ist kein Gast am Tisch. Er verkauft das Essen weiter, mit seinem Namen auf der Verpackung und mit der Zusage, dass es genießbar ist.

Das BSI hat in seiner Warnung beschrieben, was aus dieser Konstruktion folgt. Die Freiwilligen des Apache-Projekts haben kurzfristig eine korrigierte Version veröffentlicht. Gefährdet bleibt trotzdem jedes System, dessen Hersteller dieses Update nicht in sein Produkt übernimmt. Verantwortlich für das Produkt ist der Hersteller und nicht das Projekt, aus dem eine seiner Komponenten stammt. Wer nicht weiß, welche Bibliotheken in welchen Versionen in seiner Software stecken, kann diese Verantwortung nicht wahrnehmen. Viele Hersteller dürften in der Woche nach dem 10. Dezember zuerst damit beschäftigt gewesen sein, herauszufinden, ob sie überhaupt betroffen sind.

Daraus ergeben sich zwei Pflichten, die bisher als Kür behandelt werden. Die erste ist eine Stückliste. Ein Hersteller muss wissen, welche fremden Komponenten er ausliefert, so wie ein Maschinenbauer weiß, welche Teile in seiner Maschine stecken. Die zweite ist eine Gegenleistung für die Pflege dieser Komponenten. Sie kann aus Geld bestehen, das an die Projekte oder an Stiftungen fließt, aus der Arbeitszeit eigener Entwickler, die an der Bibliothek mitarbeiten, oder aus der Anstellung der Menschen, die sie bisher in ihrer Freizeit betreuen. Hersteller, die selbst offene Software veröffentlichen, sind davon nicht ausgenommen. Auch ihre Produkte bestehen zum größten Teil aus Bibliotheken, die andere geschrieben haben.

## Der Staat als Ausfallbürge

Ein staatlicher Fonds für offene Infrastruktur ist eine gute Idee, die die neue Bundesregierung aufgreifen sollte. Er kann Projekte stützen, deren Nutzen so breit gestreut ist, dass sich kein einzelnes Unternehmen zuständig fühlt. Außerdem kann er Sicherheitsprüfungen bezahlen, die sonst niemand bezahlt. Er darf aber nicht zu dem Ort werden, an den Unternehmen ihre Verantwortung abgeben. Wenn öffentliches Geld die Pflege von Bibliotheken finanziert, mit denen private Hersteller ihre Produkte bauen, bezahlt die Allgemeinheit einen Teil der Herstellungskosten dieser Produkte.

Die Debatte nach Log4Shell wird vermutlich so verlaufen wie die nach Heartbleed. Es wird Spendenaufrufe geben, einige Konzerne werden Beiträge ankündigen, der Staat wird über einen Fonds beraten. Nach einigen Monaten wird das Thema aus den Schlagzeilen verschwinden. Ändern wird sich die Lage erst, wenn die Pflege offener Komponenten in den Kalkulationen der Hersteller so selbstverständlich auftaucht wie die Lizenzgebühr für eine zugekaufte Datenbank. Gülcü hat recht, dass man ein Geschenk nicht zurückfordern kann. Wer es weiterverkauft, schuldet trotzdem etwas.

## Quellen

- [Update: Warnstufe Rot: Schwachstelle Log4Shell führt zu extrem kritischer Bedrohungslage](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2021/211211_log4Shell_WarnstufeRot.html) (zitiert wird die Fassung vom 2021-12-11), Bundesamt für Sicherheit in der Informationstechnik, 2021-12-11
- [Angriff durch Cyber-Kriminelle: Sechs Ehrenamtliche und die IT-Sicherheit der deutschen Wirtschaft](https://www.tagesspiegel.de/politik/sechs-ehrenamtliche-und-die-it-sicherheit-der-deutschen-wirtschaft-4295779.html), Der Tagesspiegel, 2021-12-14
- [Log4j wurde in der Schweiz entwickelt: Der Erfinder erzählt](https://www.nzz.ch/technologie/log4j-wurde-1997-in-der-schweiz-entwickelt-der-erfinder-erzaehlt-ld.1660571), Neue Zürcher Zeitung, 2021-12-16
- [LNP416 Zusammenrottung aus dem Kreise der politischen Gegner mit Hacking-Affinität](https://logbuch-netzpolitik.de/lnp416-zusammenrottung-aus-dem-kreise-der-politischen-gegner-mit-hacking-affinitaet), Tim Pritlove und Linus Neumann, Logbuch:Netzpolitik, 2021-12-20
- [Kritische Zero-Day-Lücke in Log4j gefährdet zahlreiche Server und Apps](https://www.heise.de/news/Kritische-Zero-Day-Luecke-in-log4j-gefaehrdet-zahlreiche-Server-und-Apps-6291653.html), heise online, 2021-12-10
