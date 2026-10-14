---
date: 2024-05-11
title: "Der Maintainer war allein"
kicker: "xz-Hintertür"
description: "Die xz-Hintertür zeigt am überlasteten Maintainer Lasse Collin, dass fehlende Organisation in Open-Source-Projekten Angriffe erleichtert."
categories: [Open Source, Tech, Org]
slug: der-maintainer-war-allein
---

Am Anfang standen SSH-Anmeldungen, die zu viel Rechenzeit brauchten, sowie Fehlermeldungen eines Speicherprüfwerkzeugs. Andres Freund, einem Entwickler, der auf Testsystemen mit der Entwicklungsversion von Debian arbeitete, kam das über einige Wochen merkwürdig vor, bis er der Ursache nachging. Am 29. März schrieb er auf der Mailingliste oss-security, das Repository der Kompressionsbibliothek xz und ihre veröffentlichten Quellpakete seien mit einer Hintertür versehen worden. Ein Teil des Schadcodes stecke nur in den verteilten Archiven und nicht im öffentlich einsehbaren Quellcode.

Die Hintertür zielte auf den SSH-Server zahlreicher Linux-Distributionen, die ihren sshd über systemd indirekt mit der Bibliothek liblzma verknüpfen. Sie hätte einem Angreifer erlaubt, auf betroffenen Servern ohne Anmeldung Befehle auszuführen. Dass sie entdeckt wurde, bevor sie in stabile Versionen großer Distributionen gelangte, verdankt sich einem Zufall und der Hartnäckigkeit eines Einzelnen, der eine Verzögerung im Bereich von Sekundenbruchteilen nicht auf sich beruhen lassen wollte.

## Zwei Jahre Geduld

Seit Ende März ist rekonstruiert worden, wie die Hintertür in die Bibliothek gelangte, am ausführlichsten in einer Zeitleiste von Russ Cox. Ein Mitwirkender unter dem Namen „Jia Tan“ schickte ab Herbst 2021 unauffällige, brauchbare Patches an die Mailingliste des Projekts. Im Frühjahr 2022 tauchten weitere Namen auf, die sich über das langsame Tempo beschwerten und den langjährigen Maintainer Lasse Collin drängten, die Verantwortung abzugeben. Der Fortschritt werde erst kommen, wenn es einen neuen Maintainer gebe, schrieb einer von ihnen im Juni 2022.

Collins Antwort ist öffentlich nachzulesen. Er habe das Interesse nicht verloren, seine Möglichkeiten, sich zu kümmern, seien aber aus gesundheitlichen und anderen Gründen begrenzt. Er arbeite seit einiger Zeit abseits der Liste mit Jia Tan zusammen, der vielleicht künftig eine größere Rolle spielen werde. Man solle im Blick behalten, dass es sich um ein unbezahltes Hobbyprojekt handle. Im Januar 2023 veröffentlichte Collin seine letzte Version, im März 2023 erschien die erste, die Jia Tan erstellt hatte. Ende Februar 2024 folgte die Version mit der Hintertür. Die Archive der betroffenen Versionen 5.6.0 und 5.6.1 hatte nach Collins Darstellung Jia Tan erstellt und signiert.

Im Logbuch:Netzpolitik haben Linus Neumann und Tim Pritlove Anfang Mai das Muster beschrieben, das hinter diesem Ablauf steht: ein Maintainer, der nebenbei an einer Bibliothek arbeitet, ein Mitwirkender, der über lange Zeit nützliche Beiträge liefert, sowie eine Umgebung, die den Maintainer so lange unter Druck setzt, bis die Übergabe wie eine Entlastung erscheint. Die verbreitete Annahme, offener Code sei sicher, weil ihn viele lesen, halten sie für eine Außenperspektive, die mit der Realität der meisten Projekte wenig zu tun hat.

## Was hier versagt hat

Die Debatten nach früheren Vorfällen haben jeweils eine Ursache in den Vordergrund gestellt. Nach Heartbleed ging es vor allem um Geld, weil eine Bibliothek, auf der die Verschlüsselung des halben Internets beruhte, von wenigen Menschen mit sehr kleinem Budget gepflegt wurde. Nach den Sabotagefällen mit Protestware ging es um Vertrauen, weil einzelne Entwickler ihre eigenen Pakete gegen deren Nutzer wandten. Beides spielt bei xz eine Rolle, erklärt den Fall aber nicht vollständig.

Was dem Projekt fehlte, ist mit dem Vokabular der Organisationssoziologie genauer zu fassen. Stefan Kühl beschreibt Organisationen über drei Merkmale: Sie entscheiden über Mitgliedschaft, setzen sich Zwecke und bilden Hierarchien, also formale Zuständigkeiten. Daraus ergibt sich eine Eigenschaft, die in der Debatte über Open Source selten auftaucht. Organisationen trennen Stellen von Personen. Wer eine Stelle innehat, kann sie verlassen, ohne dass die Aufgabe verschwindet. Wer neu hinzukommt, erhält Zugang nach Regeln, über die nicht eine einzelne Person allein befindet.

Im Fall von xz war all das an eine Person gebunden. Ob jemand Commit-Rechte bekommt, entschied Collin. Ob er die Pflege eines Teils abgibt, entschied ebenfalls Collin, allerdings unter dem Druck von Absendern, deren Identität niemand prüfte und prüfen konnte. Eine Organisation hätte diesen Angriff nicht unmöglich gemacht, sie hätte ihn aber verteuert. Wer sich Zugang zu einem Projekt mit festen Regeln für Mitgliedschaft, getrennten Rollen bei Veröffentlichungen und einem Gremium verschaffen will, das über Rechte entscheidet, muss mehrere Menschen über einen längeren Zeitraum täuschen statt einen einzelnen, der allein ist und um Entlastung ringt.

## Die Gegenrechnung

Gegen diese Lesart lässt sich einwenden, das System habe funktioniert, weil die Hintertür in offenem Code entdeckt wurde und weil die Distributionen innerhalb von Stunden reagierten. Für die Reaktion stimmt das. Die Entdeckung dagegen beruhte auf der Aufmerksamkeit eines einzelnen Entwicklers, der aus eigenem Antrieb einer Auffälligkeit nachging. Ein Sicherheitsmodell, das von einem Einzelnen am Anfang und einem Einzelnen am Ende abhängt, ist dasselbe Muster in zweifacher Ausführung.

Für Unternehmen, die Software auf Open-Source-Komponenten bauen, folgt daraus eine Frage, die in keiner Lizenzprüfung vorkommt: Wer entscheidet in den Projekten, auf die das eigene Produkt angewiesen ist, über Zugang und Veröffentlichung? Bei Projekten unter dem Dach einer Stiftung lässt sich das in Satzungen und Regeln nachlesen. Bei vielen Bibliotheken, die tief im Abhängigkeitsbaum stecken, lautet die Antwort ein Name.

Geld bleibt nötig, löst dieses Problem aber nicht allein. Eine Förderung, die an eine einzelne Person geht, entlastet sie, macht aus ihrem Projekt aber noch keine Organisation. Wirksamer ist es, Strukturen zu finanzieren, die Mitgliedschaft regeln und Verantwortung auf mehrere Rollen verteilen, etwa über Stiftungen, die Projekte aufnehmen und betreuen. Der Cyber Resilience Act, den das Europäische Parlament im März beschlossen hat, gibt dieser Rolle mit dem „open source steward“ erstmals eine rechtliche Form.

Dass ausgerechnet ein Kompressionsprogramm, über das außerhalb von Fachkreisen kaum jemand nachgedacht hat, zum Einfallstor für einen Angriff auf Server weltweit werden konnte, ist kein technischer Zufall. Es ist die Folge einer Infrastruktur, deren Teile von Organisationen genutzt, aber von Einzelnen getragen werden. Solange das so bleibt, sucht sich der nächste Angreifer wieder den Menschen, der allein ist.

## Quellen

- [backdoor in upstream xz/liblzma leading to ssh server compromise](https://www.openwall.com/lists/oss-security/2024/03/29/4), Andres Freund, oss-security, 2024-03-29
- [Timeline of the xz open source attack](https://research.swtch.com/xz-timeline), Russ Cox, research!rsc, 2024-04-01
- [Re: [xz-devel] XZ for Java](https://www.mail-archive.com/xz-devel@tukaani.org/msg00567.html), Lasse Collin, xz-devel, 2022-06-08
- [XZ Utils backdoor](https://web.archive.org/web/20240330134018/https://tukaani.org/xz-backdoor/) (Archivkopie vom 2024-03-30), Lasse Collin, tukaani.org, 2024-03-30
- [LNP491 Wenn nicht auf meinem Grab getanzt wird, ist es nicht meine Beerdigung](https://logbuch-netzpolitik.de/lnp491-wenn-nicht-auf-meinem-grab-getanzt-wird-ist-es-nicht-meine-beerdigung) (Abschnitt „xz-Backdoor“), Tim Pritlove und Linus Neumann, Logbuch:Netzpolitik, 2024-05-01
- [#1 Woraus setzen sich Organisationen zusammen? Was davon ist "formaler Wahnsinn"?](https://creators.spotify.com/pod/profile/wahnsinn/episodes/1-Woraus-setzen-sich-Organisationen-zusammen--Was-davon-ist-formaler-Wahnsinn-e8r0ek), Stefan Kühl und Andreas Hermwille, Der ganz formale Wahnsinn (Podcast), 2019-11-05
- [Good News on the Cyber Resilience Act](https://eclipse-foundation.blog/2023/12/19/good-news-on-the-cyber-resilience-act/), Mike Milinkovich, Life at Eclipse, 2023-12-19
