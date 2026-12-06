---
date: 2025-04-26
title: "Excellent File Management with OpenCloud: File Observer and Web Extensions"
kicker: "Talk · Grazer Linuxtage 2025"
description: "At Grazer Linuxtage 2025, Klaas Freitag and I introduced OpenCloud. Our goal: operating costs that grow linearly with load, not exponentially. That's why Spaces replace personal shares, and metadata lives on the storage instead of in a database. Klaas showed what follows from that: a file observer, backups by copying files, and extensions all the way to a Nintendo emulator. The talk, written up."
teaser: "Spaces instead of spaghetti shares, metadata without a database, a file observer and Nintendo as an extension: OpenCloud with Klaas Freitag in Graz."
themen: [Talk, OpenCloud, Tech]
image: images/posts/opencloud-linuxtage-graz.svg
slug: opencloud-at-grazer-linuxtage
---

> **Talk:** “OpenCloud - Exzellentes Filemanagement” (Excellent File Management), Grazer Linuxtage 2025, Graz, April 26, 2025, 45 minutes, in German, with Klaas Freitag. [Video on media.ccc.de](https://media.ccc.de/v/glt25-587-opencloud-exzellentes-filemanagement) · [Video on YouTube](https://www.youtube.com/watch?v=LkvPg5INfq0) · [Program](https://pretalx.linuxtage.at/glt25/talk/AHB7VK/)
{.vortrag}

In January 2025, the Heinlein Group, known for mailbox.org and OpenTalk, founded OpenCloud GmbH. We're a for-profit company, but the software is 100 percent free, and we make money with support and services. OpenCloud is for everyone who wants to host their data on their own terms, and it should be simple on both sides: for admins running it and for users every day. I wrote up the opening about Smaug, the richest fictional character, and why centralization threatens the free internet in my [post on SFSCON](/en/open-source-mistakes/).

## Two lineages since 2010

File clouds come in two big lineages. One is PHP and monolithic: ownCloud since 2010, Nextcloud as a fork since 2016. The other is written in Go and modular: Infinite Scale since 2019, and since early 2025 our fork, OpenCloud. The key trait of the new architecture: no database and a single source of truth.

## Operating costs under load

Do we really need another file cloud? We say yes, and the reason is a chart we drew around 2019. The x-axis shows load: users, requests per second, file sizes. The y-axis shows operating costs: licenses, energy and staff, for example when you need a database specialist. With the PHP architecture, costs grew exponentially with load. Our goal is a straight line.

The way there is called “Simple Scales, Complex Fails”: simplify radically, for users and for admins.

## Roles, links and password rules

In the PHP world, you set individual permissions when sharing: read, write, download. In OpenCloud, those permissions are bundled into roles, and you can customize them. A club could set up one role for the board and one for members. Shares can expire. Public links work without a login, and a built-in generator creates passwords for them. That's especially relevant when the German Federal Office for Information Security (BSI) takes a look.

## Live updates, search, web office

What we hear most is that the web UI is very fast. It uses server-sent events (SSE). When Klaas shares a file with me, the share shows up for me right away, without reloading. We saw why this matters in schools: the teacher uploads a worksheet, and before, the kids who couldn't see it yet would raise their hands.

Search suggests results as you type and also searches full text: type “Rabbit” and you see the word highlighted in “Alice in Wonderland.” If you've forgotten the file name, filter by last modified or document type.

The web office comes from Collabora and is included right away with Docker Compose. Several people edit a document at the same time and see each other's cursors.

## Spaces with their own quota

I show the problem with classic shares using Alan and Mary. Alan shares a project file with Mary. Then Alan leaves the organization, his files go with him, and for Mary that's data loss. The admins get a ticket. If Alan shares four folders with four people, you get spaghetti shares, and nobody can keep track.

Spaces solve this. Files that really belong to the organization, like the minutes of a club's board meeting, live in a Space instead of a personal folder. A Space can have several managers, and Alan can add them himself without calling the admins. When Alan leaves, it's still clear who's responsible. And a Space has its own quota that doesn't eat into anyone's personal quota.

## Metadata on the storage

For admins, we asked what caused the most support cases in over 10 years of PHP file clouds. The answer: the database. On upload, the file lands as a blob on the storage, while metadata like name, path, size and modification date goes into the database. The office and the warehouse always have to match. If the database has a problem, the file is gone for users.

OpenCloud writes the metadata onto the storage too and needs no database for persistence. We have nothing against databases; here we just want a single source of truth. The system becomes more reliable, nobody has to maintain a database, and it grows with the storage: if you started with 100 people and suddenly have 1,000, you just add more disks, to put it simply.

What we learned from 14 years of file clouds about databases, Spaces and sharing is covered in more detail in my [post on our file cloud lessons](/en/file-cloud-lessons/).

## File observer and backup by copying

Klaas showed what follows from that. The file observer watches the storage via inotify or similar mechanisms. If someone creates a file there directly, it appears in the browser right away. In PHP clouds, doing that makes database and file system drift apart, and you have to trigger a scan; periodic polling never really worked. The file observer runs on local file systems like XFS, ext4 or Btrfs. With a partner, we had integrated it into Ceph, and at the time of the talk a prototype was running on GPFS, which delivers the events via Kafka.

That makes a restore trivial: copy the file back, done. Backups are copies or snapshots, without stopping or dumping the database. Network drives, business applications that can only write files, automation and devices deliver straight into the cloud. Klaas did add a warning: this is a feature for admins and a special setup, not something for every user.

## Web extensions, up to a Nintendo emulator

Then the web extensions, which come in two kinds. Full apps get the whole canvas, usually as a viewer or editor for a file type; you could imagine a LaTeX editor that opens when you click a .tex file. Small extensions add a menu entry or an info panel, such as an image's metadata or the key data of an invoice. Login, colors and layout come with the system, so you only write the actual feature.

Klaas showed an emulator that launches Nintendo ROMs right inside OpenCloud, plus an e-book reader, unzip and a DICOM viewer for X-ray and MR series. Unlike in the PHP stack, a buggy or malicious extension can't take down the whole server, because it doesn't run in the same address space.

## Status in April 2025

The Go implementation's first commit dates back to 2019. After debranding, we published the code, then the first rolling release and shortly after the first production release. The desktop client came out the week of the talk, the iOS app was due shortly after, the Android app later.

After every 3-week sprint, there's a rolling release, automatically tested and free for everyone. Every 6 months, there's a production release with longer quality assurance, and for customers 2 years of long-term support. Klaas stressed: the production release has no extra features, we don't do open core. Contributions are welcome, from docs to Helm charts, and there's no contributor license agreement.

To try it, there's demo.opencloud.eu, which resets every hour, an install command via curl, and Docker Compose.

## From the Q&A

How does full-text search work? Apache Tika indexes the documents, PDFs in great detail, images via OCR. How much gets indexed is configurable, and on a Raspberry Pi you can turn full-text indexing off entirely.

Does a cluster with several machines, storages and login systems work? Yes, the architecture of Go microservices without a database is built for exactly that. At the other end, OpenCloud runs as a single binary on a Raspberry Pi 4 with 2 or 4 GB, even with 20 users.

Someone working with camera systems and terabytes of data asked whether he could simply move the disk to another machine. Klaas: in principle yes, because configuration, metadata and user data sit under one root directory; it takes a bit of scripting.

And user management? OpenCloud relies on OpenID Connect and an external identity provider like Keycloak, ideally with LDAP behind it, writable or read-only, even with several LDAP servers.

I also gave this talk at [CS3 in Munich](/en/opencloud-at-cs3/), at [SLAC in Berlin](/en/opencloud-at-slac/) with Klaas, at the [IHK Open Source Day in Nuremberg](/en/opencloud-at-ihk-nuremberg/) and at [Open Source Experience in Paris](/en/opencloud-at-osxp/).

## Sources

- [OpenCloud - Exzellentes Filemanagement](https://pretalx.linuxtage.at/glt25/talk/AHB7VK/), Grazer Linuxtage
- [Recording of the talk](https://media.ccc.de/v/glt25-587-opencloud-exzellentes-filemanagement), media.ccc.de
- [OpenCloud Demo](https://demo.opencloud.eu), OpenCloud
