---
date: 2024-08-03
title: "Ein Update für alle auf einmal"
kicker: "CrowdStrike-Ausfall"
description: "CrowdStrikes eigener Bericht zum Windows-Ausfall im Juli zeigt: Ursache war ein fehlender gestaffelter Rollout, kein Souveränitätsproblem."
categories: [Tech, Souveränität]
slug: ein-update-fuer-alle-auf-einmal
---

Um 04:09 Uhr Weltzeit verschickte CrowdStrike am 19. Juli eine Konfigurationsdatei an die Windows-Rechner seiner Kunden, um 05:27 Uhr zog das Unternehmen sie zurück. Die 78 Minuten dazwischen reichten aus, um nach Schätzung von Microsoft rund 8,5 Millionen Windows-Geräte in eine Schleife aus Absturz und Neustart zu schicken. Das sind weniger als ein Prozent aller Windows-Rechner, wie Microsoft am Tag danach betonte. Es waren allerdings die falschen Rechner, weil CrowdStrike vor allem bei Unternehmen im Einsatz ist, die kritische Dienste betreiben, weshalb die Folgen weit über die Zahl der Geräte hinausreichten.

Seitdem konkurrieren zwei Deutungen. Die erste handelt von Monokultur: Wenn ein großer Teil der Welt auf demselben Betriebssystem mit demselben Sicherheitsprodukt läuft, genügt ein einziger Fehler, um vieles gleichzeitig anzuhalten, weshalb Vielfalt und Unabhängigkeit von einzelnen Anbietern zur Pflicht werden müssten. Die zweite ist weniger dramatisch und fragt, wie eine Datei ohne stufenweise Verteilung auf Millionen Rechner gelangen konnte. Der vorläufige Untersuchungsbericht, den CrowdStrike am 24. Juli veröffentlicht hat, spricht deutlich für die zweite Deutung.

## Zwei Wege in den Kernel

Der Bericht unterscheidet zwei Arten von Inhalten, die der Falcon-Sensor erhält. Sogenannter Sensor Content wird mit jeder neuen Version des Sensors ausgeliefert und durchläuft nach Darstellung des Unternehmens automatisierte Tests, Lasttests und eine gestaffelte Verteilung, die mit dem internen Einsatz bei CrowdStrike beginnt, bei ausgewählten frühen Kunden weitergeht und erst danach allgemein verfügbar wird. Kunden können außerdem festlegen, ob ihre Rechner die neueste Version oder eine der beiden vorherigen erhalten. Auf diesem Weg existiert also alles, was ein sorgfältiger Release-Prozess braucht.

Der Fehler kam über den zweiten Weg. Als Rapid Response Content bezeichnet CrowdStrike Konfigurationsdaten, mit denen der Sensor neue Angriffsmuster erkennt, ohne dass sein Code geändert werden muss. Sie werden von einem Content Validator geprüft und danach verteilt. Am 19. Juli ließ ein Fehler in diesem Validator eine von zwei neuen Instanzen passieren, obwohl sie fehlerhafte Daten enthielt. Weil der zugrunde liegende Vorlagentyp im März einen Lasttest bestanden hatte und frühere Instanzen derselben Art problemlos gelaufen waren, vertraute man der Prüfung und lieferte aus. Wann und an welche ihrer Rechner diese Daten gingen, konnten die Kunden nicht bestimmen.

Wie wenig Spielraum das ließ, haben Linus Neumann und Tim Pritlove in Folge 497 von „Logbuch:Netzpolitik“ am 29. Juli beschrieben. Der Treiber von CrowdStrike läuft mit Kernelrechten und wird beim Systemstart geladen. Damit er nicht für jede neue Erkennungsregel neu signiert werden muss, liest er sogenannte Channel-Dateien ein, die das Unternehmen teilweise stündlich verteilt. Kam der Treiber mit einer solchen Datei nicht zurecht, riss er das gesamte Betriebssystem mit. Repariert werden konnte das nur von Hand im abgesicherten Modus, auf Laptops mit Festplattenverschlüsselung erst nach Eingabe eines Wiederherstellungsschlüssels, der für jeden Rechner ein anderer ist.

## Was der Bericht verspricht

Aufschlussreich ist die Liste der Maßnahmen am Ende des Berichts. CrowdStrike will Rapid Response Content künftig gestaffelt verteilen, beginnend mit einem Canary-Deployment, also einer kleinen Gruppe von Rechnern, an der sich Fehler zeigen, bevor sie alle treffen. Die Überwachung während der Verteilung soll verbessert werden, damit ein Rollout bei Problemen anhält. Kunden sollen selbst bestimmen können, wann und wo diese Updates ankommen. Außerdem sollen sie Release Notes abonnieren können. Hinzu kommen zusätzliche Prüfungen im Validator sowie eine bessere Fehlerbehandlung in der Komponente, die die Dateien auf dem Rechner auswertet.

Keiner dieser Punkte ist eine Erfindung des Jahres 2024. Gestaffelte Auslieferung, Abbruch bei steigender Fehlerrate und die Wahl des Kunden zwischen aktueller und vorheriger Version gehören seit Langem zum Handwerk jedes Teams, das Software an viele Rechner verteilt. CrowdStrike hat diese Praktiken für den eigenen Sensor angewandt und für einen zweiten Kanal ausgesetzt, der als Konfiguration galt und deshalb nicht wie ein Release behandelt wurde. Die Unterscheidung zwischen Code und Daten, auf die der Bericht Wert legt, ist für den Rechner, der abstürzt, belanglos. Was im Kernel ausgewertet wird, ist ein Release, unabhängig davon, wie die Datei heißt.

## Warum die Monokultur-These zu kurz greift

Die Monokultur-These hat einen wahren Kern, sie verfehlt aber den Ort der Ursache. Die übrigen 99 Prozent der Windows-Rechner liefen weiter, obwohl sie dasselbe Betriebssystem nutzen. Mac- und Linux-Rechner mit Falcon-Sensor blieben verschont, weil das fehlerhafte Update nur für Windows bestimmt war. Wer daraus folgert, Unternehmen hätten ihre Arbeitsplätze auf mehrere Betriebssysteme verteilen müssen, verlangt eine Vielfalt, deren Kosten für Verwaltung, Schulung und Support die meisten Organisationen nicht tragen könnten, um ein Risiko zu verringern, das der Anbieter mit einem Stufenplan hätte vermeiden können.

Eine Frage der Souveränität ist der Vorfall deshalb nur am Rand. Ob ein Sicherheitsprodukt aus den USA oder aus Europa stammt, ob es als Open Source vorliegt oder nicht, ändert nichts daran, dass ein Treiber mit Kernelrechten, der neue Daten an alle Rechner zugleich verteilt, alle Rechner zugleich lahmlegen kann. Auch ein europäischer Anbieter oder ein selbst betriebenes Werkzeug wäre gegen diesen Fehler nur geschützt, wenn die Updates in Stufen ausgerollt würden. Die Herkunft eines Produkts entscheidet über Zugriffsrechte und Rechtsräume, über die Sorgfalt seiner Release-Prozesse entscheidet sie nicht.

Für Unternehmen bleibt trotzdem etwas zu tun, das sich nicht an CrowdStrike delegieren lässt. Wer Software einkauft, die mit Kernelrechten auf jedem Rechner läuft, wird künftig fragen müssen, über welche Kanäle sie Änderungen erhält, ob jeder dieser Kanäle gestaffelt ausgeliefert wird und ob der Kunde den Zeitpunkt beeinflussen kann. Solche Fragen standen bisher selten in Ausschreibungen, weil Sicherheitsprodukte schnell reagieren sollen und jede Verzögerung als Risiko gilt. Der 19. Juli hat gezeigt, dass Geschwindigkeit ohne Stufen ein größeres Risiko sein kann als einige Stunden Verzögerung bei einer Erkennungsregel.

Wer selbst Software an viele Installationen verteilt, kann aus dem Bericht ablesen, dass Release-Disziplin nicht an der Grenze des Hauptprodukts enden darf. Konfigurationsdateien, Feature-Flags, Regelwerke und Modelle, die zur Laufzeit nachgeladen werden, verändern das Verhalten eines Systems ebenso wie neuer Code. Wer sie an der Release-Pipeline vorbei verteilt, weil sie formal keine Software sind, unterhält einen zweiten Auslieferungsweg, der schwächer geprüft wird als der erste. Ob CrowdStrike für den Schaden haften muss, ist offen, Linus Neumann hielt es in der Sendung für ausgeschlossen. Dass der Fehler vermeidbar war, steht dagegen im Bericht des Unternehmens selbst.

## Quellen

- [Statement on Falcon Content Update for Windows Hosts](https://web.archive.org/web/20240719171441/https://www.crowdstrike.com/blog/statement-on-falcon-content-update-for-windows-hosts/) (Zeitstempel 0409 UTC und 0527 UTC; Archivkopie vom 2024-07-19), CrowdStrike, 2024-07-19
- [Falcon Content Update Preliminary Post Incident Report](https://web.archive.org/web/20240724135018/https://www.crowdstrike.com/blog/falcon-content-update-preliminary-post-incident-report/) (Archivkopie vom 2024-07-24), CrowdStrike, 2024-07-24
- [Helping our customers through the CrowdStrike outage](https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/), David Weston, The Official Microsoft Blog, 2024-07-20
- [LNP497 Real men use it after free()](https://logbuch-netzpolitik.de/lnp497-real-men-use-it-after-free), Linus Neumann und Tim Pritlove, Logbuch:Netzpolitik, 2024-07-29
