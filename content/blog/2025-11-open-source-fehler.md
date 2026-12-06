---
date: 2025-11-08
title: "3 Fehler, die wir in 5 Jahren Open-Source-Entwicklung gemacht haben"
kicker: "Vortrag · SFSCON 2025"
description: "Nach dem Fork hat OpenCloud auf GitHub in 6 Monaten so viele Sterne gesammelt wie Infinite Scale in den 5 Jahren davor. Was lief vorher schief? Wir haben den Wert von Open Source nie erklärt, nur den Code geöffnet und nicht den Prozess, und wir haben eine Datenbank betrieben, die die meisten Ausfälle verursacht hat. Mein Vortrag auf der SFSCON 2025 in Bozen zum Nachlesen."
teaser: "Kosten sparen statt Freiheit, offener Code bei geschlossenem Prozess, eine Datenbank als Störquelle: 3 Fehler aus 5 Jahren und was wir geändert haben."
themen: [Vortrag, Org, Tech]
image: images/posts/open-source-fehler/open-source-fehler-titel.jpg
slug: open-source-fehler
---

> **Vortrag:** „Lessons learned: Guidance on how to make open source development a success“, SFSCON 2025, Bozen, 8. November 2025, Track „Community Building“, 15 Minuten, Englisch. [Video auf YouTube](https://www.youtube.com/watch?v=qSZy996yUVc) · [Video auf Vimeo](https://vimeo.com/1140796206) · [Folien (PDF)](https://www.sfscon.it/wp-content/uploads/2025/11/17621952265992025-11-08-SFSCON-Bozen.pdf)
{.vortrag}

OpenCloud ist eine Dateicloud wie OneDrive, zum Selbstbetreiben, vollständig Open Source unter Apache 2 und AGPLv3. Entwickelt wird sie von einer Firma, die nicht die Software verkauft, sondern Support und Service. Beiträge aus der Community sind willkommen.

{{< figure src="/images/posts/open-source-fehler/video-1-was-ist-opencloud.jpg" width="800" alt="Folie „What is OpenCloud? File Cloud (Your files are where you are, like OneDrive)“ mit den Punkten Focus on self-hosting → privacy & sovereignty, 100% Open Source, Reliable and simple to maintain ♥ admins, daneben Screenshots der OpenCloud-Weboberfläche und der Mobil-App; rechts Tobias Baader am Rednerpult." caption="Was ist OpenCloud? (Screenshot aus der Aufzeichnung, NOI Techpark, YouTube)" >}}

Das Projekt ist knapp 5 Jahre alt. Bis Anfang 2025 hieß es Infinite Scale, dann haben wir unser eigenes Projekt geforkt. Wie es dazu kam, ist eine eigene Geschichte. Hier zählt eine Zahl: OpenCloud hat auf GitHub in 6 Monaten so viele Sterne bekommen wie Infinite Scale in den 5 Jahren davor. Die Frage ist also: Was haben wir vorher falsch gemacht?

{{< diagramm src="/images/posts/open-source-fehler/folie-1-github-sterne.svg" alt="Das Projekt hat in 6 Monaten mehr Sterne bekommen als in den 5 Jahren davor. Diagramm der GitHub-Sterne 2020 bis 2025: Infinite Scale wächst über 5 Jahre stetig auf gut 1.700, OpenCloud steigt ab 2025 fast senkrecht auf rund 2.400 und überholt es." >}}Folie aus dem Vortrag: GitHub-Sterne von Infinite Scale und OpenCloud{{< /diagramm >}}

## Smaug und das freie Internet

Wer ist die reichste erfundene Figur? Laut der Forbes-Liste der reichsten fiktiven Figuren von 2013 ist es Smaug, der Drache aus dem „Hobbit“, mit 62 Milliarden Dollar. Der reichste echte Mensch kam damals auf 320 Milliarden Dollar, gut das Fünffache.

Normalerweise übertreibt die Fiktion die Wirklichkeit. Hier ist es umgekehrt. Ich halte jede Form von Zentralisierung für eine Gefahr für das freie Internet, das von Dezentralisierung, offenem Zugang, offenen Formaten und Netzneutralität lebt. OpenCloud soll einer seiner Bausteine sein.

## Kosten sparen statt Freiheit

Der erste Fehler: Wir haben nie erklärt, was Open Source wert ist. Fragten wir Kunden und Interessenten, was ihnen Open Source bringt, kam am häufigsten: Kosten sparen. Das ist eine schlechte Nachricht, wenn man davon die Gehälter eines ganzen Teams bezahlen will.

Die Bitkom-Studie „Open Source Monitor 2025“ bestätigt das. Unternehmen nennen als größten Vorteil von Open Source Kosteneinsparungen (26 Prozent), danach den Zugriff auf den Quellcode (19 Prozent). Die Möglichkeit, den Anbieter zu wechseln und Lock-in zu vermeiden, nennen 5 Prozent. In der öffentlichen Verwaltung stehen Kosteneinsparungen mit 19 Prozent ebenfalls vorn.

Wir hätten anders fragen können: Wenn du eine Kaffeemaschine kaufst, nimmst du lieber eine für Nespresso-Kapseln oder eine für gemahlenen Kaffee? Darauf antworten die meisten schnell. Sie wollen selbst entscheiden, womit sie ihre Maschine füttern, und die Maschine soll ihnen gehören.

Wir haben über Open Source fast immer auf der falschen Ebene gesprochen:

- **Eigenschaft:** Der Quellcode ist verfügbar. Das interessiert die wenigsten.
- **Nutzen:** Man kann den Code prüfen, anpassen und verändern. Das interessiert einige, verändert aber selten eine Entscheidung.
- **Wert:** Freiheit, kein Lock-in. Darüber haben wir so gut wie nie gesprochen, weil wir dachten, das sei offensichtlich.

{{< diagramm src="/images/posts/open-source-fehler/folie-2-wert.svg" alt="Kaum jemand versteht den wahren Wert von Open-Source-Software. Open Source: Eigenschaft: Quellcode verfügbar; Nutzen: Prüfen, anpassen, verändern; Wert: Freiheit, kein Lock-in. Wir haben den Wert nie wirklich vermittelt." >}}Folie aus dem Vortrag: Eigenschaft, Nutzen, Wert{{< /diagramm >}}

## Offener Code, geschlossener Prozess

Unter freien Lizenzen stand der Code von Infinite Scale auf GitHub. Diskussionen, Planung und Roadmap liefen aber in nicht öffentlichen Jira-Tickets. Von außen war das Projekt eine Blackbox: Man sah, was hineinging und was herauskam, aber nicht, wie wir zu unseren Entscheidungen kamen.

{{< diagramm src="/images/posts/open-source-fehler/folie-3-offener-code.svg" alt="Offener Code reicht nicht. Wir haben den Code geöffnet, aber nicht den Prozess. Frei lizenziert: Der Code war unter ordentlichen Apache-2- und AGPL-Lizenzen auf GitHub veröffentlicht. Geschlossene Organisation: Diskussionen, Planung, Roadmap usw. liefen in nicht öffentlichen Jira-Tickets. Blackbox: Von außen war das Projekt eine Blackbox." >}}Folie aus dem Vortrag: offener Code, geschlossener Prozess{{< /diagramm >}}

Zum Glück hat Atlassian die Server-Lizenzen für Jira eingestellt. Wir mussten umziehen und haben alles nach GitHub verlegt: Issues, Diskussionen, Planung und Entscheidungen. Seitdem gilt „open by default“. Jedes Ticket ist öffentlich, außer es geht nicht anders. Für kundenbezogene Themen gibt es ein nicht öffentliches Repository, das betrifft weniger als 10 Prozent der Tickets.

{{< diagramm src="/images/posts/open-source-fehler/folie-4-github.svg" alt="Offener Code reicht nicht. Wir haben die ganze Prozessarbeit nach GitHub verlegt. Standardmäßig ist jedes Ticket, das wir anlegen, öffentlich: Roadmap, Issues, Diskussionen, Entscheidungen (ADR). → Open by default. Für kundenbezogene Tickets haben wir noch ein nicht öffentliches Repo, etwa 10 % der Tickets – funktioniert für uns perfekt." >}}Folie aus dem Vortrag: alles nach GitHub, open by default{{< /diagramm >}}

Öffentlich sind jetzt:

- das Team-Board mit jedem Sprint, samt Aufwandsschätzung, Priorität und Epics,
- die Roadmap mit unseren Plänen,
- die Architecture Decision Records (ADRs): kurze Notizen zu wichtigen technischen Entscheidungen und ihren Gründen. Sie verhindern, dass wir uns in ein paar Jahren fragen, warum wir etwas so gebaut haben.

Hinter den Kulissen passiert nichts mehr. Das hat auch die Zusammenarbeit verändert. Die offene Roadmap bringt Transparenz und Ideen von außen: Wir bekommen dort Gegenwind und Zustimmung, und Leute schreiben: Genau darauf warte ich, bitte denkt auch an dies und das.

## Die Datenbank als Störquelle

Die dritte und vielleicht wichtigste Lehre heißt: einfach bauen. Wir haben mehr als 14 Jahre Erfahrung mit Dateiclouds in PHP wie ownCloud und Nextcloud. Auf die Frage, welche Komponente dort die meisten Störungen verursacht, gibt es einen klaren Sieger: die Datenbank.

Lädt man in diesen Systemen eine Datei hoch, wird sie in zwei Teile getrennt. Die Datei selbst, etwa ein Foto, landet als Blob im Storage. Die Metadaten wie Dateiname, Pfad, Änderungsdatum, Größe und Freigaben landen in der Datenbank. Bildlich: Die Datenbank ist das Büro mit dem Papierkram, der Storage das Lager.

Das Problem ist, dass Büro und Lager immer übereinstimmen müssen. Geht im Büro ein Zettel verloren, ist die Datei für die Nutzer weg, obwohl sie noch im Lager liegt. Das ist Datenverlust, der schlimmste Fall für eine Dateicloud.

{{< diagramm src="/images/posts/open-source-fehler/folie-5-split-brain.svg" alt="Die meisten Störungen: die Datenbank. Split-Brain-Problem: Beim Upload werden Metadaten und der File-Blob getrennt gespeichert. Metadaten → Datenbank, Blob → Storage. Split-Brain-Problem: Datenbank und Storage müssen immer konsistent sein, da sonst Datenverlust droht! Datei-Metadaten: Dateiname Mountains.jpg, Pfad /photos/, Geteilt mit Alan, Mary, mtime 179430, Größe 30424. Skizze: Datenbank und Storage, dazwischen ein Fragezeichen." >}}Folie aus dem Vortrag: das Split-Brain-Problem{{< /diagramm >}}

Unsere Lösung: OpenCloud speichert die Metadaten nicht mehr dauerhaft in einer Datenbank, sondern direkt an der Datei, in den erweiterten Dateiattributen. Wir haben den Papierkram an jede Kiste im Lager geheftet. Das bringt:

- Zuverlässigkeit: Es gibt nichts mehr, was auseinanderlaufen kann.
- Kein Datenbankwissen: Niemand muss eine Datenbank betreiben oder SQL können.
- Skalierung mit dem Storage: Wer mit 500 Nutzern anfängt und bei 50.000 ankommt, hängt vereinfacht gesagt weitere Platten an.
- Eine einzige Wahrheit: Admins kümmern sich um ein System statt um zwei, die zueinanderpassen müssen.

Und die Geschwindigkeit? Eine Datenbank ist schließlich schnell. OpenCloud nutzt weiterhin einen schnellen Zwischenspeicher, NATS, ähnlich wie Redis. Der dient aber nur als Cache. Dauerhaft gespeichert wird dort nichts.

{{< diagramm src="/images/posts/open-source-fehler/folie-6-metadaten-storage.svg" alt="Lösung: Metadaten auf dem Storage speichern. Keine Datenbank mehr. System gewinnt massiv an Zuverlässigkeit; Kein Datenbankwissen mehr notwendig; System skaliert mit dem Storage; Eine Quelle der Wahrheit (man kann Dateien z. B. über die Kommandozeile bearbeiten und sieht die Änderungen in allen Clients). Massive Reduktion der Komplexität für Admins. Skizze: Kisten im Lager, an jede ist ein Zettel mit den Metadaten geheftet." >}}Folie aus dem Vortrag: Metadaten auf dem Storage statt in der Datenbank{{< /diagramm >}}

{{< figure src="/images/posts/open-source-fehler/video-2-metadaten-storage.jpg" width="800" alt="Folie „Solution: Saving metadata on storage“ mit dem Punkt System gains massive reliability und dem Foto eines langen Lagergangs voller Kartons; rechts Tobias Baader am Rednerpult." caption="Die Lösung: Metadaten auf dem Storage (Screenshot aus der Aufzeichnung, NOI Techpark, YouTube)" >}}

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
