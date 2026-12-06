---
date: 2025-08-16
title: "From the Fork to the File Observer: 8 Lessons for a Stable File Cloud"
kicker: "Talk · FrOSCon 2025"
description: "At FrOSCon 2025, Klaas Freitag and I presented eight lessons from 14 years of file clouds, half a year after forking OpenCloud. We covered an interface that only shows details on click, spaces against spaghetti shares, and metadata on storage instead of in a database. Klaas showed how files can land on storage behind OpenCloud's back and still show up in the browser right away. We closed with a look ahead at a sovereign groupware suite."
teaser: "Details on click, spaces against spaghetti shares, metadata without a database: 8 lessons from 14 years of file clouds, at FrOSCon 2025."
themen: [Talk, Tech, UX]
image: images/posts/filecloud-froscon/filecloud-froscon-titel.jpg
slug: file-cloud-froscon
---

> **Talk:** “OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud” (Our lessons for a simple, stable file cloud), FrOSCon 2025, Sankt Augustin, Germany, August 16, 2025, with Klaas Freitag, about 60 minutes, in German. [Video on media.ccc.de](https://media.ccc.de/v/froscon2025-3287-opencloud_unsere_learnings_fur_eine_einfache_stabile_filecloud) · [Video on YouTube](https://www.youtube.com/watch?v=mryL22AgXaI)
{.vortrag}

Klaas is CTO of OpenCloud; I'm the product manager. What Smaug, the richest fictional character, has to do with it is in my [SFSCON post](/en/open-source-mistakes/). In short: reality has overtaken fiction, this kind of centralization threatens a free, decentralized internet, and to me OpenCloud is one of many building blocks against it. That is a political statement, too.

That's why OpenCloud is under free licenses. We make money with support and services. Recently someone on Mastodon apologized for “only” testing and giving feedback. That is exactly the kind of contribution we need, not just code.

When friends ask, I say OpenCloud is something like OneDrive, minus the snooping. It should be easy for sysadmins to install and maintain. To me they are the heroes, because the whole weight of the system rests on them.

## New, but in the code since 2019

The most common question: OpenCloud is brand new, can I use it in production? Yes. File sharing has two lines. The PHP line starts in 2010 with ownCloud and the Nextcloud fork in 2016. The Go line started in 2019 with Infinite Scale, kicked off by CERN, which wrote the first lines. That's the code we forked. In 2022 it had its baptism of fire in a deployment with 2 million users and 51 petabytes of storage, which is still running today.

{{< diagramm src="/images/posts/filecloud-froscon/folie-1-codebase.en.svg" alt="Timeline of the codebase in two bands. Bottom, PHP: ownCloud 2011, with Nextcloud 2016 branching off. Top, Go, modular: Infinite Scale 2019, with OpenCloud 2025 branching off as a “copy paste” fork. Note on the Infinite Scale line: 2022, first large production deployment with 2 million users and 51 petabytes of storage, and many others." >}}Slide from the talk: the two lines of the codebase, PHP and Go.{{< /diagramm >}}

## Details on click

The first lesson is KISS, keep it simple, stupid. When sharing, the list shows that Mary can see a file with “Can view.” What that means, namely view and download, appears only on click. The principle is called progressive disclosure: what a regular user needs on her first visit comes first, more is a click away, for example behind the three dots of the context menu.

{{< figure src="/images/posts/filecloud-froscon/video-1-teilen-rollen.jpg" width="800" alt="OpenCloud web UI: file list in the personal folder, on the right the sharing panel for “Cosmic Images 1.png”. Mary Kenneth Keller has the role “Can view”; the expanded menu explains it as “View and download”, with “Can edit” (“View, download and edit”) as the alternative." caption="What “Can view” means only shows up in the expanded menu (screenshot from the recording, media.ccc.de, CC BY 4.0)" >}}

Power users can turn on things like WebDAV paths in their settings. But the default assumes you're not a power user.

Secure by design is part of KISS. Public links end up in log files or browser history, so the BSI, Germany's federal cybersecurity agency, requires a password. No user thanks you for that, so OpenCloud generates one at the click of a button that meets the rules.

## Search with OCR and filter chips

Search updates its results with every keystroke and also looks inside files and scanned documents via OCR. If you've forgotten the file name, chips filter by “edited last week” or “spreadsheet.” All of that comes without installing Elasticsearch. For web office, Collabora is built in, and you see the other user's cursor live in the browser.

{{< figure src="/images/posts/filecloud-froscon/video-2-web-office.jpg" width="800" alt="Slide on web office with Collabora (Writer, Impress, Calc, Draw, connected via WOPI), next to it a document opened in OpenCloud reading “Hello World! Hello Alan!” with a second person's cursor and name tag." caption="Co-editing in Collabora, with the other person's cursor visible live (screenshot from the recording, media.ccc.de, CC BY 4.0)" >}}

## There is no F5

Lesson two came from a school. The teacher hands out worksheets digitally, and the first hands go up: “I didn't get anything.” They would have had to press F5, but nobody does that, least of all on a tablet. So the browser now subscribes to server-sent events, and new files show up for the other user without a reload.

## Right-click like on the desktop

Lesson three: users hate change, and so do I. You can argue forever about a custom context menu in the browser. Users settled it, because they don't care whether they're in a browser or on the desktop. So there's right-click, the same keyboard shortcuts, multi-select with Shift and the mouse, drag and drop, and the familiar colors, spreadsheets green, PDFs red.

## Accessibility affects everyone

Lesson four: accessibility is your friend. That means things like high contrast or using the app without a mouse. The most common reaction, mine included: a lot of effort for a few people. What helped was distinguishing permanent, temporary and situational impairments. A broken arm is temporary, a baby on your arm is situational. Anyone with glasses who zooms with Ctrl and plus is using accessibility features. The WCAG describe how to do it, so there's no need to reinvent the wheel.

## Spaces against spaghetti shares

Lesson five was one of the hardest: file sharing is broken. Alan creates a project in his personal folder and shares it with Mary. Then Alan leaves the organization, and his files are deleted. For Mary that's data loss. On top of that, the project counts against Alan's personal quota, and transferring it creates support tickets. Four files shared with four people make spaghetti shares, and with 500 files and 100 people nobody can follow anymore.

So next to the personal folder there are spaces. That's where 99 percent of work files should go, because spaces belong to the organization. Alan can name more managers himself, without an admin. When he's gone, the others take over. Every space has its own quota. And in your personal area you can collect pictures of British motorcycles in peace.

{{< diagramm src="/images/posts/filecloud-froscon/folie-3-spaces.en.svg" alt="Sharing files the right way with Spaces. 1) Spaces belong to the organization. 2) Spaces can be managed by several people. 3) Spaces have their own storage quota. Next to it, a crossed-out personal folder and, separately, four Spaces with their members; crowns mark the managers, one or two people per Space." >}}Slide from the talk: Spaces belong to the organization and have several managers.{{< /diagramm >}}

## Turning the curve into a straight line

Do we really need another file cloud? We plotted load against total cost, from hardware to training, say for a Galera cluster. With the PHP architecture, costs eventually grew exponentially. Hence the name Infinite Scale: the system should scale linearly.

The component causing the most problems was clearly the database. On upload, metadata goes into the database and the file itself onto storage. If the two get out of sync, the file is lost as far as the application is concerned. So we store metadata directly on storage. There is still a database, but only as a cache that can be rebuilt. You no longer need database expertise, the system grows with its storage, and there is a single source of truth.

{{< diagramm src="/images/posts/filecloud-froscon/folie-4-metadaten.en.svg" alt="Solution: store metadata on the storage. The system gains massively in reliability, no database knowledge is needed anymore, the system scales with the storage, and there is a single source of truth. Next to it, a warehouse with long rows of shelves." >}}Slide from the talk: the metadata lives on the storage.{{< /diagramm >}}

And it is mature: the codebase is almost 5 years old, and the large deployment has been running since 2022.

## Microservices instead of a monolith

Lesson eight: our monolithic architecture had its problems. In PHP, every request builds a shared code tree in memory, and every code path can reach everything. A bug in a plugin can disrupt the whole system. OpenCloud splits tasks into separate services. If one has a problem, only that one fails, which is relative for a central service, of course. And because the services are long-lived, asynchronous work gets easier.

{{< figure src="/images/posts/filecloud-froscon/video-3-buehne.jpg" width="800" alt="Klaas Freitag and Tobias Baader on stage at FrOSCon, next to the slide “Lesson 9: our monolithic architecture doesn't scale” (in German)." caption="Klaas Freitag and me at the last lesson (screenshot from the recording, media.ccc.de, CC BY 4.0)" >}}

## File observer

In ownCloud days, messing around in the file system was “forbidden on pain of death,” and that always bothered Klaas. OpenCloud writes a human-readable file tree, and in a controlled environment admins and scripts can put files directly into spaces. For Klaas it was a milestone to copy files on the console and watch them appear in the browser without a reload.

Locally, inotify reports the changes, though recognizing a move from those events takes some tinkering. GPFS and CephFS send their events via Kafka. That's how Klaas moved his old ownCloud in minutes. Backups get easier: a file system snapshot is enough, and to restore you copy the file back. Line-of-business applications or devices that can only write files can be connected the same way.

{{< diagramm src="/images/posts/filecloud-froscon/folie-5-file-observer.en.svg" alt="File system notifications. Local file system: inotify. Network file systems: GPFS with a watch folder via Kafka, CephFS with FCN via Kafka, NFS has no file observer feature. OpenCloud works through the queue and updates metadata and clients. Diagram: a laptop talks to OpenCloud, OpenCloud writes to the storage (Ceph, GPFS), the storage reports changes to Kafka, and Kafka exchanges messages with OpenCloud." >}}Slide from the talk: how file system changes reach OpenCloud.{{< /diagramm >}}

What about migrating from PHP clouds? It depends on data volume, number of users and how they're organized. You can go through WebDAV or copy into the new file tree, but you have to look at both systems.

## Compose, Helm and a Raspberry Pi

The recommendation is Docker Compose with the preconfigured example, including identity management, web office and OCR. The most popular mistake is misconfigured name resolution. It fits a single VM without high availability, which according to Klaas you rarely really need. For Kubernetes there are Helm charts, more elaborate ones for customers than the community's. Scaling back down automatically was a lesson of its own. To try it out, a `curl` command starts a local instance without sudo.

And although we keep talking about 2 million users: OpenCloud also runs on a Raspberry Pi or on a Celeron J5105 drawing about 5 watts at idle.

## Extensions and releases

Extensions come as full apps, games for example, or as extra info in the sidebar, such as image metadata. The community has built an e-book reader and a DICOM viewer, among others. A quality bar matters to us, because poorly maintained extensions hurt everyone.

Production releases come out twice a year with full quality assurance, optionally as LTS. Rolling releases follow every three-week sprint and are fine for home use. Customers pay for support, Helm charts for high availability, LTS, branding, setup and migration.

## Sovereign groupware

The next goal is a sovereign groupware suite built as one piece, as a replacement for Outlook and Teams. Mail, calendar, contacts, video calls, files and chat should fit together technically and in the interface, sharing one data foundation, instead of being bolted together like Frankenstein's monster. OpenCloud is the bottom layer for that.

{{< diagramm src="/images/posts/filecloud-froscon/folie-6-groupware.en.svg" alt="Outlook 2026+: sovereign groupware, all of a piece, with functionally integrated components, one look and feel and a shared data foundation. Building blocks: mail, calendar, contacts, video conferencing, files, chat, knowledge management." >}}Slide from the talk: outlook on sovereign groupware.{{< /diagramm >}}

I also gave this talk [at Chemnitzer Linux-Tage 2026](/en/file-cloud-lessons/) and [at WICMP11 in Erlangen](/en/file-cloud-wicmp/).

## Sources

- [OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud](https://media.ccc.de/v/froscon2025-3287-opencloud_unsere_learnings_fur_eine_einfache_stabile_filecloud), FrOSCon, media.ccc.de
- [Recording on YouTube](https://www.youtube.com/watch?v=mryL22AgXaI), FrOSCon, YouTube
- [opencloud-compose](https://github.com/opencloud-eu/opencloud-compose), OpenCloud, GitHub
- [OpenCloud Helm charts](https://github.com/opencloud-eu/helm), OpenCloud, GitHub
