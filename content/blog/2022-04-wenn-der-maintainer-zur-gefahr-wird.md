---
date: 2022-04-30
title: "Wenn der Maintainer zur Gefahr wird"
kicker: "Protestware"
description: "Die Fälle node-ipc und colors/faker zeigen: Open-Source-Lieferketten hängen am Vertrauen in Maintainer, die Firmen wie Lieferanten absichern müssen."
categories: [Tech, Open Source, Souveränität]
slug: wenn-der-maintainer-zur-gefahr-wird
---

Wer in diesen Wochen mit dem Kommandozeilenwerkzeug des JavaScript-Frameworks Vue.js arbeitete, hatte eine Bibliothek namens node-ipc auf dem Rechner, ohne es zu wissen. Sie steckte zwei Ebenen tief im Abhängigkeitsbaum, eingebunden über Komponenten, aus denen das Werkzeug besteht. Am 7. März erschien eine neue Version dieser Bibliothek, deren Code in zufälligen Abständen den Standort des Rechners über dessen IP-Adresse abfragte. Lag er in Russland oder Belarus, überschrieb der Code Dateien im aktuellen Verzeichnis, in den darüberliegenden Verzeichnissen und ab der Wurzel des Dateisystems mit einem Herz-Emoji. So hat es die Sicherheitsfirma Snyk am 16. März rekonstruiert. GitHub hat die Versionen 10.1.1 und 10.1.2 am selben Tag als kritische Sicherheitslücke mit 9,8 von 10 Punkten eingestuft und festgehalten, dass der Schadcode vom Maintainer selbst eingebracht wurde. Die Version, die Vue.js einband, enthielt nicht diesen Code, wohl aber eine zweite Zugabe desselben Entwicklers.

Der Entwickler wollte damit nach eigener Darstellung gegen den russischen Angriff auf die Ukraine protestieren. Ein Paket namens peacenotwar, das er Mitte März als Abhängigkeit hinzufügte, legte auf den Desktops der Nutzer eine Friedensbotschaft ab und sollte nach seiner Beschreibung zugleich zeigen, warum es wichtig ist, die eigenen Node-Module unter Kontrolle zu haben. In den Berichten über den Fall heißt das Phänomen Protestware.

## Der zweite Fall in einem Quartal

Es ist der zweite Fall dieser Art in diesem Jahr. Anfang Januar hatte der Entwickler der npm-Bibliotheken colors und faker eine Endlosschleife in seinen Code eingebaut, die Anwendungen, die diese Bibliotheken nutzen, sinnlose Zeichenfolgen ausgeben ließ. Nach dem Bericht von BleepingComputer wurde colors damals über 20 Millionen Mal pro Woche heruntergeladen, fast 19.000 Projekte hingen davon ab, darunter Amazons Cloud Development Kit. Der Protest richtete sich in diesem Fall nicht gegen einen Krieg, sondern gegen Konzerne, die kostenlose Arbeit nutzen, ohne etwas zurückzugeben. Bereits im November 2020 hatte der Entwickler angekündigt, Fortune-500-Unternehmen nicht länger mit seiner Gratisarbeit zu unterstützen. Er forderte sie auf, ihm entweder einen sechsstelligen Jahresvertrag anzubieten oder das Projekt abzuspalten.

Die beiden Fälle haben unterschiedliche Motive und eine gemeinsame Struktur. Eine einzelne Person, die ein viel genutztes Paket pflegt, entscheidet, dass ihr Code etwas anderes tun soll als bisher, woraufhin Tausende Projekte diese Entscheidung beim nächsten Update automatisch übernehmen. Linus Neumann hat die Lage im Logbuch:Netzpolitik Anfang April mit einem Bild beschrieben, das jeder kennt, der ein Node.js-Projekt betreut. Man bindet drei Pakete ein, die jeweils Dutzende weitere mitbringen, bis aus wenigen Abhängigkeiten Hunderte geworden sind, über die niemand mehr einen Überblick hat. Neumann nennt das eine Dependency-Hölle, in der ein Prüfwerkzeug nach einem Monat Pause für vierhundert Pakete Updates meldet, acht davon Sicherheitsupdates.

## Von der Fahrlässigkeit zur Absicht

Im Dezember hat Log4Shell gezeigt, was geschieht, wenn eine weit verbreitete Bibliothek einen schweren Fehler enthält. Das Bundesamt für Sicherheit in der Informationstechnik hat damals die Warnstufe Rot ausgerufen und darauf hingewiesen, dass eine solche Bibliothek tief in der Architektur unzähliger Produkte verankert ist, sodass niemand vollständig überblickt, welche davon verwundbar sind. Der Fall ließ sich als Folge von Überlastung und Unterfinanzierung lesen, also als Fahrlässigkeit, die aus Mangel entsteht.

Protestware verschiebt diese Debatte. Sie zeigt, dass eine Lieferkette, die auf der Arbeit Einzelner beruht, nicht nur an deren Fehlern hängt, sondern an deren Absichten. Ein Maintainer kann eine Bibliothek über Jahre zuverlässig pflegen und sie an einem beliebigen Tag zum Werkzeug seiner politischen Überzeugung machen. Dass diese Überzeugung im Fall von node-ipc vielen sympathisch sein mag, ändert nichts daran, dass die überschriebenen Dateien Entwicklern gehörten, die mit dem Krieg nichts zu tun haben müssen. Ein Mechanismus, der heute einen Protest gegen einen Angriffskrieg transportiert, steht morgen jedem anderen Anliegen offen.

Der naheliegende Einwand lautet, dass beide Vorfälle wegen des offenen Codes rasch entdeckt und analysiert wurden. In einer proprietären Komponente wäre eine vergleichbare Änderung womöglich nie aufgefallen. Der Einwand stimmt, er betrifft aber die Entdeckung und nicht die Ursache. Auch bei proprietärer Software entscheiden am Ende Menschen, was ein Update enthält. Der Unterschied liegt darin, dass ein Unternehmen, das eine Komponente kauft, einen Vertragspartner hat, während ein Unternehmen, das eine Bibliothek aus npm einbindet, sich auf eine Person verlässt, die es nicht kennt, nicht bezahlt und an die es keine Anforderungen stellen kann.

## Was Souveränität hier bedeutet

Daraus folgt nicht, dass Unternehmen Open Source meiden sollten. Es folgt, dass sie ihre Abhängigkeiten als das behandeln müssen, was sie sind, nämlich Lieferbeziehungen. Wer eine Software betreibt, die auf Hunderten Paketen beruht, braucht ein Verzeichnis dieser Pakete, festgelegte Versionen statt automatischer Aktualisierung auf das jeweils neueste Release und einen Prozess, in dem jemand prüft, was ein Update verändert, bevor es in die eigene Software gelangt. Das ist Handwerk, das in vielen Teams fehlt, weil der Paketmanager den Eindruck erweckt, Abhängigkeiten seien kostenlos.

Dazu kommt eine zweite Konsequenz, die unbequemer ist. Die Pakete, auf die ein Produkt am stärksten angewiesen ist, brauchen Menschen, die sie pflegen und davon leben können. Ein Unternehmen, das diese Menschen bezahlt, sei es über Sponsoring, über Supportverträge oder über eigene Entwickler, die im Projekt mitarbeiten, gewinnt mehr als Wohlwollen. Es gewinnt Einblick in die Entscheidungen, die im Projekt fallen, sowie Einfluss darauf, wer künftig Änderungen freigeben darf. Die Forderung des colors-Entwicklers nach einem sechsstelligen Vertrag war im Ton maßlos und in der Umsetzung destruktiv. In der Sache beschrieb sie ein Verhältnis, das viele Unternehmen bis heute nicht als Abhängigkeit erkennen.

Digitale Souveränität wird in Europa meist als Frage des Rechenzentrums verhandelt, also danach, wo Daten liegen und wessen Recht für sie gilt. Die Vorfälle dieses Frühjahrs zeigen eine zweite Ebene, die tiefer im Stack liegt. Wer nicht weiß, welche Menschen den Code pflegen, auf dem sein Produkt steht, oder nichts dafür tut, dass sie es weiter verlässlich tun können, hat keine souveräne Software. Er hat Software, die so lange funktioniert, wie Fremde es wollen.

## Quellen

- [Embedded Malicious Code in node-ipc](https://github.com/advisories/GHSA-97m3-w2cp-4xx6) (CVE-2022-23812), GitHub Advisory Database, 2022-03-16
- [Alert: peacenotwar module sabotages npm developers in the node-ipc package to protest the invasion of Ukraine](https://snyk.io/blog/peacenotwar-malicious-npm-node-ipc-package-vulnerability/), Liran Tal, Snyk, 2022-03-16
- [Dev corrupts NPM libs 'colors' and 'faker' breaking thousands of apps](https://www.bleepingcomputer.com/news/security/dev-corrupts-npm-libs-colors-and-faker-breaking-thousands-of-apps/), BleepingComputer, 2022-01-09
- [LNP426 Pilgerstätte für Arschgeigen](https://logbuch-netzpolitik.de/lnp426-pilgerstaette-fuer-arschgeigen) (Abschnitt „Open Source Datensabotage“), Tim Pritlove und Linus Neumann, Logbuch:Netzpolitik, 2022-04-02
- [Update: Warnstufe Rot: Schwachstelle Log4Shell führt zu extrem kritischer Bedrohungslage](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2021/211211_log4Shell_WarnstufeRot.html) (mit der vorangegangenen Pressemitteilung vom 2021-12-11), Bundesamt für Sicherheit in der Informationstechnik, 2021-12-16
