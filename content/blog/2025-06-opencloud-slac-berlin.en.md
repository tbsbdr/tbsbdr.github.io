---
date: 2025-06-03
title: "PHP vs. Go, Spaces, Extensions: OpenCloud in 90 Minutes"
kicker: "Talk · SLAC 2025"
description: "At SLAC 2025 in Berlin, Klaas Freitag and I had 90 minutes for OpenCloud. We covered who OpenCloud is for, which problem it solves and why it works without a database, plus community extensions from a DICOM viewer to an NES emulator. The talk, written up."
teaser: "90 minutes of OpenCloud with Klaas Freitag: PHP vs. Go point by point, spaces instead of spaghetti shares, metadata without a database, community extensions."
themen: [Talk, OpenCloud, Tech]
image: images/posts/opencloud-slac-berlin.svg
slug: opencloud-at-slac
---

> **Talk:** “OpenCloud: Exzellentes File-Management” (Excellent File Management), SLAC 2025, Berlin, June 3, 2025, talk and workshop, 90 minutes, in German, with Klaas Freitag. [Slides (PDF)](https://www.heinlein-support.de/sites/default/files/media/documents/2025-06/SLAC%202025_OpenCloud_Exzellentes_File-Management_Tobias_Baader_Klaas_Freitag.pdf) · [Program](https://www.heinlein-support.de/slac/2025/vortrag/opencloud-exzellentes-file-management)
{.vortrag}

Three questions matter here: Who is OpenCloud for, which problem does it solve, and what's its technical foundation? There's no recording, so this write-up follows the slides.

Smaug, the richest fictional character, is worth 62 billion dollars; the richest real person, 320 billion. Real-world centralization already surpasses any fiction, and every form of it threatens the free internet, with its decentralization, open formats, net neutrality and shared knowledge. More on that in my [post on SFSCON](/en/open-source-mistakes/). We see OpenCloud as a building block of that free internet: 100 percent free software under Apache 2 and AGPLv3, driven by a for-profit company that makes money with support and services. Everything is political, even forking a software project.

## Who's behind OpenCloud

The Heinlein Group founded OpenCloud in January 2025, with 20-plus people in development, support, product management and sales. The foundation is exclusively a fork of the open source code of ownCloud Infinite Scale. The team is made up of long-time ownCloud developers, an experienced support team, former ownCloud solution architects and experienced product managers.

OpenCloud is for everyone who wants to be digitally self-determined with good software: comfortable for users and admins, fast, written in Go, scalable, cloud-native and secure by design, free, with service and support from OpenCloud GmbH and partners.

## PHP versus Go, point by point

File clouds come from two lineages. One is PHP and monolithic: ownCloud since 2010, Nextcloud since 2016. The other is Go and modular: Infinite Scale since 2019, OpenCloud since 2025. A large deployment with 2 million users dates back to 2022.

What sets the new architecture apart:

- Access control: roles instead of individual permissions.
- Security: multiple processes instead of a shared one.
- Stability: microservices instead of a monolith.
- Performance: compiled Go instead of interpreted PHP.
- Simplicity: no database instead of relational databases.
- Resilience: a single source of truth instead of split-brain.

{{< diagramm src="/images/posts/opencloud-slac-berlin/folie-1-architektur.en.svg" alt="Features of OpenCloud's new architecture. Comparison PHP and monolithic / New: Go and modular: Access control: Individual permissions / Roles; Security: Shared process / Multi-process architecture; Stability: Monolithic / Microservices; Performance: Interpreted language, e.g. PHP / Compiled language: Go; KISS: Relational databases / No database; Resilience: Split brain / Single source of truth." >}}Slide from the talk: PHP and monolithic versus Go and modular{{< /diagramm >}}

## Simple scales, complex fails

Another file cloud? Yes, because the operating costs of the old architecture don't grow linearly with load, they get steeper and steeper. How do you turn the curve into a straight line? With “Simple Scales, Complex Fails”: OpenCloud's design goal is to make sovereign operation as simple as possible. For users, it should just work; for admins, it should be easy to run.

{{< diagramm src="/images/posts/opencloud-slac-berlin/folie-2-betriebskosten.en.svg" alt="Yet another file cloud? Yes! Because … Chart: total cost of ownership over load. With the old architecture costs rise ever more steeply with load, with OpenCloud almost in a straight line. Architecture principle: How do we turn the curve into a straight line?" >}}Slide from the talk: Operating costs over load, old architecture versus OpenCloud{{< /diagramm >}}

## Roles, links, search, web office

For users, roles like “Editor” and “Viewer” bundle permissions, and every organization can customize them. Shares can expire, say after 2 weeks. Each file can have several public links with a password and an expiration date; password rules are configurable, a generator follows them, and a list of forbidden passwords blocks candidates like “Password123!”.

The interface updates itself via server-sent events when others rename, upload, move or delete. Search shows results as you type and covers full text and metadata, including scanned documents and images, with Apache Tika and the KQL query language. If you've forgotten the name, filter by document type, last modified, location or tags. In the browser, several people edit texts, presentations, spreadsheets and drawings together with Collabora, connected via WOPI.

## Spaces against spaghetti shares

Alan shares the folder “Project” with Mary and then leaves the organization. His files are deleted, and Mary loses access to the project. That can mean data loss, the project drains Alan's personal quota, and transferring ownership becomes a support ticket. With more people, you get spaghetti shares and chaos in “Shared with me.”

{{< diagramm src="/images/posts/opencloud-slac-berlin/folie-3-klassische-freigaben.en.svg" alt="The problem of classic sharing. Alan shares the folder “Project” with Mary. Alan is leaving the organization, his files will be deleted. Mary can no longer access the project. Can lead to data loss; Quota: personal quota is drained by the project; Creates support tickets to transfer the ownership (occ files:transfer-ownership); Spaghetti shares: chaos in “Shared with me” and “Shared with others”." >}}Slide from the talk: The problem of classic sharing{{< /diagramm >}}

Spaces belong to the organization, can be managed by several people and have their own quota.

{{< diagramm src="/images/posts/opencloud-slac-berlin/folie-4-spaces.en.svg" alt="File management done right with Spaces. 1. Spaces are owned by the organization. 2. A space can be managed by multiple users. 3. Spaces have a dedicated quota. Sketch: personal folders crossed out, next to them Spaces with four project folders, each with one or more people, crowns mark the managers." >}}Slide from the talk: Spaces instead of personal folders{{< /diagramm >}}

## Metadata on the storage

From 10 years of experience with PHP file clouds, we knew which component causes the most support cases: file storage with a database. On upload, metadata goes into the database and the file blob onto the storage, separately. The two always have to match, otherwise you risk data loss: the split-brain problem.

{{< diagramm src="/images/posts/opencloud-slac-berlin/folie-5-split-brain.en.svg" alt="Unreliable: file storage with databases. Problem: separate storage: After the upload, metadata and the file blob are stored separately. Metadata → Database, Blob → Storage. Split-Brain-Problem: Database and storage must always be consistent, otherwise there is a risk of data loss! File Metadata: Filename Mountains.jpg, Path /photos/, Shared with Alan, Mary, mtime 179430, size 30424. Sketch: database and storage with a question mark between them." >}}Slide from the talk: Metadata and file stored apart, the split-brain problem{{< /diagramm >}}

Our solution: the metadata lives on the storage. The system gains massively in reliability, nobody needs database knowledge anymore, it scales with the storage, and there's a single source of truth.

{{< diagramm src="/images/posts/opencloud-slac-berlin/folie-6-metadaten-storage.en.svg" alt="Solution: saving metadata on storage. System gains massive reliability; No database knowledge required; System scales with storage; Single source of truth. Sketch: boxes in a warehouse, each with a note of metadata attached." >}}Slide from the talk: The metadata lives on the storage{{< /diagramm >}}

## File observer and extensions

The file observer presents user data as a normal file tree and watches it for changes via file system notifications. That's far more efficient than polling and very fast for users. It enables migration, file-native backup and snapshots, network drives, business applications, automation, and direct access from scanners, microscopes or copiers.

Web extensions come as full apps or as extensions of the interface. From the community, there were already unzipping archives, an e-book reader, an X-ray image preview (DICOM), a draw.io integration for diagrams, a 3D model viewer, a GPX viewer that shows coordinates on a map, and a Chromecast integration. Plus two fun projects: a Nyan Cat progress bar and Arcade, which lets you play NES games inside OpenCloud.

## Available since 2025

Is OpenCloud already an alternative? Development started in 2019, and OpenCloud launched on January 1, 2025. As of June 2025: source code public, release 2.0, desktop client and iOS app available, the Android app announced for summer 2025.

There are two release types. The production release comes every 6 months, with all features of the previous rolling releases, full quality assurance, commercial support and LTS. The rolling release comes every 3 weeks, with the newest features, automatically tested, without commercial support. Commercially, we offer support by email and phone, 2 years of LTS, branding, early security advisories, Kubernetes charts, integration with storage clusters running CephFS and GPFS, and migration. Contributions are welcome.

To try it, there's demo.opencloud.eu, a curl command for bare metal and Docker Compose, plus docs, Helm charts and the chat at #opencloud:matrix.org.

I also gave this talk at [CS3 in Munich](/en/opencloud-at-cs3/), at [Grazer Linuxtage](/en/opencloud-at-grazer-linuxtage/) with Klaas, at the [IHK Open Source Day in Nuremberg](/en/opencloud-at-ihk-nuremberg/) and at [Open Source Experience in Paris](/en/opencloud-at-osxp/).

## Sources

- [OpenCloud: Exzellentes File-Management](https://www.heinlein-support.de/slac/2025/vortrag/opencloud-exzellentes-file-management), SLAC 2025, Heinlein Support (German)
- [Slides of the talk (PDF)](https://www.heinlein-support.de/sites/default/files/media/documents/2025-06/SLAC%202025_OpenCloud_Exzellentes_File-Management_Tobias_Baader_Klaas_Freitag.pdf), Heinlein Support
- [OpenCloud Demo](https://demo.opencloud.eu), OpenCloud
