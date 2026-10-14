---
date: 2023-12-25
title: "Auch im eigenen Rechenzentrum abhängig"
kicker: "Broadcom und VMware"
description: "Broadcoms Ende der VMware-Dauerlizenzen zeigt, dass auch der Betrieb im eigenen Rechenzentrum nicht vor Abhängigkeit von einem Softwarehersteller schützt."
categories: [Markt, Souveränität]
slug: auch-im-eigenen-rechenzentrum-abhaengig
---

Vereinfachung nennt es der Hersteller. „VMware by Broadcom Dramatically Simplifies Offer Lineup and Licensing Model“ lautet die Überschrift des Beitrags, mit dem Krish Prasad, der bei VMware die Sparte für Cloud Foundation leitet, am 11. Dezember die Kunden über die Folgen der Übernahme informiert hat. Die Produktpalette schrumpft auf zwei Hauptangebote, VMware Cloud Foundation für große Umgebungen und die neue vSphere Foundation für mittlere und kleinere, ergänzt um zwei Ausgaben für begrenzte Anforderungen. Wichtiger als die neue Ordnung ist ein Satz weiter unten: Ab sofort verkauft VMware keine Dauerlizenzen mehr. Auch die Verlängerung von Support- und Wartungsverträgen für bestehende Dauerlizenzen endet.

Für Unternehmen, die ihre Server mit VMware virtualisieren, bedeutet das mehr, als die freundliche Sprache des Beitrags vermuten lässt. Bestehende Dauerlizenzen mit laufendem Supportvertrag können weiter genutzt werden, schreibt VMware. Läuft der Vertrag aus, lässt er sich nicht mehr verlängern. Mit ihm enden Updates und Sicherheitskorrekturen. Wer seine Virtualisierung über Jahre als gekauftes Gut betrachtet hat, muss sie künftig mieten oder ersetzen. Broadcom will Kunden beim Eintausch ihrer Dauerlizenzen gegen Abonnements mit Preisanreizen entgegenkommen.

## Ein angekündigter Kurs

Wer sich über diese Nachricht empört, hat Gründe dafür. Überraschen kann sie kaum. Als Broadcom im Mai 2022 die Übernahme von VMware für rund 61 Milliarden Dollar ankündigte, stand in der Pressemitteilung, worum es ging. Broadcom verwies auf seine Erfolgsbilanz beim Kauf etablierter, geschäftskritischer Plattformen und nannte ein konkretes Ziel: Innerhalb von drei Jahren nach Abschluss sollte die Übernahme das bereinigte operative Ergebnis um etwa 8,5 Milliarden Dollar steigern.

Ein Ziel dieser Größenordnung lässt sich nicht durch Kostensenkungen allein erreichen. Es setzt voraus, dass die bestehenden Kunden mehr zahlen, also Kunden, die das Produkt bereits im Einsatz haben und deren gesamte Serverlandschaft darauf beruht. Am 22. November hat Broadcom die Übernahme abgeschlossen, keine drei Wochen später kam die Umstellung auf Abonnements. Wer die Ankündigung von 2022 gelesen hatte, konnte wissen, was kommt, wenn auch nicht wann und in welcher Form.

## Was Wohland über den Kauf von Abhängigkeit sagt

Gerhard Wohland und Matthias Wiemeyer haben in den „Denkwerkzeugen der Höchstleister“ ein Raster beschrieben, das diesen Fall präziser fasst als die Klage über einen gierigen Konzern. Schale ist alles, was sich über eine Marktschnittstelle kaufen lässt, Kern der Rest. Schale zu kaufen ist vernünftig, solange es tatsächlich einen Markt gibt, auf dem man den Lieferanten wechseln kann. Wer dagegen Leistungen bezieht, für die es diesen Markt nicht gibt, gerät in eine Abhängigkeit. Für diesen Fall hält Wohland lakonisch fest: „Meist wird der Käufer zur gemolkenen Kuh.“ (S. 63)

Virtualisierungssoftware war beim Kauf vor zehn oder fünfzehn Jahren Schale. Es gab mehrere Anbieter, unter denen VMware vielen als der ausgereifteste galt. Mit jedem Jahr im Betrieb hat sich das verändert. Auf der Plattform liegen heute Hunderte virtuelle Maschinen, die Datensicherung ist auf ihre Schnittstellen abgestimmt, Überwachung und Automatisierung sind auf sie zugeschnitten. Das Wissen der Administratoren betrifft vor allem dieses eine Produkt. Der Markt, der beim Kauf existierte, ist für den einzelnen Kunden verschwunden, weil die Kosten eines Wechsels höher sind als fast jede Preiserhöhung. Aus Schale ist eine Abhängigkeit geworden, die sich wie Kern verhält, ohne dass irgendjemand das je entschieden hätte.

## Der eigene Keller schützt nicht

Für die Debatte über digitale Souveränität ist an diesem Fall vor allem bemerkenswert, wen er trifft. Seit Jahren wird darüber gestritten, ob Unternehmen ihre Daten den großen amerikanischen Cloud-Anbietern anvertrauen sollen. Viele Mittelständler, Verwaltungen und Kliniken haben sich bewusst für das eigene Rechenzentrum entschieden, um unabhängig zu bleiben. Nun zeigt sich, dass die eigenen Server keine Unabhängigkeit herstellen, wenn auf ihnen eine Software läuft, deren Hersteller die Bedingungen einseitig ändern kann. Die Abhängigkeit liegt nicht im Standort der Hardware, sondern in der Schicht, die zwischen Hardware und Anwendungen vermittelt.

Dass es Alternativen gibt, hat 37signals in diesem Jahr gezeigt. Das Unternehmen hat seine Anwendungen aus der Cloud auf eigene Server geholt und teilt diese mit KVM, einer quelloffenen Virtualisierung, in isolierte virtuelle Maschinen auf. Daraus folgt nicht, dass jeder VMware-Kunde morgen wechseln kann. Ein Umzug kostet Zeit, Geld und Wissen, das vielen Betriebsteams fehlt. Genau darauf beruht Broadcoms Rechnung. Es folgt aber, dass die Abhängigkeit kein Naturgesetz war, sondern das Ergebnis vieler einzelner Entscheidungen, bei denen die Kosten eines späteren Wechsels nie mitgerechnet wurden.

Man muss Broadcom für diesen Schritt nicht verurteilen. Das Unternehmen tut, was es angekündigt hat. Es nutzt eine Marktlage, die seine Kunden selbst mit herbeigeführt haben. Vorwerfen lassen müssen sich die Verantwortlichen in vielen IT-Abteilungen eher, dass sie Infrastruktur über Jahre eingekauft haben, als gäbe es kein Ende der Beziehung. Wer künftig über Software entscheidet, auf der der Betrieb ganzer Rechenzentren ruht, wird deshalb neben Preis und Funktionsumfang fragen müssen, was ein Ausstieg kosten würde, auf welchen offenen Formaten und Schnittstellen die Plattform beruht und wem der Hersteller in fünf Jahren gehören könnte. Ein Exit-Plan, der nie gebraucht wird, ist billiger als einer, den man in drei Wochen erst erfinden muss.

## Quellen

- [VMware by Broadcom Dramatically Simplifies Offer Lineup and Licensing Model](https://web.archive.org/web/20231212012535/https://news.vmware.com/company/vmware-by-broadcom-business-transformation), Krish Prasad, VMware News and Stories, 2023-12-11
- [Broadcom Completes Acquisition of VMware](https://web.archive.org/web/20231123033915/https://investors.broadcom.com/news-releases/news-release-details/broadcom-completes-acquisition-vmware), Broadcom, 2023-11-22
- [Broadcom to Acquire VMware for Approximately $61 Billion in Cash and Stock](https://web.archive.org/web/20220526111054/https://investors.broadcom.com/news-releases/news-release-details/broadcom-acquire-vmware-approximately-61-billion-cash-and-stock), Broadcom, 2022-05-26
- [We have left the cloud](https://world.hey.com/dhh/we-have-left-the-cloud-251760fb), David Heinemeier Hansson, HEY World, 2023-06-23
- [Denkwerkzeuge der Höchstleister](https://www.kulturkaufhaus.de/de/detail/ISBN-9783934900110/Wohland-Gerhard/Denkwerkzeuge-der-H%C3%B6chstleister) (Verlagsangaben zur 3. Auflage; Kaufen oder selbst machen S. 59 bis 65), Gerhard Wohland und Matthias Wiemeyer, UniBuch Verlag, 2012-10-20
