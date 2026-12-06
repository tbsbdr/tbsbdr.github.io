---
date: 2023-06-28
title: "Spaces statt verwaister Dateien: ownCloud Infinite Scale 3.0"
kicker: "Vortrag · ownCloud Expert Talk 2023"
description: "Geht ein Kollege, verwaisen seine Dateien. Fotos vom Urlaub bremsen den ganzen Server. Wächst die Datenbank, wachsen die Kosten. ownCloud Infinite Scale 3.0 setzt dagegen Spaces mit mehreren Managern, Microservices und Metadaten direkt am Speicher. Dazu Rollen beim Teilen, Secret File Drop, Space-Vorlagen und eine Weboberfläche wie im Explorer. Mein Expert Talk von 2023 zum Nachlesen."
teaser: "Spaces mit mehreren Managern, Microservices, keine Datenbank, Space-Vorlagen und Secret File Drop: die Neuerungen von ownCloud Infinite Scale 3.0."
themen: [Vortrag, Tech, Souveränität]
image: images/posts/infinite-scale-3/infinite-scale-3-titel.jpg
slug: infinite-scale-3
---

> **Vortrag:** „Introducing ownCloud Infinite Scale 3.0“, ownCloud Expert Talk, online, veröffentlicht am 28. Juni 2023, 21 Minuten, Englisch. [Video auf YouTube](https://www.youtube.com/watch?v=FUXss9VUUsM)
{.vortrag}

Damals war ich bei ownCloud Produktmanager für Infinite Scale, die in Go neu geschriebene Dateicloud zum Selbsthosten. In diesem Expert Talk ging es um die Neuerungen von Version 3.0 und darum, was Infinite Scale vom PHP-basierten ownCloud unterscheidet.

## Netzlaufwerk, FTP-Server, VPN

ownCloud soll die Arbeit mit Dateien einfacher machen: von überall darauf zugreifen, sie teilen und gemeinsam bearbeiten. Unsere Nutzer ersetzen damit zum Beispiel ein Windows-Netzlaufwerk oder einen alten FTP-Server, über den sie Dateien austauschen. Viele wollen den VPN-Client loswerden, den sie bisher brauchten, um an die Dateien der Organisation zu kommen. Und viele freuen sich, dass sie Office-Dokumente im Browser bearbeiten können, ohne Desktop-App.

Was macht Infinite Scale also anders als andere solche Plattformen?

## Apache 2 gegen Lock-in

Der erste Unterschied ist die Lizenz. Wer proprietäre Software einsetzt, riskiert einen Lock-in, also die Abhängigkeit von Produkten, Diensten und Systemen eines Anbieters. Der Code von Infinite Scale steht unter der Apache-2-Lizenz. Das macht unabhängig von einem einzelnen Anbieter. Open-Source-Software hängt nicht an der Finanzlage oder den strategischen Entscheidungen einer Firma: Hört der ursprüngliche Hersteller auf, kann die Community weiterentwickeln. Man kann den Code an die eigenen Bedürfnisse anpassen, und jeder kann ihn auf Sicherheitslücken prüfen und verstehen, wie die Software funktioniert.

{{< diagramm src="/images/posts/infinite-scale-3/folie-1-open-source.svg" alt="Folie: Was unterscheidet Infinite Scale von anderen Lösungen? 1. Open Source: Unabhängigkeit vom Anbieter, Langlebigkeit und Nachhaltigkeit, Flexibilität und Freiheit, Transparenz. Daneben das GitHub-Repository ocis mit dem Hinweis Apache-2.0-Lizenz. 2. Datensouveränität: Deine Daten unter deiner Kontrolle. Läuft auf deiner Infrastruktur, on-premises, als Managed Service oder in der Cloud deiner Wahl." >}}Folie aus dem Vortrag: Open Source und Datensouveränität{{< /diagramm >}}

Damit geht oft Datensouveränität einher. Man betreibt das System auf eigener Infrastruktur, als Managed Service oder in der Cloud seiner Wahl und behält die Kontrolle über seine Daten.

## 1000 Urlaubsfotos

Neu gegenüber dem PHP-basierten ownCloud, das es seit über 10 Jahren gab, ist die Cloud-native Architektur mit Microservices. Das Problem des alten Ansatzes kann jede monolithische Architektur treffen, ownCloud wie Nextcloud. Typisch ist ein Linux-Server mit Webserver, MySQL und PHP, der LAMP-Stack. Lädt jemand 1000 hochaufgelöste Urlaubsfotos hoch und will Vorschaubilder sehen, muss der Server von jedem Foto eine verkleinerte Kopie erzeugen. Das bremst Datenbank und PHP und damit alle Nutzer. Im schlimmsten Fall antwortet der Server gar nicht mehr.

{{< diagramm src="/images/posts/infinite-scale-3/folie-2-monolith.svg" alt="Folie: Warum wir auf Microservices umgestiegen sind. Problem einer monolithischen Architektur, z. B. in ownCloud 10 / Nextcloud. Ein Nutzer bittet: „Erzeuge bitte kleine Vorschaubilder für alle meine 1.000 hochaufgelösten Fotos!“ Die Fotos landen in einem Server-Stapel aus Weboberfläche, PHP, MySQL-Datenbank, Apache-Webserver und Linux, die Anfangsbuchstaben ergeben LAMP. Der Apache-Webserver ist rot markiert, er gerät unter Last." >}}Folie aus dem Vortrag: 1.000 Fotos bringen den LAMP-Stack ins Schwitzen{{< /diagramm >}}

In Infinite Scale sind Vorschaubilder, Suche und Virenscan eigene Dienste. Fällt der Vorschaudienst aus oder wird langsam, sieht man statt der Vorschaubilder Platzhalter, aber das System bleibt stabil und reagiert. Jeder Dienst lässt sich einzeln skalieren oder auf einem eigenen Server betreiben. In der Cloud, wo man pro Ressource zahlt, spart das Geld.

{{< diagramm src="/images/posts/infinite-scale-3/folie-3-fehlerisolation.svg" alt="Folie: Vorteile von Microservices. Sieben Würfel, durch gestrichelte Linien zu einem Sechseck verbunden, stehen für die Dienste. Ein Würfel ist rot markiert: Der Microservice zum Erzeugen von Vorschaubildern fällt aus. Haken bei Fehlerisolation: Das beeinträchtigt die anderen Dienste nicht direkt." >}}Folie aus dem Vortrag: Fällt der Vorschaudienst aus, laufen die anderen weiter{{< /diagramm >}}

## Büro und Lager

Die zweite große Änderung: Infinite Scale läuft ohne Datenbank. Lädt man in einer Dateicloud mit Datenbank eine Datei hoch, wird sie zweimal erfasst. Man kann sich das wie ein Büro vorstellen, das den Papierkram für ein Lager erledigt. Das Büro, die Datenbank, verwaltet die Metadaten, im Lager, dem Speicher, liegt der eigentliche Inhalt. Will jemand eine Datei herunterladen, prüft das Büro, ob es sie gibt, und lässt sie aus dem Lager holen. Fällt eines von beiden aus, steht alles.

{{< diagramm src="/images/posts/infinite-scale-3/folie-4-buero-lager.svg" alt="Folie: Das Problem. Links ein Büro für den Papierkram, die Metadaten wie Dateiname und Freigaben. Rechts ein Lager für die Datei, die eigentliche Datei mit ihren Binärdaten. Ein Doppelpfeil verbindet beide. Beide sind rot durchgestrichen und als Single Point of Failure markiert. Warnhinweis: Fällt nur eines von beiden aus, fällt das ganze System aus!" >}}Folie aus dem Vortrag: Büro und Lager, zwei Single Points of Failure{{< /diagramm >}}

Mit mehr Daten braucht man mehr Datenbanken. Ab einer gewissen Größe wird das System komplex, fehleranfällig und teuer, weil man viel Wartung und gute Leute dafür braucht. In Infinite Scale liegen die Metadaten deshalb direkt neben den Daten auf dem Speicher, als einzige Quelle der Wahrheit. Wer wachsen will, erweitert den Speicher und muss sich um keinen Datenbank-Cluster kümmern.

## Spaces mit mehreren Managern

Wenn Albert bisher Dateien mit Kollegen teilte, sahen sie nur die Dateien, ohne die Ordner drumherum. Unter „Shared with me“ wurde es schnell chaotisch. Zwei Dateien mit demselben Namen ließen sich nur über den Pfad unterscheiden, und der war dort nicht zu sehen. Verlässt Albert die Organisation ohne saubere Übergabe, verwaisen seine Dateien. Die Leute gehen mit ihren Projekten und nehmen die Dateien mit.

Die Antwort sind Spaces. Sie sind vom persönlichen Bereich getrennt und der Ort für Projekte oder die Dateien einer Abteilung. Ein Space kann eine eigene Quota haben, damit man den Speicherverbrauch im Griff behält. Das Wichtigste: Ein Space hat einen oder mehrere Manager. Sie entscheiden, wer als Mitglied Zugriff bekommt und wer ebenfalls Manager wird. Mit mehreren Managern lässt sich ein Projekt einfach übergeben, wenn jemand geht. Das verhindert persönliche Datensilos, und die Nutzer verwalten ihre Spaces selbst. Genau das war unser Ziel: den Admins Arbeit abnehmen.

{{< diagramm src="/images/posts/infinite-scale-3/folie-5-spaces.svg" alt="Folie: Spaces vereinfachen die Zusammenarbeit an Dateien. Getrennt: eigener Ort, getrennt von den persönlichen Dateien. Zusammenarbeiten: ideal für gemeinsame Dateien, z. B. für Projekte, Abteilungen oder Schulklassen. Quota: Spaces können eine Quota haben. Manager: Spaces haben immer einen Manager, der für Quota und Zugriff verantwortlich ist. Übergabe: Spaces können mehrere Manager haben, z. B. um ein Projekt zu übergeben. Daneben die Mitgliederliste des Space Cassini: Albert Einstein und Maurice Moss dürfen beide verwalten. Darunter eine Übergabe von einer Person an eine andere." >}}Folie aus dem Vortrag: Spaces mit mehreren Managern{{< /diagramm >}}

## Rollen, Links und Secret File Drop

Weitere Neuerungen in Kürze:

- 3 Integrationen für Web Office.
- Vordefinierte Rollen beim Teilen wie „Can view“ und „Can edit“, dazu eigene Rollen und fein abgestufte Rechte, wenn man sie braucht.
- Secret File Drop: Wer den Link hat, kann ohne Anmeldung Dateien in einen Ordner legen, etwa Hausaufgaben, Fotos oder Dokumente.
- Versionshistorie, mit der man den Stand einer Datei nachverfolgen und jede Version wiederherstellen kann.
- Links mit Ablaufdatum und Passwort. Für dieselbe Datei lassen sich mehrere Links anlegen, für verschiedene Empfänger, und einzeln widerrufen.
- Tags, um Dateien und Ordner unabhängig von Namen und Ordnerstruktur zu ordnen.
- Volltextsuche über viele Dokumentformate.

## Bedienung wie im Explorer

Besonders am Herzen lag mir die Usability. Drag and Drop und die gängigen Tastenkürzel funktionieren, sodass sich die Weboberfläche fast wie eine native Anwendung anfühlt, wie der Windows Explorer oder der Finder auf dem Mac. Man kann zwischen Listen- und Kachelansicht wechseln, die Kacheln sehr groß ziehen und auf einen hellen Modus umschalten.

{{< figure src="/images/posts/infinite-scale-3/video-2-kachelansicht.jpg" width="800" alt="ownCloud Infinite Scale im Browser: der Ordner „Personal Photos“ in der Kachelansicht mit sehr großen Kacheln, rechts oben das Menü mit dem Regler für die Kachelgröße. Links Tobias Baader im Kamerabild." caption="Große Kacheln in der Weboberfläche (Screenshot aus der Aufzeichnung, ownCloud, YouTube)" >}}

## Space-Vorlagen

Als Vorlage dient ein normaler Ordner, etwa „Project Template“, einmal von Hand mit der gewünschten Ordnerstruktur angelegt. Ein Klick auf „Create Space from selection“ fragt nach einem Namen, legt den Space an, etwa „Project Moonshot“, und kopiert alle Dateien und Ordner aus der Vorlage hinein. So entstehen in Sekunden viele Spaces mit einheitlicher Struktur in der ganzen Organisation.

{{< figure src="/images/posts/infinite-scale-3/video-1-space-vorlage.jpg" width="800" alt="Live-Demo in ownCloud Infinite Scale: Im Ordner „Project Template“ mit den Unterordnern 01_Experiment bis 09_Appendix ist das Kontextmenü geöffnet, ein roter Pfeil zeigt auf „Create Space from selection“. Links Tobias Baader im Kamerabild." caption="Aus dem Vorlagenordner wird per „Create Space from selection“ ein Space (Screenshot aus der Aufzeichnung, ownCloud, YouTube)" >}}

## Firewall, Virenscan, WCAG

Für Sicherheit und Compliance bringt das Release zwei Neuerungen: die File Firewall und den Virenscan. Stolz war ich außerdem darauf, dass Infinite Scale die Barrierefreiheitsrichtlinien der WCAG erfüllt und damit Menschen mit Einschränkungen guten Zugang bietet.

{{< diagramm src="/images/posts/infinite-scale-3/folie-6-sicherheit.svg" alt="Folie: Sicherheit und Compliance, neun Kacheln. Digitale Souveränität: offen und transparent. 100 % Kontrolle: deine Daten unter deiner Kontrolle. File Firewall: blockiert unerwünschte Zugriffe. DSGVO: regulatorische Compliance. Spaces: Daten gehören der Organisation, nicht Einzelnen. Virenscan: verhindert schädliche Aktivitäten. Barrierefreiheit: konform mit WCAG 2.1 AA / BITV 2.0. Diskriminierungsfreie Sprache: geschlechtsneutral und inklusiv. Audit-Log: protokolliert alle Aktivitäten." >}}Folie aus dem Vortrag: Sicherheit und Compliance in Infinite Scale 3.0{{< /diagramm >}}

Zusammengefasst stehen hinter Infinite Scale vier Ziele: sicher und regelkonform, Cloud-nativ, kosteneffizient und einfach zu bedienen.

Diesen Vortrag habe ich auch gehalten, ein Jahr später in ähnlicher Form auf der openSUSE Conference 2024: [Schnellstart mit ownCloud Infinite Scale](/infinite-scale-schnellstart/).

## Quellen

- [Expert Talk: Introducing ownCloud Infinite Scale 3.0](https://owncloud.com/blogs/expert-talk-introducing-owncloud-infinite-scale/), ownCloud
- [Aufzeichnung des Expert Talks](https://www.youtube.com/watch?v=FUXss9VUUsM), ownCloud, YouTube
