---
date: 2025-12-10
title: "Simple, Reliable File Sharing: 3 Lessons from OpenCloud"
kicker: "Talk · Open Source Experience 2025"
description: "At Open Source Experience 2025 in Paris, I had 20 minutes for the lessons behind OpenCloud. First: strip the UI down to what matters and make it fast. Second: classic sharing creates silos, Spaces belong to the team. Third: self-hosting has to be as simple and reliable as SaaS, which is why metadata lives on the storage instead of in a database. The talk, written up."
teaser: "A lean UI, sharing for teams, self-hosting as reliable as SaaS: 3 lessons behind OpenCloud from 20 minutes in Paris."
themen: [Talk, OpenCloud, Tech]
image: images/posts/opencloud-osxp-paris/opencloud-osxp-paris-titel.jpg
slug: opencloud-at-osxp
---

> **Talk:** “OpenCloud: Introduction to Simple, Reliable File Sharing”, Open Source Experience 2025, Paris, December 2025, 20 minutes, in English. [Video on YouTube](https://www.youtube.com/watch?v=Cg48rFNY0R4)
{.vortrag}

Who's the richest fictional character: Scrooge McDuck, Smaug, Montgomery Burns or Batman? It's Smaug from The Hobbit, whose hoard is estimated at 62 billion dollars. And yet he's poor, because the richest real person owns five times as much. Real-world centralization has overtaken fiction, when it's usually the other way around. Any centralization threatens the free internet as we imagined it decades ago, with decentralization, shared knowledge and net neutrality. More on that in my [post on SFSCON](/en/open-source-mistakes/).

{{< figure src="/images/posts/opencloud-osxp-paris/video-1-freies-internet.jpg" width="800" alt="Slide “Every form of centralization threatens the free internet as we know it” listing Decentralization, Open access, Open formats, Freedom of information, Net neutrality, Anonymity and privacy, Collective intelligence and collaboration, Shared Knowledge, with a Nyan Cat; on the right, the camera view of Tobias Baader at the lectern." caption="Centralization threatens the free internet (Screenshot from the recording, Open Source Experience, YouTube)" >}}

To me, OpenCloud is a building block of that free internet. That's why it's 100 percent free software, under Apache 2 and AGPLv3. Development is driven by our for-profit company, you can try it at home, and community contributions are welcome, including issues and comments on GitHub.

## A file cloud like OneDrive

OpenCloud is a file cloud, something like OneDrive, but with a focus on self-hosting, privacy and sovereignty. And it's meant to be really easy for admins to run. We want admins to love this server application: “on-prem that's as simple as SaaS.”

We didn't start from scratch; we're standing on the shoulders of giants. The history of file clouds starts in 2010 with ownCloud, then Nextcloud in 2016: that's the PHP lineage. In 2019, a new modular application in Go emerged, Infinite Scale, kicked off by CERN. We forked it in 2025, and the result is OpenCloud. So the software isn't new: the largest installation, with 2 million users and 51 petabytes of storage, has been running since 2022.

{{< diagramm src="/images/posts/opencloud-osxp-paris/folie-1-codebasis.en.svg" alt="Codebase: Standing on the shoulders of giants. PHP: ownCloud 2010, Nextcloud 2016. GO, modular: Infinite Scale 2019, OpenCloud 2025. 2022: Large-scale production deployment: 2 Mio users · 51 petabytes of storage (and many others)." >}}Slide from the talk: The codebase from ownCloud to OpenCloud{{< /diagramm >}}

## A UI stripped down to what matters

The first lesson: strip the UI down to what matters, and make it fast. Sharing offers a simple choice, by default “Can view” or “Can edit”, and it's customizable. Advanced options sit in the same dialog: an expiration date, public links that work without a login, with an enforceable password and multiple links per file, and a secret file drop. That works like a mailbox for files: you collect vacation photos or homework, and nobody but you sees what was uploaded.

{{< diagramm src="/images/posts/opencloud-osxp-paris/folie-2-teilen-links.en.svg" alt="Sharing and public links. Expiration date: Remove access after e.g. 2 weeks, Can be configured. Quick access: “On the fly”, No login required, Password can be enforced, Multiple links per file. Secret File Drop: Like a mailbox for files, Collect files, no one except you can see the uploaded files." >}}Slide from the talk: Expiration date, public links and Secret File Drop{{< /diagramm >}}

Search is fast and comes out of the box, even on a Raspberry Pi, without installing Elasticsearch. It searches the full text of all files. If you've forgotten the name but know it was a spreadsheet from last week, narrow the search down with filter chips. The web office comes from Collabora. Editing happens in real time, and you see other people's cursors, which is handy with students, for example.

## Sharing for teams

The second lesson: classic sharing creates silos, and that needs fixing. Alan starts a project, maybe one headed for a Nobel Prize, and shares the project folder with Mary. Eventually, what always happens happens: Alan leaves the organization, and his files are deleted. For Mary that's data loss, and if you build a file cloud, you can never let that happen. Multiply the problem and you get spaghetti shares: with just 4 people and 5 folders, you lose track of who shared what with whom.

{{< figure src="/images/posts/opencloud-osxp-paris/video-2-spaghetti-sharing.jpg" width="800" alt="Slide “Spaghetti Sharing”: one person shares three folders whose subfolders are shared criss-cross with four other people; on the right, the camera view of Tobias Baader at the lectern." caption="Spaghetti shares (Screenshot from the recording, Open Source Experience, YouTube)" >}}

That's why OpenCloud has a separate area called Spaces. The basic idea: files you create at work belong to the organization, not to a person. A Space can have several managers. When Alan leaves, others are already in charge and take care of the Space. And a Space has its own quota, because a project shouldn't use up your personal quota.

{{< diagramm src="/images/posts/opencloud-osxp-paris/folie-3-spaces.en.svg" alt="File management done right with Spaces. 1. Spaces are owned by the organization. 2. A space can be managed by multiple users. 3. Spaces have a dedicated quota. Sketch: personal folders crossed out, next to them Spaces with four project folders, each with one or more people, crowns mark the managers." >}}Slide from the talk: Spaces belong to the organization{{< /diagramm >}}

## Self-hosting as simple as SaaS

The third lesson: self-hosting has to be as simple and reliable as SaaS. After 15 years with PHP clouds, we know which component causes the most incidents: the database.

When you upload an image to a classic file cloud, it gets split. The actual file goes to the storage, the metadata like name and size to the office, so to speak: the database. That makes sense, because storage is slow but big, and the database is small but fast. But it creates a split-brain problem: if the database has a problem, the file on the storage no longer exists for users. Two single points of failure aren't reliable.

{{< diagramm src="/images/posts/opencloud-osxp-paris/folie-4-split-brain.en.svg" alt="Most incidents: file storage with database. Split-Brain-Problem: After the upload, metadata and the file blob are stored separately. Metadata → Database (~ Office), Blob → Storage. Split-Brain-Problem: Database and storage must always be consistent, otherwise there is a risk of data loss! File Metadata: Filename Mountains.jpg, Path /photos/, Shared with Alan, Mary, mtime 179430, size 30424. Sketch: database and storage with a question mark between them." >}}Slide from the talk: The split-brain problem{{< /diagramm >}}

Our solution: no more database, the metadata lives right on the storage. To put it in a picture, we pin the paperwork from the office onto the packages in the warehouse. The system becomes much more reliable, and instead of a database, a database specialist and a Galera cluster, you just have files on disk. It scales with the storage: if you start with 50,000 users and end up with a million, you just plug in more drives, to oversimplify, plus more RAM if everyone is working at the same time.

{{< diagramm src="/images/posts/opencloud-osxp-paris/folie-5-metadaten-storage.en.svg" alt="Solution: saving metadata on storage. No more database. System gains massive reliability; No database knowledge required; System scales with storage; Single source of truth (you can edit files e.g. via command line and see changes in all clients). Sketch: boxes in a warehouse, each with a note of metadata attached." >}}Slide from the talk: No more database, metadata on storage{{< /diagramm >}}

Most important to me is the single source of truth. Put a file directly on the disk, and it shows up right away on your phone, on the web and in every connected client. A migration then means copying files in. Most people use this for backups, especially via snapshots, and for a restore you copy back, without stopping the system or backing up database and storage separately. Automations with n8n, for example, and any application that reads or writes files can be connected, even copiers: you scan, and the document is on your smartphone. That makes integrations really simple.

{{< diagramm src="/images/posts/opencloud-osxp-paris/folie-6-anwendungen.en.svg" alt="Usage examples: Minimize 3rd party integration efforts. Migration; File-native backup / snapshots; Integrate industry-specific applications on the file level (POSIX); Automation, e.g. n8n; Device access like scanners, microscopes, photocopiers, etc.." >}}Slide from the talk: Usage examples{{< /diagramm >}}

## Try it

So OpenCloud has a really simple UI, sharing built for teams instead of individuals, and a system designed for admins to love. You can install OpenCloud with a single command on bare metal, a bash script you can read first, or with three commands for Docker. Without a shell, head over to demo.opencloud.eu.

## Common questions

On storage, we support S3, CephFS and IBM Spectrum Scale (GPFS). The project comes out of CERN's orbit, and I don't see practical limits there.

OpenCloud is only indirectly a fork of a CERN project. CERN kicked off Infinite Scale and handed it over to ownCloud. After ownCloud was acquired by a US company, we forked the ownCloud software. We work with CERN on several levels, for example on standards.

In the web office, several users access one document at the same time via WOPI, a Microsoft standard that Office 365 uses too. We stick to existing standards and don't reinvent anything.

The metadata lives in the extended attributes of each file, visible on Linux with the `xattr` command, like a backpack on every file. It has nothing to do with EXIF data. The file system has to support extended attributes.

For search, Bleve and Tika are enough up to about 50,000 users. Beyond that, you can plug in OpenSearch, and there a database makes sense.

I also gave this talk at [CS3 in Munich](/en/opencloud-at-cs3/), at [Grazer Linuxtage](/en/opencloud-at-grazer-linuxtage/) and [SLAC in Berlin](/en/opencloud-at-slac/), both times with Klaas Freitag, and at the [IHK Open Source Day in Nuremberg](/en/opencloud-at-ihk-nuremberg/).

## Sources

- [OpenCloud: Introduction to Simple, Reliable File Sharing](https://www.youtube.com/watch?v=Cg48rFNY0R4), Open Source Experience, YouTube
- [OpenCloud Demo](https://demo.opencloud.eu), OpenCloud
