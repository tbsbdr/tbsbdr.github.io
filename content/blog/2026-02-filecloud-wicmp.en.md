---
date: 2026-02-28
title: "Calendars, Locking, Backups: File Cloud Lessons from Erlangen"
kicker: "Talk · WICMP 2026"
description: "At WICMP11 in Erlangen, a year after the fork, Klaas Freitag and I talked about what more than ten years of file clouds taught us: roles for sharing, live updates without F5, spaces instead of spaghetti shares, metadata on storage. Klaas explained why our first, unreadable file tree found no acceptance and what to watch out for in backups. In 17 minutes of Q&A we covered calendars and contacts with Radicale and locking for local editing."
teaser: "Radicale for calendars, locking for local edits, backups with extended attributes: our file cloud lessons from WICMP11."
themen: [Talk, Tech, OpenCloud]
image: images/posts/filecloud-wicmp/filecloud-wicmp-titel.jpg
slug: file-cloud-wicmp
---

> **Talk:** “OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud” (Our lessons for a simple, stable file cloud), WICMP11, Erlangen, Germany, February 28, 2026, with Klaas Freitag, about 55 minutes including Q&A, in German. [Video on media.ccc.de](https://media.ccc.de/v/wicmp11-65-opencloud-unsere-learnings-fur-eine-einfache-stabile-filecloud) · [Video on YouTube](https://www.youtube.com/watch?v=D7Y2ISRPEJ8)
{.vortrag}

Klaas spent many years at SUSE and as a KDE developer, is a C++ developer at heart, has worked on file sync and share for many years, was long responsible for the desktop client and is now CTO of OpenCloud. I've spent six years making open source software work well for everyone, and I get paid for it.

What Smaug, the richest fictional character, has to do with it is in my [SFSCON post](/en/open-source-mistakes/). In short: this kind of centralization endangers a free internet, and that's what drives me to work on OpenCloud as free software.

When people ask, I say it's something like OneDrive, minus the snooping. Our goal is that admins can run it easily. They're the people who sleep badly when there's bad software on the server holding the files of a thousand people.

## One year old, in the code since 2019

Can you use OpenCloud in production when it's only a year old? Yes. The PHP line with ownCloud from Nuremberg and the Nextcloud fork is more than ten years old. In 2019 came the first commit for Infinite Scale in Go, which we forked as OpenCloud a year ago. In 2022 the code was already running in a deployment with 2 million users and 51 petabytes.

## Roles instead of checkboxes

The first lesson is KISS. When sharing, you used to have to think carefully about what someone may do: share, edit and so on. Today you pick a role, such as view only or edit. You can make it as complex as you like again, but the simple version is what ships. Behind it is progressive disclosure: the most important things first, advanced features further back. The hard part is figuring out what's most important.

Public links require a password by default. If it has to be twelve characters with special characters, many people fail, and not everyone has a password manager. So there's a password generator.

{{< figure src="/images/posts/filecloud-wicmp/video-1-passwortgenerator.jpg" width="800" alt="OpenCloud web UI with the dialog “Copy link for ‘Cosmic Images 1.png’”: a required “Password” field with the rules 8 letters, uppercase letter and special character, next to it the “Generate password” button." caption="The password generator meets the rules at the click of a button (screenshot from the recording, media.ccc.de, CC BY 4.0)" >}}

Search suggests new results with every keystroke, also searches file contents, and filters by document type, for example. Collabora is included as the web office, with live co-editing.

## No F5 in the classroom

The teacher hands out worksheets, the students wait in the folder, and the first hand goes up: “I didn't get anything.” We developers press F5, but nobody out there does, especially on tablets. With server-sent events, the interface updates itself.

{{< diagramm src="/images/posts/filecloud-wicmp/folie-1-live-updates.en.svg" alt="UI changes load in real time. Live updates via server-sent events, no manual refresh needed. Example: changes by other users, such as renames, uploads, moves or deletions, show up immediately. Implemented with server-sent events (SSE), similar to WebSockets. Diagram: the client (browser) subscribes to the server, then the server sends a continuous stream of events, event 1, event 2, event 3." >}}Slide from the talk: live updates via server-sent events.{{< /diagramm >}}

On top of that, all users hate change. The interface has to feel familiar right away: the same file type colors as on Windows, drag and drop, multi-select, Ctrl+A. We spent so long debating right-click! Yet it's a no-brainer, because people don't distinguish between browser and desktop. The first feedback is usually: “Wow, that's fast.”

{{< figure src="/images/posts/filecloud-wicmp/video-2-mehrfachauswahl.jpg" width="800" alt="OpenCloud web UI in the Space “Moon Shot”, folder Photos: all “Cosmic Images” files are multi-selected, with the actions Download, Cut, Copy and Delete at the top." caption="Multi-selection like in a file manager (screenshot from the recording, media.ccc.de, CC BY 4.0)" >}}

## Accessibility by the WCAG

We, too, first thought accessibility was a lot of effort for a small group. Then it clicked: everyone is impaired at some point. I wear glasses, a father has a child on his arm, and someone on the subway who can't hear needs subtitles. OpenCloud can be operated entirely by keyboard. And the WCAG are a template for good usability, even before you run usability tests. Work through them step by step and you get an interface that's easy to use. It won't be pretty yet.

## Spaces with a caretaker

Classic sharing is broken. Alan shares a project with Mary, then Alan goes on parental leave or leaves the organization, and the file is gone. For Mary that's data loss, for the admins a ticket. If Alan shares with four people, you get spaghetti shares, and that's a security problem too: if you no longer know who you shared what with, you've lost control.

{{< diagramm src="/images/posts/filecloud-wicmp/folie-2-freigaben.en.svg" alt="Classic file sharing is broken: it can lead to data loss. Quota: the project counts against a personal quota. It creates support tickets to transfer ownership (occ files:transfer-ownership). Spaghetti shares: chaos in “Shared with me” and “Shared by me”. Next to it, two scenes: Alan shares a folder with Mary and the share works. Once Alan is gone, the folder is gone too and the share to Mary is crossed out." >}}Slide from the talk: why classic sharing is broken.{{< /diagramm >}}

So project files live in spaces, which belong to the organization. Alan can appoint people as equals, a kind of caretaker who handles access, as many as he likes. At a school, when a class moves from sixth to seventh grade, a teacher hands the subject folder to her successor in self-service, without a ticket. And every space has its own quota.

## Metadata attached to the file

Why another file cloud? Plot load against effort, and with the old architecture the effort eventually rose so steeply that nobody wanted to maintain the system anymore, think Galera cluster. OpenCloud should scale linearly. The database caused the most support cases. Metadata in the “office,” files in the “warehouse,” and the two must always be in sync, or the file no longer exists for the user. So we stick the metadata to the files on storage like notes. There's still a database, but it doesn't store anything permanently. Growing from 5,000 to 50,000 users means adding more disks.

{{< diagramm src="/images/posts/filecloud-wicmp/folie-3-datenbank.en.svg" alt="Unreliable: file storage with databases. Problem: separate storage. On upload, the metadata and the file blob are stored separately, the metadata in the database, the blob in the storage. Split-brain problem: database and storage must always be consistent, or data loss looms. Example on the right: the database holds the file metadata with filename Mountains.jpg, path /photos/, shared with Alan, Mary, mtime 179430 and size 30424, the storage holds the image itself; the link between them is marked with a question mark." >}}Slide from the talk: the split-brain problem with database and storage.{{< /diagramm >}}

## Caches instead of a database

In PHP, every request starts a process in which any code can reach everything, plugins included. A bug in one app often led to crashes. OpenCloud consists of encapsulated services with defined interfaces. That isn't black and white either, you can build poor interfaces here too. But the architecture is easier to control.

{{< diagramm src="/images/posts/filecloud-wicmp/folie-4-architektur.en.svg" alt="OpenCloud architecture: 3-tier architecture, microservices, asynchronous processing. Client tier with web browser, mobile apps, desktop app and third-party systems, all connected through an API gateway / proxy service. Below, the service tier (microservices) with authentication, sharing services, users storage and system storage, each with API, business logic and data access, plus a message broker / event bus and a caching layer. At the bottom, the storage tier with users storage and system storage." >}}Slide from the talk: the three tiers of OpenCloud.{{< /diagramm >}}

For user management, OpenCloud uses existing software. The downside of having no database: you can't search a file system, a `find` across everything doesn't work. So OpenCloud builds caches in NATS and other in-memory key-value stores.

## From a UUID tree to a readable file tree

In ownCloud and Nextcloud you can't simply change files in the file system, only with a tool and the hope that the sync works out. OpenCloud initially had DecomposedFS: files stored under UUIDs in nested trees, technically interesting and fast for lookups. But it found no acceptance whatsoever. No admin wants a file system where they can't find their JPEG.

Today the tree is readable, and in a controlled environment you can work in it live. Change a file and it gets a new timestamp in the browser and syncs to the desktop. Locally, inotify helps; GPFS and CephFS bring their own notifications. All events go into a queue, are debounced and processed, and you have to watch out for concurrent changes along the way.

For a migration from Nextcloud that means: install OpenCloud, copy the file tree. For backups a snapshot is enough, instead of backing up database and file system so they match. The key thing: back up the extended attributes too.

{{< diagramm src="/images/posts/filecloud-wicmp/folie-5-anwendungen.en.svg" alt="Examples of applications for a readable file tree: migration, file-native backup and snapshots, apps and specialist applications, automation, device access from scanners, microscopes, copiers etc. Next to it, a folder tree and a browser window in the cloud, with arrows going both ways." >}}Slide from the talk: what a readable file tree makes possible.{{< /diagramm >}}

## Compose, Kubernetes, curl

The variety of deployment options can kill a team. Docker Compose is well supported: everything included, modules switchable on and off, with web office and OCR, set up in ten minutes, but without high availability. For Kubernetes, customers get Helm charts supported by us, and the community maintains its own. We couldn't manage the variety of community charts anymore.

Extensions come as full apps, such as a console emulator with Super Mario, or as part of the interface, such as image metadata in the preview, now enabled by default. Rolling releases follow every three-week sprint, production releases come every six months with LTS. Thanks to extensive automated tests, Klaas said, no rolling release all year was seriously broken or lost data.

{{< diagramm src="/images/posts/filecloud-wicmp/folie-6-release-typen.en.svg" alt="Two release types. Production release: every 6 months, all features from the previous rolling releases, has passed the comprehensive quality assurance process, commercially supported, LTS available. Rolling release: every 3 weeks, latest greatest features, good stability, “only” automated tested, no commercial support or services." >}}Slide from the talk: production and rolling release compared.{{< /diagramm >}}

Everything is licensed under Apache 2 or AGPL. The Helm charts for customers aren't public, and we're still looking for a sensible solution there. The roadmap is public. And because someone at FOSDEM said that if you want contributions you have to say so out loud: we want them, and there's no CLA.

## Calendars and local editing

For calendars and contacts, OpenCloud ships an integration with Radicale, a calendar and contacts backend written in Python. There's no web interface, but it works with the calendars on phones and tablets. In the Compose setup you enable Radicale in the `.env` file. Since calendar clients can't do OpenID Connect, you create an app token in OpenCloud.

{{< figure src="/images/posts/filecloud-wicmp/video-3-fragerunde.jpg" width="800" alt="Klaas Freitag and Tobias Baader standing on the WICMP11 stage, in front of a lectern with a laptop." caption="Klaas Freitag and me at WICMP11 in Erlangen (screenshot from the recording, media.ccc.de, CC BY 4.0)" >}}

Can someone in the web see live what another person changes locally? That takes two steps. OpenCloud supports locking via WebDAV, the clients don't use it yet, and we want to tackle that. The second step would be collaborative editing with local applications. Klaas sees locking as the right place to start. Going through the file format is a dead end, since zipped office files don't allow it. Concepts exist, but this has to come from Collabora. If you know Collabora from years ago, take another look, co-editing has become much better. Important for admins: install the fonts, or the layout gets distorted.

I also gave this talk [at FrOSCon 2025](/en/file-cloud-froscon/) and [at Chemnitzer Linux-Tage 2026](/en/file-cloud-lessons/).

## Sources

- [OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud](https://media.ccc.de/v/wicmp11-65-opencloud-unsere-learnings-fur-eine-einfache-stabile-filecloud), WICMP, media.ccc.de
- [Recording on YouTube](https://www.youtube.com/watch?v=D7Y2ISRPEJ8), WICMP, YouTube
- [Radicale](https://radicale.org/), Radicale
- [opencloud-compose](https://github.com/opencloud-eu/opencloud-compose), OpenCloud, GitHub
