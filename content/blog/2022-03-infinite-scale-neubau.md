---
date: 2022-03-13
title: "Ohne zentrale Datenbank: ownCloud Infinite Scale nach 10 Jahren PHP"
kicker: "Vortrag · Chemnitzer Linux-Tage 2022"
description: "Nach 10 Jahren PHP hat ownCloud seinen Server neu geschrieben: in Go, als Microservices, ohne zentrale Datenbank. Metadaten liegen in erweiterten Dateiattributen, Spaces teilen den Dateibaum in parallel verarbeitbare Einheiten. Dazu kam eine neue Weboberfläche, gebaut in 4 Schritten von Usability-Test bis Feindesign. Unser Vortrag auf den Chemnitzer Linux-Tagen 2022 zum Nachlesen."
teaser: "Neu in Go, ohne zentrale Datenbank, Metadaten in Dateiattributen und eine Web-UI aus 4 Usability-Schritten: der Neubau von ownCloud Infinite Scale."
themen: [Vortrag, Tech, UX]
image: images/posts/infinite-scale-neubau/infinite-scale-neubau-titel.jpg
slug: infinite-scale-neubau
---

> **Vortrag:** „ownCloud Infinite Scale – die neue Private Cloud für Dich“, Chemnitzer Linux-Tage 2022, online, 13. März 2022, 56 Minuten mit Fragerunde, Deutsch, mit Klaas Freitag. [Video (MP4)](https://chemnitzer.linux-tage.de/2022/media/video/194.mp4) · [Folien (HTML)](https://chemnitzer.linux-tage.de/2022/media/programm/folien/194.html)
{.vortrag}

Damals war ich bei ownCloud im Produktmanagement und für die Usability zuständig. Auf den Chemnitzer Linux-Tagen 2022, die wegen der Pandemie virtuell stattfanden, haben Klaas Freitag, damals CTO von ownCloud, und ich das neue Projekt ownCloud Infinite Scale vorgestellt. Infinite Scale war zu der Zeit eine Technical Preview, die allgemeine Verfügbarkeit war für den Sommer 2022 geplant.

## Neubau nach 10 Jahren

Die Frage, die ownCloud damals am häufigsten hörte: Gibt es euch überhaupt noch? Ja. Die Community gab es seit etwa 2010, die Firma in Nürnberg hatte gut 60 Mitarbeiterinnen und Mitarbeiter.

Warum dann eine stabile, eingeführte Software auf eine komplett neue Plattform heben? In 10 Jahren hatten wir viel gelernt, und der PHP-Server hatte architektonische Schwächen, die sich kaum beheben ließen. Gealterter Code sollte aufs Wesentliche reduziert werden. Wir wollten mehr mit anderen Projekten zusammenarbeiten statt alles selbst zu bauen, uns besser in vorhandene Identity Provider und Speichersysteme integrieren, Ressourcen sparen und weit skalieren. „Infinite Scale“ ist dabei als Designprinzip gemeint: ein System ohne grundsätzliche Grenzen der Skalierung.

{{< diagramm src="/images/posts/infinite-scale-neubau/folie-1-warum.svg" alt="Folie „Warum?“: Die Motivation, eine radikale Erneuerung unserer Serverimplementierung anzugehen. In zehn Jahren ownCloud haben wir viel gelernt: architektonische Schwächen überwinden, Reduzierung, Kollaboration statt Eigengewächs. Dazu Integrationsfähigkeit, Ressourcensparsamkeit, Skalierbarkeit, Einfachheit." >}}Folie aus dem Vortrag: warum wir den Server neu geschrieben haben.{{< /diagramm >}}

Geschrieben ist der Server in Go. Das ist ausdrücklich keine Abrechnung mit PHP, guten und schlechten Code kann man in jeder Sprache schreiben. Wichtig ist, für die Aufgabe das richtige Werkzeug und die richtige Community zu wählen. Dazu kommen Microservices, die intern per gRPC sprechen, Deployments mit Docker und Kubernetes und eine strikte Trennung von Client und Server. Auch der Webclient ist ein echter Client, der nur über APIs mit dem Backend redet.

{{< diagramm src="/images/posts/infinite-scale-neubau/folie-2-entwicklung.svg" alt="Folie „Entwicklungsparameter“: Golang; Microservices-Architektur mit gRPC intern; Cloud-Native-Deployment-Modelle; strenge Trennung von Clients und Server; höchste Integrierbarkeit; testgetriebene, agile Entwicklung. Darunter: Eine neue Epoche für ownCloud!" >}}Folie aus dem Vortrag: die Leitplanken der Entwicklung.{{< /diagramm >}}

Partner waren dabei zentral. Das CERN nutzte Infinite Scale bereits als Backend für seine CERNBox. Der Kern baut auf Reva auf, einem Projekt der CS3-Community, aus der das EU-geförderte Science Mesh hervorging. Mit Kopano startete ownCloud die Initiative LibreGraph, die die Graph-API von Microsoft mit freien Komponenten umsetzt.

## Das Split-Brain-Problem

Die wichtigste Entscheidung: keine zentrale Datenbank mehr. Eine Datenbank braucht Server, Energie, Geld, Betreuung und Entwicklungszeit für Queries und Indizes. Und sie spaltet die Daten: Die Dateien liegen im Dateisystem, die Metadaten in der Datenbank, mit immer etwas zeitlichem Versatz. Alle, die je an ownCloud oder Nextcloud gearbeitet haben, kennen die seltsamen Fehler, die beim Synchronhalten entstehen. Daher der Grundsatz: Daten so eng wie möglich zusammenhalten.

{{< diagramm src="/images/posts/infinite-scale-neubau/folie-3-keine-datenbank.svg" alt="Folie „Keine zentrale Datenbank“. Ressourcen sparen: Energie, Geld, Administrationsaufwand, Entwicklungsaufwand. Mehr Cloud Native. Lösung des Split-Brain-Problems: Information ist verteilt zwischen Dateisystem und Datenbank. Fazit: Daten müssen so eng wie möglich zusammengehalten werden." >}}Folie aus dem Vortrag: warum Infinite Scale ohne zentrale Datenbank auskommt.{{< /diagramm >}}

In Infinite Scale stehen die Metadaten deshalb in den erweiterten Dateiattributen, also direkt an der Datei. Mit `getfattr` sieht man sie: Name, Größe, Prüfsummen und Elternknoten als `user.ocis.*`-Attribute. Wo die Attribute nicht reichen, speichert ein eigener Metadaten-Speicher JSON-Dateien, die pro Space indiziert und dadurch schnell durchsuchbar sind.

{{< diagramm src="/images/posts/infinite-scale-neubau/folie-4-dateiattribute.svg" alt="Folie „Extended File Attributes“: Metadaten werden in den erweiterten Dateiattributen abgelegt. Beispielausgabe von getfattr -d für einen Knoten unter nodes/12/38/b8/a0: user.ocis.blobid, user.ocis.blobsize 1149628, Prüfsummen user.ocis.cs.adler32, cs.md5 und cs.sha1, user.ocis.name ksnip_20210127-123506.png und user.ocis.parentid mit der ID des Elternknotens." >}}Folie aus dem Vortrag: Metadaten einer Datei in den erweiterten Attributen.{{< /diagramm >}}

## Spaces und Decomposed FS

In ownCloud 10 hatte jeder Nutzer einen einzigen Dateibaum, externe Speicher wurden irgendwie eingehängt. Indizierung, Suche und ETag-Propagation liefen über diesen einen Baum und waren entsprechend schwierig. Infinite Scale führt Spaces ein, eine weitere Organisationseinheit, die einen Teilbaum kapselt. Was vorher den ganzen Baum betraf, läuft jetzt pro Space und lässt sich parallelisieren. Unendliche Skalierung heißt dann im Prinzip: viele Spaces, jeder mit eigenen Prozessen.

{{< diagramm src="/images/posts/infinite-scale-neubau/folie-5-spaces.svg" alt="Folie „File-Spaces“: „Infinite“ funktioniert nicht mit einem einzigen Dateibaum. oCIS File-Spaces sind eine weitere Organisationseinheit, die einen Datei-Teilbaum kapselt. Indizierung, Suche und ETag-Propagation werden auf Space-Ebene abgehandelt und sind gut parallelisierbar. oCIS identifiziert Dateien per ID oder anhand einer Space-ID und eines relativen Pfades. Stichwort: skalierbares Datenkonzept." >}}Folie aus dem Vortrag: Spaces als Einheit für Skalierung.{{< /diagramm >}}

Über IDs identifiziert Infinite Scale die Dateien, weil Pfade in ownCloud unzuverlässig sind: Dieselbe Datei kann je nach Nutzer unter verschiedenen Pfaden auftauchen. In einem normalen Dateisystem findet man eine Datei aber schlecht über eine ID. Dafür gibt es das Decomposed FS, das per symbolischer Links den Zugriff über IDs schnell macht und Ordnungsstruktur und Binärdaten trennt. Die Blobs liegen in einem eigenen Verzeichnis oder genauso gut in einem S3-Bucket. Speichertreiber können außerdem die Stärken eines Dateisystems nutzen, etwa eingebaute Versionierung bei SMB oder S3. Jeder Dienst in der Architektur lässt sich einzeln skalieren.

## ownCloud Web als Rahmen für Apps

Die neue Oberfläche, ownCloud Web, trennt den Rahmen von den Apps. In der Mitte liegt der App-Bereich, in dem Dateiexplorer, Fotogalerie, Collabora, ONLYOFFICE, Microsoft Office oder Jupyter Notebooks laufen können. Der Dateiexplorer ist nur die erste App, weitere sollten folgen.

Sie ist komplett API-getrieben, gebaut mit Vue und TypeScript, und läuft mit Infinite Scale ebenso wie mit ownCloud 10. Dazu gibt es ein offenes Designsystem mit fertigen Vue-Komponenten, damit Erweiterungen einheitlich aussehen. Und sie soll barrierefrei sein, für Menschen ohne Maus, für Blinde mit Screenreader und für Eltern mit einem Kind auf dem Arm.

{{< figure src="/images/posts/infinite-scale-neubau/video-1-eckdaten.jpg" width="800" alt="Folie „Eckdaten“ zu ownCloud Web: API driven, Vue und TypeScript, entwickelt für oCIS und kompatibel zu ownCloud 10, offenes Designsystem, barrierefrei. Rechts daneben Tobias Baader im Kamerabild." caption="Die Eckdaten von ownCloud Web (Screenshot aus der Aufzeichnung, Chemnitzer Linux-Tage)" >}}

Produktiv einsetzen konnte man sie offiziell noch nicht. Die Beta war für Anfang Mai 2022 geplant, eine Version 1.0 für den Sommer oder das dritte Quartal. Im Einsatz war sie trotzdem, beim CERN, bei uns selbst und bei einigen anderen. In ownCloud 10 konnte man zwischen alter und neuer Oberfläche hin- und herwechseln.

## Usability-Tests mit 4 bis 6 Personen

Open Source und Usability sind nach meiner Wahrnehmung nicht die besten Freunde. Unser Prozess dafür hat 4 Schritte. Usability heißt für mich mit Steve Krug: Ein normaler Mensch kann ein Produkt benutzen, ohne sich zu ärgern. Löffel sind dafür sein Beispiel.

Schritt 1 ist der Schulterblick. Wir legen die etwa 10 wichtigsten Aktionen fest, vom Login über das Hochladen bis zum Teilen, und machen daraus Testaufgaben mit kleiner Vorgeschichte: Du warst mit Freunden im Urlaub. Lade die Fotos in einen Ordner „Spanien“ hoch und teile ihn als Link in deinem üblichen Kanal. Getestet wird so aufwendig wie nötig, vom Flurtest über Freunde und Bekannte bis zum Remote-Test per Bildschirmfreigabe. Einmal habe ich den DHL-Boten gebeten, kurz draufzuschauen. 4 bis 6 Personen reichen, danach wiederholen sich die Antworten. Qualitative Tests geben Antworten auf Fragen, die man gar nicht gestellt hat. Wer interne Widerstände hat, lässt die Skeptiker beim Test zusehen. Und vor allem: Jeder Usability-Test ist besser als keiner.

{{< diagramm src="/images/posts/infinite-scale-neubau/folie-6-usability-tests.svg" alt="Folie „Usability-Tests“: 4 bis 6 Testpersonen reichen. Qualitative vs. quantitative Tests. Falls es internen Widerstand gegen Usability-Verbesserungen gibt, diese Personen live beim Test zusehen lassen, wirkt Wunder, sie dürfen aber nicht reinquatschen. Das Wichtigste: Jeder Usability-Test ist besser als kein Test." >}}Folie aus dem Vortrag: worauf es bei Usability-Tests ankommt.{{< /diagramm >}}

## Von der User Story zum Scribble

Schritt 2 ist die Nachbesprechung, am besten mit Bildschirmaufnahme, weil die Erinnerung trügt. Probleme ordnen wir in 4 Klassen: kritisch, schwerwiegend, geringfügig, trivial. Ein Beispiel: Viele hielten einen öffentlichen Link mit Passwort für einen privaten Link. Daraus wird eine User Story: Als ownCloud-Nutzerin, die eine Datei per Link teilt, möchte ich verstehen, wer durch den Link Zugriff erhält. Klingt eine Story schief, hat man das Problem noch nicht verstanden.

Schritt 3 ist das Konzept als GitHub-Issue mit Scribbles. Vorher schaue ich, wie andere Produkte das lösen, denn gelernte Muster sollte man nicht ändern. In einem Test sagte ein Nutzer: „Ich hasse Veränderung.“ Scribbles sind etwa zehnmal schneller als ein Feindesign, und ich verwerfe sie leichter, weil wenig Arbeit drinsteckt.

Schritt 4 ist das Feindesign in Figma. Darin waren wir ehrlich gesagt nicht so gut und haben uns eine Agentur geholt. Das Ergebnis ist ein Design-Baukasten in Figma, den wir offen geteilt haben. Danach geht es in die Umsetzung oder zurück in den Test.

## Alles in einem Binary

Microservices und Kubernetes klingen nach aufwendigem Deployment. Für den Einstieg gibt es deshalb das Single Binary: herunterladen, ausführbar machen, starten, Browser auf Port 9200. Es enthält alle Dienste und kann sie für größere Setups auch einzeln starten. Die Version hieß 1.18, weil nach jedem dreiwöchigen Sprint ein Release erschien.

## Details aus den Tests

Viele Details der Oberfläche stammen aus Tests. Viele nutzen ownCloud bei kleiner Auflösung, deshalb lassen sich die Seitenleisten einklappen. Aus der Suche springt man direkt in den Ordner einer gefundenen Datei, weil daneben oft die nächste gesuchte liegt. Das Kontextmenü per Rechtsklick führte zu Diskussionen mit der Entwicklung, die den Rechtsklick für die Entwicklertools behalten wollte. Vom CERN kam die Rückmeldung, dass sie die Funktion nicht mehr missen wollen. Auf Touch-Geräten öffnet das Drei-Punkte-Menü dieselben Aktionen. Bei Spaces gehört der Ordner nicht mehr einer Person, sondern Rollen, die man übertragen kann, und die Quota zählt nicht gegen das persönliche Konto.

{{< figure src="/images/posts/infinite-scale-neubau/video-2-spaces-demo.jpg" width="800" alt="Live-Demo von ownCloud Web im Browser: ein Space „Weltraum“ mit Titelbild einer Galaxie und der Begrüßung „Hallo!“, links die Navigation mit „Spaces“. Rechts oben Tobias Baader im Kamerabild." caption="Demo eines Space in ownCloud Web (Screenshot aus der Aufzeichnung, Chemnitzer Linux-Tage)" >}}

## Häufige Fragen

Warum Go und nicht Rust, wenn Ressourcen sparen ein Ziel war? Die Entscheidung fiel, bevor Klaas zurückkam. Vermutlich gaben die damals größere Community und die Verankerung von Go in der Cloud-Native-Welt den Ausschlag.

Läuft Infinite Scale noch auf dem privaten Webspace der Familie? Der Fokus der Firma lag auf Geschäftskunden. Ein virtueller Server kostete aber kaum mehr als klassischer PHP-Webspace, und Docker-Hosting gab es bereits. Das Single Binary lief auch auf einem Raspberry Pi.

Ist das Decomposed FS Open Source? Ja, unter Apache-Lizenz als Teil von Reva. Der Container braucht nur einen POSIX-Speicher und legt es beim ersten Start an.

Wie funktioniert die Benutzerverwaltung ohne Datenbank? Über LDAP oder, etwa auf dem Familienserver, vereinfacht gesagt über eine Datei.

## Quellen

- [ownCloud Infinite Scale – die neue Private Cloud für Dich](https://chemnitzer.linux-tage.de/2022/de/programm/beitrag/194), Chemnitzer Linux-Tage
- [Aufzeichnung des Vortrags (MP4)](https://chemnitzer.linux-tage.de/2022/media/video/194.mp4), Chemnitzer Linux-Tage
- [Folien des Vortrags (HTML)](https://chemnitzer.linux-tage.de/2022/media/programm/folien/194.html), Chemnitzer Linux-Tage
- [Reva](https://github.com/cs3org/reva), CS3 Organisation, GitHub
- [CS3MESH4EOSC](https://cs3mesh4eosc.eu/), CS3MESH4EOSC
