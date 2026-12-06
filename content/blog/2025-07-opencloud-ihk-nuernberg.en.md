---
date: 2025-07-02
title: "Scanners, Business Apps, Spaces: OpenCloud From a Business Perspective"
kicker: "Talk · Nürnberg Digital Festival 2025"
description: "At the IHK Open Source Day in Nuremberg, I had 20 minutes to introduce OpenCloud to an audience from business and public administration. My point: going from tenant to owner of your own data is easier than Big Tech makes us believe, if you reduce complexity. Spaces instead of personal shares, metadata without a database and a file observer that lets scanners and business apps write straight into the cloud. The talk, written up."
teaser: "From tenant to owner of your own data: OpenCloud in 20 minutes for businesses, with Spaces, metadata without a database and scanner integration."
themen: [Talk, OpenCloud, Sovereignty]
image: images/posts/opencloud-ihk-nuernberg.svg
slug: opencloud-at-ihk-nuremberg
---

> **Talk:** “OpenCloud: Exzellentes Dateimanagement – Ein Use Case aus Unternehmenssicht” (Excellent file management, a use case from a business perspective), Nürnberg Digital Festival, Open Source Day of the Nuremberg Chamber of Commerce (IHK Nürnberg für Mittelfranken), Nuremberg, July 2, 2025, 30 minutes including Q&A, in German. [Program](https://nuernberg.digital/de/events/2025/open-source-digitale-souveraenitaet-tag)
{.vortrag}

Three questions are at the center: what is OpenCloud, what makes it special, and how can you try it? There's no recording, so this write-up follows the slides.

Who is the richest fictional character? Smaug from The Hobbit, estimated at 62 billion dollars. The richest real person owns 320 billion. Real-world centralization surpasses fiction, and every form of it threatens the free internet with its decentralization, open formats and shared knowledge. I wrote more about that in my [post on SFSCON](/en/open-source-mistakes/). We see OpenCloud as a building block of that free internet: 100 percent free software under Apache 2 and AGPLv3, developed by a for-profit company that makes money with support and services. Community contributions are welcome.

## File sharing with OpenCloud

OpenCloud is a file cloud with four promises:

- Available everywhere: access your files at the office, on the road or working from home.
- Real-time editing: share documents and edit them together right in the browser.
- One truth: one current version, without duplicates or version chaos.
- Protection against loss: the copy in the cloud protects you when your computer fails.

{{< diagramm src="/images/posts/opencloud-ihk-nuernberg/folie-1-filesharing.en.svg" alt="File sharing with OpenCloud. Available everywhere: Access your files, whether in the office, on the road or working from home. Real-time editing: Easily share documents and edit them in real time, right in the browser. One truth: One current source of truth, without duplicates or version chaos. Protection against loss: Backup in the cloud protects against loss and failure of your computer." >}}Slide from the talk: The four promises of a file cloud{{< /diagramm >}}

OpenCloud is made for everyone who wants to be digitally self-determined: free software, service and support from OpenCloud GmbH and partners, simple for users and admins, fast, written in Go, scalable, cloud-native and secure by design.

## The codebase

The code isn't brand new. File clouds come from two lineages: PHP and monolithic with ownCloud since 2010 and Nextcloud since 2016, Go and modular with Infinite Scale since 2019 and OpenCloud since 2025. That includes a large deployment with 2 million users.

## From tenant to owner

Do we need another file cloud? Yes, because the operating costs of the old architecture don't grow linearly with load, they get steeper and steeper. How do you turn the curve into a straight line? The answer: reduce complexity. OpenCloud's design goal is to make running your own cloud as simple as possible, following the motto “Simple Scales, Complex Fails.” Going from tenant to owner is easier than Big Tech makes us believe.

Simplicity has two sides: for users it means easy to use, for admins easy to run.

{{< diagramm src="/images/posts/opencloud-ihk-nuernberg/folie-2-komplexitaet.en.svg" alt="Reduce complexity! OpenCloud's design goal is to make running your own cloud as simple as possible, true to the motto “Simple Scales, Complex Fails”. The road from tenant to owner is easier than Big Tech wants us to believe. The key: reduce complexity! Two perspectives, one goal: simplicity: For users: “Easy to use”; For admins: “Easy to run”." >}}Slide from the talk: Reduce complexity, for users and admins{{< /diagramm >}}

## Shares, links and search

Roles like “Editor” or “Viewer” bundle permissions for sharing, and every organization can adapt them to its needs. Shares can expire, say after 2 weeks. Each file can have several public links with a password and an expiration date. Admins set password rules, a generator creates matching passwords, and a configurable list blocks passwords like “Password123!”.

The web interface updates itself via server-sent events: when someone renames a file, uploads something or deletes it, the others see it right away. Drag and drop, keyboard shortcuts and right-click work like on the desktop. Search shows results as you type and covers full text and metadata, including scanned documents and images. If you don't remember the file name, filter by document type, last modified, location or tags. Texts, spreadsheets, presentations and drawings can be edited together in the browser with Collabora.

## Spaces for projects

With classic shares, Alan shares the folder “Project” with Mary. When Alan leaves the organization, his files are deleted and Mary loses access to the project. That can mean data loss, it drains Alan's personal quota and creates support tickets to transfer ownership. With more people, you get spaghetti shares.

{{< diagramm src="/images/posts/opencloud-ihk-nuernberg/folie-3-klassische-freigaben.en.svg" alt="The problem of classic sharing. Alan shares the folder “Project” with Mary. Alan is leaving the organization, his files will be deleted. Mary can no longer access the project. Can lead to data loss; Quota: personal quota is drained by the project; Creates support tickets to transfer the ownership (occ files:transfer-ownership); Spaghetti shares: chaos in “Shared with me” and “Shared with others”." >}}Slide from the talk: The problem of classic sharing{{< /diagramm >}}

Spaces turn this around. They belong to the organization, can be managed by several people and have their own quota.

## Metadata without a database

From 10 years of experience with PHP file clouds, we knew which component causes the most support cases: file storage with a database. On upload, metadata like name, path, shares, modification time and size go into the database, and the actual content onto the storage. The two always have to match, otherwise you risk data loss. That's the split-brain problem.

{{< diagramm src="/images/posts/opencloud-ihk-nuernberg/folie-4-getrennte-speicherung.en.svg" alt="Unreliable: file storage with databases. Problem: separate storage: After the upload, metadata and the file blob are stored separately. Metadata → Database, Blob → Storage. Split-Brain-Problem: Database and storage must always be consistent, otherwise there is a risk of data loss! File Metadata: Filename Mountains.jpg, Path /photos/, Shared with Alan, Mary, mtime 179430, size 30424. Sketch: database and storage with a question mark between them." >}}Slide from the talk: Metadata and file stored apart, the split-brain problem{{< /diagramm >}}

OpenCloud stores the metadata on the storage. The system becomes much more reliable, nobody needs database knowledge anymore, it scales with the storage, and there's a single source of truth.

## One source of truth, many use cases

With the file observer, OpenCloud watches the file system for changes in real time, via inotify, a Linux kernel system call. That's efficient because it reacts to events instead of polling the file system regularly. For businesses, this opens up many use cases: migration, file-native backup and snapshots, a network drive, business applications, automation, and direct access from scanners, microscopes or copiers.

{{< diagramm src="/images/posts/opencloud-ihk-nuernberg/folie-5-file-observer.en.svg" alt="A single source of truth with the File Observer. File Observer: monitoring the file system: OpenCloud monitors the file system for changes in real time. Implemented via inotify, a kernel system call Very efficient because it is event-based, unlike periodic polling, which would have to query the file system regularly One source of truth – many use cases: Migration, File-native backup / snapshots, Network drive, Apps / line-of-business applications, Automation, Device access from scanners, microscopes, copiers etc.." >}}Slide from the talk: File observer and use cases{{< /diagramm >}}

## Releases and getting started

There are two release types. The production release comes out every 6 months, includes all features of the previous rolling releases, has passed full quality assurance, is commercially supported and can get long-term support. The rolling release comes out every 3 weeks with the newest features, is automatically tested and has no commercial support.

{{< diagramm src="/images/posts/opencloud-ihk-nuernberg/folie-6-releases.en.svg" alt="2 release types. Production Release: Every 6 months; All features from the previous rolling releases; Has passed the comprehensive quality assurance process; Commercially supported; LTS available. Rolling Release: Every 3 weeks; Latest greatest features; Good stability, “only” automated tested; No commercial support or services." >}}Slide from the talk: Production release and rolling release{{< /diagramm >}}

You can try OpenCloud at demo.opencloud.eu, with one curl command on bare metal or with Docker Compose. Docs, Helm charts, chat and roadmap are public.

I also gave this talk at [CS3 in Munich](/en/opencloud-at-cs3/), at [Grazer Linuxtage](/en/opencloud-at-grazer-linuxtage/) and [SLAC in Berlin](/en/opencloud-at-slac/), both times with Klaas Freitag, and at [Open Source Experience in Paris](/en/opencloud-at-osxp/).

## Sources

- [Open Source Day: Digitale Souveränität](https://nuernberg.digital/de/events/2025/open-source-digitale-souveraenitaet-tag), Nürnberg Digital Festival (German)
- [OpenCloud Roadmap](https://opencloud.eu/roadmap), OpenCloud
- [OpenCloud Demo](https://demo.opencloud.eu), OpenCloud
