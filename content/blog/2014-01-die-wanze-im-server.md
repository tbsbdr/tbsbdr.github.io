---
date: 2014-02-01
title: "Die Wanze im Server"
kicker: "ANT-Katalog der NSA"
description: "Der ANT-Katalog der NSA und Appelbaums 30C3-Vortrag zeigen manipulierte Hardware, wodurch Prüfbarkeit zum neuen Einkaufskriterium wird."
categories: [Souveränität, Tech]
slug: die-wanze-im-server
---

Ein manipuliertes Monitorkabel, mit dem sich mitlesen lässt, was auf einem fremden Bildschirm erscheint, kostet 30 Dollar. Eine falsche GSM-Basisstation, die sich gegenüber Mobiltelefonen als regulärer Funkmast ausgibt, kostet 40.000 Dollar. Eine als USB-Stecker getarnte Wanze ist im Fünfzigerpack für etwas mehr als eine Million Dollar zu haben. Diese Preise stammen aus einem internen Bestellkatalog der NSA-Abteilung ANT, den der SPIEGEL am 30. Dezember in Auszügen veröffentlicht hat. Am selben Tag hat Jacob Appelbaum auf dem 30. Chaos Communication Congress in Hamburg in seinem Vortrag „To Protect And Infect, Part 2“ anhand derselben Dokumente vorgeführt, wie der Geheimdienst Hardware kompromittiert, die in Rechenzentren und Telekommunikationsnetzen auf der ganzen Welt steht.

Der Katalog ist nach Angaben des SPIEGEL nicht aktuell, viele Einträge stammen aus dem Jahr 2008, vollständig dürfte er ebenfalls nicht sein. Die Liste der betroffenen Hersteller liest sich trotzdem wie ein Einkaufszettel für eine durchschnittliche Unternehmens-IT: Schadsoftware und Hardware-Einbauten für Geräte von Cisco, Dell, Juniper, Hewlett-Packard und Huawei, dazu ein Spähprogramm, das sich in der Firmware von Festplatten der Hersteller Western Digital, Seagate und Samsung einnisten kann. Viele dieser Programme setzen im BIOS an, also in der Software, die beim Einschalten eines Rechners als Erstes geladen wird, sodass sie eine Neuinstallation des Betriebssystems überstehen.

## Wenn der Lieferweg zur Schwachstelle wird

Die Hersteller haben in den ersten Januartagen erwartungsgemäß reagiert. Cisco erklärt, mit keiner Regierung zusammenzuarbeiten, um Hintertüren in die eigenen Produkte einzubauen, HP will nicht wissentlich Produkte mit Sicherheitslücken ausliefern, Juniper weiß nach eigener Darstellung nichts von BIOS-Implantaten. Huawei weist darauf hin, die Berichte zeigten, dass Gefahren für Netze von allen Seiten kommen könnten. Aus den Unterlagen geht nach Darstellung des SPIEGEL auch nicht hervor, dass die Unternehmen die NSA unterstützt oder von den Angriffen gewusst hätten.

Für Unternehmen, die solche Geräte kaufen, beruhigen diese Erklärungen weniger, als sie sollen. Ein Teil der beschriebenen Methoden kommt ohne jede Mitwirkung des Herstellers aus. Die NSA nennt das Verfahren „Interdiction“: Bestellte Geräte werden auf dem Postweg abgefangen, mit Hard- oder Software-Implantaten versehen und anschließend an den eigentlichen Empfänger weitergeleitet. Wer so angegriffen wird, kann einem Hersteller vollständig vertrauen und erhält trotzdem ein kompromittiertes Gerät, weil die Manipulation zwischen Werk und Rechenzentrum geschieht.

Wie wenig Kunden über die Geräte wissen, die sie betreiben, zeigt ein Fall, der mit der NSA vermutlich nichts zu tun hat und deshalb umso aufschlussreicher ist. Um den Jahreswechsel hat der Sicherheitsforscher Eloi Vanderbeken auf Routern von Linksys und Netgear einen undokumentierten Dienst gefunden, über den sich die gesamte Konfiguration samt Passwörtern im Klartext auslesen und verändern lässt. Cisco bestätigte die Lücke kurz darauf für mehrere Modelle der Small-Business-Reihe als „undokumentiertes Test Interface“ mit der höchsten Gefahrenstufe. heise Security fand Nachfragen von Kunden zu dem auffälligen offenen Port, die mehr als zehn Jahre zurückreichen und unbeantwortet geblieben waren. Ob eine solche Funktion absichtlich eingebaut, vergessen oder von einem Zulieferer übernommen wurde, macht für den Betreiber am Ende wenig Unterschied, denn er hatte in keinem der Fälle eine Möglichkeit, sie zu bemerken.

## Fragen für den Einkauf

In den IT-Abteilungen der meisten Unternehmen werden Netzwerktechnik und Server bisher nach Leistung, Preis, Wartungsvertrag und Kompatibilität mit dem vorhandenen Bestand eingekauft. Ob sich prüfen lässt, was ein Gerät tut, kommt in Ausschreibungen selten vor, weil es lange als Frage für Geheimdienste und Rüstungsbetriebe galt. Nach den Katalogen lässt sich diese Trennung schwer aufrechterhalten. Wenn die Firmware einer Festplatte oder das BIOS eines Servers zum Angriffsziel gehört, dann gehört die Frage, wer diesen Code geschrieben hat, wer ihn einsehen kann und wie ein Gerät vom Hersteller bis ins eigene Rechenzentrum gelangt, in die Anforderungen eines Einkaufs genauso wie die Zahl der Ports.

Erste Bewegungen dieser Art lassen sich beobachten. Der Branchenverband Bitkom hat Ende Januar gemeldet, die Cloud-Nutzung deutscher Unternehmen sei im vergangenen Jahr nur noch um drei Prozentpunkte gewachsen, nach neun Prozentpunkten im Jahr davor. Nach der zugrunde liegenden Umfrage haben 13 Prozent der Unternehmen geplante Cloud-Projekte zurückgestellt und 11 Prozent laufende aufgegeben. Der Geschäftsführer des Karlsruher Firmennetzwerks Cyberforum sagte wenige Tage zuvor, immer mehr Mittelständler griffen auf deutsche Produkte zurück. Er hofft, die NSA-Affäre könne sich zu einem Konjunkturprogramm für die heimische Branche entwickeln.

Mit der Herkunft allein ist allerdings wenig gewonnen. Der ANT-Katalog führt Produkte amerikanischer wie chinesischer Hersteller, während die Abfangmethode unabhängig davon funktioniert, wo ein Gerät gebaut wurde. Ein deutsches Etikett auf einem Produkt, dessen Firmware niemand außerhalb des Herstellers kennt, ersetzt das Vertrauen in einen amerikanischen Konzern nur durch das Vertrauen in einen deutschen. Belastbarer ist ein Kriterium, das sich überprüfen lässt.

## Prüfbarkeit als Eigenschaft

An dieser Stelle gewinnt Open Source ein Argument, das über Lizenzkosten hinausgeht. Die Mozilla Foundation hat Mitte Januar unabhängige Sicherheitsexperten aufgerufen, den Quellcode des Firefox regelmäßig zu prüfen und die daraus selbst erzeugten Programme mit denen zu vergleichen, die Mozilla verteilt. Brendan Eich und Andreas Gal begründen das damit, dass hinter jedem Browser eine Organisation steht, die von Behörden zur Mitarbeit gezwungen und zum Schweigen verpflichtet werden kann, weshalb Nutzer keinem Anbieter blind vertrauen sollten. Offener Code allein garantiert keine Sicherheit, weil ihn jemand lesen muss. Er macht aber eine Prüfung möglich, die bei geschlossenen Produkten ausgeschlossen ist. Damit verschiebt sich das Vertrauen von einer Firma auf ein Verfahren, an dem sich viele beteiligen können.

In der Beschaffung lässt sich dieser Gedanke in eine Reihe von Fragen übersetzen, die in Ausschreibungen bisher fehlen. Liegt der Quellcode von Firmware und Betriebssystem offen oder zumindest einem unabhängigen Prüfer vor? Lassen sich ausgelieferte Programme gegen diesen Code verifizieren? Kann ein Gerät über einen Weg geliefert werden, den der Kunde kontrolliert? Wer beantwortet Sicherheitsanfragen in welcher Frist? Für viele Produktkategorien gibt es heute keine Anbieter, die alle diese Fragen befriedigend beantworten können, weshalb manche Unternehmen aus Kostengründen bei ihren bisherigen Lieferanten bleiben werden. Doch solange diese Fragen nicht gestellt werden, entsteht für Hersteller kein Grund, sich mit ihnen zu befassen.

In der Debatte über die Enthüllungen der vergangenen Monate ging es vor allem um Geheimdienste. Die ANT-Unterlagen erzählen auch etwas über Märkte, in denen Kunden Technik kaufen, deren Innenleben sie weder kennen noch prüfen dürfen, wofür sie einen Aufpreis an Vertrauen zahlen, der bisher in keiner Kalkulation stand. Ab sofort steht er dort, ob die Einkäufer ihn eintragen oder nicht.

## Quellen

- [Neue Dokumente: Der geheime Werkzeugkasten der NSA](https://www.spiegel.de/netzwelt/netzpolitik/neue-dokumente-der-geheime-werkzeugkasten-der-nsa-a-941153.html), SPIEGEL ONLINE, 2013-12-30
- [To Protect And Infect, Part 2](https://media.ccc.de/v/30C3_-_5713_-_en_-_saal_2_-_201312301130_-_to_protect_and_infect_part_2_-_jacob), Jacob Appelbaum, 30C3, media.ccc.de, 2013-12-30
- [NSA-Skandal: Hardware-Hersteller wehren sich gegen Spionagevorwürfe](https://www.heise.de/news/NSA-Skandal-Hardware-Hersteller-wehren-sich-gegen-Spionagevorwuerfe-2074808.html), heise online, 2014-01-03
- [Mysteriöse Backdoor in diversen Router-Modellen](https://www.heise.de/news/Mysterioese-Backdoor-in-diversen-Router-Modellen-2074394.html), heise online, 2014-01-03
- [Router-Backdoor: Cisco, Netgear und Linksys versprechen Schutz](https://www.heise.de/news/Router-Backdoor-Cisco-Netgear-und-Linksys-versprechen-Schutz-2084884.html), heise online, 2014-01-14
- [Mozilla will Prüfverfahren für spionagefreien Firefox](https://www.heise.de/news/Mozilla-will-Pruefverfahren-fuer-spionagefreien-Firefox-2084140.html), heise online, 2014-01-13
- [Deutsche IT-Branche will NSA-Affäre als Konjunkturmotor nutzen](https://www.heise.de/news/Deutsche-IT-Branche-will-NSA-Affaere-als-Konjunkturmotor-nutzen-2092662.html), heise online, 2014-01-21
- [Bitkom: NSA-Affäre dämpft Nachfrage nach Cloud-Diensten](https://www.heise.de/news/Bitkom-NSA-Affaere-daempft-Nachfrage-nach-Cloud-Diensten-2101229.html), heise online, 2014-01-30
