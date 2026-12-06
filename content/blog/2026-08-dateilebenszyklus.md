---
date: 2026-08-31
title: "OpenCloud als Dateischicht für den GovStack-Baustein File Management"
kicker: "Vortrag · GovStack Meetup 2026"
description: "GovStack beschreibt Bausteine für digitale Verwaltung, einer davon ist das File Management. Was OpenCloud davon schon im Betrieb hat: Spaces, die der Organisation gehören, Versionen, Federation zwischen Behörden, Metadaten an der Datei statt in einer Datenbank. Und wo wir bewusst Nein sagen, etwa bei automatischen Löschregeln, oder noch keine Antwort haben. Meine These: Der Baustein ist die Dateischicht, nicht das Dokumentenmanagement."
teaser: "Versionen, Federation zwischen Behörden, Metadaten an der Datei, keine Löschautomatik: OpenCloud als Dateischicht für GovStack File Management."
themen: [Vortrag, Souveränität, Tech]
image: images/posts/dateilebenszyklus.svg
slug: dateilebenszyklus
---

> **Vortrag:** „The file lifecycle and OpenCloud's experience“, GovStack Public Meetup, online, 31. August 2026, Englisch. [Ankündigung bei GovStack](https://govstack.global/?p=9910). Keine öffentliche Aufzeichnung.
{.vortrag}

GovStack sammelt Bausteine, sogenannte Building Blocks, aus denen Staaten digitale Verwaltungsdienste zusammensetzen können. Für den File Management Building Block (FMS) ist eine Frage offen: Soll der Baustein den ganzen Lebenszyklus einer Datei verwalten oder sich an vorhandene Werkzeuge andocken? Was wir beim Bau einer selbst gehosteten Open-Source-Dateicloud gelernt haben, hilft bei der Antwort.

## Drei Probleme nach zehn Jahren

OpenCloud erkläre ich gern so: wie OneDrive, nur ohne Spionage. Eine Dateicloud zum Synchronisieren und Teilen, in Go, linear skalierbar, mit dem Ziel, für Admins einfach zu betreiben zu sein. Sie ist ein Fork von ownCloud Infinite Scale, dessen ersten Commit Hugo González Labrador vom CERN 2019 geschrieben hat.

Warum noch eine Dateicloud? Nach zehn Jahren Dateiclouds sehen wir immer dieselben drei Probleme: kein Fokus, weil Komplettpakete alles ein bisschen und nichts richtig können; schwierige Integration, weil es immer ein bestehendes System gibt, in das man passen muss; und hohe Betriebskosten, die mit jeder Datei und jedem Nutzer wachsen. Neu sind diese Probleme nicht. Die Unix-Philosophie hat die Antwort längst formuliert: Programme sollen eine Sache gut machen, zusammenarbeiten und eine universelle Schnittstelle haben.

## Wenn Alan geht

Klassisches Teilen ist kaputt. Alan teilt den Ordner „Project“ mit Mary. Dann verlässt Alan die Organisation, seine Dateien werden gelöscht, und Mary kommt nicht mehr an das Projekt. Für Nutzer heißt das Datenverlust, für Admins ein Support-Ticket.

{{< diagramm src="/images/posts/dateilebenszyklus/folie-1-teilen.svg" alt="Folie: Klassisches Teilen ist kaputt. Alan teilt den Ordner „Project“ mit Mary. Alan verlässt die Organisation. Seine Dateien werden gelöscht. Mary kommt nicht mehr an das Projekt. Sicht von Nutzern und Admins: Datenverlust, Support-Ticket." >}}Folie aus dem Vortrag (übersetzt): Klassisches Teilen ist kaputt{{< /diagramm >}}

Unsere Lehre daraus: Wenn Menschen gehen, müssen Dateien bleiben. Deshalb gibt es Spaces. Sie gehören der Organisation, können von mehreren Personen verwaltet werden und haben eine eigene Quota.

## Das Dateisystem als Schnittstelle

Die Komponente, die in den Dateiclouds der PHP-Welt die meisten Störungen verursacht hat, ist die Datenbank. Nach dem Upload liegen Metadaten in der Datenbank und die Datei selbst im Storage. Beide müssen synchron bleiben, sonst gehen Daten verloren. OpenCloud speichert die Metadaten deshalb am Storage, direkt bei der Datei. NATS dient nur als Cache für die Geschwindigkeit, dauerhaft gespeichert wird dort nichts.

Für eine Verwaltung hat das eine Folge, die wichtiger ist als die Zuverlässigkeit: Das Dateisystem wird zur Schnittstelle. Jedes Programm kann Dateien direkt lesen und schreiben, ohne API und ohne Synchronisation. Workflow-Engines, Scanner und Altsysteme integrieren sich, indem sie Dateien anfassen. OpenCloud ist eine Oberfläche für die Dateien, kein Türsteher davor. Schaltet man es ab, liegen alle Dateien mit ihren Metadaten noch da. Brownfield-Integration ist dann kein Projekt mehr, sondern ein Mount Point.

{{< diagramm src="/images/posts/dateilebenszyklus/folie-2-dateisystem.svg" alt="Folie: Was das möglich macht. Das Dateisystem ist die API. Jedes Programm liest und schreibt die Dateien direkt, ohne API, ohne Synchronisation. Workflow-Engines, Scanner und Altsysteme integrieren sich, indem sie Dateien anfassen. OpenCloud ist eine Oberfläche für deine Dateien, nicht ihr Türsteher. Abschalten: Jede Datei und ihre Metadaten sind noch da. Brownfield-Integration ist kein Projekt mehr. Sie wird ein Mount Point." >}}Folie aus dem Vortrag (übersetzt): Das Dateisystem ist die API{{< /diagramm >}}

## Wo liegt das Dokument?

Wo liegt ein Dokument der Verwaltung eigentlich? Heute nirgends richtig. Bürgerinnen und Bürger laden Nachweise hoch und bekommen Bescheide zurück, gebaut auf externen Diensten oder der Ordnerstruktur einer Anwendung. Es gibt keinen Lebenszyklus, Sachbearbeiter können nicht aktualisieren, was sie ausgestellt haben, und an die Dateien kommen nur die Admins des jeweiligen Dienstes.

Meine Ausgangsthese, ausdrücklich als lautes Nachdenken: eine einzige Quelle der Wahrheit, in die jede Anwendung schreibt, und darüber ein gemeinsames Rechtemanagement. Ob das geht, entscheidet die Grenze, die man dem FMS zieht.

## Werkzeug statt Plattform

Ich sehe den Baustein als Werkzeug, nicht als Plattform. Er ist nur die Dateischicht, Aktenführung, Workflows und Signatur liegen woanders. Er wird an Vorhandenes angedockt und nie auf der grünen Wiese gebaut. Dazu passt OpenCloud mit zustandslosen Microservices in Containern und ohne Datenbank.

Das zweite Prinzip heißt „Exit first“: vom Ende her denken. Die Daten müssen sich vollständig herausholen lassen, in einer lesbaren Struktur auf Standard-Storage, mit den Metadaten an der Datei. Dass man den Umstieg rückgängig machen kann, macht ihn erst beschaffbar.

{{< diagramm src="/images/posts/dateilebenszyklus/folie-3-werkzeug.svg" alt="Folie Der Baustein: Werkzeug oder Plattform? Ein Werkzeug: Nur die Dateischicht: Aktenführung, Workflow und Signatur liegen woanders. Brownfield, nie Greenfield: Wir docken an Vorhandenes an. Zustandslose Microservices, in Containern, horizontal skalierbar. Keine Datenbank, jede Instanz ist in sich geschlossen. Exit first: Vom Ende her denken: Daten müssen vollständig herauslösbar bleiben. Dateien in lesbarer Struktur auf Standard-Storage. Metadaten reisen mit der Datei, nicht in einer Datenbank. Umkehrbare Einführung: Das macht sie beschaffbar." >}}Folie aus dem Vortrag (übersetzt): Werkzeug oder Plattform?{{< /diagramm >}}

## Versionen, Metadaten, Formate

Zwischen Upload und Archiv passiert in OpenCloud Folgendes:

- **Versionen:** Jede Änderung wird zur Version, jede Version lässt sich jederzeit wiederherstellen. Ein Aktivitätsprotokoll zeigt, wer wann was geändert hat. Derselbe Mechanismus hilft gegen Ransomware und versehentliches Überschreiben.
- **Metadaten:** einfache Schlüssel-Wert-Paare plus Tags, durchsuchbar mit KQL neben der Volltextsuche, gespeichert an der Datei. Ein Schema geben wir nicht vor, Dublin Core gehört eine Ebene höher.
- **Formate:** Der Storage behandelt jedes Format gleich. Über WOPI lassen sich Collabora, Euro Office und Microsoft Office Online anbinden, der Sync-Client öffnet exotische Formate in der lokalen Anwendung, und gemeinsames Bearbeiten erzeugt Versionen statt Konfliktkopien.

{{< diagramm src="/images/posts/dateilebenszyklus/folie-4-lebenszyklus.svg" alt="Folie Dokument-Lebenszyklus: Was passiert zwischen Upload und Archiv? Versionen: Jede Änderung wird zur Version, keine Änderung ohne. Jede Version jederzeit wiederherstellbar. Aktivitätsprotokoll: wer hat was wann geändert. Derselbe Mechanismus hilft gegen Ransomware und Überschreiben. Metadaten: Einfache Schlüssel-Wert- Paare plus Tags. Durchsuchbar per KQL, neben Volltext. An der Datei gespeichert, nicht in einer Datenbank. Kein Schema vorgegeben: Dublin Core gehört über uns. Jedes Format, jeder Editor: Der Storage ist formatneutral, kein Dateityp ist besonders. WOPI: Collabora, Euro Office, Microsoft Office Online. Sync-Client öffnet exotische Formate in der lokalen App. Gemeinsames Bearbeiten erzeugt Versionen, keine Konfliktkopien." >}}Folie aus dem Vortrag (übersetzt): Was zwischen Upload und Archiv passiert{{< /diagramm >}}

## Vom Bürger ins Amt

Für den Weg zwischen Bürger und Verwaltung gibt es Upload-Links, über die man Nachweise ohne Konto einreicht, und Links mit Passwort und Ablaufdatum für ausgestellte Dokumente. Mit einer nationalen eID werden Bürger zu angemeldeten Nutzern. Innerhalb der Verwaltung arbeiten Teams in Spaces mit Rollen, Gruppen kommen direkt aus dem Identity Provider, und der Sync-Client ersetzt Mailanhänge und USB-Sticks. Es gibt eine Datei, keine Kopien.

Und wem gehört ein Dokument, wenn zwei Ministerien es brauchen? Mit Federation betreibt jede Behörde ihre eigene Instanz mit eigenem Storage und eigenem Identity Provider. Dokumente werden ausgetauscht statt zentralisiert, ohne zentralen Knoten, eine Vertrauensliste legt die Partner fest. Was fehlt: Eine Freigabe an die Einwilligung der Bürgerin zu binden, gibt es noch nicht, diese Schnittstelle gehört zum Consent Building Block. Ob das Protokoll OCM die Anforderungen zwischen Ministerien erfüllt, wollen wir im Detail prüfen, bevor wir es behaupten.

## Zugriff und Löschen

Rechte vergibt OpenCloud über Rollen auf Systemebene und je Space, Gruppen kommen aus dem Identity Provider, Berechtigungen vererben sich im Ordnerbaum. Für Web, API, Suche und Sync gilt dieselbe Prüfung. Admins betreiben das System, ohne Inhalte zu lesen. Beim Upload prüfen eine Datei-Firewall mit Erlaubt- und Sperrlisten und ein Virenscanner über ICAP, etwa ClamAV, Sophos oder Kaspersky. Identitäten bleiben im Identity Provider, OpenCloud führt keine Schattenkopie der Nutzer.

Gespeichert wird auf POSIX-Dateisystemen wie ext4, XFS, ZFS, CephFS, GPFS oder NFS oder auf S3. Weil es keine Datenbank gibt, ist ein Snapshot ein vollständiges Backup, und eine Wiederherstellung ist einfach das Zurückspielen von Dateien, bei Bedarf für einen einzelnen Space.

Beim Löschen sind wir bewusst zurückhaltend. Behalten ist der Standard, alte Dateien kann man jederzeit auf günstigeren Speicher verschieben. Von automatischen Löschregeln sind wir wieder abgerückt. Versionen ausdünnen ja, aber „nach 24 Monaten löschen“ ist ein Workflow und gehört in den Prozess, der das Dokument erzeugt hat. Datenverlust ist der Fehler, gegen den wir optimieren.

{{< diagramm src="/images/posts/dateilebenszyklus/folie-5-speicher.svg" alt="Folie Speicher und Lebensende: Was wird behalten, und wer entscheidet, was geht? Speicher und Backup: POSIX (ext4, XFS, ZFS, CephFS, GPFS, NFS) oder S3. Keine Datenbank, also ist ein Snapshot ein vollständiges Backup. Wiederherstellen sind nur Dateien, bei Bedarf pro Space. Kein Limit bei Dateigröße oder Dateianzahl. Löschen: Behalten ist der Standard, alles ist eine Datei. Alte Dateien jederzeit auf Cold Storage verschieben. Von automatischen Löschregeln sind wir abgerückt. Versionen ausdünnen ja; „nach 24 Monaten löschen“ ist ein Workflow. Datenverlust ist der Fehler, gegen den wir optimieren." >}}Folie aus dem Vortrag (übersetzt): Speicher, Backup und Löschen{{< /diagramm >}}

## Offene Punkte

Zur Integration bietet OpenCloud WebDAV mit fortsetzbaren Uploads, die Graph-API, OCS und OCM, dazu WOPI für Editoren, Server-Sent Events, KQL für die Suche und ICAP für Virenscans. Hinter jeder Aktion in der Oberfläche steht eine API. Andere Bausteine können Dateien direkt auf die Platte schreiben, die Anmeldung läuft über den IAM-Baustein. Mit n8n gibt es einen Proof of Concept für Workflows, an der EUDI-Wallet arbeiten wir mit esatus.

Offen sind:

- Freigaben sind nicht an die Einwilligung von Bürgern gebunden (Consent Building Block).
- Zeitgesteuertes Veröffentlichen und automatisches Entfernen gehören zum CMS Building Block.
- Zugriff nach Dokumentklasse (ABAC) gibt es nicht.
- Ein Adapter für CMIS ist denkbar, angeschaut haben wir ihn noch nicht.
- Aufbewahrungsfristen, Legal Hold und OAIS sind bewusst nicht Aufgabe der Dateischicht.

{{< diagramm src="/images/posts/dateilebenszyklus/folie-6-offene-punkte.svg" alt="Folie Offene Punkte: Wo haben wir noch keine Antwort? Lücken: Consent BB: Freigaben sind nicht an die Einwilligung von Bürgern gebunden. Zeitgesteuertes Veröffentlichen und automatisches Entfernen: CMS BB. Zugriff nach Dokumentklasse (ABAC) gibt es nicht. CMIS und OASIS: Ein Adapter ist denkbar, angeschaut haben wir es nicht. Aufbewahrungsfristen, Legal Hold, OAIS: bewusst nicht Aufgabe der Dateischicht." >}}Folie aus dem Vortrag (übersetzt): Wo wir noch keine Antwort haben{{< /diagramm >}}

Was wir der Gruppe anbieten: eine laufende Implementierung, gegen die sie die Abschnitte 6 bis 9 der Spezifikation testen kann, unsere APIs als Input für die Service-APIs, Größenangaben für 10, 1.000 und 500.000 Nutzer bei linearer Skalierung und ein Argument für den Zuschnitt: Das FMS ist die Dateischicht, nicht das Dokumentenmanagement. Die statischen Teile wie Versionen, Metadaten, Rechte, Protokoll und Löschmechanik liefert die Dateischicht. Welche Regel für welches Dokument wie lange gilt, muss aus dem Prozess kommen, der das Dokument erzeugt hat.

## Quellen

- [Public Meetup: The file lifecycle and OpenCloud's experience](https://govstack.global/?p=9910), GovStack
- [GovStack Specifications](https://specs.govstack.global/), GovStack
- [OpenCloud Dokumentation](https://docs.opencloud.eu), OpenCloud
- [OpenCloud auf GitHub](https://github.com/opencloud-eu), OpenCloud
- [Open Cloud Mesh](https://github.com/cs3org/OCM-API), CS3
