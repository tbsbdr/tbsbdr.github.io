---
date: 2011-04-30
title: "Die Cloud fällt aus, vorsorgen muss der Kunde"
kicker: "Amazon-Ausfall"
description: "Der tagelange Ausfall von Amazons US-East-Rechenzentrum zeigt an Netflix, dass Ausfallsicherheit in der Cloud Sache der Kunden bleibt, nicht des Anbieters."
categories: [Tech, Cloud]
slug: die-cloud-faellt-aus-vorsorgen-muss-der-kunde
---

Am Vormittag des 21. April war das Frageportal Quora nicht mehr erreichbar, während bei Reddit die Suche ausfiel, der Ortsdienst Foursquare Störungen meldete und das Twitter-Werkzeug Hootsuite nur noch schleppend reagierte. Die Ursache lag in einem Rechenzentrum von Amazon in Nord-Virginia, auf dessen Cloud-Dienste sie ihren Betrieb gebaut hatten. Der „Guardian“ stellte am selben Tag eine Frage, die viele Kunden beschäftigt haben dürfte: Warum hat Amazon die Last nicht auf seine anderen Rechenzentren umgeleitet, wenn solche Systeme doch so angelegt sind, dass der Ausfall eines Standorts die anderen nicht beeinträchtigt?

Eine Antwort hat Amazon Web Services acht Tage später in einem ausführlichen Bericht gegeben. Er ist aufschlussreich, weil er zeigt, wie die Cloud die Gestalt von Ausfällen verändert, ohne sie abzuschaffen.

## Ein Konfigurationsfehler und seine Folgen

Nach Darstellung von Amazon begann der Ausfall um 0:47 Uhr pazifischer Zeit mit einer routinemäßigen Netzwerkänderung in einer einzelnen sogenannten Availability Zone der Region US East, also in einem von mehreren physisch getrennten Rechenzentrumsbereichen dieser Region. Beim Umleiten des Datenverkehrs wurde dieser versehentlich nicht auf einen gleichwertigen Router geschickt, sondern auf ein Reservenetz mit geringerer Kapazität, das der Last nicht gewachsen war. Zahlreiche Speicherknoten des Dienstes Elastic Block Store, auf dem die virtuellen Festplatten vieler Kundenserver liegen, verloren dadurch die Verbindung zu ihren Kopien. Als das Netz wieder funktionierte, versuchten sie gleichzeitig, neue Kopien anzulegen, bis der freie Speicher erschöpft war und etwa 13 Prozent der Datenträger in der betroffenen Zone feststeckten.

Den Schaden vergrößerte ein Detail der Architektur. Die Steuerungsdienste, über die Kunden Datenträger anlegen und verwalten, bedienen die gesamte Region. Als die Anfragen aus der gestörten Zone sich stauten, erschöpften sie den gemeinsamen Vorrat an Verarbeitungskapazität, sodass zeitweise auch Kunden in den übrigen Zonen Schwierigkeiten hatten, Datenträger anzulegen oder Server zu starten, die auf solchen Datenträgern beruhen. Amazon schreibt selbst, das eigene Ziel sei es, die Zonen so unabhängig zu machen, dass sie sich von vollständig getrennten Standorten nicht unterscheiden. Der Vorfall habe gezeigt, dass dafür weitere Investitionen nötig seien.

Die Aufräumarbeiten dauerten mehrere Tage. Am Ende konnten nach Amazons Angaben 0,07 Prozent der Datenträger in der betroffenen Zone nicht in einem konsistenten Zustand wiederhergestellt werden. Bei der Datenbank RDS schalteten 2,5 Prozent der Installationen, die eigens über zwei Zonen verteilt waren, wegen eines bis dahin unbekannten Fehlers nicht automatisch auf die Reserve um. Betroffene Kunden erhalten eine Gutschrift in Höhe von zehn Tagen ihrer Nutzungsgebühren, was für Dienste, die mehrere Tage gestört waren, eine bescheidene Entschädigung ist.

## Wer vorbereitet war

Dass der Ausfall nicht alle Kunden gleich traf, zeigt ein Bericht, den der Videodienst Netflix am selben Tag wie Amazon veröffentlicht hat. Netflix betreibt große Teile seines Angebots bei Amazon und lief während der Störung weiter, wenn auch mit erhöhter Fehlerquote. Das Unternehmen führt das auf Entscheidungen zurück, die es beim Umzug in die Cloud getroffen hat. Seine Dienste speichern keinen Zustand, sodass jede Instanz jede Anfrage beantworten kann. Daten, die sich nicht so behandeln lassen, liegen in mehreren Zonen gleichzeitig vor. Funktionen, die ausfallen, werden durch schlichtere Varianten ersetzt oder ausgeblendet. Vor allem hält Netflix mehr Kapazität vor, als es braucht, verteilt auf drei von vier Zonen, damit die übrigen den Ausfall einer kompletten Zone auffangen können. Netflix weist darauf hin, dass diese Reserve Geld kostet, weil sie für ein bis drei Jahre im Voraus bezahlt wird.

Eine Wunderlösung beschreibt der Bericht nicht. Netflix hat in Kauf genommen, Software neu zu schreiben, statt sie unverändert aus dem eigenen Rechenzentrum zu übernehmen. Zudem zahlt es dauerhaft für Kapazität, die im Normalbetrieb ungenutzt bleibt. Zugleich räumt das Unternehmen ein, dass es leiden würde, falls der Speicherdienst S3 Probleme bekäme, den Amazon als besonders robust auslegt. Auch das am besten vorbereitete Unternehmen bleibt also von einem Anbieter abhängig, dessen Innenleben es nicht kontrolliert.

## Die Verantwortung verschiebt sich

Ein Argument gegen die Cloud ist der Vorfall nicht, denn Server im eigenen Keller fallen ebenfalls aus, wobei nur wenige IT-Abteilungen nach einer Störung einen Bericht veröffentlichen, der so offen beschreibt, was schiefgegangen ist, wie Amazon es getan hat. Die Gründe, die im vergangenen Sommer für den Umzug in die Public Cloud sprachen, bleiben gültig: Skaleneffekte, die Möglichkeit, Kapazität nach Bedarf zu mieten, sowie Fachpersonal, das sich ein einzelnes Unternehmen nicht leisten kann.

Verändert hat sich aber die Frage, wo das Risiko liegt. Amazons Bericht macht deutlich, dass die Verantwortung für die Ausfallsicherheit zu einem erheblichen Teil beim Kunden verbleibt. Regionen sind laut Amazon vollständig voneinander getrennt, wer sie nutzen will, muss Daten aber selbst in seiner Anwendung zwischen ihnen bewegen und für jede Region eigene Schnittstellen ansprechen. Manche Kunden hatten zentrale Bestandteile wie ihre Datenbank in einer einzigen Zone betrieben, was Amazon nun mit Webinaren und neuen Werkzeugen für verteilte Architekturen beantworten will. Wer die Cloud als günstigeres Rechenzentrum behandelt hat, in das man bestehende Software nur umzieht, hat am 21. April erfahren, dass sich die Ausfallsicherheit nicht mitmieten lässt.

Eine zweite Verschiebung spricht der Bericht nicht an. Wenn Quora, Reddit und Foursquare am selben Morgen ausfallen, liegt das daran, dass sie alle denselben Anbieter in derselben Region nutzen. Das einzelne Unternehmen hat seinen Serverraum abgeschafft, die Branche insgesamt aber hat eine neue Stelle geschaffen, an der ein einziger Konfigurationsfehler eine Reihe von Diensten gleichzeitig trifft. Für jeden einzelnen Kunden ist Amazon damit zu dem geworden, was in der Systemtechnik als einzelner Fehlerpunkt bezeichnet wird. Gegen diesen Fehlerpunkt helfen weder mehrere Zonen noch mehrere Regionen. Helfen würde allenfalls ein zweiter Anbieter, dessen Einbindung den Aufwand für mehrere Regionen noch einmal übersteigt.

## Wie lange ein Dienst ausfallen darf

Wie lange ein Dienst ausfallen darf, welche Funktionen im Notfall wegfallen können und wie viel man für Reserven zu zahlen bereit ist, sind Fragen, die bisher selten auf der Liste der Produktverantwortlichen standen, obwohl sie sich weder an ein Betriebsteam noch an den Anbieter delegieren lassen. Netflix hat sie als Produktfragen behandelt, indem es für jede Funktion festgelegt hat, wie sie sich bei einem Ausfall verhält. Die meisten Unternehmen, die in den vergangenen Monaten in die Cloud gezogen sind, haben das vermutlich nicht getan.

Im vergangenen Sommer ließ sich noch argumentieren, dass Unternehmen bald begründen müssten, warum sie einen Cloud-Dienst nicht nutzen. Nach dem 21. April kommt eine zweite Begründungspflicht hinzu, nämlich was geschieht, wenn der Anbieter ausfällt, für den man sich entschieden hat.

## Quellen

- [Amazon outage hits Quora and others](https://www.theguardian.com/technology/2011/apr/21/amazon-outage-quora-foursquare-cloud-computing), Charles Arthur, The Guardian, 2011-04-21
- [Summary of the Amazon EC2 and Amazon RDS Service Disruption in the US East Region](https://aws.amazon.com/message/65648/), Amazon Web Services, 2011-04-29
- [Lessons Netflix Learned from the AWS Outage](https://web.archive.org/web/20110502065221/http://techblog.netflix.com/2011/04/lessons-netflix-learned-from-aws-outage.html), Netflix Tech Blog, 2011-04-29 (archiviert 2011-05-02)
