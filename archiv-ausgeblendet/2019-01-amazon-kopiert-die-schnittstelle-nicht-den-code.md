---
date: 2019-01-27
title: "Amazon kopiert die Schnittstelle, nicht den Code"
kicker: "Amazons DocumentDB"
description: "Amazons DocumentDB kopiert MongoDBs Schnittstelle, nicht ihren Code, und zeigt: Offene Lizenzen schützen nur den Code, nicht die Abhängigkeit vom Betrieb."
themen: [Tech, Souveränität]
slug: amazon-kopiert-die-schnittstelle-nicht-den-code
---

Am 9. Januar hat Amazon Web Services eine Datenbank vorgestellt, deren wichtigste Eigenschaft in einem Zusatz steht, den Amazon in Klammern setzt. Amazon DocumentDB sei „with MongoDB compatibility“ gebaut, heißt es in der Ankündigung, also so, dass bestehende Anwendungen und Werkzeuge für MongoDB damit funktionieren sollen. Code von MongoDB enthält der Dienst nach allem, was bekannt ist, nicht. Er bildet die Programmierschnittstelle der Version 3.6 nach, während MongoDB Inc. bereits Version 4.0 ausliefert. Der Rest der Ankündigung handelt fast ausschließlich vom Betrieb, von einer eigens entwickelten Speicherschicht auf SSDs, von sechsfacher Replikation über drei Verfügbarkeitszonen und von einem System, das Fehler selbst erkennt und behebt.

Für MongoDB Inc. kommt diese Nachricht drei Monate nach einem Schritt, der genau diesen Fall verhindern sollte. Im Oktober hat das Unternehmen die Lizenz seines Community Servers von der AGPL auf eine selbst verfasste Server Side Public License umgestellt, nach der jede Organisation, die MongoDB als Dienst anbietet, die gesamte Software offenlegen muss, mit der sie diesen Dienst betreibt. Vorstandschef Dev Ittycheria hat den Schritt damals mit rund 300 Millionen Dollar begründet, die das Unternehmen in zehn Jahren in Forschung und Entwicklung gesteckt habe. Amazon umgeht die neue Lizenz, indem es den lizenzierten Code nicht verwendet.

## Was Amazon verkauft

Ben Thompson hat den Fall am 14. Januar auf Stratechery mit einem Vergleich eingeordnet, der zunächst abwegig wirkt. Die Musikindustrie habe 1999 in den USA einen Rekordumsatz erzielt, aber nicht mit Musik, sondern mit Plastikscheiben, deren Inhalt sich beliebig kopieren ließ, sobald es einen bequemeren Weg gab, an ihn zu gelangen. Software verhält sich nach Thompson ähnlich, weil sie sich ohne Kosten vervielfältigen lässt und für sich genommen nichts wert ist. Geld verdienen lasse sich mit ihr über Hardware, über Lizenzen oder über den Betrieb als Dienst. Amazon verkaufe deshalb nicht MongoDB, sondern „performance, scalability, and availability“, also genau das, was Unternehmen ungern selbst organisieren, weil es mit dem, wodurch sie sich von ihren Wettbewerbern unterscheiden, wenig zu tun hat.

Thompson hält die Debatte darüber, ob Amazon sich fair verhält, für eine Ablenkung, denn die Welt werde von ökonomischen Realitäten regiert und nicht von subjektiven Urteilen über Fairness. Das Geschäftsmodell der Open-Source-Firmen habe auf der Reibung beruht, die der Betrieb im eigenen Rechenzentrum erzeugt. Diese Reibung verschwinde, sobald die Cloud dominiert. Dass eine permissive Lizenz keinen Ausweg bietet, zeigt Redis Labs. Amazon bietet dessen Datenbank auf aktuellem Stand an, ohne dass Redis Labs daran verdient, weshalb das Unternehmen seine Zusatzmodule unter eine „Commons Clause“ gestellt hat, die Diensteanbieter zur Zahlung verpflichtet.

## Kern und Schale

So überzeugend Thompsons Diagnose für die Hersteller ist, so wenig sagt sie über die Lage der Kunden, die solche Dienste kaufen. Hier hilft eine Unterscheidung, die Gerhard Wohland und Matthias Wiemeyer in ihren „Denkwerkzeugen der Höchstleister“ beschreiben. Schale ist danach alles, was ein Unternehmen über einen Markt kaufen kann, auf dem viele anbieten und viele nachfragen, Kern ist der Rest. „Was Schale und was Kern ist, entscheidet also der Markt, nicht das Unternehmen“ (S. 63). Wer Schale kauft, nutzt die Intelligenz des Zuliefermarktes. Wer dagegen Kern kauft, für den es keinen Markt gibt, gerät an eine asymmetrische Schnittstelle: „Meist wird der Käufer zur gemolkenen Kuh“ (S. 63).

Den Betrieb einer Datenbank würden die meisten Unternehmen als Schale einordnen, wie es Thompson ausdrücklich tut. Ob er es ist, hängt nach Wohland allerdings nicht von der Tätigkeit ab, sondern davon, ob es für sie einen Markt gibt. Solange MongoDB unter einer offenen Lizenz von mehreren Anbietern und notfalls im eigenen Haus betrieben werden kann, ist der Betrieb austauschbar. Ein Dienst, der eine ältere Schnittstelle nachbildet, mit den übrigen Diensten desselben Anbieters verwoben ist und nur bei diesem Anbieter läuft, bildet keinen Markt, auch wenn er sich an der Oberfläche so verhält wie die offene Software, deren Namen er in Klammern trägt.

Die Lizenzdebatte verfehlt diesen Punkt von beiden Seiten. Eine Open-Source-Lizenz sichert die Freiheit des Codes, nicht die Freiheit des Betriebs. Sie nützt nur denen, die den Code selbst betreiben können oder mehrere Anbieter haben, die es für sie tun. Die Server Side Public License schützt MongoDB Inc. vor Wettbewerbern, die mit dem eigenen Code einen Dienst anbieten, macht die Kunden aber nicht unabhängiger, zumal nach Thompsons Beobachtung auch der eigene Clouddienst von MongoDB auf den Rechenzentren der drei großen Anbieter läuft. Ob ein Unternehmen über seine Datenbank verfügt, entscheidet sich deshalb nicht im Lizenztext, sondern an der Frage, ob es den Betrieb im Notfall selbst übernehmen oder zu einem anderen Anbieter verlagern könnte.

## Eine Produktentscheidung, die als Technikdetail auftritt

In Produktteams fällt diese Entscheidung selten bewusst. Ein verwalteter Datenbankdienst spart Betriebsaufwand, weil die Entwickler sofort beginnen können. In der Architekturbeschreibung steht am Ende ein Produktname, wo vorher eine Technologie stand. Niemand hat dabei beschlossen, sich an einen Anbieter zu binden. Die Bindung entsteht aus vielen kleinen Schritten, aus einer Abfrage, die eine Erweiterung des Anbieters nutzt, aus einer Sicherung, die nur in dessen Speicher funktioniert, aus einer Überwachung, die an dessen Werkzeuge angeschlossen ist. Nach zwei Jahren ist der Wechsel ein Projekt, das kein Budget bekommt, weil es keine neue Funktion liefert.

Seit dem Safe-Harbor-Urteil wird über die Abhängigkeit von amerikanischen Clouds im deutschsprachigen Raum vor allem als Rechtsfrage gesprochen. DocumentDB zeigt die ökonomische Seite derselben Abhängigkeit. Ein Unternehmen, das sein Produkt auf Diensten aufbaut, die nur ein Anbieter betreibt, überlässt diesem Anbieter Preise, Versionsstände und Zeitpläne. Wer das bewusst tut, weil der Vorteil groß genug ist, trifft eine vertretbare Entscheidung. Wer es tut, ohne zu wissen, was ein Wechsel kosten würde, hat seinen Kern eingekauft und hält ihn für Schale.

Daraus ergibt sich keine Rückkehr ins eigene Rechenzentrum, wohl aber eine Prüfung, die in jede Produktstrategie gehört. Welche Bestandteile ließen sich zu einem anderen Betreiber bringen, ohne die Anwendung umzuschreiben? Welche Schnittstellen entsprechen offenen Standards und welche nur deren Nachbildung? Wie lange würde ein Umzug dauern, wenn der Anbieter seine Preise verdoppelt oder eine Version nicht mehr pflegt? Eine Ausstiegsoption ist eine Produkteigenschaft, die niemand bestellt, bis sie fehlt.

Thompson beendet seinen Text mit einer Warnung an die Cloudanbieter selbst. Auch sie profitierten von den Firmen, die offene Software entwickeln. Wer nur den ökonomischen Realitäten folge, könne am Ende alle schlechter stellen. Fehlt den Herstellern das Geld, wird weniger entwickelt. Den Stand der Technik bestimmt dann derjenige, der die Schnittstelle nachbaut und betreibt. Offene Software bleibt deshalb so lange wertvoll, wie es mehr als einen gibt, der sie betreiben kann.

## Quellen

- [New – Amazon DocumentDB (with MongoDB Compatibility): Fast, Scalable, and Highly Available](https://aws.amazon.com/blogs/aws/new-amazon-documentdb-with-mongodb-compatibility-fast-scalable-and-highly-available/), AWS News Blog, 2019-01-09
- [AWS, MongoDB, and the Economic Realities of Open Source](https://stratechery.com/2019/aws-mongodb-and-the-economic-realities-of-open-source/), Ben Thompson, Stratechery, 2019-01-14
- [MongoDB Issues New Server Side Public License For MongoDB Community Server](https://www.mongodb.com/press/mongodb-issues-new-server-side-public-license-for-mongodb-community-server), MongoDB, 2018-10-16
- [Denkwerkzeuge der Höchstleister](https://www.kulturkaufhaus.de/de/detail/ISBN-9783934900110/Wohland-Gerhard/Denkwerkzeuge-der-H%C3%B6chstleister) (Verlagsangaben zur 3. Auflage; Seitenzahlen im Text nach dieser Auflage), Gerhard Wohland und Matthias Wiemeyer, UniBuch Verlag, 2012-10-20
