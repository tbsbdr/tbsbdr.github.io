---
date: 2014-06-22
title: "Erst die Teams, dann die Microservices"
kicker: "Docker 1.0"
description: "Docker 1.0 und der Microservices-Text von Lewis und Fowler zeigen anhand von Conways Gesetz, dass unabhängige Dienste unabhängige Teams voraussetzen."
categories: [Tech, Org]
slug: erst-die-teams-dann-die-microservices
---

Eine Forschungsfirma hatte acht Leute, die zwei Compiler bauen sollten, einen für COBOL und einen für ALGOL. Nach einer ersten Schätzung des Aufwands wurden fünf Leute auf COBOL angesetzt und drei auf ALGOL. Der COBOL-Compiler lief am Ende in fünf Phasen, der ALGOL-Compiler in drei. Melvin Conway hat dieses Beispiel im April 1968 in der Zeitschrift Datamation veröffentlicht, in einem Aufsatz mit dem Titel „How Do Committees Invent?“. Seine These lautet, dass Organisationen, die Systeme entwerfen, Entwürfe hervorbringen, deren Struktur die Kommunikationsstruktur der Organisation abbildet. Je größer und unbeweglicher die Organisation, desto deutlicher prägt sie sich in jedem Entwurf ab.

Fast fünfzig Jahre lang war das vor allem eine Beobachtung, die Softwarearchitekten mit einem gewissen Fatalismus zitierten. In diesem Frühjahr ist daraus ein Gestaltungsprinzip geworden. Ende März haben James Lewis und Martin Fowler einen langen Text veröffentlicht, der einen Architekturstil beschreibt, der sich in den vergangenen Jahren unter dem Namen Microservices verbreitet hat. Anfang Juni ist Docker in der Version 1.0 erschienen, ein Werkzeug, das diesen Stil für Unternehmen praktikabel macht, die nicht Amazon oder Netflix heißen.

## Teams nach Fähigkeiten statt nach Schichten

Lewis und Fowler beschreiben Microservices als Anwendungen, die aus vielen kleinen Diensten bestehen, von denen sich jeder unabhängig ausliefern lässt. Den Schnitt zwischen den Diensten begründen sie weniger technisch als organisatorisch. In vielen Unternehmen werde eine große Anwendung entlang technischer Schichten aufgeteilt, mit eigenen Teams für Oberfläche, Serverlogik und Datenbank. Dann werde selbst eine kleine Änderung zu einem Projekt über Teamgrenzen hinweg, das Zeit und eine Budgetfreigabe braucht. Kluge Teams wichen dem aus, indem sie die Logik dort einbauen, wo sie Zugriff haben, mit dem Ergebnis, dass sie überall verstreut ist. Lewis und Fowler nennen das ausdrücklich Conways Gesetz in Aktion.

Ihre Alternative ist ein Schnitt entlang fachlicher Fähigkeiten. Ein Dienst umfasst alles, was zu einem Geschäftsbereich gehört, von der Oberfläche über die Datenhaltung bis zu den Schnittstellen nach außen. Entsprechend sind die Teams funktionsübergreifend zusammengesetzt, mit Fähigkeiten in Nutzererfahrung, Datenbanken und Projektsteuerung. Als obere Grenze für die Teamgröße nennen die Autoren Amazons Idee des Zwei-Pizza-Teams, das von zwei Pizzen satt wird und damit höchstens etwa ein Dutzend Menschen umfasst.

Der Abschnitt, der für Organisationen am folgenreichsten sein dürfte, trägt die Überschrift „Products not Projects“. Die meisten Entwicklungsvorhaben folgten einem Projektmodell, schreiben Lewis und Fowler: Software wird gebaut, gilt dann als fertig, wird an eine Wartungsorganisation übergeben und das Projektteam aufgelöst. Teams, die mit Microservices arbeiten, besitzen ihr Produkt dagegen über seine gesamte Lebensdauer. Als Vorbild dient Amazons Grundsatz „you build, you run it“, nach dem ein Entwicklungsteam die volle Verantwortung für seine Software im Betrieb trägt. Wer nachts geweckt wird, wenn sein Dienst ausfällt, hat nach der trockenen Bemerkung der Autoren einen starken Anreiz, auf Qualität zu achten.

## Der Container als gemeinsame Sprache

An dieser Stelle setzt Docker an. Mit dem Werkzeug lassen sich Anwendungen samt aller Abhängigkeiten in Linux-Container packen, die auf dem Laptop eines Entwicklers genauso laufen wie auf einem Server im Rechenzentrum oder in der Cloud. Die Zahlen, die das Unternehmen zur Version 1.0 veröffentlicht hat, zeigen, wie schnell sich die Technik verbreitet hat: 15 Monate nach der ersten Version, 8.741 Änderungen von über 460 Beitragenden, 2,75 Millionen Downloads, über 14.000 Anwendungen, die bereits in Containern verpackt sind. Viele Nutzer haben die Warnung, Docker nicht in Produktion einzusetzen, nach den Worten des Unternehmens fröhlich ignoriert. Mit der Version 1.0 verspricht Docker nun stabile Schnittstellen, Dokumentation und Support für den Unternehmenseinsatz. Amazon, Google und Red Hat unterstützen die Technik, Red Hat hat zwei Tage später die siebte Version seines Enterprise Linux mit Container-Unterstützung vorgestellt.

Was ein Container für die Organisation bedeutet, zeigt sich an der Übergabe zwischen Entwicklung und Betrieb. In vielen Unternehmen schreibt die Entwicklung eine Installationsanleitung, der Betrieb richtet nach dieser Anleitung Server ein und beide streiten anschließend darüber, warum die Software in Produktion anders läuft als im Test. Ein Container verschiebt diese Grenze. Das Team liefert ein fertiges Paket, das alles enthält, was die Anwendung braucht, während der Betrieb eine Plattform bereitstellt, auf der solche Pakete laufen. Spotify beschreibt diese Arbeitsteilung für sein eigenes Betriebsteam, das keine Releases für die Entwicklungsteams macht, sondern ihnen die Straße in die Produktion baut. Mit Docker wird diese Straße zu etwas, das sich standardisieren lässt.

## Conway andersherum lesen

Daraus entsteht eine Möglichkeit, die über Werkzeuge hinausgeht. Wenn die Architektur eines Systems der Kommunikationsstruktur einer Organisation folgt, lässt sich das Verhältnis umkehren. Ein Unternehmen, das unabhängige Teams will, die ohne Abstimmungsrunden ausliefern können, braucht eine Software, deren Teile sich unabhängig ausliefern lassen. Ein Unternehmen, das seine Software in solche Teile zerlegen will, braucht Teams, die entlang dieser Teile geschnitten sind. Conway hat diese Folgerung bereits 1968 gezogen. Ein Entwurfsvorhaben solle nach dem Bedarf an Kommunikation organisiert werden, schrieb er, weshalb die Flexibilität einer Organisation für gute Entwürfe wichtig sei.

Für viele mittelständische IT-Abteilungen ist das eine Einladung, zwei Debatten zusammenzuführen, die bisher getrennt geführt werden. Die eine dreht sich um agile Teams und die Frage, warum sie trotz Scrum auf andere Abteilungen warten müssen. Die andere dreht sich um die Ablösung großer, über Jahre gewachsener Anwendungen, bei denen jede Änderung einen Release-Termin und eine Abnahme durch mehrere Abteilungen erfordert. Beide Debatten haben dieselbe Ursache, eine Software, deren Schnitt nicht zu den Teams passt, die an ihr arbeiten. Wer eine Teamstruktur entwirft, trifft deshalb eine Architekturentscheidung, ob er es weiß oder nicht.

Lewis und Fowler bleiben dabei vorsichtig. Sie schreiben, sie seien nicht sicher, dass Microservices die Zukunft der Softwarearchitektur sind, weil sich die Folgen von Architekturentscheidungen oft erst nach Jahren zeigen. Verteilte Systeme sind schwerer zu testen und zu betreiben als ein einzelnes Programm. Wer die Grenzen zwischen den Diensten falsch zieht, verteilt seine Probleme nur auf mehr Server. Diese Vorsicht ist berechtigt. Sie ändert aber nichts daran, dass zum ersten Mal eine Kombination aus Architekturstil und frei verfügbarem Werkzeug existiert, mit der sich die Trennung zwischen Entwicklung und Betrieb auch außerhalb der großen Internetkonzerne überwinden lässt. Wer bisher Teams umorganisiert hat, ohne die Software anzufassen, oder Software modernisiert hat, ohne die Teams anzufassen, hat jetzt einen guten Grund, beides gemeinsam anzugehen.

## Quellen

- [How Do Committees Invent?](http://www.melconway.com/Home/Committees_Paper.html), Melvin E. Conway, Datamation, April 1968
- [Microservices](https://web.archive.org/web/20140404052201/http://martinfowler.com/articles/microservices.html), James Lewis und Martin Fowler, martinfowler.com, 2014-03-25
- [It’s Here: Docker 1.0](https://web.archive.org/web/20140611234638/http://blog.docker.com/2014/06/its-here-docker-1-0/), Docker Blog, 2014-06-09
- [Virtualisierung: Docker 1.0 für den Unternehmenseinsatz](https://www.heise.de/news/Virtualisierung-Docker-1-0-fuer-den-Unternehmenseinsatz-2218144.html), heise online, 2014-06-10
- [XFS und Container: Red Hat Enterprise Linux 7 vorgestellt](https://www.heise.de/news/XFS-und-Container-Red-Hat-Enterprise-Linux-7-vorgestellt-2219004.html), heise online, 2014-06-11
- [Scaling Agile @ Spotify with Tribes, Squads, Chapters & Guilds](https://blog.crisp.se/wp-content/uploads/2012/11/SpotifyScaling.pdf) (PDF), Henrik Kniberg und Anders Ivarsson, Oktober 2012
