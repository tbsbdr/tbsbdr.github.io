---
date: 2018-10-28
title: "Notwehr gegen die Cloud-Riesen"
kicker: "Lizenzwechsel bei MongoDB"
description: "MongoDBs neue Lizenz und ähnliche Schritte von Redis zeigen, wie sich Open-Source-Firmen gegen Cloud-Anbieter wehren, die ihren Code weiterverkaufen."
categories: [Markt, Souveränität, Open Source]
slug: notwehr-gegen-die-cloud-riesen
---

Zwölf Tage liegen zwischen zwei Nachrichten, die auf den ersten Blick nicht zueinander passen. Am 16. Oktober hat MongoDB angekündigt, alle neuen Versionen seines Community Servers einschließlich der Fehlerkorrekturen für ältere Versionen nur noch unter einer selbst geschriebenen Lizenz zu veröffentlichen, der Server Side Public License. Am 28. Oktober teilte IBM mit, Red Hat für rund 34 Milliarden Dollar zu übernehmen, 190 Dollar je Aktie bei einem Schlusskurs von zuletzt etwa 116 Dollar. Die eine Firma schränkt ihre Lizenz ein, weil sie mit offener Software zu wenig verdient, während die andere für offene Software einen Preis erzielt, den in der Technologiebranche bisher nur wenige Übernahmen erreicht haben. Der Widerspruch löst sich auf, wenn man fragt, wer in beiden Fällen am Betrieb der Software verdient.

## Was die AGPL nicht verhindert hat

MongoDB stand bisher unter der GNU AGPLv3, einer Lizenz, die eine Lücke der klassischen GPL schließen sollte. Wer die Datenbank verändert und als öffentlich zugänglichen Dienst betreibt, musste nach dieser Lizenz seinen eigenen Code offenlegen oder bei MongoDB eine kommerzielle Lizenz erwerben. Die Popularität der Datenbank habe allerdings einige Organisationen dazu gebracht, die Grenzen dieser Regel auszutesten, heißt es in der Pressemitteilung. Heise nennt unter Berufung auf The Register Alibaba, Tencent und Yandex als Anbieter, die MongoDB als gehosteten Dienst verkaufen. Eliot Horowitz, Technikchef und Mitgründer von MongoDB, beschreibt das Muster mit einer Klage, die über seine Firma hinausreicht. Sobald ein Open-Source-Projekt interessant werde, sei es für Cloud-Anbieter, die die Software nicht entwickelt haben, leicht, „den gesamten Wert zu erfassen, aber nichts zurück in die Community zu bringen“.

Die neue Lizenz verschärft die Bedingung an einer einzigen Stelle. Wer die Funktionen des Programms Dritten als Dienst zugänglich macht, muss nach Abschnitt 13 der SSPL den Quellcode des gesamten Dienstes veröffentlichen, also auch der Software, mit der er den Betrieb organisiert. Nutzen, prüfen, verändern und weitergeben dürfen alle anderen MongoDB wie bisher. Die Firma hat die Lizenz bei der Open Source Initiative zur Prüfung eingereicht.

## Wenn der Betrieb zur Ware wird

Warum ein Unternehmen zu diesem Mittel greift, erklärt sich aus der Ökonomie offener Software. Wer eine Datenbank als Open Source veröffentlicht, verschenkt den Code in der Erwartung, an dem zu verdienen, was um ihn herum nötig ist: Betrieb, Wartung, Gewährleistung und Lizenzen für Kunden, die den Code nicht offenlegen wollen. Gerhard Wohland und Matthias Wiemeyer haben in ihren „Denkwerkzeugen der Höchstleister“ eine Unterscheidung formuliert, die diesen Mechanismus von der anderen Seite beschreibt: „Schalenkompetenz ist alles, was über eine Marktschnittstelle zugekauft werden kann. Alles andere ist Kernkompetenz.“ (S. 118) Sobald ein Cloud-Anbieter eine Datenbank als Dienst in seinen Katalog aufnimmt, wird ihr Betrieb für jeden seiner Kunden zur Schalenkompetenz, buchbar mit wenigen Klicks neben Rechenleistung und Speicher. Für die Firma, die die Datenbank entwickelt, war genau dieser Betrieb die Kompetenz, mit der sie Geld verdienen wollte. Sie wird zum Zulieferer eines Marktes, den ein anderer betreibt, ohne dass dieser andere sie dafür bezahlt.

MongoDB ist mit dieser Erfahrung nicht allein. Im August hat Redis Labs einzelne Module seiner Datenbank unter die sogenannte Commons Clause gestellt, die den Verkauf der Software untersagt. Salvatore Sanfilippo, der Entwickler von Redis, hat daraufhin klargestellt, dass der Kern von Redis unter der BSD-Lizenz bleibt, für eigene Module aber künftig die AGPL wählen will, weil man in einem „Cloud-poly“ lebe, in dem es Lizenzen brauche, die andere SaaS-Firmen zwingen, ihre Verbesserungen zurückzugeben. Dass ausgerechnet Entwickler, die offene Software aus Überzeugung schreiben, nach strengeren Lizenzen greifen, sagt mehr über die Lage als jede Marktanalyse.

## Freiheit unter Bedingungen

Gegen den Lizenzwechsel wird eingewandt, die SSPL sei keine Open-Source-Lizenz, solange die Open Source Initiative sie nicht anerkannt hat. Eine Firma, die Freiheit nur gewährt, solange sie das eigene Geschäft nicht stört, werde ihre Gemeinschaft verlieren. Der Einwand verdient eine Antwort, weil er die Prinzipien ernst nimmt, auf denen offene Software beruht. Er übersieht allerdings, dass die bisherigen Lizenzen für eine Welt geschrieben wurden, in der Software als Kopie weitergegeben wurde. Die GPL knüpft ihre Pflichten an die Verbreitung, während ein Cloud-Dienst nichts verbreitet, sondern nur Zugang verkauft. Wer die Regeln eines Gemeinguts an diese Verschiebung anpasst, verrät es nicht. Er reagiert darauf, dass die Bedingungen, unter denen die alten Regeln funktioniert haben, entfallen sind.

Vor vier Jahren hat die Heartbleed-Lücke in OpenSSL gezeigt, was geschieht, wenn eine Software, auf die ein großer Teil des Netzes angewiesen ist, von fast niemandem bezahlt wird. Die Cloud verschärft dieses Problem, weil die Anbieter, die am meisten an offener Software verdienen, nicht mehr nur Nutzer sind, die sich nicht beteiligen, sondern Wettbewerber derer, die die Software schreiben.

## Wer die Orte kauft

Die Übernahme von Red Hat zeigt die andere Seite derselben Entwicklung. Red Hat soll Teil der Hybrid-Cloud-Sparte von IBM werden, wobei Ginny Rometty keinen Zweifel daran gelassen hat, worum es geht: „Diese Übernahme wird den Cloud-Markt völlig verändern.“ IBM zahlt nicht für Code, den jeder herunterladen kann, sondern für die Position, die Red Hat mit diesem Code bei Unternehmenskunden aufgebaut hat. Microsoft hatte im Juni angekündigt, GitHub für 7,5 Milliarden Dollar in Aktien zu kaufen, die Plattform, auf der nach eigenen Angaben mehr als 28 Millionen Entwickler arbeiten. Die großen Anbieter erwerben damit die Orte, an denen offene Software entsteht und an Unternehmen verkauft wird, während kleinere Open-Source-Firmen ihr Geschäft nur noch über die Lizenz verteidigen können.

Für Unternehmen, die eigene Produkte auf offenen Komponenten aufbauen, verändert das die Frage, die sie an ihre Abhängigkeiten stellen. Bisher wurde vor allem geprüft, ob eine Lizenz die eigene Nutzung erlaubt. Mindestens ebenso wichtig ist künftig, ob die Entwickler einer Komponente von ihr leben können. Ein Lizenzwechsel wie der von MongoDB erscheint in dieser Perspektive weniger als Risiko denn als Zeichen, dass ein Lieferant überleben will. Gefährlicher ist eine Datenbank, deren Hersteller keinen Weg mehr findet, Geld zu verdienen, weil andere den Betrieb verkaufen. Wer will, dass offene Software weiter entsteht, wird akzeptieren müssen, dass ihre Hersteller sich gegen diejenigen wehren, die nur ernten.

## Quellen

- [MongoDB wechselt die Lizenz](https://www.heise.de/news/MongoDB-wechselt-die-Lizenz-4192568.html), Alexander Neumann, heise online, 2018-10-16
- [MongoDB Issues New Server Side Public License For MongoDB Community Server](https://www.mongodb.com/company/newsroom/press-releases/mongodb-issues-new-server-side-public-license-for-mongodb-community-server), MongoDB, 2018-10-16
- [Mega-Deal: IBM übernimmt Red Hat](https://www.heise.de/news/Mega-Deal-IBM-uebernimmt-Red-Hat-4205582.html), Volker Briegleb, heise online, 2018-10-28
- [Microsoft to acquire GitHub for $7.5 billion](https://news.microsoft.com/2018/06/04/microsoft-to-acquire-github-for-7-5-billion/), Microsoft News Center, 2018-06-04
- [Redis will remain BSD licensed](https://antirez.com/news/120), Salvatore Sanfilippo, antirez.com, 2018-08-22
- [Denkwerkzeuge der Höchstleister](https://www.kulturkaufhaus.de/de/detail/ISBN-9783934900110/Wohland-Gerhard/Denkwerkzeuge-der-H%C3%B6chstleister) (Verlagsangaben zur 3. Auflage; Seitenzahlen im Text nach dieser Auflage), Gerhard Wohland und Matthias Wiemeyer, UniBuch Verlag, 2012-10-20
