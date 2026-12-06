---
date: 2025-11-08
title: "3 Fehler, die wir in 5 Jahren Open-Source-Entwicklung gemacht haben"
kicker: "Vortrag · SFSCON 2025"
description: "Nach dem Fork hat OpenCloud auf GitHub in 6 Monaten so viele Sterne gesammelt wie Infinite Scale in den 5 Jahren davor. Was lief vorher schief? Wir haben den Wert von Open Source nie erklärt, nur den Code geöffnet und nicht den Prozess, und wir haben eine Datenbank betrieben, die die meisten Ausfälle verursacht hat. Mein Vortrag auf der SFSCON 2025 in Bozen zum Nachlesen."
teaser: "Kosten sparen statt Freiheit, offener Code bei geschlossenem Prozess, eine Datenbank als Störquelle: 3 Fehler aus 5 Jahren und was wir geändert haben."
themen: [Vortrag, Org, Tech]
image: images/posts/open-source-fehler.svg
slug: open-source-fehler
---

> **Vortrag:** „Lessons learned: Guidance on how to make open source development a success“, SFSCON 2025, Bozen, 8. November 2025, Track „Community Building“, 15 Minuten, Englisch. [Video auf YouTube](https://www.youtube.com/watch?v=qSZy996yUVc) · [Video auf Vimeo](https://vimeo.com/1140796206) · [Folien (PDF)](https://www.sfscon.it/wp-content/uploads/2025/11/17621952265992025-11-08-SFSCON-Bozen.pdf)
{.vortrag}

OpenCloud ist eine Dateicloud wie OneDrive, zum Selbstbetreiben, vollständig Open Source unter Apache 2 und AGPLv3. Entwickelt wird sie von einer Firma, die nicht die Software verkauft, sondern Support und Service. Beiträge aus der Community sind willkommen.

Das Projekt ist knapp 5 Jahre alt. Bis Anfang 2025 hieß es Infinite Scale, dann haben wir unser eigenes Projekt geforkt. Wie es dazu kam, wäre ein eigener Vortrag. Hier geht es um eine Zahl: OpenCloud hat auf GitHub in 6 Monaten so viele Sterne bekommen wie Infinite Scale in den 5 Jahren davor. Die Frage ist also: Was haben wir vorher falsch gemacht?

## Smaug und das freie Internet

Vorher eine Quizfrage: Wer ist die reichste erfundene Figur? Aus dem Saal kamen Bruce Wayne und Donald Duck. Laut der Forbes-Liste der reichsten fiktiven Figuren von 2013 ist es Smaug, der Drache aus dem „Hobbit“, mit 62 Milliarden Dollar. Der reichste echte Mensch stand auf meiner Folie mit 320 Milliarden Dollar, gut das Fünffache.

Normalerweise übertreibt die Fiktion die Wirklichkeit. Hier ist es umgekehrt. Ich halte jede Form von Zentralisierung für eine Gefahr für das freie Internet, das von Dezentralisierung, offenem Zugang, offenen Formaten und Netzneutralität lebt. OpenCloud soll einer seiner Bausteine sein.

## Kosten sparen statt Freiheit

Der erste Fehler: Wir haben nie erklärt, was Open Source wert ist. Fragten wir Kunden und Interessenten, was ihnen Open Source bringt, kam am häufigsten: Kosten sparen. Das ist eine schlechte Nachricht, wenn man davon die Gehälter eines ganzen Teams bezahlen will.

Die Bitkom-Studie „Open Source Monitor 2025“ bestätigt das. Unternehmen nennen als größten Vorteil von Open Source Kosteneinsparungen (26 Prozent), danach den Zugriff auf den Quellcode (19 Prozent). Die Möglichkeit, den Anbieter zu wechseln und Lock-in zu vermeiden, nennen 5 Prozent. In der öffentlichen Verwaltung stehen Kosteneinsparungen mit 19 Prozent ebenfalls vorn.

Wir hätten anders fragen können: Wenn du eine Kaffeemaschine kaufst, nimmst du lieber eine für Nespresso-Kapseln oder eine für gemahlenen Kaffee? Darauf antworten die meisten schnell. Sie wollen selbst entscheiden, womit sie ihre Maschine füttern, und die Maschine soll ihnen gehören.

Wir haben über Open Source fast immer auf der falschen Ebene gesprochen:

- **Eigenschaft:** Der Quellcode ist verfügbar. Das interessiert die wenigsten.
- **Nutzen:** Man kann den Code prüfen, anpassen und verändern. Das interessiert einige, verändert aber selten eine Entscheidung.
- **Wert:** Freiheit, kein Lock-in. Darüber haben wir so gut wie nie gesprochen, weil wir dachten, das sei offensichtlich.

## Offener Code, geschlossener Prozess

Unter freien Lizenzen stand der Code von Infinite Scale auf GitHub. Diskussionen, Planung und Roadmap liefen aber in nicht öffentlichen Jira-Tickets. Von außen war das Projekt eine Blackbox: Man sah, was hineinging und was herauskam, aber nicht, wie wir zu unseren Entscheidungen kamen.

Zum Glück hat Atlassian die Server-Lizenzen für Jira eingestellt. Wir mussten umziehen und haben alles nach GitHub verlegt: Issues, Diskussionen, Planung und Entscheidungen. Seitdem gilt „open by default“. Jedes Ticket ist öffentlich, außer es geht nicht anders. Für kundenbezogene Themen gibt es ein nicht öffentliches Repository, das betrifft weniger als 10 Prozent der Tickets.

Öffentlich sind jetzt:

- das Team-Board mit jedem Sprint, samt Aufwandsschätzung, Priorität und Epics,
- die Roadmap mit unseren Plänen,
- die Architecture Decision Records (ADRs): kurze Notizen zu wichtigen technischen Entscheidungen und ihren Gründen. Sie verhindern, dass wir uns in ein paar Jahren fragen, warum wir etwas so gebaut haben.

Hinter den Kulissen passiert nichts mehr. Das hat auch die Zusammenarbeit verändert, wie eine Frage aus dem Publikum zeigte: Bringt die offene Roadmap nur Transparenz oder auch Ideen von außen? Beides. An der Roadmap bekommen wir Gegenwind und Zustimmung, und Leute schreiben: Genau darauf warte ich, bitte denkt auch an dies und das.

## Die Datenbank als Störquelle

Die dritte und vielleicht wichtigste Lehre heißt: einfach bauen. Wir haben mehr als 14 Jahre Erfahrung mit Dateiclouds in PHP wie ownCloud und Nextcloud. Auf die Frage, welche Komponente dort die meisten Störungen verursacht, gibt es einen klaren Sieger: die Datenbank.

Lädt man in diesen Systemen eine Datei hoch, wird sie in zwei Teile getrennt. Die Datei selbst, etwa ein Foto, landet als Blob im Storage. Die Metadaten wie Dateiname, Pfad, Änderungsdatum, Größe und Freigaben landen in der Datenbank. Bildlich: Die Datenbank ist das Büro mit dem Papierkram, der Storage das Lager.

Das Problem ist, dass Büro und Lager immer übereinstimmen müssen. Geht im Büro ein Zettel verloren, ist die Datei für die Nutzer weg, obwohl sie noch im Lager liegt. Das ist Datenverlust, der schlimmste Fall für eine Dateicloud.

Unsere Lösung: OpenCloud speichert die Metadaten nicht mehr dauerhaft in einer Datenbank, sondern direkt an der Datei, in den erweiterten Dateiattributen. Wir haben den Papierkram an jede Kiste im Lager geheftet. Das bringt:

- Zuverlässigkeit: Es gibt nichts mehr, was auseinanderlaufen kann.
- Kein Datenbankwissen: Niemand muss eine Datenbank betreiben oder SQL können.
- Skalierung mit dem Storage: Wer mit 500 Nutzern anfängt und bei 50.000 ankommt, hängt vereinfacht gesagt weitere Platten an.
- Eine einzige Wahrheit: Admins kümmern sich um ein System statt um zwei, die zueinanderpassen müssen.

Was das kostet, wollte jemand im Publikum wissen, eine Datenbank sei doch schnell. OpenCloud nutzt weiterhin einen schnellen Zwischenspeicher, NATS, ähnlich wie Redis. Der dient aber nur als Cache. Dauerhaft gespeichert wird dort nichts.

## 3 Lehren

1. Den Wert erklären: Freiheit und kein Lock-in, nicht bloß verfügbarer Quellcode.
2. Offen entwickeln: Offener Code reicht nicht, auch der Prozess muss öffentlich sein.
3. Einfach bauen, bei uns vor allem für Admins. Sie sind für mich die Helden, weil sie dafür geradestehen, dass alles läuft.

## Quellen

- [Lessons learned: Guidance on how to make open source development a success](https://www.sfscon.it/talks/lessons-learned-guidance-on-how-to-make-open-source-development-a-success/), SFSCON
- [Aufzeichnung des Vortrags](https://www.youtube.com/watch?v=qSZy996yUVc), NOI Techpark, YouTube
- [Folien des Vortrags (PDF)](https://www.sfscon.it/wp-content/uploads/2025/11/17621952265992025-11-08-SFSCON-Bozen.pdf), SFSCON
- [Open Source Monitor 2025](https://www.bitkom.org/sites/main/files/2025-09/Bitkom-Studienbericht-Open-Source-Monitor-2025.pdf), Bitkom
- [Roadmap](https://github.com/orgs/opencloud-eu/projects/2), OpenCloud, GitHub
- [OpenCloud Team Board](https://github.com/orgs/opencloud-eu/projects/4), OpenCloud, GitHub
- [Architecture Decision Records](https://github.com/opencloud-eu/opencloud/tree/main/docs/adr), OpenCloud, GitHub
