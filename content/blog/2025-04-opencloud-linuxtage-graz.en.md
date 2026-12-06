---
date: 2025-04-26
title: "Excellent File Management with OpenCloud: File Observer and Web Extensions"
kicker: "Talk · Grazer Linuxtage 2025"
description: "At Grazer Linuxtage 2025, Klaas Freitag and I introduced OpenCloud. Our goal: operating costs that grow linearly with load, not exponentially. That's why Spaces replace personal shares, and metadata lives on the storage instead of in a database. What follows from that: a file observer, backups by copying files, and extensions all the way to a Nintendo emulator. The talk, written up."
teaser: "Spaces instead of spaghetti shares, metadata without a database, a file observer and Nintendo as an extension: OpenCloud with Klaas Freitag in Graz."
themen: [Talk, OpenCloud, Tech]
image: images/posts/opencloud-linuxtage-graz/opencloud-linuxtage-graz-titel.jpg
slug: opencloud-at-grazer-linuxtage
---

> **Talk:** “OpenCloud - Exzellentes Filemanagement” (Excellent File Management), Grazer Linuxtage 2025, Graz, April 26, 2025, 45 minutes, in German, with Klaas Freitag. [Video on media.ccc.de](https://media.ccc.de/v/glt25-587-opencloud-exzellentes-filemanagement) · [Video on YouTube](https://www.youtube.com/watch?v=LkvPg5INfq0) · [Program](https://pretalx.linuxtage.at/glt25/talk/AHB7VK/)
{.vortrag}

In January 2025, the Heinlein Group, known for mailbox.org and OpenTalk, founded OpenCloud GmbH. We're a for-profit company, but the software is 100 percent free, and we make money with support and services. OpenCloud is for everyone who wants to host their data on their own terms, and it should be simple on both sides: for admins running it and for users every day. Why centralization threatens the free internet, and what Smaug, the richest fictional character, has to do with it, is in my [post on SFSCON](/en/open-source-mistakes/).

{{< figure src="/images/posts/opencloud-linuxtage-graz/video-1-buehne.jpg" width="800" alt="Tobias Baader and Klaas Freitag on stage at Grazer Linuxtage 2025 in front of a green blackboard, Klaas speaking into the microphone, Tobias standing next to the lectern." caption="With Klaas Freitag at Grazer Linuxtage 2025 (screenshot from the recording, media.ccc.de, CC BY 4.0)" >}}

## Two lineages since 2010

File clouds come in two big lineages. One is PHP and monolithic: ownCloud since 2010, Nextcloud as a fork since 2016. The other is written in Go and modular: Infinite Scale since 2019, and since early 2025 our fork, OpenCloud. The key trait of the new architecture: no database and a single source of truth.

{{< diagramm src="/images/posts/opencloud-linuxtage-graz/folie-1-codebase.en.svg" alt="Slide: Where the OpenCloud codebase comes from, a timeline. At the bottom the PHP and monolithic line: ownCloud 2011, with Nextcloud 2016 branching off. At the top the Go and modular line: Infinite Scale 2019, with an asterisk for the large scale rollout to 2 million users in 2022, and OpenCloud 2025 branching off." >}}Slide from the talk: two lines, PHP and monolithic versus Go and modular{{< /diagramm >}}

## Operating costs under load

Do we really need another file cloud? We say yes, and the reason is a chart we drew around 2019. The x-axis shows load: users, requests per second, file sizes. The y-axis shows operating costs: licenses, energy and staff, for example when you need a database specialist. With the PHP architecture, costs grew exponentially with load. Our goal is a straight line.

The way there is called “Simple Scales, Complex Fails”: simplify radically, for users and for admins.

{{< diagramm src="/images/posts/opencloud-linuxtage-graz/folie-2-merkmale.en.svg" alt="Slide: Characteristics of OpenCloud's new architecture, a table, old (PHP and monolithic) on the left, new (Go and modular) on the right. Access control: individual permissions versus roles. Security: 2-tier versus 3-tier architecture. Stability: monolithic versus microservices. Performance: interpreted language, e.g. PHP, versus compiled language Go. Scalability: relational databases versus no database. Reliability: split brain versus a single source of truth." >}}Slide from the talk: old versus new, one characteristic at a time{{< /diagramm >}}

## Roles, links and password rules

In the PHP world, you set individual permissions when sharing: read, write, download. In OpenCloud, those permissions are bundled into roles, and you can customize them. A club could set up one role for the board and one for members. Shares can expire. Public links work without a login, and a built-in generator creates passwords for them. That's especially relevant when the German Federal Office for Information Security (BSI) takes a look.

## Live updates, search, web office

What we hear most is that the web UI is very fast. It uses server-sent events (SSE). When Klaas shares a file with me, the share shows up for me right away, without reloading. We saw why this matters in schools: the teacher uploads a worksheet, and before, the kids who couldn't see it yet would raise their hands.

Search suggests results as you type and also searches full text: type “Rabbit” and you see the word highlighted in “Alice in Wonderland.” If you've forgotten the file name, filter by last modified or document type.

The web office comes from Collabora and is included right away with Docker Compose. Several people edit a document at the same time and see each other's cursors.

## Spaces with their own quota

Alan shares a project file with Mary. Then Alan leaves the organization, his files go with him, and for Mary that's data loss. The admins get a ticket. If Alan shares four folders with four people, you get spaghetti shares, and nobody can keep track.

Spaces solve this. Files that really belong to the organization, like the minutes of a club's board meeting, live in a Space instead of a personal folder. A Space can have several managers, and Alan can add them himself without calling the admins. When Alan leaves, it's still clear who's responsible. And a Space has its own quota that doesn't eat into anyone's personal quota.

## Metadata on the storage

In over 10 years of PHP file clouds, the database caused the most support cases. On upload, the file lands as a blob on the storage, while metadata like name, path, size and modification date goes into the database. The office and the warehouse always have to match. If the database has a problem, the file is gone for users.

{{< diagramm src="/images/posts/opencloud-linuxtage-graz/folie-3-datenbanken.en.svg" alt="Slide: Unreliable, file storage with databases. Problem: separate storage. On upload, metadata and the file blob are stored separately: metadata goes to the database, the blob to the storage. Split-brain problem: database and storage must always be consistent, otherwise data loss looms! Next to it a sketch: a small office next to a large warehouse (storage) full of boxes." >}}Slide from the talk: office and warehouse must always match{{< /diagramm >}}

OpenCloud writes the metadata onto the storage too and needs no database for persistence. We have nothing against databases; here we just want a single source of truth. The system becomes more reliable, nobody has to maintain a database, and it grows with the storage: if you started with 100 people and suddenly have 1,000, you just add more disks, to put it simply.

What we learned from 14 years of file clouds about databases, Spaces and sharing is covered in more detail in my [post on our file cloud lessons](/en/file-cloud-lessons/).

## File observer and backup by copying

That's where the file observer comes in. It watches the storage via inotify or similar mechanisms. If someone creates a file there directly, it appears in the browser right away. In PHP clouds, doing that makes database and file system drift apart, and you have to trigger a scan; periodic polling never really worked. The file observer runs on local file systems like XFS, ext4 or Btrfs. With a partner, we had integrated it into Ceph, and in April 2025 a prototype was running on GPFS, which delivers the events via Kafka.

{{< diagramm src="/images/posts/opencloud-linuxtage-graz/folie-4-file-observer.en.svg" alt="Slide: File Observer, monitoring the file system. OpenCloud monitors the file system for changes in real time. Implemented via file system notifications. Very efficient because it is event-based, unlike periodic polling, which would have to query the file system regularly. Next to it a directory tree with /dir1, file2, file1.txt, subdir/ with file3.txt and /dir2 with file3.txt, plus a cloud with radio waves." >}}Slide from the talk: the file observer reacts to events instead of polling{{< /diagramm >}}

That makes a restore trivial: copy the file back, done. Backups are copies or snapshots, without stopping or dumping the database. Network drives, business applications that can only write files, automation and devices deliver straight into the cloud. One caveat: this is a feature for admins and a special setup, not something for every user.

{{< diagramm src="/images/posts/opencloud-linuxtage-graz/folie-5-anwendungen.en.svg" alt="Slide: Examples of applications. File-native backup / snapshots, network drive, apps / line-of-business applications, automation, device access from scanners, microscopes, copiers etc. Next to it a sketch: a folder tree, an arrow to the cloud with an image window, and an arrow back." >}}Slide from the talk: what becomes possible directly on the storage{{< /diagramm >}}

## Web extensions, up to a Nintendo emulator

Web extensions come in two kinds. Full apps get the whole canvas, usually as a viewer or editor for a file type; you could imagine a LaTeX editor that opens when you click a .tex file. Small extensions add a menu entry or an info panel, such as an image's metadata or the key data of an invoice. Login, colors and layout come with the system, so you only write the actual feature.

Examples include an emulator that launches Nintendo ROMs right inside OpenCloud, an e-book reader, unzip and a DICOM viewer for X-ray and MR series. Unlike in the PHP stack, a buggy or malicious extension can't take down the whole server, because it doesn't run in the same address space.

{{< diagramm src="/images/posts/opencloud-linuxtage-graz/folie-6-web-extensions.en.svg" alt="Slide: Web extensions for the browser from the community. Unzip function for file archives, e-book reader, X-ray image preview (.dicom), Draw.io integration as a free editor for diagrams, 3D model viewer for 3D printers, GPX viewer to show coordinates on a map. Plus ChromeCast integration to stream videos or music from OpenCloud to a Chromecast, the Nyan Cat progress bar, a fun project that shows the progress bar as Nyan Cat, and Arcade, a fun project to play NES Nintendo games in OpenCloud." >}}Slide from the talk: web extensions from the community{{< /diagramm >}}

{{< figure src="/images/posts/opencloud-linuxtage-graz/video-2-nintendo.jpg" width="800" alt="OpenCloud in the browser: the Arcade extension plays the file “Super Mario Bros. 3 (Europe).nes” from the roms folder, showing the game's title screen." caption="An NES game running right inside OpenCloud (screenshot from the recording, media.ccc.de, CC BY 4.0)" >}}

## Status in April 2025

The Go implementation's first commit dates back to 2019. After debranding, we published the code, then the first rolling release and shortly after the first production release. The desktop client came out in late April 2025, the iOS app was due shortly after, the Android app later.

After every 3-week sprint, there's a rolling release, automatically tested and free for everyone. Every 6 months, there's a production release with longer quality assurance, and for customers 2 years of long-term support. The production release has no extra features; we don't do open core. Contributions are welcome, from docs to Helm charts, and there's no contributor license agreement.

To try it, there's demo.opencloud.eu, which resets every hour, an install command via curl, and Docker Compose.

## Common questions

Full-text search uses Apache Tika. It indexes PDFs in great detail and images via OCR. How much gets indexed is configurable, and on a Raspberry Pi you can turn full-text indexing off entirely.

A cluster with several machines, storages and login systems works; the architecture of Go microservices without a database is built for exactly that. At the other end, OpenCloud runs as a single binary on a Raspberry Pi 4 with 2 or 4 GB, even with 20 users.

A disk with terabytes of data, say from camera systems, can in principle just move to another machine. Configuration, metadata and user data sit under one root directory, though it takes a bit of scripting.

For user management, OpenCloud relies on OpenID Connect and an external identity provider like Keycloak, ideally with LDAP behind it, writable or read-only, even with several LDAP servers.

I also gave this talk at [CS3 in Munich](/en/opencloud-at-cs3/), at [SLAC in Berlin](/en/opencloud-at-slac/) with Klaas, at the [IHK Open Source Day in Nuremberg](/en/opencloud-at-ihk-nuremberg/) and at [Open Source Experience in Paris](/en/opencloud-at-osxp/).

## Sources

- [OpenCloud - Exzellentes Filemanagement](https://pretalx.linuxtage.at/glt25/talk/AHB7VK/), Grazer Linuxtage
- [Recording of the talk](https://media.ccc.de/v/glt25-587-opencloud-exzellentes-filemanagement), media.ccc.de
- [OpenCloud Demo](https://demo.opencloud.eu), OpenCloud
