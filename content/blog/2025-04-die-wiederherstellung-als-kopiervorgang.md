---
date: 2025-04-27
title: "Die Wiederherstellung als Kopiervorgang"
kicker: "OpenCloud in Graz"
description: "Am Beispiel von OpenCloud zeigt sich: Liegen Metadaten im Dateisystem statt in der Datenbank, wird die Wiederherstellung einer Datei zum Kopiervorgang."
categories: [PM, Open Source, Souveränität]
slug: die-wiederherstellung-als-kopiervorgang
---

Die interessanteste Frage nach einem Vortrag über Software kommt selten von jemandem, der die Software bereits kennt. Auf den Grazer Linuxtagen ging es am 26. April in einem Vortrag um OpenCloud, eine File-Cloud, die seit Jahresbeginn als Fork einer bestehenden Open-Source-Codebasis weiterentwickelt wird. In der Fragerunde meldete sich ein Zuhörer, der mit automatisierten Kamerasystemen arbeitet, die Terabytes an Daten erzeugen, zu viele, um sie über das Netz zu kopieren. Er wollte wissen, ob er die Festplatte aus dem einen System ausbauen, in ein anderes einsetzen und dort weiterarbeiten könne. Die Antwort fiel vorsichtig zustimmend aus: Konfiguration, Metadaten und Nutzdaten liegen unterhalb eines gemeinsamen Verzeichnisses, sodass eine Kopie dieses Baums im Prinzip genügt, wobei der Teufel wie immer im Detail stecke und etwas Skriptarbeit nötig sein werde.

Die Frage ist bemerkenswert, weil sie in keiner Produktpräsentation vorkommt. Vorgeführt werden Freigaben, Suche, Zusammenarbeit an Dokumenten in Echtzeit und die Oberfläche. Ob sich ein System umziehen, sichern und nach einem Schaden wiederherstellen lässt, zeigt keine Demo, weil sich ein Notfall auf der Bühne schlecht inszenieren lässt. Für die Organisation, die eine solche Software betreibt, ist es trotzdem die wichtigere Eigenschaft. Eine Funktion, die fehlt, ist ärgerlich. Eine Rücksicherung, die nicht funktioniert, ist ein Datenverlust.

## Zwei Orte für eine Datei

Warum Sicherung und Wiederherstellung bei File-Clouds so oft zum Problem werden, hat mit einer Architekturentscheidung zu tun, die lange als selbstverständlich galt. Eine hochgeladene Datei wird zerlegt: Der Inhalt landet im Speicher, Name, Pfad, Größe, Änderungsdatum und Freigaben landen in einer Datenbank, weil dort schnell auf sie zugegriffen werden kann. Im Normalbetrieb funktioniert das gut. Bei der Sicherung verlangt es dagegen, dass zwei Systeme in einem Zustand gesichert werden, der zueinander passt, was bei großen Installationen kaum gelingt, ohne den Betrieb anzuhalten.

Noch deutlicher wird es bei der Wiederherstellung einer einzelnen Datei, dem häufigsten Fall im Alltag einer Administratorin. Im Vortrag wurde beschrieben, wie das in den älteren, in PHP geschriebenen File-Clouds aussah. Entweder spielt man die Datei über die Programmierschnittstelle wieder ein, was nicht im Namen der Person geschieht, der sie verloren gegangen ist, oder man legt sie direkt ins Dateisystem und muss anschließend einen Abgleich anstoßen, damit die Datenbank von ihr erfährt, was seine eigenen Schwierigkeiten mit sich bringt. Aus einem Vorgang, den jeder Nutzer für trivial hält, wird ein Ticket mit Risiko.

## Wenn Wiederherstellen Kopieren heißt

OpenCloud geht den umgekehrten Weg und hält die Metadaten dort, wo die Dateien liegen. Mit Version 2.0, die am 26. März erschienen ist und am 8. April in einem Release-Webinar vorgestellt wurde, ist dieser Speichermodus zur Voreinstellung geworden. Die Versionshinweise beschreiben die Folgen unter dem Namen File Native Backup: Es gibt keine Datenbank mehr, die gesichert werden muss, ein Snapshot oder eine Kopie der Dateien reicht für eine vollständige und konsistente Sicherung. Eine Migration auf ein anderes Speichersystem besteht darin, die Dateien dorthin zu kopieren. Im Grazer Vortrag hieß es über die verlorene Datei nur noch, man kopiere sie zurück und sie sei wieder da.

Man kann das als Komfortgewinn für Administratoren verbuchen. Es ist aber mehr, weil der Test so unbestechlich ist. Über die Eleganz einer Architektur lässt sich lange streiten, über das Ergebnis einer Rücksicherung nicht. Entweder ist die Datei nach dem Zurückspielen wieder da, mit ihren Freigaben und ihrer Versionsgeschichte, oder sie ist es nicht. Wer behauptet, seine Software sei leicht zu betreiben, kann diese Behauptung an keiner Stelle so gut belegen wie hier, weil sich Komplexität im Normalbetrieb hinter Automatisierung verstecken lässt, im Notfall aber nicht. Im Vortrag fiel dafür ein Grundsatz, an dem sich das Team orientiert: Simple scales, complex fails. Die Rücksicherung ist die Probe aufs Exempel.

Für Organisationen, die eine File-Cloud auswählen, ergibt sich daraus ein Prüfkriterium, das in Ausschreibungen selten vorkommt. Statt der Liste unterstützter Funktionen wäre zu fragen, wie lange die Wiederherstellung einer einzelnen gelöschten Datei dauert, welche Schritte sie verlangt, wer sie ausführen kann und ob dabei der Betrieb unterbrochen werden muss. Ebenso wäre zu prüfen, was bei einem Totalausfall geschieht, wie man von einem Speichersystem auf ein anderes umzieht und welche Kenntnisse dafür nötig sind. Eine Software, die bei diesen Fragen mit einem Kopierbefehl antworten kann, hat einen Vorteil, der sich in keiner Funktionsübersicht abbildet.

## Ein Ausgang, der offen bleibt

Die Eigenschaft hat eine zweite Seite, die über den Betrieb hinausgeht. Wenn alle Daten und Metadaten als Dateien in einem Verzeichnisbaum liegen, lässt sich dieser Baum nicht nur sichern und umziehen, sondern auch lesen, ohne dass die Anwendung läuft. Eine Organisation, die ihre Dateien einer solchen Software anvertraut, behält damit eine Form von Kontrolle, die bei einem Datenbankschema eines Herstellers schwerer zu haben ist. Sie kann die Software wechseln, ohne vorher eine Exportfunktion des Herstellers zu benötigen, deren Vollständigkeit sie nicht prüfen kann. Für ein Produkt, das mit digitaler Souveränität wirbt, ist das konsequent, weil Souveränität ohne die Möglichkeit, wieder zu gehen, ein Versprechen ohne Prüfung bliebe.

Die Antwort an den Zuhörer mit den Kameradaten enthielt allerdings zu Recht einen Vorbehalt. Auch ein Dateisystem als einzige Quelle der Wahrheit nimmt der Organisation nicht die Arbeit ab, Sicherungen regelmäßig zu prüfen. Ein Snapshot ist nur so verlässlich wie das Dateisystem, das ihn erzeugt. Eine Kopie zwischen Versionen setzt voraus, dass der Hersteller Brüche im Format vermeidet, was im Vortrag ausdrücklich als Anspruch formuliert wurde. Auch die Möglichkeit, Dateien von außen in den Speicher zu legen und von der Anwendung automatisch übernehmen zu lassen, gilt bisher für lokal eingebundene Dateisysteme und wenige Netzwerkdateisysteme, nicht für jede Umgebung.

Der Gedanke reicht über File-Clouds hinaus. Eigenschaften, die sich nicht vorführen lassen, haben es in Roadmaps schwer, weil sie keine Schlagzeile ergeben und von Kunden selten angefragt werden, bevor der erste Schaden eingetreten ist. Ein Team, das trotzdem in sie investiert, entscheidet sich für einen Wettbewerbsvorteil, den Käufer erst im Ernstfall bemerken. Ob eine Software leicht zu betreiben ist, sollte man deshalb nicht in der Demo prüfen, sondern beim Zurückspielen der ersten gelöschten Datei.

## Quellen

- [OpenCloud - Exzellentes Filemanagement](https://pretalx.linuxtage.at/glt25/talk/AHB7VK/) (Programmseite mit Abstract, 18:00, HS i7, Klaas Freitag und Tobias Baader), Grazer Linuxtage 2025, 2025-04-26
- [OpenCloud - Exzellentes Filemanagement](https://media.ccc.de/v/glt25-587-opencloud-exzellentes-filemanagement) (Videoaufzeichnung: Datenbank als häufigste Supportursache, Wiederherstellung durch Zurückkopieren, Backup per Snapshot, Fragerunde zum Umzug einer Festplatte), media.ccc.de, 2025-04-26
- [Our release webinar for OpenCloud version 2.0.0](https://web.archive.org/web/20250401023338/https://opencloud.eu/en/news/our-release-webinar-opencloud-version-200) (Ankündigung, Termin 2025-04-08, Sprecher Tobias Baader; Archivkopie vom 2025-04-01), OpenCloud, 2025-03-28
- [OpenCloud 2.0.0 - Release Webinar](https://vimeo.com/1074219311) (Aufzeichnung: Spaces, Rollen, File Native Backup), OpenCloud GmbH, Vimeo, 2025-04-10
- [2.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v2.0.0) (Releasenotes OpenCloud 2.0.0: File Native Backup mit PosixFS, Snapshot oder Dateikopie als Sicherung, dateibasierte Migration), OpenCloud, GitHub, 2025-03-26
