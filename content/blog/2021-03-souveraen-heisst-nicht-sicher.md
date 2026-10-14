---
date: 2021-03-28
title: "Souverän heißt nicht sicher"
kicker: "Exchange-Lücke und OVH-Brand"
description: "Die Exchange-Lücken und der Brand im OVH-Rechenzentrum zeigen: Digitale Souveränität macht keinen Server sicherer, sondern verlangt eigene Betriebsarbeit."
categories: [Tech, Souveränität]
slug: souveraen-heisst-nicht-sicher
---

Mehr als 9000 Geschäftsführungen mittelständischer Unternehmen haben Anfang März Post vom Bundesamt für Sicherheit in der Informationstechnik bekommen. Das BSI hat sie schriftlich aufgefordert, ihre Exchange-Server zu aktualisieren, weil es auf Grundlage öffentlich einsehbarer Scans davon ausging, dass deren Systeme angreifbar und mit hoher Wahrscheinlichkeit bereits infiziert sind. Briefe auf Papier sind ein ungewöhnliches Mittel der IT-Sicherheit. Sie zeigen, wie wenig das Amt darauf vertraute, die Betroffenen auf anderem Weg zu erreichen. Am 9. März rief es die „IT-Bedrohungslage rot“ aus. Mindestens 26.000 Exchange-Server in Deutschland seien direkt aus dem Internet erreichbar und verwundbar, bei ihnen sei von einer Kompromittierung auszugehen. Mindestens ebenso viele weitere ließen sich nicht sicher einordnen.

Am 2. März hatte Microsoft mitgeteilt, dass eine Gruppe, die das Unternehmen Hafnium nennt und in China verortet, bis dahin unbekannte Schwachstellen in Exchange Server ausnutzt, der Version des Mailservers, die Unternehmen selbst betreiben. Die Angreifer verschafften sich Zugang, legten eine Hintertür an und zogen über sie Daten aus den Netzen ihrer Opfer. Microsoft veröffentlichte am selben Tag Sicherheitsupdates und riet dringend, sie sofort einzuspielen. Ein Hinweis darauf, dass andere Produkte des Konzerns betroffen seien, lag nach Microsofts Darstellung nicht vor. Eine Woche später brannte in Straßburg ein Rechenzentrum des französischen Anbieters OVH, eines der größten Internetdienstleister Europas. Das Gebäude SBG-2 wurde zerstört, Teile des benachbarten SBG-1 ebenfalls. Websites wie die des Centre Pompidou waren nicht mehr erreichbar. OVH empfahl betroffenen Kunden, ihren Plan für den Katastrophenfall zu aktivieren.

## Zwei Fälle, die nicht ins Bild passen

Beide Ereignisse treffen eine Debatte, die seit dem Urteil des Europäischen Gerichtshofs zum Privacy Shield im vergangenen Sommer an Schärfe gewonnen hat. Wer personenbezogene Daten bei amerikanischen Anbietern speichert, steht seitdem vor einer Rechtsfrage, auf die es keine beruhigende Antwort gibt. Die naheliegende Reaktion ist der Rückzug auf eigene Server oder zu europäischen Anbietern. Diese Reaktion ist rechtlich gut begründet. Sie wird problematisch, sobald sie mit dem Versprechen verbunden wird, die Daten seien dort auch sicherer.

Der Exchange-Fall widerlegt dieses Versprechen nicht durch die Lücken selbst, denn Fehler gibt es in jeder Software. Er widerlegt es durch die Zahl der Server, auf denen sie offenstanden. Das BSI hat darauf hingewiesen, dass tausende Systeme noch Schwachstellen aufweisen, die seit über einem Jahr bekannt sind, oft bei kleinen und mittleren Unternehmen. Hinzu kommt, dass Exchange in vielen Netzen weitreichende Rechte im Verzeichnisdienst besitzt, sodass ein übernommener Mailserver den Weg ins gesamte Unternehmensnetz öffnen kann. Wer den eigenen Server für die souveräne Lösung hält, hat dann zwar die Kontrolle über seine Daten, teilt sie aber mit einem Angreifer, der sie ebenfalls hat.

## Was der Hersteller versäumt hat

Gegen diese Lesart lässt sich einwenden, dass die Betreiber nicht allein die Schuld tragen. Günter Born hat für heise rekonstruiert, wie lange Microsoft von den Lücken wusste. Sicherheitsforscher der taiwanischen Firma Devcore meldeten die erste Schwachstelle am 5. Januar. Die Sicherheitsfirma Volexity beobachtete bereits am 6. Januar Angriffe über eine damals unbekannte Lücke. Ende Januar meldeten weitere Firmen aktive Angriffe, ein Update kam erst Anfang März. Zunächst stellte Microsoft die Bedrohung als gering dar. Wer proprietäre Software im eigenen Haus betreibt, bleibt damit in einem entscheidenden Punkt abhängig. Er kann den Fehler weder selbst finden noch selbst beheben und muss warten, bis der Hersteller liefert.

Der Einwand ist berechtigt, er verschiebt aber nur die Frage. Offener Code, den Dritte prüfen und notfalls selbst korrigieren können, verringert diese Abhängigkeit. Er nimmt dem Betreiber nicht die Arbeit ab, ein Update am selben Tag einzuspielen und anschließend zu prüfen, ob sich ein Angreifer bereits eingenistet hat. Das CERT-Bund weist ausdrücklich darauf hin, dass die Updates eine erfolgte Infektion nicht beseitigen. Diese Arbeit fällt bei jedem Server an, unabhängig davon, unter welcher Lizenz die Software steht. Ein Unternehmen, das sie nicht leisten kann, gewinnt mit dem Umstieg auf offene Software rechtliche Kontrolle, aber keine Sicherheit.

## Ein europäischer Anbieter brennt

Der Brand in Straßburg berührt die andere Hälfte des Souveränitätsversprechens. OVH ist das Unternehmen, das in der europäischen Debatte als Beleg dafür gilt, dass es Alternativen zu den amerikanischen Hyperscalern gibt. Über die Ursache des Feuers war in den ersten Tagen nichts bekannt. Nichts spricht dafür, dass ein amerikanischer Anbieter gegen einen Brand gefeit wäre. Der Fall zeigt etwas Einfacheres: Ein Rechenzentrum ist ein Gebäude, das brennen kann. Wer seine Daten und seine Sicherungen am selben Ort hält, verliert im Ernstfall beides. Die Empfehlung, den Plan für den Katastrophenfall zu aktivieren, setzt voraus, dass es einen gibt. Ob die Sicherungen in einem anderen Rechenzentrum liegen, entscheidet nicht der Anbieter, sondern der Kunde, der dafür bezahlen muss.

Die übliche Gegenrechnung lautet, dass ein Hyperscaler mit Rechenzentren in mehreren Verfügbarkeitszonen und eigenen Sicherheitsteams solche Risiken besser beherrscht als ein mittelständischer Betrieb. Diese Rechnung bleibt technisch richtig. Seit dem vergangenen Sommer steht ihr eine Rechtsfrage gegenüber, die sich mit Technik nicht beantworten lässt. Wer aus guten Gründen auf eigene Server oder europäische Anbieter setzt, entscheidet sich deshalb nicht für mehr Sicherheit, sondern für eine andere Verteilung der Verantwortung. Ein Teil der Arbeit, die ein großer Anbieter mit eigenen Sicherheitsteams erledigt, wandert ins eigene Haus oder zum kleineren Dienstleister.

## Zwei Eigenschaften, zwei Budgets

Souveränität und Sicherheit sind verschiedene Eigenschaften eines Systems. Souveränität beschreibt, wer über Daten und Software verfügt, welches Recht gilt und ob sich ein Anbieter wechseln lässt. Sicherheit beschreibt, ob ein Angreifer oder ein Feuer diese Verfügung zunichtemachen kann. Ein Argument, das beides gleichsetzt, schadet der Sache, für die es eintritt. Wird ein Unternehmen nach dem Umzug auf eigene Server erpresst, weil niemand die Updates eingespielt hat, wird der nächste Vorstand die Souveränität für den Fehler halten und nicht den fehlenden Betrieb.

Wer digitale Souveränität ernst meint, wird sie deshalb mit einem Betriebskonzept verbinden müssen, das die Arbeit einplant, die der Hyperscaler bisher unsichtbar erledigt hat: Updates innerhalb von Stunden statt Wochen, Sicherungen an einem zweiten Standort, regelmäßige Prüfungen, ob ein Wiederanlauf funktioniert. Für viele Unternehmen im Mittelstand ist das mehr, als ihre IT-Abteilung leisten kann. Die ehrliche Antwort darauf liegt nicht im Verzicht auf Souveränität, sondern in Anbietern, die den Betrieb offener Software professionell übernehmen und dabei austauschbar bleiben. Ohne sie wird Souveränität ein Versprechen bleiben, das beim ersten Brief des BSI oder beim ersten Brand zerbricht.

## Quellen

- [New nation-state cyberattacks](https://blogs.microsoft.com/on-the-issues/2021/03/02/new-nation-state-cyberattacks/), Tom Burt, Microsoft On the Issues, 2021-03-02
- [Exchange-Lücken: BSI sieht hierzulande zehntausende Server betroffen](https://www.heise.de/news/Exchange-Luecken-BSI-sieht-hierzulande-zehntausende-Server-betroffen-5073716.html), Stefan Krempl, heise online, 2021-03-06
- [Exchange-Lücken: BSI ruft "IT-Bedrohungslage rot" aus](https://www.heise.de/news/Exchange-Luecken-BSI-ruft-IT-Bedrohungslage-rot-aus-5075457.html), Jürgen Schmidt, heise online, 2021-03-09
- [Der Hafnium Exchange-Server-Hack: Anatomie einer Katastrophe](https://www.heise.de/news/Der-Hafnium-Exchange-Server-Hack-Anatomie-einer-Katastrophe-5077269.html), Günter Born, heise online, 2021-03-11
- [Cloud-Dienstleister OVH: Feuer zerstört Rechenzentrum, ein weiteres beschädigt](https://www.heise.de/news/OVH-Feuer-zerstoert-Rechenzentrum-in-Strassburg-ein-weiteres-beschaedigt-5076320.html), Martin Holland, heise online, 2021-03-10
- [Der Gerichtshof erklärt den Beschluss 2016/1250 über die Angemessenheit des vom EU-US-Datenschutzschild gebotenen Schutzes für ungültig](https://curia.europa.eu/jcms/upload/docs/application/pdf/2020-07/cp200091de.pdf) (Pressemitteilung Nr. 91/20), Gerichtshof der Europäischen Union, 2020-07-16
- [OVH: Großbrand in Datenzentrum in Straßburg sorgt für Störungen](https://www.spiegel.de/netzwelt/web/ovh-grossbrand-in-datenzentrum-in-strassburg-sorgt-fuer-stoerungen-a-dff1fc32-8bd0-4305-a026-b6221e079455), DER SPIEGEL, 2021-03-10
