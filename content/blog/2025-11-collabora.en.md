---
date: 2025-11-06
title: "Collabora: Save As and export to PDF"
kicker: "OpenCloud Feature Drop · Collabora"
description: "If you work with Collabora in OpenCloud, making a copy or a PDF used to mean going back to the file list or taking the detour through a download. Since 3.1.0, “Save As” and “Export As” work directly in the editor, and the new file lands in the same folder. The context menu has an “Open” entry for the default app and below it “Open with...” for all others, and since 3.0.0 the editor has only one close button. Inserting images from OpenCloud doesn't work yet in 3.7.0."
teaser: "Since OpenCloud 3.1.0, you can save a copy or export a PDF right from the Collabora editor, without going back to the file list."
themen: [OpenCloud, UX]
image: images/posts/collabora.svg
slug: collabora
aliases: [/2025/11/collabora/]
---

A quote is rarely written in one go. You open last time's template, change the customer and line items, save it under a new name and finally send out a PDF. In OpenCloud with Collabora, each of these steps used to be a small detour: create the copy in the file list beforehand, download the document and convert it locally for the PDF, or hunt for the right app in the file list. For people who spend half the day in documents, that adds up to a lot of clicks that have nothing to do with the actual work. Releases 3.0.0 through 3.7.0 removed several of these detours.

## Save As and Export As in the editor

Collabora has always had “Save As” and “Export As” in its “File” menu. In OpenCloud both were disabled, because the web client didn't know what to do with the request from the editor. Since 3.1.0 that is solved. The server tells Collabora that files may be created next to the original, and the web client takes over the dialog.

If you choose “Save As”, OpenCloud opens its own window titled “Save »Offer.odt« with new name” with a field for the file name. The name is prefilled and selected, while the extension stays in place, so you can start typing right away. If a file with that name already exists in the folder, OpenCloud suggests a free name. The field flags invalid names as errors immediately, using the same rules as renaming in the file list. After saving, OpenCloud opens the new file in the editor, so you keep working on the copy and leave the template untouched.

{{< klickstrecke "Save As: keep working on the copy" >}}

{{< schritt src="/images/posts/collabora/speichern-unter-menue.png" alt="Collabora in OpenCloud 3.7.0 with the “File” tab open, the “Save As” button highlighted." >}}In Collabora, click “Save As” under “File”.{{< /schritt >}}

{{< schritt src="/images/posts/collabora/speichern-unter-dialog.png" alt="OpenCloud dialog “Save »Offer.odt« with new name” with the prefilled name “Offer (1).odt”, the part before the extension selected." >}}OpenCloud takes over with “Save »Offer.odt« with new name”. It suggests a free name, and only the part before the extension is selected.{{< /schritt >}}

{{< schritt src="/images/posts/collabora/speichern-unter-neuer-name.png" alt="The same dialog with the typed name “Offer Example Ltd.odt”." >}}Just start typing; the extension stays.{{< /schritt >}}

{{< schritt src="/images/posts/collabora/kopie-im-editor.png" alt="Title bars of OpenCloud and Collabora, both now showing “Offer Example Ltd.odt”." >}}After “Confirm”, the copy is open in the editor and the template stays untouched.{{< /schritt >}}

{{< /klickstrecke >}}

{{< figure src="/images/posts/collabora/speichern-unter-fehler.png" width="504" alt="Dialog “Save »Offer.odt« with new name” with the name “Offer/Example.odt”, outlined in red, below it the message “The name cannot contain ‘/’”." caption="An invalid name stands out immediately, before saving (OpenCloud 3.7.0)." >}}

“Export As” works the same way. Collabora asks for the target format, such as PDF, and OpenCloud shows “Export »Offer.odt« as pdf” with the matching file name. The exported file then sits in the same folder as the original and is visible to everyone with access to that folder. No more downloading, converting locally and uploading again.

{{< klickstrecke "Exporting as PDF" >}}

{{< schritt src="/images/posts/collabora/exportieren-pdf-menue.png" alt="Collabora “File” tab with “Export As” expanded and the entries “PDF Document (.pdf)” (highlighted) and “EPUB (.epub)”." >}}Under “File” → “Export As”, choose the format, here “PDF Document (.pdf)”.{{< /schritt >}}

{{< schritt src="/images/posts/collabora/exportieren-dialog.png" alt="OpenCloud dialog “Export »Offer.odt« as pdf” with the file name “Offer.pdf”." >}}OpenCloud asks for the name with “Export »Offer.odt« as pdf”; the format appears in lowercase in the title.{{< /schritt >}}

{{< schritt src="/images/posts/collabora/pdf-optionen.png" alt="Collabora “PDF Options” dialog with the tabs General, Initial View, User Interface, Links and Security and the buttons “Cancel” and “Export”." >}}Collabora then shows its “PDF Options”; “Export” applies the defaults.{{< /schritt >}}

{{< schritt src="/images/posts/collabora/dateiliste-mit-pdf.png" alt="File list of the “Quotes” folder with “Offer Example Ltd.odt”, “Offer.odt”, “Offer.pdf” and “Readme.txt”." >}}The PDF sits in the same folder as the original.{{< /schritt >}}

{{< /klickstrecke >}}

There are two limits. Collabora accepts only a file name, not a path. Copies and exports therefore always land in the original's folder; if you want them elsewhere, move them in the file list afterwards. And in the secure view, where a document may only be viewed and not downloaded, export stays disabled, as do copying and printing. So a share with this role can't be bypassed via export.

{{< figure src="/images/posts/collabora/geschuetzte-ansicht-datei.png" width="720" alt="Collabora in secure view for the demo user Mary: watermark with name and email address over the document, “File” menu open, containing only “Digital Signatures...”." caption="Secure view: the “File” menu only contains “Digital Signatures...”; export, download and printing are missing (OpenCloud 3.7.0, share with the “Secure View” role)." >}}

## Context menu cleaned up

Until now, right-clicking a document showed a row of “Open with...” entries at the top of the context menu, one for each app that can handle the file type. Since 3.1.0 there is a single “Open” entry that opens the file with the default app. Directly below it, “Open with...” expands a submenu with all other apps. This matches what you know from the file manager in Windows, macOS or Linux, and for file types with many matching apps the menu gets much shorter. The submenu is fully keyboard accessible.

{{< figure src="/images/posts/collabora/oeffnen-mit-3.0.png" width="510" alt="Context menu of the file “Readme.txt” in OpenCloud 3.0.0: at the top two entries “Open in Text Editor” and “Open in CollaboraOnline”, each with the hint “Hold ⌘ and click to open in new tab”." caption="Up to 3.0: one entry per app (OpenCloud 3.0.0)." >}}

{{< figure src="/images/posts/collabora/oeffnen-mit-3.7.png" width="483" alt="Context menu of the same file in OpenCloud 3.7.0: “Open” and “Open with...”, whose submenu shows “Text Editor” and “CollaboraOnline”." caption="Since 3.1.0: “Open” and below it “Open with...” with the remaining apps (OpenCloud 3.7.0)." >}}

At the other end of the work there used to be a small trap. Collabora shows its own X for closing at the top right, and OpenCloud has a second one in its title bar. If you hit Collabora's X, the document disappeared and you were left with a blank area instead of the file list. Since 3.0.0, OpenCloud hides Collabora's close button. Closing now only happens via OpenCloud's title bar, which takes you back to the folder.

{{< figure src="/images/posts/collabora/titelleiste-3.7.png" width="720" alt="Top edge of the editor in OpenCloud 3.7.0: OpenCloud's title bar shows the file name with an X; Collabora's menu bar below has no X of its own." caption="Since 3.0.0 there is only the X in OpenCloud's title bar (OpenCloud 3.7.0)." >}}

A small detail for everyone who uses OpenCloud in English: Collabora takes the language from OpenCloud's settings. Up to 3.0.0, “English” became American English, and page margins and indents appeared in inches. Since 3.1.0, OpenCloud passes British English, and measurements are in centimeters.

{{< figure src="/images/posts/collabora/einheiten-3.0.png" width="465" alt="“Paragraph” sidebar in Collabora under OpenCloud 3.0.0: spacing and indents in inches, for example “0,17 ″”." caption="Up to 3.0.0: spacing and indents in inches (OpenCloud 3.0.0)." >}}

{{< figure src="/images/posts/collabora/einheiten-3.7.png" width="465" alt="The same sidebar under OpenCloud 3.7.0: spacing and indents in centimeters, for example “0,42 cm”." caption="Since 3.1.0: centimeters (OpenCloud 3.7.0)." >}}

## Limitations

If you want to insert a chart or a photo into a report that is already stored in OpenCloud, you currently have to download it to your own computer first and then upload it from there via “Insert” and “Image”. For this case, Collabora supports a second source besides your own device: the application the editor is embedded in may offer a file picker and return the selected image.

The web client of OpenCloud 3.7.0 includes this picker. When Collabora asks for an image, an “Insert image” window opens in which you navigate your personal space, the files shared with you and the project spaces. PNG, GIF, JPEG and SVG are offered. The image is inserted into the document at the cursor position as a copy; no link to the file is created.

You can't use it yet in 3.7.0, though. Collabora only shows the “from the cloud” source if the server explicitly enables it when the document is opened, and the collaboration service in 3.7.0 doesn't. In practice, inserting from your own device remains the only option for now. For administrators there is one more point: Collabora fetches the image from the OpenCloud server itself. OpenCloud's hostname has to be listed under `lok_allow` in the Collabora configuration for that, and in testing the fetch only worked with valid TLS certificates, not with self-signed ones.

{{< figure src="/images/posts/collabora/einfuegen-bild.png" width="700" alt="Collabora “Insert” tab with the highlighted “Image” button without a dropdown arrow." caption="In 3.7.0, “Insert” → “Image” opens the file picker of your own device directly; no cloud source is offered." >}}

## Sources

- [Release OpenCloud 3.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.0.0), GitHub
- [Release OpenCloud 3.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.1.0), GitHub
- [Release OpenCloud 3.7.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.7.0), GitHub
- [feat: hide close button in collabora](https://github.com/opencloud-eu/opencloud/pull/828), GitHub
- [Collabora: Closing an office document using the right top close button doesn't work](https://github.com/opencloud-eu/web/issues/458), GitHub
- [feat: re-enable Save As and Export in collabora](https://github.com/opencloud-eu/opencloud/pull/1119), GitHub
- [feat: Collabora Save As and Export](https://github.com/opencloud-eu/web/pull/859), GitHub
- [Collabora Save As](https://github.com/opencloud-eu/web/issues/422), GitHub
- [Collabora Export As](https://github.com/opencloud-eu/web/issues/708), GitHub
- [feat: add open with context menu item](https://github.com/opencloud-eu/web/pull/820), GitHub
- [Extend "open" option as context menu for files](https://github.com/opencloud-eu/web/issues/773), GitHub
- [fix: collabora use metrics instead of imperial metric system](https://github.com/opencloud-eu/opencloud/pull/1086), GitHub
- [feat: collabora insert images from opencloud](https://github.com/opencloud-eu/web/pull/924), GitHub
- [Collabora: Insert images from cloud](https://github.com/opencloud-eu/web/issues/704), GitHub
- [Collabora Online PostMessage API](https://sdk.collaboraonline.com/docs/postmessage_api.html), Collabora
