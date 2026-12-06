---
date: 2026-07-29
title: "Sichere Dateiverwaltung mit OpenCloud"
kicker: "Vortrag · Webinar mit ETES 2026"
description: "Im Webinar mit unserem Partner ETES hat Christian Gleich OpenCloud mit PHP-basierten Dateiclouds verglichen: ohne Datenbank, in Go, für Container gebaut. Ich habe live gezeigt, was das für Nutzer und Admins bedeutet: Freigaben mit Passwortregeln, eine Suche, die beim Tippen den Dateiinhalt durchsucht, Spaces, die beim Teamwechsel einfach weitergegeben werden, und einen Admin, der aufräumen kann, ohne in vertrauliche Ordner zu schauen."
teaser: "Dateien gehören dem Space, nicht dem Konto: OpenCloud im Vergleich mit PHP-Clouds und live mit Freigaben, Volltextsuche und Web-Office."
themen: [Vortrag, OpenCloud, UX]
image: images/posts/sichere-dateiverwaltung.svg
slug: sichere-dateiverwaltung
---

> **Vortrag:** „Mehr Kontrolle in der Cloud: OpenCloud für sichere Dateiverwaltung“, Webinar von ETES und OpenCloud, online, 29. Juli 2026, 36 Minuten, Deutsch, mit Christian Gleich (ETES). [Video auf YouTube](https://www.youtube.com/watch?v=yylbtA_ptBI) · [Ankündigung](https://opencloud.eu/de/news/webinar-mit-etes-opencloud-fuer-sichere-dateiverwaltung)
{.vortrag}

ETES aus Stuttgart ist Partner von OpenCloud und lädt regelmäßig zu Webinaren ein. Diesmal ging es um Dateiverwaltung. Christian Gleich, Leiter Vertrieb bei ETES, übernahm die Einordnung, ich die Live-Demo.

## PHP gegen Cloud-native

Christian begann mit den üblichen Verdächtigen im europäischen Markt: Nextcloud und ownCloud als PHP-basierte Dateiclouds, Seafile als Sonderfall, und OpenCloud. Er erinnerte daran, woher OpenCloud kommt: ownCloud wurde vom US-Unternehmen Kiteworks übernommen, die Heinlein Gruppe hat daraufhin ownCloud Infinite Scale geforkt.

Den Unterschied zu den PHP-Systemen machte er an drei Punkten fest:

- **Architektur:** OpenCloud ist von Anfang an für Container gebaut, besteht aus Microservices und kommt ohne Datenbank aus. Die PHP-Clouds laufen zwar auch in Containern und auf Kubernetes, sind aber nachträglich dorthin gewachsen.
- **Performance:** Bei PHP-Clouds bestimmen PHP und Datenbank stark, wie schnell das System ist. OpenCloud ist in Go geschrieben und auf geringe Last ausgelegt, was bei steigenden Kosten für Rechenleistung zählt.
- **Skalierung:** Wächst eine PHP-Cloud, muss man Ressourcen nachschieben, die Datenbank optimieren und irgendwann clustern. Bei OpenCloud muss man nicht neu aufsetzen, wenn im nächsten Jahr deutlich mehr Leute darauf arbeiten.

Dazu kommt für Christian die Zukunftsfähigkeit: Eine API für alles, Automatisierung mit Workflows wie n8n und künftig KI-Funktionen.

## Dateien gehören dem Space

Die Grundfunktionen kennt man aus jeder Dateicloud: Dateien über Web, Desktop und Mobil-Apps speichern, Versionen wiederherstellen, intern und extern teilen, auch per Federation mit der OpenCloud eines Geschäftspartners. Neu für alle, die von ownCloud oder Nextcloud kommen, sind die Spaces. Christian betonte den entscheidenden Unterschied: Die Dateien gehören dem Space und nicht einem einzelnen Nutzerkonto. Verlässt jemand das Team, bleiben die Dateien, wo sie sind. Er sieht darin einen Schritt in Richtung dessen, was man von SharePoint kennt.

Außerdem nannte er die direkte Unterstützung von Keycloak für Single Sign-on und Collabora Online als Web-Office im Browser, ebenfalls Open Source und selbst gehostet, unabhängig vom Betriebssystem der Endgeräte.

## Datenschutz und Passwortregeln

Zum Thema Compliance hob Christian hervor, dass OpenCloud eine deutsche Lösung ist. Er nannte Exporte personenbezogener Daten für Artikel 20 der DSGVO, Virenschutz, Audit-Logs und Passwortregeln. Gerade die Passwortregeln seien beim Teilen wichtig: Ein öffentlicher Link ohne Passwort und Ablaufdatum gibt die Daten jedem, der den Link hat. Admins können deshalb vorgeben, dass Links ein Passwort und ein Ablaufdatum brauchen, auch mit Blick auf NIS 2.

## Teilen mit und ohne Konto

Dann habe ich übernommen. OpenCloud gibt es als Android- und iOS-App, als Desktop-Client und im Browser. Der Desktop-Client bindet die Cloud unter Windows wie ein zusätzliches Laufwerk ein. So kann man offline arbeiten und mit Fachanwendungen so wie gewohnt. Die iOS-App nutzen viele, um Fotos zu synchronisieren. Und die Weboberfläche ist für uns auch nur ein weiterer Client.

Ich habe Demo-Fotos hochgeladen und einen Ordner mit dem Testnutzer Alan geteilt, wahlweise nur zum Ansehen oder zum Bearbeiten. Das setzt voraus, dass Alan ein Konto hat. Oft arbeitet man aber mit Externen wie Zulieferern, die keins haben. Dafür gibt es öffentliche Links. Beim Erstellen generiert OpenCloud gleich ein Passwort, das der Passwortrichtlinie entspricht, falls es eine gibt, zum Beispiel 16 Zeichen mit Sonderzeichen. Admins können das anpassen oder ganz abschalten. Freigaben gehen natürlich auch an ganze Gruppen.

## Suche beim Tippen

Weil sich niemand gern durch tiefe Ordnerbäume klickt, haben wir viel Wert auf die Suche gelegt. Mit jedem Tastenanschlag aktualisiert sich das Ergebnis. Ich habe nach „Rabbit“ gesucht, und OpenCloud fand Dateien, in deren Inhalt das Wort steht. Das ist Volltextsuche. Wer nur im Dateinamen suchen will, schränkt das mit einem Filter ein. Die Filter kommen manchen vielleicht von Google Drive bekannt vor. Das ist Absicht: Wir erfinden das Rad nicht neu, wer OpenCloud zum ersten Mal öffnet, soll sich sofort zu Hause fühlen.

## Spaces weitergeben wie einen Schlüssel

Einen Space kann man mit einem Bild oder Emoji versehen und mit anderen teilen. Dabei gibt es eine zusätzliche Rolle: „Can manage“. Wer einen Space verwaltet, hat eine Art Hausmeisterfunktion. Sie oder er entscheidet, wer Zugriff hat, und kümmert sich um die Quota. Ein Space kann mehrere Verwalter haben, und das ist wichtig, wenn Leute die Organisation verlassen.

Ein Beispiel aus Schulen: Lehrerinnen legen Spaces an. Zum Schuljahreswechsel fügen sie die nachfolgende Lehrerin als Mitglied hinzu, geben ihr die Rolle „Can manage“ und entfernen sich selbst. Damit ist der Space übergeben. Die Idee dahinter ist Self-Service. Unser übergeordnetes Ziel ist, den Admins das Leben so einfach wie möglich zu machen, und dazu gehören wenige Support-Tickets. In der alten Welt musste man für so eine Übergabe ein Ticket aufmachen, und um die Lösung herum gab es Werkzeuge, die eigentlich Workarounds waren.

## Web-Office zu zweit

Im Web-Office habe ich zwei Nutzer nebeneinander gezeigt, links Alan, rechts Dennis. Was rechts getippt wird, erscheint links live. So funktioniert das für Texte, Tabellen und Präsentationen, also alle Dokumenttypen, die Collabora bedient.

## Admin ohne Einblick

Zum Schluss die Verwaltung. Ein Admin sieht, welche Spaces es auf dem Server gibt, wer sie verwaltet und wann sie zuletzt geändert wurden. In die Spaces hineinschauen kann er nicht. In der Schule gibt es zum Beispiel einen Space der Schulpsychologie, im Unternehmen einen für die Personalabteilung mit Verträgen und Gehältern. Der Admin soll die Inhalte nicht sehen, aber aufräumen können: Wurde ein Space seit einem Jahr nicht angefasst, schreibt er die Verwalterin an und fragt, ob er noch gebraucht wird. Wir achten darauf, dass Informationen nur bei den richtigen Leuten ankommen.

Ausprobieren kann man das selbst auf demo.opencloud.eu oder mit einer eigenen Installation, die mit Docker schnell eingerichtet ist. Bei uns im Team betreiben alle eine eigene OpenCloud, zu Hause oder bei einem Hoster ihres Vertrauens.

## Quellen

- [Mehr Kontrolle in der Cloud: OpenCloud für sichere Dateiverwaltung](https://www.youtube.com/watch?v=yylbtA_ptBI), ETES GmbH, YouTube
- [Webinar mit ETES: OpenCloud für sichere Dateiverwaltung](https://opencloud.eu/de/news/webinar-mit-etes-opencloud-fuer-sichere-dateiverwaltung), OpenCloud
- [OpenCloud Demo](https://demo.opencloud.eu), OpenCloud
- [OpenCloud auf GitHub](https://github.com/opencloud-eu), OpenCloud
