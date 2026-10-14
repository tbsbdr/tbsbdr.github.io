---
date: 2010-06-05
title: "Eine Website für alle Bildschirme"
kicker: "Responsive Webdesign"
description: "Ethan Marcottes Technik aus flexiblem Raster, skalierenden Bildern und Media Queries macht separate Mobilseiten überflüssig, kurz vor dem iPad-Start hier."
categories: [Mobile, PM]
slug: eine-website-fuer-alle-bildschirme
---

Braucht ein Unternehmen, das vor kurzem neben seiner Website eine eigene Version für das iPhone eingeführt hat, nun auch eine dritte Version für das Tablet? Eingeplant hatte diese Frage kaum jemand, gestellt wird sie, seit das iPad am 28. Mai auch in Deutschland und der Schweiz in den Handel gekommen ist, zu Preisen ab 499 Euro für das kleinste Modell. Drei Tage später meldete Apple, dass seit dem Marktstart in den USA Anfang April zwei Millionen Geräte verkauft worden seien.

Drei Tage vor dem deutschen Verkaufsstart hat der amerikanische Webdesigner Ethan Marcotte in der Fachzeitschrift A List Apart eine Antwort vorgeschlagen, die über das iPad hinausreicht. Sein Artikel „Responsive Web Design“ beginnt mit einer Beobachtung aus seinen Projekten. Immer mehr Auftraggeber verlangten „an iPhone website“, eine eigene Seite für das iPhone, die häufig auf einer separaten Subdomain liegt. Marcotte fragt, was danach kommen soll: „An iPad website? An N90 website?“ Für jedes neue Gerät eine eigene Ausgabe zu bauen, hält er auf Dauer für ein Nullsummenspiel.

## Eine Seite, die sich anpasst

Sein Gegenvorschlag kombiniert drei Techniken, die einzeln bekannt sind. Ein flexibles Raster, dessen Spalten in Prozent statt in Pixeln definiert werden, sorgt dafür, dass sich das Layout der Breite des Fensters anpasst. Bilder, die sich innerhalb dieses Rasters mitskalieren, verhindern, dass sie auf kleinen Bildschirmen über den Rand ragen. Media Queries, ein Bestandteil von CSS3, erlauben es schließlich, je nach Breite des Bildschirms andere Regeln anzuwenden, sodass eine dreispaltige Seite auf einem Telefon einspaltig dargestellt wird und auf einem großen Monitor die Bilder in einer Reihe nebeneinander stehen. Marcotte zeigt das an einer Beispielseite, die man im Browser ausprobieren kann, indem man das Fenster schmaler zieht.

Technisch ist das kein Experiment. Safari ab Version 3, Chrome, Firefox ab Version 3.5 und Opera unterstützen Media Queries, ebenso die mobilen Browser auf Basis von WebKit, die auf iPhone, iPad und Android-Geräten laufen. Der Internet Explorer kann es bisher nicht, Microsoft hat die Unterstützung aber für Version 9 angekündigt. Für ältere Browser gibt es JavaScript-Bibliotheken, die die Lücke teilweise schließen.

Marcotte entlehnt den Begriff aus der Architektur, wo unter dem Namen „responsive architecture“ Räume erprobt werden, die auf die Menschen reagieren, die sich in ihnen bewegen. Übertragen auf das Web heißt das: „Rather than tailoring disconnected designs to each of an ever-increasing number of web devices, we can treat them as facets of the same experience.“ Statt getrennter Angebote für getrennte Geräte gibt es ein Angebot, das sich dem jeweiligen Bildschirm anpasst.

## Die m.-Seite als organisatorische Abkürzung

Dass separate Mobilseiten so oft verlangt werden, hat vor allem organisatorische Gründe. Man kann sie als eigenes Projekt beauftragen, mit eigenem Budget und eigener Agentur, ohne die bestehende Website anzufassen, deren Relaunch vielleicht erst zwei Jahre zurückliegt. Marcotte beschreibt diese Bequemlichkeit selbst: Explizite Anforderungen wie „eine iPhone-Website“ erlaubten es Designern, Probleme in getrennte Fächer zu sortieren. Der Preis dafür wird später fällig, weil zwei oder drei Ausgaben derselben Inhalte gepflegt, getestet und bei jeder Änderung angepasst werden müssen, während Nutzer, die einen Link vom Telefon aus teilen, Empfängern am Rechner eine abgespeckte Seite schicken.

Marcotte selbst argumentiert in diesem Punkt vorsichtig. Er räumt ein, dass es einen geschäftlichen Grund für getrennte Seiten geben kann, etwa wenn Nutzer mobil andere Ziele verfolgen als am Schreibtisch. Eine solche Trennung müsse aber nicht der Normalfall sein. Diese Einschränkung ist berechtigt, sie ändert jedoch wenig an der Richtung, denn die meisten Unternehmenswebsites, Produktkataloge und Nachrichtenangebote bieten mobilen Nutzern keine anderen Inhalte, sondern dieselben in schlechterer Form.

## Vom kleinen Bildschirm aus planen

Die größere Veränderung betrifft die Reihenfolge, in der eine Website entsteht. Marcotte erwähnt eine Prognose, nach der der Zugriff über mobile Geräte den über Desktop-Rechner innerhalb von drei bis fünf Jahren überholen wird. Selbst wenn sie sich als zu optimistisch erweist, fällt es schwer, weiterhin Seiten zu entwerfen, die für den Bildschirm am Schreibtisch gedacht sind und für alle anderen nachträglich verkleinert werden.

Der Designer Luke Wroblewski hat im November 2009 unter der Überschrift „Mobile First“ begründet, warum es sinnvoll ist, mit der mobilen Version zu beginnen. Auf einem Bildschirm von 320 mal 480 Pixeln sei kein Platz für Überflüssiges, weshalb ein Team gezwungen werde, sich auf die wichtigsten Inhalte und Aufgaben zu konzentrieren. Was in der mobilen Ansicht keinen Platz findet, wird sich auch auf dem großen Bildschirm die Frage gefallen lassen müssen, ob es dort gebraucht wird.

Zusammen ergeben Marcottes Technik und Wroblewskis Reihenfolge ein Verfahren, das die übliche Planung von Websites umkehrt. Statt mit einem Layout für den Desktop zu beginnen, in das jede Abteilung ihre Inhalte einbringt, um am Ende eine mobile Ausgabe davon abzuleiten, beginnt die Konzeption mit der schmalen Spalte. Dort muss entschieden werden, was zuerst kommt, was nachrangig ist und was entfallen kann, wobei diese Entscheidungen anschließend für alle Bildschirme gelten. Für viele Organisationen ist das unbequemer als der Bau einer weiteren m.-Seite, weil sich Priorisierung nicht mehr an eine Agentur delegieren lässt, sondern intern ausgehandelt werden muss.

Ungelöst ist dabei manches. Ein flexibles Bild wird auf dem Telefon kleiner angezeigt, aber nicht kleiner geladen, sodass mobile Nutzer über langsame Verbindungen Dateien herunterladen, die für große Monitore gedacht sind. Gestaltung, Entwicklung und Test werden aufwendiger, weil es nicht mehr ein festes Layout gibt, sondern viele Zustände dazwischen. Das sind Kosten, die in Angeboten auftauchen werden und gegen die Kosten getrennter Mobilseiten abgewogen werden müssen, die in der Regel erst im Betrieb sichtbar werden.

An der Grundrichtung ändern diese Einwände wenig. Mit dem iPad gibt es eine weitere Geräteklasse zwischen Telefon und Rechner, der vermutlich weitere folgen werden. Wer jetzt einen Relaunch plant und dabei von einem Bildschirm am Schreibtisch ausgeht, für den eine mobile Variante später ergänzt wird, plant für eine Nutzung, die bereits im Verschwinden begriffen ist. Marcottes Artikel zeigt einen Weg aus der Logik der Zusatzkanäle: eine Website, die auf jedem Gerät funktioniert, weil sie keines bevorzugt.

## Quellen

- [Responsive Web Design](https://alistapart.com/article/responsive-web-design/), A List Apart, 2010-05-25
- [Mobile First](https://www.lukew.com/ff/933/mobile-first), LukeW Ideation + Design, 2009-11-03
- [iPad in neun weiteren Ländern ab 28. Mai verfügbar](https://www.apple.com/de/newsroom/2010/05/07iPad-Available-in-Nine-More-Countries-on-May-28/), Apple Newsroom, 2010-05-07
- [Apple Sells Two Million iPads in Less Than 60 Days](https://www.apple.com/newsroom/2010/05/31Apple-Sells-Two-Million-iPads-in-Less-Than-60-Days/), Apple Newsroom, 2010-05-31
