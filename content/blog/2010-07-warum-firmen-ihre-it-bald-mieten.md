---
date: 2010-07-31
title: "Warum Firmen ihre IT bald mieten"
kicker: "Cloud-Computing"
description: "AWS-Hochleistungsrechnen, OpenStack von Rackspace und NASA sowie Googles zertifizierte Apps zeigen, warum Firmen IT künftig eher mieten als selbst bauen."
categories: [Tech, Markt]
slug: warum-firmen-ihre-it-bald-mieten
---

Die Gründe, Software und Rechenleistung im eigenen Haus zu betreiben, werden mit jedem Monat weniger. Innerhalb von zwei Juliwochen sind drei Ankündigungen erschienen, die das belegen, obwohl sie von sehr verschiedenen Absendern stammen. Am 13. Juli hat Amazon Web Services sogenannte Cluster Compute Instances vorgestellt, mit denen sich Rechenleistung für wissenschaftliches Hochleistungsrechnen stundenweise mieten lässt. Am 19. Juli haben der Hoster Rackspace und die NASA mit OpenStack eine quelloffene Software angekündigt, mit der jeder Betreiber eine eigene Cloud aufbauen kann. Am 26. Juli hat Google eine Version seiner Bürosoftware Google Apps für amerikanische Behörden vorgestellt, die als erste Sammlung von Cloud-Anwendungen die Sicherheitszertifizierung der US-Bundesverwaltung nach FISMA erhalten hat. Für viele IT-Abteilungen, deren Selbstverständnis auf dem eigenen Rechenzentrum beruht, ist das eine unbequeme Nachricht.

## Infrastruktur zum Stundenpreis

Als Amazon im März 2006 seinen Speicherdienst S3 startete, versprach das Unternehmen, jedem Entwickler Zugang zu derselben skalierbaren und günstigen Infrastruktur zu geben, mit der es seine eigenen Websites betreibt. Mit dem Rechendienst EC2 folgte im August 2006 das Angebot, Server innerhalb von Minuten zu starten und nur für die Kapazität zu bezahlen, die tatsächlich genutzt wird. Vier Jahre später reicht dieses Angebot bis in das Hochleistungsrechnen, also in einen Bereich, für den Forschungseinrichtungen bisher eigene Rechencluster angeschafft haben.

Die wirtschaftliche Logik dahinter ist leicht nachzuvollziehen. Ein Unternehmen, das eigene Server betreibt, muss sie für die höchste zu erwartende Last auslegen, sie Jahre im Voraus bezahlen und Personal vorhalten, das sie wartet, absichert und erneuert. Ein Anbieter, der Rechenzentren für Tausende von Kunden betreibt, verteilt diese Kosten auf alle und kann in Sicherheit, Ausfallschutz und Automatisierung investieren, was sich für eine einzelne IT-Abteilung nicht lohnen würde. Aus einer Investition wird so ein laufender Posten, der mit der Nutzung wächst und schrumpft. Für Startups liegt der Vorteil auf der Hand, weil sie ohne eigene Hardware starten können. Für mittelständische Unternehmen und Konzerne ist der Schritt größer, aber die Rechnung ist dieselbe.

## Software als Dienst

Noch deutlicher wird die Verschiebung bei Anwendungen, die Mitarbeiter täglich nutzen. Wer E-Mail, Kalender und Dokumente heute im eigenen Haus betreibt, installiert Server, spielt Updates ein und plant alle paar Jahre eine Migration auf die nächste Version. Bei Software, die als Dienst angeboten wird, übernimmt der Anbieter diese Arbeit, sodass alle Kunden zur gleichen Zeit dieselbe aktuelle Version nutzen. Googles Ankündigung zeigt, dass dieses Modell inzwischen auch Organisationen erreicht, die als besonders vorsichtig gelten. Zu den Nutzern von Google Apps zählen nach Angaben des Unternehmens das Berkeley Lab des US-Energieministeriums, ein Programm der US Navy und die Stadt Los Angeles.

Der Einwand, der in deutschen Unternehmen gegen solche Dienste am häufigsten zu hören ist, betrifft Datenschutz und Sicherheit. Er ist berechtigt, solange Anbieter nicht offenlegen, wie sie mit den Daten ihrer Kunden umgehen. Die FISMA-Zertifizierung deutet an, wie sich diese Frage beantworten lässt: durch überprüfbare Standards und Verträge, die ein Anbieter erfüllen muss, um für anspruchsvolle Kunden in Frage zu kommen. Dass ein Rechenzentrum, das ein großer Anbieter mit eigenen Sicherheitsteams betreibt, schlechter geschützt sein soll als der Serverraum eines mittelständischen Maschinenbauers, ist zumindest nicht selbstverständlich. In vielen Fällen dürfte das Gegenteil zutreffen.

Ein zweiter Effekt reicht über die Kosten hinaus. Wer Software als Dienst entwickelt, betreibt nur noch eine einzige Version, deren Nutzung er unmittelbar beobachten und die er verbessern kann, sobald eine Änderung fertig ist. Für Produktteams ist das ein erheblicher Vorteil gegenüber Software, die beim Kunden installiert wird und deren Versionen sich über Jahre nebeneinander halten. Die Rückkopplung, auf die gute Produktentwicklung angewiesen ist, wird im Cloud-Modell zum Normalzustand.

## OpenStack und ownCloud

Vor diesem Hintergrund sind zwei Projekte interessant, die einen anderen Weg vorschlagen. OpenStack kombiniert die Software für Objektspeicher, mit der Rackspace seinen Dienst Cloud Files betreibt, mit Komponenten aus der Plattform Nebula der NASA. Der gesamte Code steht unter der Apache-Lizenz 2.0, an der ersten Planung haben sich nach Angaben von Rackspace über 100 Entwickler und Architekten aus mehr als 25 Unternehmen beteiligt. Das erklärte Ziel ist eine quelloffene Cloud-Plattform, die die Anforderungen öffentlicher und privater Clouds erfüllt. Für Hoster und Rechenzentrumsbetreiber ist das ein Werkzeug, mit dem sie Amazon Konkurrenz machen können, ohne die Software dafür selbst entwickeln zu müssen. Für den Markt bedeutet das vor allem mehr Anbieter und vermutlich sinkende Preise, was die Public Cloud insgesamt stärkt. Dass ein durchschnittliches Unternehmen OpenStack nutzen wird, um eine eigene Cloud im Keller zu betreiben, ist dagegen wenig wahrscheinlich, weil es damit genau den Betriebsaufwand zurückholt, den die Cloud ihm abnehmen soll.

Kleiner und persönlicher ist ownCloud, ein Projekt aus dem Umfeld von KDE, dessen Version 1.0 am 24. Juni erschienen ist. Die Ankündigung beschreibt ownCloud als zentralen Ort für Dateien und Dokumente, den man selbst betreibt, damit man persönliche Daten nicht bei geschlossenen Diensten wie Google Docs, Dropbox oder Ubuntu One ablegen muss. Die erste Version bietet Zugriff über WebDAV und eine Weboberfläche, ein Synchronisationsprogramm und eine Versionierung von Dateien sind geplant. Das Projekt ist sympathisch und technisch durchdacht. Es richtet sich aber an Menschen, die bereit sind, einen eigenen Server zu installieren und zu pflegen, also an eine kleine Gruppe technisch versierter Nutzer. Für Unternehmen wiederholt es das Modell, von dem die Cloud sie befreien soll.

Beide Projekte zeigen, dass es eine Strömung gibt, die Kontrolle über Software und Daten höher gewichtet als Bequemlichkeit. Für spezielle Anforderungen, etwa in Forschungseinrichtungen oder bei Betreibern, die selbst Cloud-Dienste anbieten wollen, kann das der richtige Weg sein. Für die Masse der Unternehmen spricht derzeit wenig dafür, Infrastruktur und Standardanwendungen selbst zu betreiben, wenn spezialisierte Anbieter das zuverlässiger und günstiger können. Die Abhängigkeit von einem Anbieter, die beim App Store so schwer wiegt, erscheint bei Infrastruktur beherrschbar, solange Verträge, Standards und Wettbewerb einen Wechsel möglich halten. Auch in dieser Hinsicht ist ein Projekt wie OpenStack, das mehr Anbieter auf den Markt bringt, eine gute Nachricht für die Public Cloud.

## Die IT-Abteilung wird zum Einkäufer

Für die IT-Abteilungen verschiebt sich damit die Aufgabe. Wer bisher Server beschafft und Software installiert hat, wird künftig auswählen, verhandeln und integrieren, also Dienste verschiedener Anbieter zu einem funktionierenden Ganzen verbinden. Das ist keine geringere Aufgabe, aber eine andere, die näher am Geschäft liegt als die Wartung von Hardware.

Die Entscheidung, ob eine neue Anwendung im eigenen Rechenzentrum oder bei einem Cloud-Anbieter laufen soll, wird sich deshalb in den kommenden Jahren umkehren. Heute muss in vielen Unternehmen begründet werden, warum man einen externen Dienst nutzen will. Bald wird man begründen müssen, warum man es nicht tut.

## Quellen

- [Announcing Amazon S3 - Simple Storage Service](https://aws.amazon.com/about-aws/whats-new/2006/03/13/announcing-amazon-s3---simple-storage-service/), Amazon Web Services, 2006-03-13
- [Announcing Amazon Elastic Compute Cloud (Amazon EC2) - beta](https://aws.amazon.com/about-aws/whats-new/2006/08/24/announcing-amazon-elastic-compute-cloud-amazon-ec2---beta/), Amazon Web Services, 2006-08-24
- [ownCloud 1.0 is here](https://karlitschek.de/2010/06/owncloud-1-0-is-here/), karlitschek.de, 2010-06-24
- [Announcing Cluster Compute Instances for Amazon EC2](https://aws.amazon.com/about-aws/whats-new/2010/07/13/announcing-cluster-compute-instances-for-amazon-ec2/), Amazon Web Services, 2010-07-13
- [Jim Curry, „Introducing OpenStack“](https://www.openstack.org/blog/introducing-openstack/), OpenStack Blog, 2010-07-19
- [Google Apps for Government](https://cloud.googleblog.com/2010/07/google-apps-for-government.html), Google Enterprise Blog, 2010-07-26
