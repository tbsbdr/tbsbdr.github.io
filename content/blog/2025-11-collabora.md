---
date: 2025-11-06
title: "Collabora in OpenCloud: Speichern unter und Exportieren als PDF"
kicker: "OpenCloud · Collabora"
description: "Wer in OpenCloud mit Collabora arbeitet, musste für eine Kopie oder ein PDF bisher zurück in die Dateiliste oder den Umweg über den Download nehmen. Seit 3.1.0 funktionieren „Save As“ und „Export As“ direkt im Editor, die neue Datei landet im selben Ordner. Das Kontextmenü hat einen Eintrag „Open“ für die Standard-App und darunter „Open with...“ für alle anderen, und seit 3.0.0 gibt es im Editor nur noch einen Schließen-Button. Bilder aus OpenCloud einfügen kann man in 3.7.0 noch nicht."
themen: [OpenCloud, UX]
image: images/posts/collabora.svg
slug: collabora
---

Ein Angebot entsteht selten in einem Zug. Man öffnet die Vorlage vom letzten Mal, ändert Kunde und Positionen, speichert unter neuem Namen und schickt am Ende ein PDF hinaus. Jeder dieser Schritte war in OpenCloud mit Collabora bisher ein kleiner Ausflug: die Kopie vorher in der Dateiliste anlegen, für das PDF das Dokument herunterladen und lokal umwandeln oder in der Dateiliste nach dem richtigen Programm suchen. Für Menschen, die den halben Tag in Dokumenten verbringen, kommen so viele Klicks zusammen, die mit der eigentlichen Arbeit nichts zu tun haben. Die Releases 3.0.0 bis 3.7.0 haben mehrere dieser Umwege entfernt.

## Kopie und PDF direkt aus dem Editor

Collabora hat im Menü „File“ seit jeher die Einträge „Save As“ und „Export As“. In OpenCloud waren beide abgeschaltet, weil der Web-Client nicht wusste, was er mit der Anfrage aus dem Editor anfangen sollte. Seit 3.1.0 ist das gelöst. Der Server meldet Collabora, dass Dateien neben dem Original angelegt werden dürfen, und der Web-Client übernimmt den Dialog.

Wählt man „Save As“, öffnet OpenCloud ein eigenes Fenster mit der Überschrift „Save »Angebot.odt« with new name“ und einem Feld für den Dateinamen. Der Name ist vorbelegt und markiert, die Endung bleibt stehen, sodass man direkt lostippen kann. Gibt es im Ordner schon eine Datei mit diesem Namen, schlägt OpenCloud einen freien Namen vor. Ungültige Namen zeigt das Feld sofort als Fehler an, nach denselben Regeln wie beim Umbenennen in der Dateiliste. Nach dem Speichern öffnet OpenCloud die neue Datei im Editor, man arbeitet also an der Kopie weiter und lässt die Vorlage unangetastet.

{{< klickstrecke "Speichern unter: an der Kopie weiterarbeiten" >}}

{{< schritt src="/images/posts/collabora/speichern-unter-menue.png" alt="Collabora in OpenCloud 3.7.0 mit geöffneter Registerkarte „File“, hervorgehoben die Schaltfläche „Save As“." >}}In Collabora unter „File“ auf „Save As“ klicken.{{< /schritt >}}

{{< schritt src="/images/posts/collabora/speichern-unter-dialog.png" alt="OpenCloud-Dialog „Save »Offer.odt« with new name“ mit dem vorbelegten Namen „Offer (1).odt“, der Teil vor der Endung ist markiert." >}}OpenCloud übernimmt mit „Save »Offer.odt« with new name“. Vorgeschlagen ist ein freier Name, markiert ist nur der Teil vor der Endung.{{< /schritt >}}

{{< schritt src="/images/posts/collabora/speichern-unter-neuer-name.png" alt="Derselbe Dialog mit dem eingetippten Namen „Offer Example Ltd.odt“." >}}Einfach lostippen, die Endung bleibt stehen.{{< /schritt >}}

{{< schritt src="/images/posts/collabora/kopie-im-editor.png" alt="Titelleiste von OpenCloud und Collabora, beide zeigen jetzt „Offer Example Ltd.odt“." >}}Nach „Confirm“ ist die Kopie im Editor geöffnet, die Vorlage bleibt unangetastet.{{< /schritt >}}

{{< /klickstrecke >}}

{{< figure src="/images/posts/collabora/speichern-unter-fehler.png" width="504" alt="Dialog „Save »Offer.odt« with new name“ mit dem Namen „Offer/Example.odt“, rot umrandet, darunter die Meldung „The name cannot contain „/““." caption="Ein ungültiger Name fällt sofort auf, noch vor dem Speichern (OpenCloud 3.7.0)." >}}

„Export As“ läuft genauso. Collabora fragt das Zielformat ab, etwa PDF, und OpenCloud zeigt „»Angebot.odt« als pdf exportieren“ mit dem passenden Dateinamen. Die exportierte Datei liegt danach im selben Ordner wie das Original und ist für alle sichtbar, die Zugriff auf diesen Ordner haben. Download, lokales Umwandeln und erneutes Hochladen fallen weg.

{{< klickstrecke "Exportieren als PDF" >}}

{{< schritt src="/images/posts/collabora/exportieren-pdf-menue.png" alt="Collabora-Registerkarte „File“ mit aufgeklapptem „Export As“ und den Einträgen „PDF Document (.pdf)“ (hervorgehoben) und „EPUB (.epub)“." >}}Unter „File“ → „Export As“ das Format wählen, hier „PDF Document (.pdf)“.{{< /schritt >}}

{{< schritt src="/images/posts/collabora/exportieren-dialog.png" alt="OpenCloud-Dialog „Export »Offer.odt« as pdf“ mit dem Dateinamen „Offer.pdf“." >}}OpenCloud fragt mit „Export »Offer.odt« as pdf“ nach dem Namen, das Format steht kleingeschrieben im Titel.{{< /schritt >}}

{{< schritt src="/images/posts/collabora/pdf-optionen.png" alt="Collabora-Dialog „PDF Options“ mit den Registerkarten General, Initial View, User Interface, Links und Security sowie den Schaltflächen „Cancel“ und „Export“." >}}Danach zeigt Collabora noch seine „PDF Options“; „Export“ übernimmt die Voreinstellungen.{{< /schritt >}}

{{< schritt src="/images/posts/collabora/dateiliste-mit-pdf.png" alt="Dateiliste des Ordners „Quotes“ mit „Offer Example Ltd.odt“, „Offer.odt“, „Offer.pdf“ und „Readme.txt“." >}}Das PDF liegt im selben Ordner wie das Original.{{< /schritt >}}

{{< /klickstrecke >}}

Zwei Grenzen gibt es. Collabora nimmt nur einen Dateinamen entgegen, keinen Pfad. Kopie und Export landen deshalb immer im Ordner des Originals; wer sie woanders haben will, verschiebt sie danach in der Dateiliste. Und in der geschützten Ansicht, in der ein Dokument nur angesehen und nicht heruntergeladen werden darf, bleibt der Export abgeschaltet, ebenso wie Kopieren und Drucken. Eine Freigabe mit dieser Rolle lässt sich also nicht über den Export umgehen.

{{< figure src="/images/posts/collabora/geschuetzte-ansicht-datei.png" width="720" alt="Collabora in der geschützten Ansicht für die Demo-Nutzerin Mary: Wasserzeichen mit Name und Mail-Adresse über dem Dokument, Menü „File“ geöffnet, darin nur „Digital Signatures...“." caption="Geschützte Ansicht: Im Menü „File“ bleibt nur „Digital Signatures...“, Export, Download und Drucken fehlen (OpenCloud 3.7.0, Freigabe mit der Rolle „Secure View“)." >}}

## Ein Eintrag zum Öffnen, ein Button zum Schließen

Wer bisher mit der rechten Maustaste auf ein Dokument klickte, sah oben im Kontextmenü eine Reihe von Einträgen „Open with...“, je einen für jede App, die mit dem Dateityp umgehen kann. Seit 3.1.0 steht dort ein einziger Eintrag „Open“, der die Datei mit der Standard-App öffnet. Direkt darunter klappt „Open with...“ ein Untermenü mit allen anderen Apps auf. Das entspricht dem, was man aus dem Dateimanager von Windows, macOS oder Linux kennt, und bei Dateitypen mit vielen passenden Apps wird das Menü deutlich kürzer. Das Untermenü lässt sich vollständig mit der Tastatur bedienen.

{{< figure src="/images/posts/collabora/oeffnen-mit-3.0.png" width="510" alt="Kontextmenü der Datei „Readme.txt“ in OpenCloud 3.0.0: oben zwei Einträge „Open in Text Editor“ und „Open in CollaboraOnline“, jeweils mit dem Hinweis „Hold ⌘ and click to open in new tab“." caption="Bis 3.0: je ein Eintrag pro App (OpenCloud 3.0.0)." >}}

{{< figure src="/images/posts/collabora/oeffnen-mit-3.7.png" width="483" alt="Kontextmenü derselben Datei in OpenCloud 3.7.0: „Open“ und „Open with...“, dessen Untermenü „Text Editor“ und „CollaboraOnline“ zeigt." caption="Seit 3.1.0: „Open“ und darunter „Open with...“ mit den übrigen Apps (OpenCloud 3.7.0)." >}}

Am anderen Ende der Arbeit stand bisher eine kleine Falle. Collabora zeigt oben rechts ein eigenes X zum Schließen, OpenCloud hat in seiner Titelleiste ein zweites. Wer das X von Collabora erwischte, sah das Dokument verschwinden und stand vor einer leeren Fläche statt in der Dateiliste. Seit 3.0.0 blendet OpenCloud den Schließen-Button von Collabora aus. Geschlossen wird jetzt nur noch über die Titelleiste von OpenCloud, die zurück in den Ordner führt.

{{< figure src="/images/posts/collabora/titelleiste-3.7.png" width="720" alt="Oberer Rand des Editors in OpenCloud 3.7.0: In der Titelleiste von OpenCloud steht der Dateiname mit einem X, die Menüleiste von Collabora darunter hat kein eigenes X." caption="Seit 3.0.0 gibt es nur noch das X in der Titelleiste von OpenCloud (OpenCloud 3.7.0)." >}}

Eine Kleinigkeit für alle, die OpenCloud auf Englisch nutzen: Collabora übernimmt die Sprache aus den Einstellungen von OpenCloud. Bis 3.0.0 wurde aus „Englisch“ amerikanisches Englisch, und Seitenränder und Einzüge erschienen in Zoll. Seit 3.1.0 übergibt OpenCloud britisches Englisch, die Maße stehen in Zentimetern.

{{< figure src="/images/posts/collabora/einheiten-3.0.png" width="465" alt="Seitenleiste „Paragraph“ in Collabora unter OpenCloud 3.0.0: Abstände und Einzüge in Zoll, etwa „0,17 ″“." caption="Bis 3.0.0: Abstände und Einzüge in Zoll (OpenCloud 3.0.0)." >}}

{{< figure src="/images/posts/collabora/einheiten-3.7.png" width="465" alt="Dieselbe Seitenleiste unter OpenCloud 3.7.0: Abstände und Einzüge in Zentimetern, etwa „0,42 cm“." caption="Seit 3.1.0: Zentimeter (OpenCloud 3.7.0)." >}}

## Bilder aus OpenCloud: angelegt, aber in 3.7.0 noch nicht nutzbar

Wer in einen Bericht ein Diagramm oder ein Foto einfügen will, das bereits in OpenCloud liegt, muss es bisher zuerst auf den eigenen Rechner herunterladen und dann über „Insert“ und „Image“ von dort hochladen. Collabora kennt für diesen Fall eine zweite Quelle neben dem eigenen Gerät: Die Anwendung, in die der Editor eingebettet ist, darf eine Dateiauswahl anbieten und das gewählte Bild zurückgeben.

Der Web-Client von OpenCloud 3.7.0 bringt diese Auswahl mit. Fragt Collabora nach einem Bild, öffnet sich ein Fenster „Insert image“, in dem man durch den eigenen Bereich, die mit einem geteilten Dateien und die Projekt-Spaces navigiert. Angeboten werden PNG, GIF, JPEG und SVG. Das Bild landet als Kopie an der Cursorposition im Dokument, ein Link auf die Datei entsteht dabei nicht.

Benutzen lässt sich das in 3.7.0 allerdings noch nicht. Collabora zeigt die Quelle „aus der Cloud“ nur an, wenn der Server sie beim Öffnen des Dokuments ausdrücklich freigibt, und das tut der Collaboration-Dienst in 3.7.0 nicht. In der Praxis bleibt es deshalb vorerst beim Einfügen vom eigenen Gerät. Für Administratoren kommt hinzu, dass Collabora das Bild selbst vom OpenCloud-Server lädt. Der Hostname von OpenCloud muss dafür in der Collabora-Konfiguration unter `lok_allow` stehen, und in den Tests funktionierte der Abruf nur mit gültigen TLS-Zertifikaten, nicht mit selbst signierten.

{{< figure src="/images/posts/collabora/einfuegen-bild.png" width="700" alt="Collabora-Registerkarte „Insert“ mit der hervorgehobenen Schaltfläche „Image“ ohne Auswahlpfeil." caption="In 3.7.0 öffnet „Insert“ → „Image“ direkt die Dateiauswahl des eigenen Geräts, eine Quelle in der Cloud wird nicht angeboten." >}}

## Quellen

- [Release OpenCloud 3.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.0.0), GitHub, 2026-12-04
- [Release OpenCloud 3.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.1.0), GitHub, 2026-12-04
- [Release OpenCloud 3.7.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.7.0), GitHub, 2026-12-04
- [feat: hide close button in collabora](https://github.com/opencloud-eu/opencloud/pull/828), GitHub, 2026-12-04
- [Collabora: Closing an office document using the right top close button doesn't work](https://github.com/opencloud-eu/web/issues/458), GitHub, 2026-12-04
- [feat: re-enable Save As and Export in collabora](https://github.com/opencloud-eu/opencloud/pull/1119), GitHub, 2026-12-04
- [feat: Collabora Save As and Export](https://github.com/opencloud-eu/web/pull/859), GitHub, 2026-12-04
- [Collabora Save As](https://github.com/opencloud-eu/web/issues/422), GitHub, 2026-12-04
- [Collabora Export As](https://github.com/opencloud-eu/web/issues/708), GitHub, 2026-12-04
- [feat: add open with context menu item](https://github.com/opencloud-eu/web/pull/820), GitHub, 2026-12-04
- [Extend "open" option as context menu for files](https://github.com/opencloud-eu/web/issues/773), GitHub, 2026-12-04
- [fix: collabora use metrics instead of imperial metric system](https://github.com/opencloud-eu/opencloud/pull/1086), GitHub, 2026-12-04
- [feat: collabora insert images from opencloud](https://github.com/opencloud-eu/web/pull/924), GitHub, 2026-12-04
- [Collabora: Insert images from cloud](https://github.com/opencloud-eu/web/issues/704), GitHub, 2026-12-04
- [Collabora Online PostMessage API](https://sdk.collaboraonline.com/docs/postmessage_api.html), Collabora, 2026-12-04
