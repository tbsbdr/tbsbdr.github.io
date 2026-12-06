---
date: 2026-12-06T11:00:00+01:00
title: "Open-Source-Geschäftsmodelle"
kicker: "Open Source"
description: "Wie verkauft man Software, die jeder kostenlos herunterladen kann, und warum braucht geschäftskritische Software immer eine Firma, die dahintersteht? Peter Levine von Andreessen Horowitz gibt einen guten Einstieg, den ich hier wiedergebe. Er zeigt, wie aus Entwicklern und Nutzern zahlende Kunden werden und woran Open-Source-Firmen oft scheitern."
teaser: "Wie verdient man Geld mit Software, die jeder kostenlos bekommt? Levines Weg vom Projekt zur Firma und warum geschäftskritische Software eine Firma braucht."
themen: [Org, Tech]
image: images/posts/open-source-business.svg
slug: open-source-business
aliases: [/2026/12/open-source-business/]
---

Den Code eines Open-Source-Projekts kann jeder kostenlos herunterladen. Wie verkauft man so etwas? Bezahlt wird für das, was ein Unternehmen zusätzlich braucht: jemanden, der Fehler behebt und Sicherheitslücken schließt, das Produkt auf Wunsch betreibt und vertraglich dafür geradesteht.

Bei geschäftskritischer Software halte ich das für unverzichtbar. Hängt ein Unternehmen von einer Software ab, braucht es einen Ansprechpartner mit Vertrag und zugesagten Reaktionszeiten. Und jemand muss genug damit verdienen, um das Projekt über Jahre zu pflegen. Ein Projekt, das nur von Freiwilligen lebt, kann jederzeit stehen bleiben.

Peter Levine ist General Partner beim Risikokapitalgeber Andreessen Horowitz (a16z) und arbeitet seit Jahrzehnten mit Open Source, unter anderem bei XenSource. Im Oktober 2019 hat er in einem Vortrag zusammengefasst, wie aus einem Open-Source-Projekt ein Geschäft wird. Details im Video, siehe [Quellen](#quellen).

## Investitionen seit 2010

Der größte Teil des Risikokapitals für Open-Source-Firmen floss zwischen 2009 und 2019. Open Source erlebte in diesem Jahrzehnt eine Renaissance.

{{< diagramm src="/images/posts/open-source-business/investitionen.svg" alt="2 Diagramme 1991 bis 2018. Oben das Investitionsvolumen in Open-Source-Firmen: bis 2001 fast null, 2011 und 2012 je 2,75 Milliarden Dollar, Höchstwert 2014 mit 8,75 Milliarden, 2015 bis 2018 zwischen 4,3 und 7,5 Milliarden. Unten die Zahl der Finanzierungsrunden: bis 2004 höchstens 8 im Jahr, ab 2005 15 bis 20, ab 2011 22 bis 34, Höchstwert 2016 mit 34." >}}Risikokapital für Open-Source-Firmen, 1991 bis 2018.{{< /diagramm >}}

Bis Anfang der 2000er-Jahre kam kaum Geld. Ab 2005 gab es 15 bis 20 Finanzierungsrunden im Jahr, ab 2011 mehr als 20. Von 2010 bis 2014 stieg das Volumen auf das 7-Fache, auf fast 9 Milliarden Dollar. Danach lag es bei 4 bis 7,5 Milliarden.

## Exits in Milliardenhöhe

Mit dem Geld wuchsen auch die Börsengänge und Übernahmen. 2008 kaufte Sun Microsystems MySQL für eine Milliarde Dollar. Levine war damals dabei und hielt das für die höchste Bewertung, die eine Open-Source-Firma je erreichen würde. Bis 2019 kamen Cloudera, MongoDB, MuleSoft, Elastic und GitHub dazu, jede mit mehreren Milliarden.

{{< diagramm src="/images/posts/open-source-business/exits.svg" schmal="/images/posts/open-source-business/exits-schmal.svg" alt="Zeitleiste der Börsengänge und Übernahmen von Open-Source-Firmen 1999 bis 2019, Werte in Milliarden Dollar. 1999 Red Hat 3,6. 2004 SUSE 0,2. 2005 Android 0,05. 2006 JBoss 0,4. 2007 Zimbra 0,3, Xen 0,5. 2008 MySQL 1. 2010 Zimbra 0,1. 2011 Magento 0,1, Cloud.com 0,2. 2012 Zmanda 0,01, Gluster 0,13 und eine weitere kleine Übernahme. 2014 eNovance 0,005, Inktank 0,01, Hortonworks 0,13. 2015 Magento 0,02, Zimbra 0,03, Onyara 0,03, Pentaho 0,6. 2016 Hexatier 0,04, Talend 0,5. 2017 Black Duck 0,5, MongoDB 1,2, MuleSoft 2,1. 2018 CoreOS 0,2, Elastic 5,9, Heptio 0,4, Magento 1,7, MuleSoft 6,5. 2019 dataArtisans 0,1, smile.io 0,1, NGINX 0,6, SUSE 2,5, Hortonworks 5,2, Red Hat 34." >}}Börsengänge und Übernahmen, 1999 bis 2019, in Milliarden Dollar.{{< /diagramm >}}

Am deutlichsten ist der Sprung bei Red Hat. 1999 ging die Firma mit 3,6 Milliarden Dollar an die Börse, 2019 übernahm IBM sie für 34 Milliarden.

## Von der Infrastruktur in alle Branchen

Anfangs war Open Source vor allem Infrastruktur für Unternehmen, also Datenbanken und Betriebssysteme. Heute entsteht es in fast jeder Branche, auch in FinTech, E-Commerce, EdTech und IT-Sicherheit.

{{< diagramm src="/images/posts/open-source-business/branchen.svg" schmal="/images/posts/open-source-business/branchen-schmal.svg" alt="Rangfolge der Branchen, in denen Open-Source-Firmen Risikokapital erhalten haben, von groß nach klein: Big Data, Mobile, KI und Machine Learning, IT-Sicherheit, FinTech, Internet der Dinge, E-Commerce, Industrie, Marketing-Technik, Krypto und Blockchain, EdTech, autonome Autos, Virtual Reality, Raumfahrt, Robotik und Drohnen, Gaming. Big Data hat etwa ein Drittel, Mobile etwa ein Fünftel, alle übrigen deutlich weniger." >}}Branchen der Open-Source-Investitionen.{{< /diagramm >}}

Gut die Hälfte der Investitionen entfällt auf Big Data und Mobile. Danach kommen KI, IT-Sicherheit und FinTech. Raumfahrt, Robotik und Gaming liegen bei rund einem Prozent.

## Kreislauf aus Technik und Geschäft

Open Source ist vom Rand in die Mitte gerückt, weil sich technische und geschäftliche Neuerungen gegenseitig antreiben.

{{< diagramm src="/images/posts/open-source-business/kreislauf.svg" schmal="/images/posts/open-source-business/kreislauf-schmal.svg" alt="Kreislauf: Technische Neuerungen (schnellere Entwicklung, mehr Verbreitung, höhere Zuverlässigkeit) und neue Geschäftsmodelle (bezahlter Support, Open Core, SaaS) treiben sich gegenseitig an." >}}Technische und geschäftliche Innovation treiben sich gegenseitig an.{{< /diagramm >}}

Technisch ist Open Source der beste Weg, Software zu bauen. Feedback kommt schneller, Software verbreitet sich leichter und wird zuverlässiger.

Ohne neue Geschäftsmodelle hätte das nicht gereicht. Erst bezahlter Support, Open Core und vor allem SaaS haben die Renaissance möglich gemacht. Wer mit Open Source Geld verdient, baut größere Communitys auf. Die bringen die Technik voran und das macht Open Source wieder attraktiver für Firmen.

## Community, Nutzer, Umsatz: 3 Säulen

Ein Open-Source-Geschäft steht auf 3 Säulen. Jede richtet sich an eine andere Gruppe, hat ein eigenes Maß und sie folgen zeitlich aufeinander.

{{< diagramm src="/images/posts/open-source-business/saeulen.svg" schmal="/images/posts/open-source-business/saeulen-schmal.svg" alt="3 Säulen: Project-Community-Fit für Entwickler, gemessen an GitHub-Sternen; Product-Market-Fit für Nutzer, gemessen an Downloads; Value-Market-Fit für Einkäufer, gemessen am Umsatz." >}}3 Säulen, je mit Zielgruppe und Maß.{{< /diagramm >}}

## Project-Community-Fit

In der ersten Säule geht es um eine kritische Masse an Mitwirkenden. Gemessen wird sie an GitHub-Sternen, an der Zahl der Contributors und an Pull Requests.

{{< diagramm src="/images/posts/open-source-business/contributors.svg" alt="Liniendiagramm 2010 bis 2019: Contributors von 5 Open-Source-Projekten. Die stärkste Kurve steigt von 50 im Jahr 2010 auf rund 2320 im September 2019, die übrigen enden bei 1020, 640, 540 und 450. Markierungen: Databricks 2011, Imply 2013, Superset 2016, Confluent 2017, MongoDB 2018." >}}Contributors von 5 Projekten über 10 Jahre. Markierungen: Databricks, Imply, Superset, Confluent und MongoDB.{{< /diagramm >}}

Ein Projekt kann in einem Konzern entstehen, an einer Hochschule oder als Idee einer einzelnen Person. Wichtig ist eine Projektleitung, die es vorantreibt. Diese Person wird meist später CEO. a16z finanziert deshalb am liebsten Projektleiter: Sie besitzen das Projekt, bestimmen die Roadmap und kennen den Code genau.

{{< diagramm src="/images/posts/open-source-business/project-community-fit.svg" alt="2 Rollen, verbunden durch einen Doppelpfeil. Links der Projektleiter: verantwortet Roadmap und Innovation des Open-Source-Projekts. Rechts die Mitwirkenden: arbeiten am Code. Darüber das Ziel: die Entwickler begeistern." >}}Ziel der ersten Säule: die Entwickler begeistern.{{< /diagramm >}}

## Product-Market-Fit

Die zweite Säule ist organische Verbreitung, gemessen an Downloads. Aus diesen frühen Nutzern werden später im besten Fall die ersten Interessenten für das bezahlte Angebot. Bis dahin arbeiten sie fast wie ein Teil der Firma und empfehlen das Projekt in der Community weiter.

{{< diagramm src="/images/posts/open-source-business/product-market-fit.svg" alt="3 Rollen: oben die Nutzer, die das Projekt herunterladen, um ein Problem zu lösen. Darunter, verbunden durch Doppelpfeile, der Projektleiter, der die Open-Source-Roadmap verantwortet, und die Mitwirkenden, die am Code arbeiten. Darüber das Ziel: organische Verbreitung." >}}Ziel der zweiten Säule: organische Verbreitung.{{< /diagramm >}}

Ein Beispiel ist apollo-client, eine Bibliothek für GraphQL. Von Januar 2017 bis Oktober 2018 stiegen die Downloads von 160.000 auf rund 1,75 Millionen im Monat.

{{< diagramm src="/images/posts/open-source-business/apollo.svg" alt="Liniendiagramm der monatlichen Downloads von apollo-client: Januar 2017 160.000, Juli 2017 315.000, Dezember 2017 515.000, April 2018 905.000, Juli 2018 1,5 Millionen, Oktober 2018 1,75 Millionen." >}}Monatliche Downloads von apollo-client, Januar 2017 bis Oktober 2018.{{< /diagramm >}}

Schon in dieser Phase sollte klar werden, was das kommerzielle Produkt ausmacht. Wofür würde jemand bezahlen?

## Value-Market-Fit

Für eine Firma ist die dritte Säule die wichtigste. Product-Market-Fit betrifft meist Einzelne, Value-Market-Fit dagegen Einkäufer in Abteilungen und Unternehmen. Gemessen wird er am Umsatz.

{{< diagramm src="/images/posts/open-source-business/value-market-fit.svg" schmal="/images/posts/open-source-business/value-market-fit-schmal.svg" alt="5 Merkmale, für die Unternehmen bezahlen: Performance, Auditing, Services, RAS (Zuverlässigkeit, Verfügbarkeit, Sicherheit), Werkzeuge und Add-ons." >}}Ziel der dritten Säule: Umsatz aus dem Wert für Unternehmen.{{< /diagramm >}}

Open Source kann auch zu gut sein. Deckt die kostenlose Version alles ab, kauft niemand die bezahlte.

## Support, Open Core, SaaS

Für den Value-Market-Fit gibt es 3 Geschäftsmodelle, jedes mit einem Haken.

{{< diagramm src="/images/posts/open-source-business/modelle.svg" schmal="/images/posts/open-source-business/modelle-schmal.svg" alt="3 Geschäftsmodelle. Support, Beispiel Red Hat: skaliert schlecht, Red Hat wird schnell Konkurrent. Open Core, Beispiele Confluent und Elastic: passt zu On-Premises, aber Streit, was offen bleibt. SaaS, Beispiele Automattic und Databricks: Nutzern ist der Code egal, aber große Clouds können nachziehen." >}}3 Geschäftsmodelle mit Beispielen, Vor- und Nachteilen.{{< /diagramm >}}

**Support und Services.** Die Software ist kostenlos, Geld kommt aus dem Support, wie bei Red Hat. Das Modell skaliert schlecht. Wer es wählt, hat außerdem schnell Red Hat als Konkurrenten, denn Red Hat hat dafür eine große Organisation aufgebaut.

**Open Core.** Um einen offenen Kern liegen Teile unter einer anderen Lizenz. Das passt zu Software, die On-Premises läuft. Die Frage, was offen bleibt und was proprietär wird, kommt dabei immer wieder auf und kann die Community vergraulen.

**SaaS.** Das Produkt läuft als gehosteter Dienst. Erst mit Cloud Computing hat Open Source seinen vollen Wert entfaltet, denn beim Dienst ist es den Nutzern egal, ob offener oder proprietärer Code dahintersteckt. Allerdings könnten große Cloud-Anbieter denselben Dienst anbieten.

## Cloud und Lizenzen

Wenn eine Firma wächst, kommen 2 Themen auf, die großen Clouds und die Lizenz. 2 Schlagzeilen aus dieser Zeit:

- **[Why some open-source companies are considering a more closed approach](https://www.geekwire.com/2018/open-source-companies-considering-closed-approach/)**, GeekWire, 19. November 2018
- **[AWS launches MongoDB competitor amid criticism over Amazon’s in-house products](https://www.fastcompany.com/90290754/aws-launches-mongodb-competitor-amid-criticism-over-amazons-in-house-products)**, Fast Company, 10. Januar 2019

Über Lizenzen wird viel gestritten und viele junge Firmen stecken zu früh zu viel Energie hinein. Besser ist es, zuerst den eigenen Wettbewerbsvorteil zu klären und die Lizenz danach passend zur Vertriebsstrategie zu wählen.

Auch die Angst vor den Clouds ist übertrieben. Bei a16z kam die Frage auf, ob ein Cloud-Anbieter je eine Open-Source-Firma ganz verdrängt hat. Niemandem fiel eine ein. Viele Firmen arbeiten inzwischen eng mit den Clouds zusammen und das senkt das Risiko weiter.

## 3 Vorteile gegenüber Cloud-Anbietern

Gegen AWS und Co. haben Open-Source-Firmen 3 Argumente.

{{< diagramm src="/images/posts/open-source-business/vorsprung.svg" schmal="/images/posts/open-source-business/vorsprung-schmal.svg" alt="3 Vorteile gegenüber Cloud-Anbietern: Kunden wollen keinen Vendor-Lock-in, Kunden kaufen gern bei denen, die den Code geschrieben haben, und Konzernen fehlt das Wissen über das einzelne Projekt." >}}Lock-in, Code, Wissen: was für Open-Source-Firmen spricht.{{< /diagramm >}}

Konzerne wissen viel, aber selten viel über ein bestimmtes Projekt. Wer die Roadmap verantwortet und den Code im eigenen Haus geschrieben hat, kennt ihn besser als jeder andere.

Bei XenSource arbeiteten alle, die das Projekt gebaut hatten. Eine andere Firma baute auf demselben Code ein sehr ähnliches Produkt. Kunden fragten deshalb oft, worin der Unterschied liege. Die Antwort von XenSource war immer dieselbe: Wir haben den Code geschrieben, wir können besser helfen, die Roadmap lenken und Funktionen nachliefern. Mehr mussten die Kunden nicht hören.

Gegenüber Cloud-Anbietern gilt das genauso. Wer den Code kennt, Funktionen schnell nachlegen kann und die Leute um die Gründer im Haus hat, ist schwer zu ersetzen.

## Permissiv oder Copyleft

Die meisten Projekte nutzen permissive Lizenzen wie MIT und Apache. Sie halten die Hürde zum Mitmachen niedrig.

{{< diagramm src="/images/posts/open-source-business/lizenzen.svg" alt="Balkendiagramm der 10 häufigsten Lizenzen 2018. Permissiv, zusammen 55,2 Prozent: MIT 26, Apache 2.0 22, BSD 7,2. Copyleft, zusammen 33 Prozent: GPL 3.0 16, GPL 2.0 10, LGPL 2.1 6, Eclipse 1. Übrige, zusammen 12 Prozent: Microsoft Public 3, Zlib 1, andere 8." >}}Die 10 häufigsten Open-Source-Lizenzen 2018.{{< /diagramm >}}

Permissive Lizenzen kommen zusammen auf gut die Hälfte, Copyleft auf ein Drittel. Mit der Wahl sollten sich junge Gründer nicht zu lange aufhalten. Es reicht, die Optionen zu kennen, sich auf Produkt und Community zu konzentrieren und Juristen zu fragen. Vorher steht der Markt. Wer kauft, wie wird die Software ausgeliefert, welche Märkte sind das Ziel? Erst dann passt man die Lizenz an.

## Vertriebstrichter in 4 Stufen

Open Source ist der obere Teil eines Vertriebstrichters, den Entwickler füllen. Wichtiger als der Trichter selbst sind die Teams, die eine Firma dafür aufbaut, und wie sie Interessenten vom ersten Kontakt bis zum Kauf begleiten. Geld verdient man erst, wenn unten ein starkes kommerzielles Produkt wartet.

{{< diagramm src="/images/posts/open-source-business/trichter.svg" schmal="/images/posts/open-source-business/trichter-schmal.svg" alt="Trichter in 4 Stufen von oben nach unten. Stufe 1, Aufmerksamkeit und Interesse: Community-Management für Entwickler. Stufe 2, Abwägen: Produktmanagement. Stufe 3, Prüfen und Kaufabsicht: Lead-Generierung und Business Development. Stufe 4, Kauf und Ausbau: Self-Serve und Sales-Serve." >}}4 Stufen, jede mit eigenem Team.{{< /diagramm >}}

### 1. Community-Management

In der ersten Stufe geht es um Aufmerksamkeit und Interesse, also um Entwickler und Community.

{{< diagramm src="/images/posts/open-source-business/stufe-1.svg" schmal="/images/posts/open-source-business/stufe-1-schmal.svg" alt="Stufe 1, Aufmerksamkeit und Interesse: Developer Evangelism, technische Fachleute empfehlen das Projekt weiter. Branding: Projektname für die Firma oder ein eigener, getrennt wie Databricks und Spark, gleich wie Xen und XenSource. Messen: Registrierungen und Downloads." >}}Stufe 1: Aufmerksamkeit und Interesse.{{< /diagramm >}}

**Developer Evangelism** füllt den Trichter. Die Community soll das Projekt als ihres sehen und technische Fachleute sollen es weiterempfehlen. Das Community-Management erklärt die Roadmap und sagt, was die Community erwarten kann.

**Branding.** Früh stellt sich die Frage, ob die Firma wie das Projekt heißen soll. Beides hat funktioniert. Getrennte Namen sorgen für weniger Verwirrung, schützen die Marke und lassen bei der Lizenz mehr Spielraum, so wie bei Databricks und Spark. Ein gemeinsamer Name nutzt den Schwung des Projekts, kann aber die Community verärgern, so wie bei Xen und XenSource.

**Messen** gehört in jede Stufe, damit man sieht, wie Interessenten weiterkommen. Am Anfang zählen Registrierungen und Downloads. XenSource hat zuerst nur Downloads gezählt und dann gemerkt, dass rund die Hälfte nie fertig wurde. Von den fertigen wurde wieder nur etwa die Hälfte genutzt. Seitdem kombinierte XenSource Downloads mit einer Registrierung.

### 2. Produktmanagement

Die zweite Stufe heißt Abwägen. Entwickler sollen das Produkt mögen, nutzen und darin einen Wert sehen. Das ist Sache des Produktmanagements, einer Schlüsselrolle in jeder Softwarefirma. In Open-Source-Firmen verbindet es Entwicklung und Vertrieb und dazu die Community mit den Roadmaps.

{{< diagramm src="/images/posts/open-source-business/stufe-2.svg" schmal="/images/posts/open-source-business/stufe-2-schmal.svg" alt="Stufe 2, Abwägen: 2 Roadmaps auf einer Folie mit klarer Regel für kostenlos und bezahlt; öffentlich sagen, wie viel in Open Source fließt; Analytics und Telemetrie mit Nutzungsdaten, die spätere Verkäufe vorhersagen." >}}Stufe 2: Abwägen.{{< /diagramm >}}

**2 Roadmaps.** Typisch sind eine offene Roadmap für die Kernfunktionen und eine geschlossene für die bezahlten. Am besten legt man beide auf eine einzige Folie. Dann sieht man, was aus einem Open-Source-Release ins kommerzielle Produkt wandert und wie beides zusammenpasst. Dazu gehört ein klarer Rahmen, was kostenlos ist und was kostet. CEOs, die aus der Projektleitung kommen, verbringen damit oft den größten Teil ihrer Zeit. Abgeben sollten sie es trotzdem nicht.

**Kommunikation.** Die Firma sollte öffentlich sagen, wie viel sie in Forschung und Entwicklung steckt und welcher Anteil davon in Open Source fließt.

**Analytics und Telemetrie.** Das Produkt muss leicht zu finden und zu installieren sein und gut dokumentiert. Vor allem braucht es eingebaute Analysen, wie Nutzer es verwenden und aktualisieren. Daran erkennt man, wo aus Product-Market-Fit ein Value-Market-Fit wird. Gesucht sind Nutzungskennzahlen, die spätere Verkäufe vorhersagen, und die zu finden ist schwer. Auf Dauer will man für jede Stufe die Conversion kennen. Wie viel Umsatz kommt unten an, wenn oben eine bestimmte Zahl an Entwicklern hineingeht? Bei den Produktpaketen hilft ausprobieren: Funktionen bündeln, wieder trennen, bis die Grenze zwischen kostenlos und bezahlt passt. Fertig wird man damit nie.

### 3. Leads und Vertriebsentwicklung

In der dritten Stufe, Prüfen und Kaufabsicht, arbeiten Outbound-Marketing und Vertriebsentwicklung.

{{< diagramm src="/images/posts/open-source-business/stufe-3.svg" schmal="/images/posts/open-source-business/stufe-3-schmal.svg" alt="Stufe 3, Prüfen und Kaufabsicht: Outbound-Marketing für bestimmte Gruppen, SDRs, die fragen, wofür Nutzer das Produkt einsetzen, und Leads filtern nach Organisation. Gemessen an Sales Qualified Leads." >}}Stufe 3: Prüfen und Kaufabsicht.{{< /diagramm >}}

**Outbound-Marketing.** Kampagnen zielen auf bestimmte Gruppen, zum Beispiel Entwicklungsleiter. Welche Gruppen sich lohnen, zeigt das, was über Developer Evangelism und eingehende Anfragen schon bekannt ist. Allgemeine Kampagnen bringen weniger.

**SDRs.** Die Sales Development Representatives arbeiten eher wie Customer Success. Sie fragen nach, was Entwickler brauchen und was Nutzer mit dem Produkt machen, auch über die Produktdaten hinaus. Verkäuferisch auftreten sollen sie nicht.

**Leads filtern.** Danach werden Leads nach der Organisation sortiert, für die ein Entwickler arbeitet. Steckt ein großes Unternehmen dahinter oder ein Hobbyprojekt? Gemessen wird an Sales Qualified Leads, die dann an den Vertrieb gehen.

### 4. Self-Serve und Sales-Serve

Die letzte Stufe ist Kauf und Ausbau. 2 Wege arbeiten hier zusammen, um mehr Umsatz pro Kunde zu erzielen.

{{< diagramm src="/images/posts/open-source-business/stufe-4.svg" schmal="/images/posts/open-source-business/stufe-4-schmal.svg" alt="Stufe 4, Kauf und Ausbau: Self-Serve von unten in einer Abteilung, Sales-Serve von oben über das ganze Unternehmen. Ziel: Neukunden gewinnen und bestehende Konten ausbauen." >}}Stufe 4: Kauf und Ausbau.{{< /diagramm >}}

Bei Self-Serve übernehmen Nutzer das Produkt selbst, in einer Abteilung oder einem Teil des Unternehmens. Bei Sales-Serve weitet der Vertrieb das Konto von oben auf das ganze Unternehmen aus. In dieser Stufe zählen Neukunden und der Ausbau bestehender Konten.

## 3 Fehlerbilder

Wenn Wachstum oben im Trichter und Unternehmensvertrieb unten nicht zusammenpassen, geht es meist auf eine von 3 Arten schief.

{{< diagramm src="/images/posts/open-source-business/fehlerbilder.svg" schmal="/images/posts/open-source-business/fehlerbilder-schmal.svg" alt="3 Fehlerbilder mit je einer Kurve für Wachstum der Nutzung und eine für Vertrieb. 1. Nutzer werden keine Einkäufer: Nutzung steigt, Vertrieb fällt am Ende ab. 2. Projekt fällt hinter den Vertrieb zurück: Vertrieb steigt steil, Nutzung bleibt flach. 3. Vertrieb kostet Ansehen bei Entwicklern: beide erreichen einen Gipfel und fallen dann." >}}Wachstum der Nutzung und Vertrieb laufen auseinander.{{< /diagramm >}}

**Nutzer werden keine Einkäufer.** Der Product-Market-Fit stimmt, aber es fehlt ein Value-Market-Fit. Viele nutzen das Projekt, niemand kauft.

**Das Projekt fällt hinter den Vertrieb zurück.** Offener und proprietärer Teil sind aus dem Gleichgewicht. Irgendwann gilt die Firma eher als proprietärer Anbieter.

**Der Vertrieb kostet das Ansehen bei Entwicklern.** Zu viele Funktionen landen im bezahlten Produkt, bis von den Open-Source-Wurzeln wenig übrig ist.

## Self-Serve, Inside Sales, Field Sales

Greifen alle 4 Stufen ineinander, sieht der Umsatz pro Kunde so aus wie bei GitHub. Auf der x-Achse ist die Zeit, auf der y-Achse der Umsatz pro Kunde.

{{< diagramm src="/images/posts/open-source-business/erfolg.svg" alt="Umsatz pro Kunde bei GitHub über die Zeit, schematisch: Self-Serve für Einzelne ist die niedrigste Kurve, Inside Sales für Abteilungen zweigt später ab, Field Sales für Unternehmen zweigt zuletzt ab und steigt am steilsten. Darunter die Frage: Welchen Wert bringen Open Source und das bezahlte Angebot den Nutzern?" >}}3 Vertriebswege, die nacheinander dazukommen.{{< /diagramm >}}

Orange ist Self-Serve, der Verkauf an einzelne Nutzer, meist ohne Kontakt zum Vertrieb. Wird das Produkt für Abteilungen und ganze Unternehmen wertvoller, kommen 2 weitere Kurven dazu. Inside Sales verkauft an Abteilungen, Field Sales an Unternehmen, beides von oben. Hat die Firma für jeden dieser Fälle das passende Angebot, wächst der Umsatz von unten und von oben zugleich.

Das Bild ist vereinfacht. Manche Firmen haben gar keinen Field Sales, nur Inside Sales und Self-Serve. Jede Firma muss das Modell an ihre Märkte anpassen und dabei im Blick behalten, welchen Wert Open Source und bezahltes Angebot den Nutzern bringen.

## Open Source 3.0

Zwischen 2016 und 2019 haben auch viele Firmen mit proprietärer Technik auf Open Source gesetzt. Airbnb hat mehr als 30 Projekte veröffentlicht, Google mehr als 2000.

Software frisst die Welt und Open Source frisst die Software. Zu Open Source gehören Red Hat, Elastic, Databricks und Cloudera, aber auch Teile von Facebook, Airbnb und Google. So gerechnet steht die Renaissance erst am Anfang und der Markt ist viel größer als bisher angenommen.

{{< diagramm src="/images/posts/open-source-business/open-source-3.svg" schmal="/images/posts/open-source-business/open-source-3-schmal.svg" alt="Kreislauf mit neuen Beispielen. Technisch: künstliche Intelligenz, offene Daten, Blockchain. Geschäftlich: werbefinanziert, Umsatz aus Daten, Krypto-Token. Darunter: Open Source wird Teil jeder Firma." >}}Der Kreislauf geht weiter, mit neuen Beispielen auf beiden Seiten.{{< /diagramm >}}

Technische Beispiele für die nächsten Jahre sind künstliche Intelligenz, offene Daten und Blockchain. Auf der Geschäftsseite kommen zu werbefinanzierten Modellen Krypto-Token und Umsatz aus Daten. In 5 oder 10 Jahren wird es auf beiden Seiten neue Ideen geben und Open Source wird Teil jeder Firma sein.

## Quellen

- [How to Build an Open Source Business](https://www.youtube.com/watch?v=c9SJAPxU5bs), a16z, YouTube
- [Why some open-source companies are considering a more closed approach](https://www.geekwire.com/2018/open-source-companies-considering-closed-approach/), GeekWire
- Steven Melendez: [AWS launches MongoDB competitor amid criticism over Amazon’s in-house products](https://www.fastcompany.com/90290754/aws-launches-mongodb-competitor-amid-criticism-over-amazons-in-house-products), Fast Company
- Daten in den Grafiken: PitchBook (Investitionen, Exits, Branchen), WhiteSource Research (Lizenzen), Apollo GraphQL (Downloads von apollo-client)
