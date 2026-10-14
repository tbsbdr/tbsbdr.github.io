---
date: 2015-06-27
title: "Die Werbebranche hat sich das selbst eingebrockt"
kicker: "Content-Blocker in Safari"
description: "Apples Content-Blocker für Safari zeigen am Streit um Adblock Plus, dass die Werbebranche ihr eigenes Nutzerproblem selbst verursacht hat."
categories: [Mobile, Plattformen]
slug: die-werbebranche-hat-sich-das-selbst-eingebrockt
---

In Apples Pressemitteilung zur Vorstellung von iOS 9 auf der Entwicklerkonferenz WWDC kamen sie am 8. Juni nicht vor. Apple schrieb dort über eine klügere Siri, über Multitasking auf dem iPad und über eine neue App namens News, in der Verlage wie Condé Nast oder die New York Times ihre Artikel in einem eigenen Apple-Format anbieten sollen. Erst in der Dokumentation für Entwickler fand sich eine Neuerung, die für das mobile Web folgenreicher sein dürfte als alles, was Apple hervorhob: Safari auf dem iPhone und dem iPad akzeptiert ab dem Herbst Erweiterungen, mit denen sich Inhalte blockieren lassen. Gemeint sind vor allem Werbung und die Skripte, mit denen Werbenetzwerke Nutzer über Websites hinweg verfolgen.

Am 12. Juni hat Benjamin Poulain im Blog des WebKit-Projekts beschrieben, wie die Technik funktioniert und warum Apple sie gebaut hat. Bisher laufen Werbeblocker als JavaScript-Erweiterungen im Browser mit und prüfen jede einzelne Anfrage, während eine Seite lädt. Das kostet nach Poulains Darstellung viel Energie und damit Akkulaufzeit, verlängert die Ladezeit und kann große Mengen Arbeitsspeicher belegen. Die neuen Content-Blocker beschreiben ihre Regeln dagegen vorab in einer JSON-Datei, die WebKit in ein effizientes Format übersetzt und für jede Anfrage auswertet. Die Regeln können das Laden einer Ressource verhindern, Cookies aus einer Anfrage entfernen oder Elemente einer Seite ausblenden. Safari übermittelt dabei nach Apples Angaben keine Informationen darüber, welche Seiten ein Nutzer besucht, an den Anbieter der Erweiterung. Poulain schreibt, die Funktionen seien mit dem Ziel entwickelt worden, mehr Kontrolle über die Privatsphäre zu ermöglichen.

## Ein Streit, der in Deutschland vor Gericht geführt wird

In Deutschland ist der Konflikt um Werbeblocker seit Monaten ein Rechtsstreit. Am 21. April hat das Landgericht Hamburg eine Klage von Zeit Online und dem Handelsblatt gegen die Firma Eyeo abgewiesen, die Adblock Plus herstellt. Die Verlage hatten argumentiert, die Software greife unzulässig in ihr Geschäft ein. Ihr Anwalt verglich das Geschäftsmodell von Eyeo mit Wegelagerei, weil das Unternehmen sich dafür bezahlen lässt, bestimmte Werbung als „akzeptabel“ durchzulassen. Auf dieser Liste stehen nach Angaben aus dem Verfahren Google, Microsoft, Amazon und United Internet. Eyeos Anwältin hielt dagegen, dass viele Angebote ohne Werbeblocker kaum noch benutzbar seien. Die Richter verwiesen auf Medien, die ihre Inhalte werbefrei hinter einer Bezahlschranke anbieten.

Die Werbewirtschaft reagiert auf die wachsende Zahl blockierender Nutzer mit Appellen und mit Technik. Ein ehemaliger Google-Mitarbeiter, Ben Barokas, will mit seinem Startup Sourcepoint Leser erst um Zustimmung zur Werbung bitten und Blocker notfalls technisch umgehen. Das Blockieren selbst nennt er Erpressung. Als faires Angebot schwebt ihm etwa vor, dass ein Leser für drei kostenlose Artikel drei Werbebanner akzeptiert. Wer einem solchen Handel zugestimmt hat und trotzdem blockiert, handelt nach seiner Ansicht illegal. Dass Leser Werbung als Belastung empfinden könnten, die nichts mit Fairness zu tun hat, kommt in dieser Logik nicht vor.

## Ein Problem, das sich die Branche selbst geschaffen hat

Die Empörung der Branche wäre überzeugender, wenn das Problem, das Werbeblocker lösen, nicht von ihr selbst geschaffen worden wäre. Viele Nachrichtenseiten laden neben dem Artikel eine lange Reihe von Ressourcen fremder Anbieter: Anzeigen, Tracking-Pixel, Analyse-Skripte, Werkzeuge zur Reichweitenmessung und zur Auslieferung personalisierter Werbung. Auf dem Desktop ist das lästig, auf dem Smartphone mit begrenztem Datenvolumen, schwächerem Prozessor und kleinem Akku wird es zur Zumutung. Hinzu kommt, dass jedes dieser Skripte Daten über den Leser sammeln kann, ohne dass dieser erfährt, wer sie erhält und was mit ihnen geschieht. Dass Nutzer sich dagegen wehren, ist kein Angriff auf den Journalismus, sondern eine Reaktion auf ein Produkt, das ihre Interessen jahrelang ignoriert hat.

Apples Schritt ist deshalb überfällig. Er gibt Nutzern auf der mobilen Plattform, die bisher keine Werbeblocker im Standardbrowser erlaubte, eine Möglichkeit, die sie auf dem Desktop seit Jahren haben. Er tut es zudem auf eine Weise, die Akku, Ladezeit und Privatsphäre schont. Wer seit Jahren beklagt, dass das mobile Web gegenüber Apps zurückfällt, weil Seiten langsam laden und ruckeln, wird anerkennen müssen, dass ein erheblicher Teil dieser Langsamkeit nicht vom Inhalt herrührt, sondern von dem, was um ihn herum geladen wird.

## Die Macht bleibt beim Plattformbetreiber

Das ändert nichts daran, dass hier ein Plattformbetreiber über das Geschäftsmodell anderer entscheidet. Apple kontrolliert, welche Erweiterungen in den App Store gelangen. Damit bestimmt das Unternehmen auch, welche Content-Blocker iPhone-Nutzer installieren können. Zugleich startet Apple mit News ein eigenes Angebot, in dem Verlage ihre Inhalte unter Apples Bedingungen darstellen. Die Frage, ob Apple Werbung im Web schwächt, während es Verlagen eine Alternative innerhalb des eigenen Systems anbietet, ist berechtigt. Sie wird in den kommenden Monaten an Gewicht gewinnen.

Trotzdem unterscheidet sich dieser Fall von den Gelegenheiten, bei denen Apple in den vergangenen Jahren seine Kontrolle zulasten von Entwicklern und Kunden ausgespielt hat. Die Entscheidung, Werbung zu blockieren, trifft am Ende nicht Apple, sondern der Nutzer, der einen Blocker installiert. Apple schafft lediglich die Voraussetzung dafür, in einem Bereich, in dem die Interessen der Nutzer und die des Unternehmens ausnahmsweise zusammenfallen. Verlage und Werbenetzwerke werden deshalb Werbung bauen müssen, die Leser nicht ausspioniert und Seiten nicht lähmt. Das ist eine Produktaufgabe, keine juristische. Hätte die Branche sie früher ernst genommen, hätte Apple sie ihr nicht abnehmen müssen.

## Quellen

- [Apple Previews iOS 9](https://www.apple.com/newsroom/2015/06/08Apple-Previews-iOS-9/), Apple Newsroom, 2015-06-08
- [Werbeblocker für iOS-Safari künftig möglich](https://www.heise.de/news/Werbeblocker-fuer-iOS-Safari-kuenftig-moeglich-2687525.html), Leo Becker, heise online, 2015-06-10
- [Introduction to WebKit Content Blockers](https://webkit.org/blog/3476/content-blockers-first-look/), WebKit-Blog, 2015-06-12
- [Landgericht Hamburg: Adblock Plus darf weiter blocken](https://www.heise.de/news/Landgericht-Hamburg-Adblock-Plus-darf-weiter-blocken-2616148.html), Torsten Kleinz, heise online, 2015-04-21
- [Google-Ex sagt Adblockern den Kampf an](https://www.heise.de/news/Google-Ex-sagt-Adblockern-den-Kampf-an-2718401.html), Tilman Wittenhorst, heise online, 2015-06-20
