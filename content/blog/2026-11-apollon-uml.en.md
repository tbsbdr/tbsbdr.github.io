---
date: 2026-11-03
title: "UML and BPMN with Apollon in OpenCloud"
kicker: "OpenCloud Feature Drop · Apollon"
description: "Class diagrams, workflows and business processes are rarely created by one person, yet they often live in a separate tool with a separate account, apart from the documents they belong to. Apollon was introduced with OpenCloud 9.0.0 and already runs on 8.1.0: an editor for 13 diagram types from UML to BPMN, developed at the Technical University of Munich (TUM). The diagrams are stored as files in OpenCloud, and several people edit them at the same time and see each other's cursors. Apollon is an extension that operators download and install from the App Store."
teaser: "UML and BPMN right next to your documents. Apollon draws 13 diagram types in OpenCloud, together and in real time."
themen: [OpenCloud, UX]
image: images/posts/apollon-uml.svg
slug: apollon-uml
aliases: [/2026/11/apollon-uml/]
---

A diagram is rarely the work of a single person. The class model for a new module takes shape in a meeting where three developers argue about where a relationship belongs. A business department draws the ordering process after sorting out with purchasing and accounting who approves what and when. In a seminar, students model a use case diagram in groups. Still, the result often ends up somewhere only one person can comfortably work on it.

The usual approaches each have a catch. A desktop program produces a file that goes around by email and comes back in several versions. An online diagramming service solves the problem of editing together, but requires an account with yet another provider for everyone involved, often with its own per-seat license. The diagrams then live there and not next to the requirements specification, the process manual or the seminar materials they belong to. Whoever leaves the project takes the access with them, and newcomers first have to know that this second tool exists at all.

## Diagrams as .apollon files

Apollon turns this arrangement around. The “New” menu has a “UML diagram” entry that creates a file with the extension `.apollon`. When you open it for the first time, you pick the diagram type from a gallery with preview images, organized into four groups: UML structure (class, object, component and deployment diagrams), UML behavior (activity, use case and communication diagrams), Petri nets with reachability graph, and processes and logic with flowchart, BPMN, sequential function chart and syntax tree. You can't change the type of an existing diagram later.

{{< klickstrecke "Creating a new diagram" >}}
{{< schritt src="/images/posts/apollon-uml/neu-1-menue.png" alt="Open “New” menu in the folder “Modul Bestellung” with the entry “UML diagram” and the extension apollon; next to it the file Pflichtenheft.docx." >}}In the “New” menu, choose “UML diagram”.{{< /schritt >}}
{{< schritt src="/images/posts/apollon-uml/neu-2-galerie.png" alt="“New diagram” gallery with a filter field and the groups “UML structure (4)” and “UML behavior (3)”, each with preview images." >}}When opening it for the first time, choose the diagram type from the gallery.{{< /schritt >}}
{{< schritt src="/images/posts/apollon-uml/neu-3-leer.png" alt="Empty class diagram “Klassenmodell.apollon” with the palette “Package”, “Class”, “Abstract”, “Enumeration”, “Interface” and “Description”." >}}The empty class diagram with the palette along the edge.{{< /schritt >}}
{{< /klickstrecke >}}

{{< figure src="/images/posts/apollon-uml/klassendiagramm.png" width="640" alt="Class diagram with the classes Beleg, Bestellung, Position and Artikel, including attributes and methods; Bestellung inherits from Beleg, Bestellung and Position are connected by composition, Position refers to Artikel." caption="A class diagram in Apollon: inheritance, composition and directed association with multiplicities (Apollon 1.1.0 on OpenCloud 9.0.0, demo data)." >}}

Because the diagram is an ordinary file, everything that applies to other files in OpenCloud applies to it too. It lives in the project folder or the department's space, is shared with the same permissions and can also be passed on via a public link for viewing or editing, without recipients needing an account. With read permissions, the diagram opens for viewing only. Saving and the warning about unsaved changes work as in OpenCloud's other editors. The file format is the Apollon model as JSON, the same format the Apollon extension for VS Code reads and writes. So you can also keep editing a diagram next to the code.

{{< figure src="/images/posts/apollon-uml/nur-ansehen.png" width="560" alt="The same class diagram opened via a public link with read permission: no palette, no save button in the header." caption="Via a read-only link, the palette and saving are missing; the diagram can only be viewed." >}}

## Real-time collaboration with Yjs

When several people open the same diagram, everyone sees the others' changes immediately, along with their cursors, their selected elements and a bar showing who is present. Clicking a person shows their viewport and follows it. That helps when someone is explaining something in a large diagram. Synchronization runs through OpenCloud's Yjs service, which the text editor and the Excalidraw extension from OpenCloud 8.1.0 also use. The Yjs server checks every connection against OpenCloud and enforces write permissions per file and person, so someone with read-only access can't change anything this way.

{{< video src="/images/posts/apollon-uml/gemeinsam-folgen.mp4" poster="/images/posts/apollon-uml/gemeinsam-folgen-poster.png" >}}Anna Beispiel on the left, Ben Test on the right, in the same diagram: Anna moves “Position”, Ben moves “Artikel”, and both see the change immediately. Then Ben clicks Anna in the presence bar (“Following Anna Beispiel”) and his view follows her zoom (Apollon 1.1.0, Yjs server 1.1.1, OpenCloud 9.0.0, demo data).{{< /video >}}

Excalidraw and Apollon complement each other. Excalidraw is a freeform canvas in a hand-sketched style, for ideas and first drafts. Apollon knows the elements and relationships of each notation: a class has attributes and methods, and inheritance is something different from an association. The sketch on the whiteboard belongs in Excalidraw, the model that has to follow the rules of UML belongs in Apollon.

## Open source from TU Munich

Apollon is developed at TUM and released under the MIT license. At TUM it is part of the Artemis learning platform, where students work on UML assignments in large courses. OpenCloud embeds the editor instead of writing its own. An OpenCloud developer contributed the changes needed for collaborative editing to the Apollon project, which released them in version 5.4.0. The OpenCloud extension itself, like the other web extensions, is licensed under AGPL-3.0.

Apollon being an extension rather than part of the core follows the principle OpenCloud records in its scope: where it makes sense to integrate specialized applications, this happens through extensions, so the core stays stable and manageable. That is why Apollon isn't automatically there after an update, and if you don't need diagrams, you don't install anything. Operators download the app from the OpenCloud App Store, extract it into the directory for web apps (by default `$OC_DATA_DIR/web/assets/apps`, in an opencloud-compose setup `config/opencloud/apps`) and restart OpenCloud. For collaborative editing, the Yjs server has to be running and `WEB_OPTION_YJS_SERVER_URL` has to point to it. In the opencloud-compose setup, appending `yjs/yjs.yml` to `COMPOSE_FILE` is enough. Apollon also works without the Yjs server; each person then edits the diagram alone.

## Limitations

If two people change the same element at the same moment, the last change wins; changes to different elements are merged. The labels in the editor itself are in English only, even if the OpenCloud interface is set to German. Export as SVG, PNG or PDF is still missing from the OpenCloud app, although the Apollon editor supports it in principle. If you want to use a diagram in a presentation or a document, you need a workaround for now. For BPMN there is also a separate extension based on bpmn-js, which reads and writes the standard `.bpmn` format and exports to SVG. Apollon, by contrast, stores BPMN diagrams in its own format.

## Sources

- [OpenCloud 9.0.0 Release Notes](https://github.com/opencloud-eu/opencloud/releases/tag/v9.0.0), GitHub
- [feat(apollon): add collaborative Apollon UML editor app](https://github.com/opencloud-eu/web-extensions/pull/598), GitHub
- [feat(apollon): grouped gallery for picking the diagram type](https://github.com/opencloud-eu/web-extensions/pull/636), GitHub
- [web-app-apollon README](https://github.com/opencloud-eu/web-extensions/tree/main/packages/web-app-apollon), GitHub
- [web-app-excalidraw README, Setup for collaboration](https://github.com/opencloud-eu/web-extensions/tree/main/packages/web-app-excalidraw#setup-for-collaboration), GitHub
- [OpenCloud 8.1.0 Release Notes](https://github.com/opencloud-eu/opencloud/releases/tag/v8.1.0), GitHub
- [Apollon, UML Modeling Editor](https://github.com/ls1intum/Apollon), GitHub
- [Web Applications](https://docs.opencloud.eu/docs/admin/configuration/web-interface/web-applications), OpenCloud Docs
- [Collaborative Editing with the Yjs Server](https://docs.opencloud.eu/docs/admin/configuration/office-and-editing/collaborative-editing), OpenCloud Docs
- [SCOPE.md](https://github.com/opencloud-eu/.github/blob/main/SCOPE.md), GitHub
