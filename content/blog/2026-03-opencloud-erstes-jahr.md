---
date: 2026-03-18
title: "12 Monate OpenCloud: vom Fork bis Open Cloud Mesh"
kicker: "Vortrag · CS3 2026"
description: "Im März 2025 standen wir auf der CS3 in München, ohne Kunden und ohne Umsatz. Ein Jahr später in Oslo konnte ich zeigen, was seitdem funktioniert hat: ein klar erklärtes Geschäftsmodell, eine Oberfläche, die sich wie der Desktop anfühlt, Spaces statt persönlicher Ordner und Metadaten direkt auf dem Storage. Und warum Open Cloud Mesh technisch fast fertig ist, aber noch erklärt werden muss. Mein Vortrag und mein Beitrag zum OCM-Panel auf der CS3 2026 zum Nachlesen."
teaser: "Gestartet mit null Kunden: Geschäftsmodell, Spaces und Metadaten auf dem Storage im ersten Jahr nach dem Fork, dazu der Stand von Open Cloud Mesh."
themen: [Vortrag, Tech, Souveränität]
image: images/posts/opencloud-erstes-jahr.svg
slug: opencloud-erstes-jahr
---

> **Vortrag:** „OpenCloud Rising: Wins and Fails of the last 12 Month“, CS3 2026, Universität Oslo, 18. März 2026, 16 Minuten, Englisch. [Video auf CERN Videos](https://videos.cern.ch/record/3025435) · [Folien (PDF)](https://indico.cern.ch/event/1560960/contributions/6903879/attachments/3240846/5780674/OpenCloud%20Rising_%20Wins%20and%20Fails%20of%20the%20last%2012%20Month%20-%20Slidev.pdf) · [Indico](https://indico.cern.ch/event/1560960/contributions/6903879/). Am selben Tag: Panel zu Open Cloud Mesh mit Björn Schießle, David Walter, Diogo Castro, Giuseppe Lo Presti und Łukasz Opioła. [Video auf CERN Videos](https://videos.cern.ch/record/3025507) · [Indico](https://indico.cern.ch/event/1560960/contributions/6915703/)
{.vortrag}

Bevor es um Inhalte ging, habe ich mich bedankt. Zwölf Monate vorher waren wir auf der CS3 in München, und die Lage war eine andere. Viele von uns hatten gerade ihre Jobs gekündigt, um OpenCloud zu starten, mit null Kunden, null Umsatz und viel Unsicherheit. Die Gespräche dort haben uns das Gefühl gegeben, dass das Projekt gebraucht wird. Ohne diese Community hätten wir wahrscheinlich nicht weitergemacht. Inzwischen sind wir Teil der Heinlein Gruppe und haben dort ein neues Zuhause gefunden.

OpenCloud ist eine Filecloud für Sync and Share, geschrieben in Go. Der Fokus liegt auf Zuverlässigkeit und linearer Skalierung: Wächst die Zahl der Nutzer oder Anfragen, sollen die Gesamtkosten mitwachsen und nicht irgendwann explodieren, wie wir es von klassischen Fileclouds kennen. OpenCloud ist ein Fork von ownCloud Infinite Scale, dessen erster Commit 2019 von Hugo González Labrador am CERN stammt.

## Mehr Sterne in 6 Monaten als in 6 Jahren

Wie läuft es? Gemessen an GitHub gut: In sechs Monaten hat OpenCloud mehr Sterne gesammelt als das Upstream-Projekt in den sechs Jahren davor. Ein Grund ist der Fork selbst. Die anderen sind Lehren, die wir gezogen haben.

## Kostenlose Software, bezahlter Service

Die erste Lehre: das Geschäftsmodell klar sagen. Die Anwendung ist zu 100 Prozent unter OSI-Lizenzen, ohne CLA, „free as in beer“. Geld verdienen wir mit Deployment-Services, abgerechnet pro Nutzer: Support, Helm-Charts für Hochverfügbarkeit mit Kubernetes, Branding, große Rollouts, ein Compliance-Kit und Sicherheitshinweise vorab für alle, die von einer Lücke nicht aus der Presse erfahren wollen. Das Geld fließt zurück in die Entwicklung, das bringt mehr Deployments, und das Rad dreht sich weiter.

## Einfach für Nutzer

Die zweite Lehre heißt KISS, Keep it simple, stupid. Früher setzte man beim Teilen für jede Berechtigung ein eigenes Häkchen, was fehleranfällig war. Heute wählt man eine Rolle, die die Rechte bündelt. Dahinter steht Progressive Disclosure: Zuerst sieht man nur das Wichtigste, mehr erst auf Klick. Das hält die Oberfläche ruhig und überfordert neue Nutzer nicht. Ein Passwortgenerator für öffentliche Links hält sich an die Passwortrichtlinie, verlangt sie 12 Zeichen, erzeugt er 12 Zeichen.

„Ich hasse Veränderungen“, sagt jeder Nutzer, ich eingeschlossen. Deshalb übernimmt die Web UI, was man vom Desktop kennt: grüne Tabellen, rote PDFs, Tastenkürzel, Drag and Drop, Mehrfachauswahl. Über den Rechtsklick im Browser haben wir lange diskutiert. Wir bieten ihn an, weil Nutzer nicht zwischen nativer Anwendung und Browser unterscheiden.

## Spaces für Teams

Klassisches Teilen ist kaputt. Alan teilt einen Projektordner mit Mary, Alan verlässt die Organisation, seine Dateien werden gelöscht. Für Mary ist das Datenverlust, für die Admins ein Ticket. Mal vier genommen ergibt das Spaghetti-Sharing.

Deshalb gibt es Spaces. Der persönliche Bereich bleibt, weil Nutzer ihn erwarten. Aber 99 Prozent der Dateien, die in einer Organisation entstehen, gehören der Organisation. Ein Space kann mehrere Manager haben. Geht einer, ist ein anderer schon da, im Self-Service und ohne Ticket. Und jeder Space hat ein eigenes Kontingent, das nicht vom persönlichen abgeht. Ausführlicher steht das im [Post zu unseren Filecloud-Learnings](/filecloud-learnings/).

## Metadaten, PosixFS, SaunaFS

Die dritte Lehre ist ein Ideal, auf das wir hinarbeiten: Self-Hosting muss so einfach sein wie SaaS. Die Komponente mit den meisten Störungen in 15 Jahren war die Datenbank, weil Metadaten und Datei getrennt liegen und synchron bleiben müssen. OpenCloud speichert die Metadaten deshalb direkt auf dem Storage. Das Prinzip habe ich im [SFSCON-Post](/open-source-fehler/) beschrieben.

Was das freischaltet: Migration per rclone, Backups und Snapshots auf Dateisystemebene und direkter Zugriff über POSIX. Mikroskope oder Kopierer können direkt auf den Storage schreiben, und die Änderungen erscheinen in allen Clients. Vor einem Jahr lagen die Dateien noch im DecomposedFS, einem Hash-Baum ohne lesbare Dateinamen. Auf Wunsch der Admins haben wir das geändert. PosixFS legt einen lesbaren Dateibaum an. OpenCloud tritt einen Schritt zurück, steht nicht mehr zwischen den Admins und ihren Dateien, beobachtet sie nur und stellt sie den Clients bereit.

Dafür braucht es guten Storage wie GPFS oder CephFS. Als besonders passend hat sich SaunaFS von Leil Storage erwiesen, ein verteiltes POSIX-Dateisystem, robust und schnell. Das Team stellte es am Tag darauf in zwei eigenen Vorträgen vor.

## OCM als Kommunikationsaufgabe

Zwischen den Lehren ging es um Tech-Narzissmus. Würde man E-Mail heute erfinden, könnte Gmail nur mit Gmail reden. So behandelt Big Tech Kommunikation heute, als geschlossene Gesellschaft, wie bei WhatsApp. Dass E-Mail föderiert ist, war harte Arbeit. Deshalb unterstützen wir Open Cloud Mesh (OCM), den offenen Standard für Freigaben zwischen verschiedenen Clouds. OCM ist wichtiger, als die meisten denken. Ohne zentralen Torwächter gibt es auch keinen Lock-in, und das macht widerstandsfähiger gegen autoritäre Regime, konzentrierte Plattformmacht und Tech-Oligarchen.

Im OCM-Panel am selben Tag habe ich unsere Sicht in drei Punkten zusammengefasst:

1. Die Standardisierung ist nicht mehr der Engpass. Dank Giuseppe Lo Presti vom CERN und allen Beteiligten ist OCM bereit für die IETF. Der Rest ist Arbeit, kein schwieriges Problem mehr.
2. Die Herausforderung ist Kommunikation. OCM muss aus der Wissenschaft in den öffentlichen Sektor und zu den Endnutzern. Schon Souveränität ist Kunden schwer zu erklären, und Big Tech betreibt sehr gutes Lobbying. Fragt man Entscheider, wollen sie schnellere Pferde statt Autos. Wir müssen ihnen erklären, warum sie OCM wollen.
3. Eine nahtlose Erfahrung ist nicht verhandelbar. Teilen über Cloud-Grenzen muss so einfach sein wie innerhalb einer Plattform. Microsoft und Google schaffen das über eine gemeinsame Nutzerbasis. Unser Ziel ist dasselbe, nur ohne eine einzige Plattform.

Zum Schluss fragte die Moderation nach dem kommerziellen Anreiz für Föderation. Meine Antwort: Kunden fragen OCM nicht nach, weil sie es nicht kennen und seine Vorteile nicht sehen. Sie wollen schnellere Pferde. Damit OCM trotzdem einen festen Platz auf der Roadmap bekommt, braucht es Fördergeld.

## 3 Lehren

Am Ende standen drei Lehren:

1. Die Oberfläche auf das reduzieren, was zählt.
2. Teilen für Teams bauen, nicht für Einzelne.
3. Dinge einfach und zuverlässig halten, damit Admins die Software mögen.

## Quellen

- [OpenCloud Rising: Wins and Fails of the last 12 Month](https://indico.cern.ch/event/1560960/contributions/6903879/), CS3 2026, Indico
- [Aufzeichnung des Vortrags](https://videos.cern.ch/record/3025435), CERN Videos
- [Folien des Vortrags (PDF)](https://indico.cern.ch/event/1560960/contributions/6903879/attachments/3240846/5780674/OpenCloud%20Rising_%20Wins%20and%20Fails%20of%20the%20last%2012%20Month%20-%20Slidev.pdf), CS3 2026, Indico
- [Panel zu Interoperabilität und Open Cloud Mesh](https://indico.cern.ch/event/1560960/contributions/6915703/), CS3 2026, Indico
- [Aufzeichnung des Panels](https://videos.cern.ch/record/3025507), CERN Videos
- [Open Cloud Mesh (Internet-Draft)](https://www.ietf.org/archive/id/draft-lopresti-open-cloud-mesh-00.html), IETF
