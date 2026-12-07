---
date: 2026-11-20
title: "PDF viewer: filling in and signing forms"
kicker: "OpenCloud Feature Drop · PDF viewer"
description: "Signing used to mean printing, signing and scanning, or uploading the document to an unknown online service. The new PDF viewer in OpenCloud 9.3.0 is built on PDF.js and lets you sign, fill in, comment and reorder pages right where the PDF is stored. It doesn't run scripts from PDFs and only saves when you ask it to, so form templates don't get overwritten."
teaser: "The PDF viewer in OpenCloud 9.3.0 fills in forms and signs documents where they're stored, with no printer and no third-party service."
themen: [OpenCloud, UX]
image: images/posts/pdf-viewer.svg
slug: pdf-viewer
aliases: [/2026/11/pdf-viewer/]
---

{{< video src="/images/posts/pdf-viewer/unterschreiben.en.mp4" poster="/images/posts/pdf-viewer/unterschreiben-poster.en.jpg" >}}Signing like at the front door: with the touchpad, right in the PDF, instead of printing and scanning (OpenCloud 9.3.0, demo data).{{< /video >}}

In the new PDF viewer, signing works the way you know it from the parcel courier at your front door: with your finger on the touchpad or touchscreen, or with the mouse, right in the document. The signature goes into the PDF as a drawn stroke, and the form around it stays text you can search and copy.

A large part of digital office work still imitates the paper it was supposed to replace. Contracts, applications, travel expense reports and minutes are created as A4 pages, with margins, page numbers and a signature field at the bottom right. The PDF is the format that preserves this sheet most faithfully. A form on screen wouldn't need pages, and consent wouldn't need a drawn line. Public agencies, HR departments and business partners work this way anyway. That won't change any time soon.

So a PDF that has to go back signed is still often printed, filled in and signed by hand, scanned or photographed with a phone, and sent back as a new PDF that is crooked, gray and no longer contains searchable text. If you wanted to avoid the printer, you uploaded the document to a free online service that offers signing in the browser. That meant a contract or a payslip ended up with a provider you knew nothing about. The third option, a locally installed PDF editor, often required its own license and created a second copy of the file next to the one in the cloud, and nobody could say for sure which one was valid.

## Filling in and signing forms

OpenCloud 9.3.0 removes these detours, because PDFs can now be edited where they are stored. Until now, OpenCloud displayed documents with the browser's built-in viewer, which allowed reading but no changes that would make it back to the cloud. The new viewer is built on PDF.js, the PDF engine Mozilla develops for Firefox. It offers the tools that used to require a printer and scanner: drawing, typing or inserting a signature as an image, filling in forms, highlighting text, adding annotations and comments, inserting images, deleting or reordering pages. Saving writes the document back to its location in OpenCloud, with versioning and with the shares that already apply there, so the colleague waiting for the signed copy finds it in the folder where she put the blank one.

{{< video src="/images/posts/pdf-viewer/rundgang.en.mp4" poster="/images/posts/pdf-viewer/rundgang-poster.en.jpg" >}}A one-minute tour: fill in a form, sign it, save it, highlight and comment on a clause in a contract, move a page (OpenCloud 9.3.0, demo data).{{< /video >}}

{{< figure src="/images/posts/pdf-viewer/formular-unterschrift.jpg" width="800" alt="The PDF viewer in OpenCloud with the “Travel Expense Claim” form. Name, department, destination, travel dates, purpose and expenses are filled in, and the receipts checkbox is ticked. The signature “Ellen Ripley” sits on the signature line, with the date next to it. At the top, the toolbar with signature, highlight, text, drawing, image and comment." caption="A filled-in and signed form in the PDF viewer" >}}

{{< figure src="/images/posts/pdf-viewer/markierung-kommentar.jpg" width="800" alt="The “Refit Agreement” contract in the PDF viewer, with the sidebar showing thumbnails of the 3 pages on the left. On page 2, a line in section “5. Liability” is highlighted in yellow, with a comment icon next to it. At the top, the comment list is open with the comment: “10 percent is too low for a reactor refit. Legal wants 25 percent, see our standard terms.”" caption="Highlighting and commenting on a passage" >}}

The result is an ordinary PDF that shows the same content in any other program, in macOS Preview as well as in Firefox or a commercial reader. If you know the Firefox toolbar, you'll find your way around immediately, because the two viewers were matched feature by feature. For IT managers this also shifts a calculation: the browser now covers much of what licenses for a commercial PDF editor are used for day to day. Those licenses can be reserved for people who design documents or build complex forms.

{{< figure src="/images/posts/pdf-viewer/seiten-umsortieren.jpg" width="800" alt="The “Pages” sidebar with 3 thumbnails. A menu is open on the third page’s thumbnail with “Move page up”, “Move page down” (greyed out) and “Delete page”." caption="Moving or deleting pages from the sidebar" >}}

## No autosave, no stored signatures

The other editors in OpenCloud save automatically every 120 seconds; the PDF viewer doesn't. The reason lies in the paper model. Many forms are blank templates that sit in the team space and are filled in by everyone who wants to file a travel expense report or request vacation. Autosave would overwrite such a template with the first person's details, and the next person would find someone else's completed form. So saving only happens with the button or with Ctrl+S. If you close the viewer with unsaved changes, it asks. People with read-only access see no editing tools, but can fill in and print a form without anything being saved.

{{< figure src="/images/posts/pdf-viewer/ungespeicherte-aenderungen.jpg" width="800" alt="On top of the contract is the “Unsaved changes” dialog with the text “Your changes were not saved. Do you want to save them?” and the buttons Cancel, Don’t Save and Save. In the background, the title “Refit Agreement” is highlighted." caption="Closing with unsaved changes asks first" >}}

{{< figure src="/images/posts/pdf-viewer/nur-lesen.jpg" width="800" alt="Alan Turing has opened the “Travel Expense Claim” form with read-only permissions. The toolbar only shows sidebar, search, page selection, zoom, print and more actions, with no editing tools and no save button. Name, department, destination, travel dates and purpose are filled in anyway." caption="Read-only: fill in and print, but no saving" >}}

The viewer also deliberately differs from Firefox in how it handles signatures. Firefox keeps saved signatures in the browser's local storage, where on a shared computer at a reception desk or in shift work the next person would find the previous person's signature. OpenCloud therefore keeps signatures only while the viewer is open. If you need your own signature regularly, store it as an image in a personal folder and insert it from there; a user settings service in which signatures can be stored securely is in the works.

{{< figure src="/images/posts/pdf-viewer/unterschrift-zeichnen.jpg" width="800" alt="The “Add signature” dialog with the tabs Type, Draw and Image. The Draw tab shows a hand-drawn signature, below it a slider for the line thickness, the field “Description (alt text)” with “Signature of Ellen Ripley”, the “Save signature” toggle and the Add button." caption="Drawing, typing or inserting a signature as an image" >}}

## No JavaScript from PDFs

A PDF is external content that can contain JavaScript. A viewer that runs such scripts would open an attack surface in exactly the tool used to edit contracts and invoices. The new viewer therefore doesn't run scripts from a PDF. Forms can still be filled in, saved and printed; only calculated fields and script-based validation don't work, which doesn't affect most forms from public administration and HR. PDF.js runs without WebAssembly, so the Content Security Policy doesn't have to be loosened. All files come from your own OpenCloud server instead of a content delivery network. The viewer rejects signatures from SVG files, which can contain scripts, and always downloads files embedded in a PDF instead of opening them in the browser.

For operators there is nothing to set up after the update, because the new viewer replaces the previous one under the same name and the same app ID. PDF.js is only loaded when someone opens a PDF, so the web interface starts as fast as before. Large documents also stay responsive, because the file is only written on save, download or close. One limitation affects older devices: the viewer requires Chrome 119, Firefox 121 or Safari 17.4, so iPhones and iPads running iOS 15.6 to 17.3 can no longer open PDFs in OpenCloud, which according to the project's browser list affects around 2.7 percent of visits.

## Sources

- [feat(pdf-viewer): view, annotate and edit PDFs based on PDF.js](https://github.com/opencloud-eu/web/pull/4614), GitHub
- [feat: show a save indicator instead of a toast when saving](https://github.com/opencloud-eu/web/pull/4644), GitHub
