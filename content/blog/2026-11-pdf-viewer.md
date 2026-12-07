---
date: 2026-11-20
title: "PDF-Viewer: Formulare ausfüllen und unterschreiben"
kicker: "OpenCloud Feature Drop · PDF-Viewer"
description: "Unterschreiben hieß bisher oft drucken, unterschreiben und einscannen oder das Dokument bei einem fremden Online-Dienst hochladen. Der neue PDF-Viewer in OpenCloud 9.3.0 baut auf PDF.js auf und erlaubt Unterschreiben, Ausfüllen, Kommentieren und Seiten umsortieren direkt dort, wo das PDF liegt. Er führt keine Skripte aus PDFs aus und speichert nur auf Wunsch, damit Formularvorlagen nicht überschrieben werden."
teaser: "Der PDF-Viewer in OpenCloud 9.3.0 füllt Formulare aus und unterschreibt direkt am Speicherort, ohne Drucker und ohne fremden Dienst."
themen: [OpenCloud, UX]
image: images/posts/pdf-viewer.svg
slug: pdf-viewer
aliases: [/2026/11/pdf-viewer/]
---

{{< video src="/images/posts/pdf-viewer/unterschreiben.mp4" poster="/images/posts/pdf-viewer/unterschreiben-poster.jpg" >}}Unterschreiben wie an der Haustür: mit dem Touchpad direkt im PDF statt Drucken und Einscannen (OpenCloud 9.3.0, Demo-Daten).{{< /video >}}

Unterschreiben funktioniert im neuen PDF-Viewer so, wie man es vom Paketboten an der Haustür kennt: mit dem Finger auf dem Touchpad oder Touchscreen, alternativ mit der Maus, direkt im Dokument. Die Unterschrift landet als gezeichnete Linie im PDF, das Formular darum bleibt Text, den man durchsuchen und kopieren kann.

Ein großer Teil der digitalen Büroarbeit ahmt bis heute das Papier nach, das sie ersetzen sollte. Verträge, Anträge, Reisekostenabrechnungen und Protokolle entstehen als Seiten im Format DIN A4, mit Rändern, Seitenzahlen und einem Feld für die Unterschrift unten rechts. Das PDF ist das Format, das dieses Blatt am treuesten konserviert. Ein Formular auf dem Bildschirm bräuchte keine Seiten und eine Zustimmung keine gemalte Linie. Behörden, Personalabteilungen und Geschäftspartner arbeiten trotzdem so. Daran wird sich so bald nichts ändern.

Ein PDF, das unterschrieben zurückgehen soll, wird deshalb bis heute oft ausgedruckt, von Hand ausgefüllt und unterschrieben, eingescannt oder mit dem Telefon fotografiert und als neues PDF zurückgeschickt, das schief liegt, grau ist und keinen durchsuchbaren Text mehr enthält. Wer den Drucker meiden wollte, lud das Dokument bei einem kostenlosen Online-Dienst hoch, der das Unterschreiben im Browser anbietet. Damit landete ein Vertrag oder eine Gehaltsabrechnung bei einem Anbieter, über den man nichts wusste. Die dritte Möglichkeit, ein lokal installierter PDF-Editor, verlangte oft eine eigene Lizenz und erzeugte eine zweite Fassung der Datei neben der in der Cloud, bei der niemand mehr sicher sagen konnte, welche gilt.

## Formulare ausfüllen und unterschreiben

Mit OpenCloud 9.3.0 entfallen diese Umwege, weil sich PDFs dort bearbeiten lassen, wo sie liegen. Bisher zeigte OpenCloud Dokumente mit dem eingebauten Viewer des Browsers an, der das Lesen erlaubte, aber keine Änderung, die in der Cloud ankam. Der neue Viewer baut auf PDF.js auf, der PDF-Engine, die Mozilla für Firefox entwickelt. Er bietet die Werkzeuge, für die bisher Drucker und Scanner herhalten mussten: eine Unterschrift zeichnen, tippen oder als Bild einfügen, Formulare ausfüllen, Text hervorheben, Anmerkungen und Kommentare setzen, Bilder einfügen, Seiten löschen oder umsortieren. Das Speichern schreibt das Dokument zurück an seinen Ort in OpenCloud, mit Versionierung und mit den Freigaben, die dort bereits gelten, sodass die Kollegin, die auf die unterschriebene Fassung wartet, sie in dem Ordner findet, in dem sie die leere abgelegt hat.

{{< video src="/images/posts/pdf-viewer/rundgang.mp4" poster="/images/posts/pdf-viewer/rundgang-poster.jpg" >}}Rundgang in einer Minute: Formular ausfüllen, unterschreiben, speichern, eine Vertragsstelle hervorheben und kommentieren, eine Seite verschieben (OpenCloud 9.3.0, Demo-Daten).{{< /video >}}

{{< figure src="/images/posts/pdf-viewer/formular-unterschrift.jpg" width="800" alt="Der PDF-Viewer in OpenCloud mit dem Formular „Travel Expense Claim“. Name, Abteilung, Reiseziel, Reisedaten, Zweck und Ausgaben sind ausgefüllt, das Kästchen für die Belege ist angehakt. Auf der Unterschriftslinie steht die Unterschrift „Ellen Ripley“, daneben das Datum. Oben die Werkzeugleiste mit Unterschrift, Hervorheben, Text, Zeichnen, Bild und Kommentar." caption="Ein ausgefülltes und unterschriebenes Formular im PDF-Viewer" >}}

{{< figure src="/images/posts/pdf-viewer/markierung-kommentar.jpg" width="800" alt="Der Vertrag „Refit Agreement“ im PDF-Viewer, links die Seitenleiste mit Vorschaubildern der 3 Seiten. Auf Seite 2 ist im Abschnitt „5. Liability“ eine Zeile gelb hervorgehoben, daneben ein Kommentarsymbol. Oben ist die Kommentarliste geöffnet mit dem Kommentar: „10 percent is too low for a reactor refit. Legal wants 25 percent, see our standard terms.“" caption="Eine Textstelle hervorheben und kommentieren" >}}

Heraus kommt ein gewöhnliches PDF, das in jedem anderen Programm mit demselben Inhalt erscheint, in der Vorschau von macOS ebenso wie in Firefox oder einem kommerziellen Reader. Wer die Werkzeugleiste von Firefox kennt, findet sich sofort zurecht, weil beide Viewer Funktion für Funktion abgeglichen wurden. Für eine IT-Leitung verschiebt sich damit auch eine Rechnung: Einen großen Teil dessen, wofür Lizenzen eines kommerziellen PDF-Editors im Alltag genutzt werden, deckt jetzt der Browser ab. Die Lizenzen bleiben jenen vorbehalten, die Dokumente gestalten oder komplexe Formulare bauen.

{{< figure src="/images/posts/pdf-viewer/seiten-umsortieren.jpg" width="800" alt="Seitenleiste „Pages“ mit 3 Vorschaubildern. Am Vorschaubild der dritten Seite ist ein Menü geöffnet mit „Move page up“, „Move page down“ (ausgegraut) und „Delete page“." caption="Seiten verschieben oder löschen über die Seitenleiste" >}}

## Kein Autosave, keine gespeicherten Signaturen

Sonst speichern die Editoren in OpenCloud alle 120 Sekunden automatisch, der PDF-Viewer nicht. Der Grund liegt im Papiervorbild. Viele Formulare sind Blankovordrucke, die im Team-Space liegen und von jedem ausgefüllt werden, der eine Dienstreise abrechnen oder Urlaub beantragen will. Ein automatisches Speichern würde diese Vorlage mit den Angaben der ersten Person überschreiben, sodass die nächste ein fremdes, ausgefülltes Formular vorfände. Gespeichert wird daher nur mit dem Button oder mit Strg+S. Wer den Viewer mit ungespeicherten Änderungen schließt, wird gefragt. Personen mit reinen Leserechten sehen keine Bearbeitungswerkzeuge, können ein Formular aber ausfüllen und drucken, ohne dass etwas gespeichert wird.

{{< figure src="/images/posts/pdf-viewer/ungespeicherte-aenderungen.jpg" width="800" alt="Über dem Vertrag liegt der Dialog „Unsaved changes“ mit dem Text „Your changes were not saved. Do you want to save them?“ und den Schaltflächen Cancel, Don’t Save und Save. Im Hintergrund ist der Titel „Refit Agreement“ hervorgehoben." caption="Wer mit ungespeicherten Änderungen schließt, wird gefragt" >}}

{{< figure src="/images/posts/pdf-viewer/nur-lesen.jpg" width="800" alt="Alan Turing hat das Formular „Travel Expense Claim“ nur mit Leserechten geöffnet. Die Werkzeugleiste zeigt nur Seitenleiste, Suche, Seitenwahl, Zoom, Drucken und weitere Aktionen, keine Bearbeitungswerkzeuge und keinen Speichern-Button. Name, Abteilung, Reiseziel, Reisedaten und Zweck sind trotzdem ausgefüllt." caption="Mit Leserechten: ausfüllen und drucken, aber kein Speichern" >}}

Auch beim Umgang mit Unterschriften weicht der Viewer von Firefox ab. Firefox legt gespeicherte Signaturen im lokalen Speicher des Browsers ab, wo auf einem geteilten Rechner am Empfang oder im Schichtbetrieb die nächste Person die Unterschrift der vorherigen vorfände. OpenCloud behält Signaturen deshalb nur, solange der Viewer geöffnet ist. Wer die eigene Unterschrift regelmäßig braucht, legt sie als Bild in einem persönlichen Ordner ab und fügt sie von dort ein; ein Dienst für Benutzereinstellungen, in dem Signaturen sicher gespeichert werden können, ist in Arbeit.

{{< figure src="/images/posts/pdf-viewer/unterschrift-zeichnen.jpg" width="800" alt="Dialog „Add signature“ mit den Reitern Type, Draw und Image. Im Reiter Draw ist eine handgezeichnete Unterschrift zu sehen, darunter ein Regler für die Strichstärke, das Feld „Description (alt text)“ mit „Signature of Ellen Ripley“, der Schalter „Save signature“ und die Schaltfläche Add." caption="Eine Unterschrift zeichnen, tippen oder als Bild einfügen" >}}

## Kein JavaScript aus PDFs

Ein PDF ist fremder Inhalt, der JavaScript enthalten kann. Ein Viewer, der solche Skripte ausführt, öffnete eine Angriffsfläche in dem Werkzeug, mit dem Verträge und Rechnungen bearbeitet werden. Skripte aus einem PDF führt der neue Viewer deshalb nicht aus. Formulare lassen sich weiterhin ausfüllen, speichern und drucken, nur berechnete Felder und Prüfungen per Skript funktionieren nicht, was die meisten Formulare aus Verwaltung und Personalwesen nicht betrifft. PDF.js läuft ohne WebAssembly, damit die Content Security Policy nicht gelockert werden muss. Alle Dateien kommen vom eigenen OpenCloud-Server statt von einem Content Delivery Network. Unterschriften aus SVG-Dateien, die Skripte enthalten können, lehnt der Viewer ab, in ein PDF eingebettete Dateien lädt er immer herunter, statt sie im Browser zu öffnen.

Für Betreiber ist nach dem Update nichts einzurichten, weil der neue Viewer den bisherigen unter demselben Namen und derselben App-ID ersetzt. PDF.js wird erst geladen, wenn jemand ein PDF öffnet, weshalb die Weboberfläche so schnell startet wie zuvor. Auch große Dokumente bleiben flüssig, weil die Datei erst beim Speichern, Herunterladen oder Schließen geschrieben wird. Eine Einschränkung betrifft ältere Geräte: Der Viewer braucht Chrome 119, Firefox 121 oder Safari 17.4, sodass iPhones und iPads mit iOS 15.6 bis 17.3 PDFs in OpenCloud nicht mehr öffnen können, was nach der Browserliste des Projekts rund 2,7 Prozent der Zugriffe betrifft.

## Quellen

- [feat(pdf-viewer): view, annotate and edit PDFs based on PDF.js](https://github.com/opencloud-eu/web/pull/4614), GitHub
- [feat: show a save indicator instead of a toast when saving](https://github.com/opencloud-eu/web/pull/4644), GitHub
