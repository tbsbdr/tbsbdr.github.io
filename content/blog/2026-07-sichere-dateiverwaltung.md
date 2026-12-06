---
date: 2026-07-29
title: "Sichere Dateiverwaltung mit OpenCloud"
kicker: "Vortrag · Webinar mit ETES 2026"
description: "OpenCloud im Vergleich mit PHP-basierten Dateiclouds: ohne Datenbank, in Go, für Container gebaut. Und was das für Nutzer und Admins bedeutet: Freigaben mit Passwortregeln, eine Suche, die beim Tippen den Dateiinhalt durchsucht, Spaces, die beim Teamwechsel einfach weitergegeben werden, und einen Admin, der aufräumen kann, ohne in vertrauliche Ordner zu schauen."
teaser: "Dateien gehören dem Space, nicht dem Konto: OpenCloud im Vergleich mit PHP-Clouds und live mit Freigaben, Volltextsuche und Web-Office."
themen: [Vortrag, OpenCloud, UX]
image: images/posts/sichere-dateiverwaltung.svg
slug: sichere-dateiverwaltung
---

> **Vortrag:** „Mehr Kontrolle in der Cloud: OpenCloud für sichere Dateiverwaltung“, Webinar von ETES und OpenCloud, online, 29. Juli 2026, 36 Minuten, Deutsch, mit Christian Gleich (ETES). [Video auf YouTube](https://www.youtube.com/watch?v=yylbtA_ptBI) · [Ankündigung](https://opencloud.eu/de/news/webinar-mit-etes-opencloud-fuer-sichere-dateiverwaltung)
{.vortrag}

ETES aus Stuttgart ist Partner von OpenCloud und lädt regelmäßig zu Webinaren ein. In diesem ging es um Dateiverwaltung, mit Christian Gleich, Leiter Vertrieb bei ETES, und mir.

## PHP gegen Cloud-native

Nextcloud und ownCloud sind PHP-basierte Dateiclouds, Seafile ist ein Sonderfall. OpenCloud stammt aus der ownCloud-Welt: Nachdem das US-Unternehmen Kiteworks ownCloud übernommen hatte, hat die Heinlein Gruppe ownCloud Infinite Scale geforkt.

Von den PHP-Systemen unterscheidet sich OpenCloud in drei Punkten:

- **Architektur:** OpenCloud ist von Anfang an für Container gebaut, besteht aus Microservices und kommt ohne Datenbank aus. Die PHP-Clouds laufen zwar auch in Containern und auf Kubernetes, sind aber nachträglich dorthin gewachsen.
- **Performance:** Bei PHP-Clouds bestimmen PHP und Datenbank stark, wie schnell das System ist. OpenCloud ist in Go geschrieben und auf geringe Last ausgelegt, was bei steigenden Kosten für Rechenleistung zählt.
- **Skalierung:** Wächst eine PHP-Cloud, muss man Ressourcen nachschieben, die Datenbank optimieren und irgendwann clustern. Bei OpenCloud muss man nicht neu aufsetzen, wenn im nächsten Jahr deutlich mehr Leute darauf arbeiten.

Dazu kommt die Zukunftsfähigkeit: eine API für alles, Automatisierung mit Workflows wie n8n und künftig KI-Funktionen.

## Dateien gehören dem Space

Die Grundfunktionen kennt man aus jeder Dateicloud: Dateien über Web, Desktop und Mobil-Apps speichern, Versionen wiederherstellen, intern und extern teilen, auch per Federation mit der OpenCloud eines Geschäftspartners. Neu für alle, die von ownCloud oder Nextcloud kommen, sind die Spaces. Der entscheidende Unterschied: Die Dateien gehören dem Space und nicht einem einzelnen Nutzerkonto. Verlässt jemand das Team, bleiben die Dateien, wo sie sind. Das geht in die Richtung dessen, was man von SharePoint kennt.

Außerdem unterstützt OpenCloud Keycloak direkt für Single Sign-on und bringt Collabora Online als Web-Office im Browser mit, ebenfalls Open Source und selbst gehostet, unabhängig vom Betriebssystem der Endgeräte.

## Datenschutz und Passwortregeln

OpenCloud ist eine deutsche Lösung. Für die Compliance gibt es Exporte personenbezogener Daten für Artikel 20 der DSGVO, Virenschutz, Audit-Logs und Passwortregeln. Die Passwortregeln zählen vor allem beim Teilen: Ein öffentlicher Link ohne Passwort und Ablaufdatum gibt die Daten jedem, der den Link hat. Admins können deshalb vorgeben, dass Links ein Passwort und ein Ablaufdatum brauchen, auch mit Blick auf NIS 2.

## Teilen mit und ohne Konto

OpenCloud gibt es als Android- und iOS-App, als Desktop-Client und im Browser. Der Desktop-Client bindet die Cloud unter Windows wie ein zusätzliches Laufwerk ein. So kann man offline arbeiten und mit Fachanwendungen so wie gewohnt. Die iOS-App nutzen viele, um Fotos zu synchronisieren. Und die Weboberfläche ist für uns auch nur ein weiterer Client.

Ordner teilt man mit anderen Nutzern, wahlweise nur zum Ansehen oder zum Bearbeiten. Das setzt voraus, dass die andere Person ein Konto hat. Oft arbeitet man aber mit Externen wie Zulieferern, die keins haben. Dafür gibt es öffentliche Links. Beim Erstellen generiert OpenCloud gleich ein Passwort, das der Passwortrichtlinie entspricht, falls es eine gibt, zum Beispiel 16 Zeichen mit Sonderzeichen. Admins können das anpassen oder ganz abschalten. Freigaben gehen natürlich auch an ganze Gruppen.

## Suche beim Tippen

Weil sich niemand gern durch tiefe Ordnerbäume klickt, haben wir viel Wert auf die Suche gelegt. Mit jedem Tastenanschlag aktualisiert sich das Ergebnis. Wer nach „Rabbit“ sucht, bekommt auch Dateien, in deren Inhalt das Wort steht. Das ist Volltextsuche. Wer nur im Dateinamen suchen will, schränkt das mit einem Filter ein. Die Filter kommen manchen vielleicht von Google Drive bekannt vor. Das ist Absicht: Wir erfinden das Rad nicht neu, wer OpenCloud zum ersten Mal öffnet, soll sich sofort zu Hause fühlen.

## Spaces weitergeben wie einen Schlüssel

Einen Space kann man mit einem Bild oder Emoji versehen und mit anderen teilen. Dabei gibt es eine zusätzliche Rolle: „Can manage“. Wer einen Space verwaltet, hat eine Art Hausmeisterfunktion. Sie oder er entscheidet, wer Zugriff hat, und kümmert sich um die Quota. Ein Space kann mehrere Verwalter haben, und das ist wichtig, wenn Leute die Organisation verlassen.

Ein Beispiel aus Schulen: Lehrerinnen legen Spaces an. Zum Schuljahreswechsel fügen sie die nachfolgende Lehrerin als Mitglied hinzu, geben ihr die Rolle „Can manage“ und entfernen sich selbst. Damit ist der Space übergeben. Die Idee dahinter ist Self-Service. Unser übergeordnetes Ziel ist, den Admins das Leben so einfach wie möglich zu machen, und dazu gehören wenige Support-Tickets. In der alten Welt musste man für so eine Übergabe ein Ticket aufmachen, und um die Lösung herum gab es Werkzeuge, die eigentlich Workarounds waren.

## Web-Office zu zweit

Im Web-Office arbeiten mehrere Leute gleichzeitig am selben Dokument. Was eine Person tippt, sieht die andere live. So funktioniert das für Texte, Tabellen und Präsentationen, also alle Dokumenttypen, die Collabora bedient.

## Admin ohne Einblick

Ein Admin sieht, welche Spaces es auf dem Server gibt, wer sie verwaltet und wann sie zuletzt geändert wurden. In die Spaces hineinschauen kann er nicht. In der Schule gibt es zum Beispiel einen Space der Schulpsychologie, im Unternehmen einen für die Personalabteilung mit Verträgen und Gehältern. Der Admin soll die Inhalte nicht sehen, aber aufräumen können: Wurde ein Space seit einem Jahr nicht angefasst, schreibt er die Verwalterin an und fragt, ob er noch gebraucht wird. Wir achten darauf, dass Informationen nur bei den richtigen Leuten ankommen.

Ausprobieren kann man das selbst auf demo.opencloud.eu oder mit einer eigenen Installation, die mit Docker schnell eingerichtet ist. Bei uns im Team betreiben alle eine eigene OpenCloud, zu Hause oder bei einem Hoster ihres Vertrauens.

## Quellen

- [Mehr Kontrolle in der Cloud: OpenCloud für sichere Dateiverwaltung](https://www.youtube.com/watch?v=yylbtA_ptBI), ETES GmbH, YouTube
- [Webinar mit ETES: OpenCloud für sichere Dateiverwaltung](https://opencloud.eu/de/news/webinar-mit-etes-opencloud-fuer-sichere-dateiverwaltung), OpenCloud
- [OpenCloud Demo](https://demo.opencloud.eu), OpenCloud
- [OpenCloud auf GitHub](https://github.com/opencloud-eu), OpenCloud
