---
date: 2012-12-30
title: "Der Staatstrojaner ist auch eine Entwicklerfrage"
kicker: "Chaos Communication Congress"
description: "Der Chaos Communication Congress zeigt an NSA-Überwachung und dem Staatstrojaner von DigiTask, dass Entwicklungsentscheidungen über Missbrauch entscheiden."
categories: [Tech, Ethik]
slug: der-staatstrojaner-ist-auch-eine-entwicklerfrage
---

Der Chaos Computer Club hat seinem 29. Kongress, der vom 27. bis zum 30. Dezember zum ersten Mal seit den Neunzigerjahren wieder in Hamburg stattfand, ein Motto gegeben, das sich wie eine Ausrede liest: „Not my department“. Nach der Erklärung, die heise online zur Eröffnung wiedergegeben hat, spielt der Club damit auf ein Lied des amerikanischen Satirikers Tom Lehrer an, der dem Raketeningenieur Wernher von Braun die Haltung in den Mund legte, es sei nicht seine Sache, wo die Raketen herunterkommen, wenn sie erst einmal oben seien. Der Kongress wollte sich mit den Konsequenzen des eigenen Forschungsdrangs befassen, mit Überwachungssystemen, Drohnen und Biohacking, aber auch mit Themen, die auf den ersten Blick in die Kategorie „nicht mein Gebiet“ fallen könnten.

Bereits im Aufruf für Vorträge vom August hatte der Club die Richtung vorgegeben. Unter den Themen, die ihn besonders interessierten, standen die ethische Verantwortung außergewöhnlicher Fähigkeiten, die Frage, ob Hacker zu digitalen Waffenschmieden künftiger Cyberkriege werden, sowie Finanzierungsmodelle für Forschung und Entwicklung mit ihren Risiken und ethischen Dilemmata. Ein Treffen, das traditionell mit Sicherheitslücken und Bastelprojekten verbunden wird, stellte damit eine Frage in den Mittelpunkt, die in der Softwareentwicklung selten offen gestellt wird.

## Eine Eröffnung über Widerstand

Die Eröffnungsrede, die im Fahrplan denselben Titel trägt wie der Kongress, hielt am ersten Tag Jacob Appelbaum, der für das Anonymisierungsnetzwerk Tor arbeitet und Wikileaks unterstützt. Nach dem Bericht von heise online beschrieb er vor über tausend Zuhörern einen Überwachungsstaat, dessen „Tentakeln“ in den USA inzwischen jeden erreichten. Er rief dazu auf, diesem Staat mit freier Software, eigenen Tor-Servern und offenen Netzen etwas Dauerhaftes entgegenzusetzen. Über ein Rechenzentrum der National Security Agency sagte er nach demselben Bericht, es sei dazu da, alle auszuspähen.

Am folgenden Tag berichteten die früheren NSA-Mitarbeiter Thomas Drake und William Binney auf dem Kongress, wie der Geheimdienst nach dem 11. September 2001 Technik, die zuvor gegen ausländische Mächte eingesetzt worden sei, gegen die eigene Bevölkerung gerichtet habe. Binney, der an dem Filterprogramm ThinThread mitgearbeitet hatte, schilderte seine vergeblichen Versuche, Justizministerium und Kongress auf die Missstände hinzuweisen. Nach seinen Angaben versorge allein der Telekommunikationskonzern AT&T die NSA täglich mit mehreren hundert Millionen Datensätzen über Nutzer. Ob diese Zahlen zutreffen, lässt sich von außen nicht prüfen. Unstrittig ist, dass Überwachung in diesem Umfang nicht ohne Systeme möglich ist, die jemand entworfen, gebaut und verkauft hat.

## Eigenschaften, die jemand entschieden hat

Hier reicht das Motto über die Hackerszene hinaus. Wie konkret die Verantwortung derer ist, die Technik herstellen, zeigte ein Vortrag des Clubs zum Staatstrojaner, den die Firma DigiTask für deutsche Ermittlungsbehörden geliefert hat. CCC-Sprecherin Constanze Kurz berichtete, die Software sei technisch nicht in der Lage gewesen, unrechtmäßig erhobene Daten wieder zu löschen, den gesamten Quellcode habe in den Behörden niemand gesehen und für den Einsatz habe es nicht einmal ordentliche Handbücher gegeben. Der Berliner Richter Ulf Buermeyer nannte die Quellen-Telekommunikationsüberwachung eine kontrollfreie Zone.

Liest man diese Befunde als Beschreibung eines Produkts, fällt auf, dass es sich um Entscheidungen handelt. Ob eine Software Daten löschen kann, ob sie Funktionen trennt, die rechtlich unterschiedlich zu bewerten sind, oder ob ihr Kunde nachvollziehen kann, was sie tut, legt nicht der Gesetzgeber fest und auch nicht der Ermittler am Rechner. Es wird in der Produktentwicklung entschieden, in Anforderungen, Prioritäten und Abnahmen. Ein Hersteller, der eine Löschfunktion für entbehrlich hält, weil der Auftraggeber sie nicht ausdrücklich verlangt hat, trifft eine Entscheidung mit Folgen für Menschen, die nie Kunde dieses Herstellers waren.

Andere Vorträge zeigten dieselbe Struktur in harmloseren Zusammenhängen. Forscher der Columbia University führten vor, wie sich das Mikrofon im Hörer verbreiteter Internettelefone von Cisco aus der Ferne in eine Abhörwanze verwandeln lässt, obwohl die Sicherheitsdokumentation der Geräte zunächst solide wirkte. Sebastian Jekutsch vom Forum InformatikerInnen für Frieden und gesellschaftliche Verantwortung berichtete, dass es bislang keinen Computer zu kaufen gibt, bei dem der Verkäufer garantieren kann, dass alle Rohstoffe unter fairen Bedingungen gewonnen wurden. Weil niemand einen kompletten Computer selbst bauen könne, sagte er, müssten die Markenhersteller aktiv werden.

## Technik ist nicht neutral

Gegen diese Sicht gibt es einen vertrauten Einwand. Werkzeuge seien neutral, heißt es, verantwortlich sei, wer sie einsetzt, also der Staat, der überwacht, oder der Kunde, der eine Funktion missbraucht. Lehrers Spottlied zielt genau auf diese Haltung, die in der Softwareentwicklung verbreiteter ist, als man meinen sollte. Im Alltag eines Produktteams klingt sie unspektakulär: Datenschutz klärt die Rechtsabteilung, was mit den Daten geschieht, entscheidet der Kunde, wer die Software kauft, entscheidet der Vertrieb. Jede dieser Zuständigkeiten ist für sich plausibel. Zusammen ergeben sie eine Organisation, in der niemand für die Folgen eines Produkts zuständig ist, obwohl alle an ihm arbeiten.

Wer Produkte entwirft, entscheidet dagegen täglich über Voreinstellungen, über das, was protokolliert und was gelöscht wird, über die Frage, wer auf welche Daten zugreifen kann, sowie darüber, wie leicht sich ein System für Zwecke verwenden lässt, für die es nicht gedacht war. Diese Entscheidungen fallen nicht neutral aus, weil jede von ihnen bestimmte Verwendungen erleichtert und andere erschwert. Je mehr Lebensbereiche über Software organisiert werden, desto weniger ist das eine akademische Frage. Sie betrifft Teams, die Kundenportale, Apps und Analysewerkzeuge bauen, nicht weniger als die Entwickler von Staatstrojanern.

Appelbaum hat in seiner Rede nach dem Bericht von heise eine Bemerkung gemacht, die das Motto des Kongresses umkehrt. In fremde Computer einzudringen oder Netze zu zerstören, sei immer leichter, als etwas Positives voranzubringen. Die Hacker müssten akzeptieren, dass Letzteres ihre Angelegenheit sei. Für Menschen, die Produkte bauen, lässt sich der Satz ohne Abstriche übernehmen. Was ein Produkt in der Welt anrichtet, gehört zu seinen Eigenschaften, ebenso wie Geschwindigkeit, Preis und Bedienbarkeit. Es ist ihr Department.

## Quellen

- [Call for Participation for 29th Chaos Communication Congress](https://events.ccc.de/en/2012/08/03/call-for-participation-for-29th-chaos-communication-congress/), CCC Event Blog, 2012-08-03
- [29C3: Not my department](https://web.archive.org/web/20121212120724/http://events.ccc.de:80/congress/2012/Fahrplan/events/5385.en.html) (Fahrplan der Eröffnungskeynote), Chaos Computer Club, archiviert 2012-12-12
- [29C3: Aufruf zum Widerstand gegen den Überwachungsstaat](https://www.heise.de/news/29C3-Aufruf-zum-Widerstand-gegen-den-Ueberwachungsstaat-1774610.html), Stefan Krempl, heise online, 2012-12-27
- [29C3: Gipfeltreffen der NSA-Whistleblower und "Staatsfeinde"](https://www.heise.de/news/29C3-Gipfeltreffen-der-NSA-Whistleblower-und-Staatsfeinde-1774725.html), Stefan Krempl, heise online, 2012-12-28
- [29C3: Staatstrojaner bewegen sich in "kontrollfreier Zone"](https://www.heise.de/news/29C3-Staatstrojaner-bewegen-sich-in-kontrollfreier-Zone-1774987.html), Stefan Krempl, heise online, 2012-12-28
- [29C3: Großer Lauschangriff mit VoIP-Telefonen von Cisco](https://www.heise.de/news/29C3-Grosser-Lauschangriff-mit-VoIP-Telefonen-von-Cisco-1774798.html), Stefan Krempl, heise online, 2012-12-28
- [29C3: Auf der Suche nach dem "fairen" Computer](https://www.heise.de/news/29C3-Auf-der-Suche-nach-dem-fairen-Computer-1775096.html), Stefan Krempl, heise online, 2012-12-30
- [29C3: Hackerkonferenz übersiedelt nach Hamburg](https://www.heise.de/news/29C3-Hackerkonferenz-uebersiedelt-nach-Hamburg-1660130.html), Stefan Krempl, heise online, 2012-08-04
