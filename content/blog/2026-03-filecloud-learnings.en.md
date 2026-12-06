---
date: 2026-03-28
title: "A File Cloud Without a Database or Spaghetti Shares"
kicker: "Talk · Chemnitzer Linux-Tage 2026"
description: "Klaas Freitag and I spent an hour on what 14 years of classic file clouds taught us and what OpenCloud does differently as a result. For users: roles for sharing, desktop habits in the browser, and spaces that belong to the organization. For admins: no database for metadata, microservices, and a readable file tree that even a microscope can write to. Our talk from Chemnitzer Linux-Tage 2026, written up."
teaser: "Roles instead of checkboxes, spaces instead of spaghetti shares, metadata without a database: lessons from 14 years of file clouds, by Klaas Freitag and me."
themen: [Talk, Tech, UX]
image: images/posts/filecloud-learnings/filecloud-learnings-titel.jpg
slug: file-cloud-lessons
---

> **Talk:** “OpenCloud: Learnings für eine einfache, stabile Filecloud” (Lessons for a simple, stable file cloud), Chemnitzer Linux-Tage 2026, Chemnitz, Germany, March 28, 2026, with Klaas Freitag, about 65 minutes including Q&A, in German. [Video on media.ccc.de](https://media.ccc.de/v/clt26-356-opencloud-learnings-fur-eine-einfache-stabile-filecloud) · [Video on YouTube](https://www.youtube.com/watch?v=XUo7Z7JNvWc) · [Short paper (PDF, German)](https://chemnitzer.linux-tage.de/2026/media/programm/shortpaper/356.pdf)
{.vortrag}

Klaas is CTO of OpenCloud GmbH and worked on ownCloud back in the day; I'm the product manager. Why centralization threatens the free internet, and what Smaug, the richest fictional character, has to do with it, is in my [SFSCON post](/en/open-source-mistakes/). In short: we see OpenCloud as a building block of the free internet, which is why it is entirely free software.

{{< figure src="/images/posts/filecloud-learnings/video-1-buehne.jpg" width="800" alt="Klaas Freitag and Tobias Baader at the lectern of Chemnitz University of Technology." caption="Klaas Freitag and me at Chemnitzer Linux-Tage (screenshot from the recording, media.ccc.de, CC BY 4.0)" >}}

When friends ask, I describe OpenCloud as “something like OneDrive, minus the snooping.” More formally, it is a file cloud for syncing and sharing files, written in Go as microservices. The feedback we hear most is that the interface feels very fast.

## Linear scaling

What matters more than a fast interface is that the backend scales linearly. Plot load against total cost, meaning CPU, memory and training, and with classic PHP clouds the curve eventually shoots up until nobody can manage the system anymore. Control over your data isn't enough. If you grow from 5,000 to 500,000 or 5 million users, you need to know it will keep working.

Isn't OpenCloud too new for that? The code is older than the name. Next to the PHP lineage of ownCloud and Nextcloud there is a Go lineage that started in 2019 with Infinite Scale, first commit by Hugo González Labrador at CERN. We forked that code in early 2025. According to our short paper, the codebase has been running since 2022 in large installations with more than 2 million users and over 50 petabytes, and it also runs on a Raspberry Pi.

## Free software, paid services

The first lesson: state the business model clearly. The entire application is open source under OSI licenses, with no CLA, from the server and web UI to the apps. We make money with services and support, billed per user, for things like high availability, branding or large rollouts. That pays for development. And if you want contributions, say so: we want them, and an issue, a test or a thumbs-up counts just as much as code.

{{< diagramm src="/images/posts/filecloud-learnings/folie-1-geschaeftsmodell.en.svg" alt="Communicate the business model clearly. Left, open source: a free application, 100% OSI-licensed, the license can’t be changed, no CLA. Server Apache2, web UI AGPLv3, desktop GPL-2.0, Android GPL-2.0, iOS GPL-3.0, so free as in beer. Right, monetized through deployment services, charged per user: service and support, high availability (k8s), branding, mass rollouts, compliance kit, early security advisories. The revenue funds the development." >}}Slide from the talk: a free application, paid deployment services.{{< /diagramm >}}

## Roles for sharing

The second lesson is KISS, keep it simple, stupid, for users and for admins. We redesigned the web UI from scratch. Sharing used to mean ticking a separate checkbox for every permission. Now you pick a role that bundles the permissions. The roles are sensible defaults, and you can customize them.

{{< figure src="/images/posts/filecloud-learnings/video-2-rollen-vorher-nachher.jpg" width="800" alt="“Before and after” slide on sharing: on the left the old UI with separate checkboxes for can share, can edit, create, change and delete, on the right the new one with the roles “Can view” (view and download) and “Can edit” (view, download and edit)." caption="Sharing before with checkboxes, today with roles (screenshot from the recording, media.ccc.de, CC BY 4.0)" >}}

The principle behind it is progressive disclosure: show the essentials first and reveal details when people need them. The hard part is deciding what is essential.

{{< diagramm src="/images/posts/filecloud-learnings/folie-2-progressive-disclosure.en.svg" alt="Principle of progressive disclosure: show only essential information first. Reveal more details when the user needs them, e.g. with a click like “Show more”. The result: a clean user interface, simple for users. Alongside, a pyramid: at the top, visible up front with zero clicks, few but important UI elements. Each click goes one level deeper, and at the bottom are many and less important UI elements." >}}Slide from the talk: the principle of progressive disclosure.{{< /diagramm >}}

Security has to be easy, too. Germany's BSI often requires a password on public links, and admins can enforce one. When it has to be 12 characters with special characters, a built-in password generator helps.

## Ctrl+A, right-click, drag and drop

“I hate change,” says every user, me included. So people should feel at home right away. Most of them know Windows, which is why the browser gets the same color coding for file types, the same keyboard shortcuts, multi-select with keyboard and mouse, drag and drop, and the right-click menu. Users don't care whether they are in a browser or on the desktop.

## Search, live updates, Collabora

Search is something people use every day. Results update with every keystroke, the search covers file contents and OCR-scanned documents, and if you forgot the file name, filter chips narrow it down: “last week, PDF.”

A lesson from a school class: F5 doesn't exist. The teacher hands out worksheets through the cloud, and the first hand goes up: “I didn't get anything.” Nobody reloads. That's why OpenCloud pushes changes to every open browser via server-sent events.

And when people say file cloud, they usually mean web office. If Alan drags in a document and Mary edits it at the same time, both see the changes live. Collabora is integrated for this and works out of the box.

## Accessibility for everyone

When it comes to accessibility, such as enough contrast or using the app without a mouse, the usual reaction is: lots of effort for a few people. It clicked for us when we realized it affects everyone. Most impairments are temporary or situational: a broken arm, or a child on your arm so you only have one hand free. The WCAG, and in Germany the BITV, are an excellent blueprint for good usability.

## Federation like email

Another lesson: avoid tech narcissism. If email were invented today, Gmail could probably only talk to Gmail and Outlook only to Outlook, the way many messengers work. Email being federated is no accident.

Federation alone has its limits, though. During the pandemic, health authorities in different German states wanted to exchange current data every day. They sent emails with attachments: outdated after 24 hours, and the inbox turns into a file store. Cloud-to-cloud sharing works better. The protocol for that is Open Cloud Mesh (OCM), supported by ownCloud, Nextcloud, OpenCloud and CERNBox, among others. It feels like working in one shared cloud, but the data stays on the originating server, and there is no central provider. Giuseppe Lo Presti at CERN has driven the standardization at the IETF.

{{< diagramm src="/images/posts/filecloud-learnings/folie-3-ocm.en.svg" alt="Use case “pandemic”: health authorities want to exchange current data. Before: an attachment in a daily email. Why email? Because it works as a federated system. But it is outdated after 24 hours, and the mailbox becomes a file store. Better: cloud-to-cloud sharing of a file, always up to date, with full data sovereignty. Open Cloud Mesh (OCM) makes this possible, as an open standard between ownCloud, Nextcloud, Seafile, OpenCloud, CernBox and others. It enables sharing with users of other clouds: it feels like one shared cloud, but the data stays on the originating server, every organization runs its own cloud, and no central provider is needed." >}}Slide from the talk: the pandemic use case and Open Cloud Mesh.{{< /diagramm >}}

## Spaces instead of spaghetti shares

Classic sharing is broken, and that was one of the main reasons for starting over. Alan shares the folder “Project” with Mary. Then Alan leaves the organization, and his files go with him. For Mary that's data loss, for the admins a support ticket. Multiply that by four and you get what we call spaghetti shares.

Our answer is spaces. The personal area still exists, but shared work lives in spaces, and spaces belong to the organization. Each space has its own quota and can have several space managers instead of a single owner. When someone leaves, others are still there and handle it themselves, no ticket needed.

Personal data has to stay separate for legal reasons. That's what the personal space is for: whatever lives there, we treat as personal data.

## Metadata on disk

Self-hosting has to be as easy as SaaS, or everyone moves to SaaS. The component that causes the most trouble in operations is the database. Why, and why we therefore store metadata directly on the storage, is covered in detail in the [SFSCON post](/en/open-source-mistakes/).

What often gets lost here: you use a database less for storing things than for finding them, and that problem doesn't go away. So OpenCloud builds dynamic caches in a NATS cluster. Other components bring their own databases, such as Keycloak with Postgres. Metadata originally lived only in extended file attributes, whose size is limited depending on the file system. That's why OpenCloud also writes a MessagePack file per file, a kind of binary JSON. For admins this means backups, file-system snapshots and migrations, for example with rclone, without having to keep a database and storage in sync.

{{< diagramm src="/images/posts/filecloud-learnings/folie-4-keine-datenbank.en.svg" alt="No database? No DB for long-term data persistence, the goal being robust and controllable, even in a crisis. NATS is used as a cache for performance, but not as a persistence layer. Components like search have a database or search index; if it breaks, it gets rebuilt. How is the metadata stored on disk? Per file, in an extra file in a binary JSON format, MessagePack." >}}Slide from the talk: what remains without a database and how the metadata is stored.{{< /diagramm >}}

## Microservices with fixed APIs

In the PHP architecture, every code path could reach into every other area, and plugins ran in the same context. One outdated app could take down the whole system. OpenCloud consists of many small services with clearly separated jobs that only talk to each other through defined, versioned APIs, the CS3 APIs. If one service fails, the rest keeps running. It also allows asynchronous, long-running processes, which are hard to do in PHP.

## Readable file tree, direct access

OpenCloud used to store files in DecomposedFS: folders built from file IDs, such as `nodes/8c/9f/…`. Efficient for the machine, an imposition for admins: where is my photo? The feedback was always the same: everything's great, but we don't want your proprietary format. Today OpenCloud writes a human-readable file tree with PosixFS. If a file is missing, you copy it back. A separate index resolves IDs to paths.

{{< diagramm src="/images/posts/filecloud-learnings/folie-5-posixfs.en.svg" alt="Before: DecomposedFS, a storage layout that works efficiently with object storage and distributed storage backends. The tree consists of IDs only: nodes, then 8c, 9f, 9f12a7c4 with 1a3d92b1 and 7b8e33d2, 91 with 91f2aa12, 3e77a1c4, a9c2d1e7, and 7b, 44, 44a3c991. Today: PosixFS, a human-readable file tree, with the advantage that files can be read, e.g. for backup. Example physics-project with experiments, collider, run (detector.csv, events.parquet), exec (detector.csv, collision.parquet) and cryogenics, chamber, temperature.csv." >}}Slide from the talk: DecomposedFS and PosixFS compared.{{< /diagramm >}}

This also means that, under controlled conditions, a device can write to the storage without going through OpenCloud, a microscope for example. OpenCloud notices the new files and shows them right away in the web UI and the clients. On local file systems, inotify reports the changes; with GPFS and CephFS, the events come through Kafka; and our partner Leil has integrated SaunaFS. We don't support this on NFS, because the protocol barely allows notifications.

## Compose, Helm and a curl command

For most people, the most interesting installation option is the open `opencloud-compose` repository: files, calendar, web office, search, OCR and Let's Encrypt, preconfigured, switched on and off through a `.env` file. Clone it, start it, done. That fits a single VM without high availability, and since OpenCloud needs far fewer resources than a comparable PHP platform, a current Raspberry Pi will do. For large installations, customers get a Helm chart for Kubernetes that lets you scale individual services, such as CPU-heavy thumbnail generation at a media company. To try it out, `curl -L https://opencloud.eu/install | /bin/bash` starts a local instance without sudo.

{{< diagramm src="/images/posts/filecloud-learnings/folie-6-compose.en.svg" alt="Docker Compose: opencloud-compose, maintained by OpenCloud, with OpenCloud Files, Calendar (no web UI), identity management, 2FA/MFA, Web Office, search, OCR and Let’s Encrypt. Well suited for deployments on a single VM without high availability. All settings are preconfigured: switch on and go. Guide at github.com/opencloud-eu/opencloud-compose. Tiles: files, calendar, tags, document office, search, OCR, Let’s Encrypt, Keycloak, 2FA, desktop client, iOS, Android." >}}Slide from the talk: what's inside opencloud-compose.{{< /diagramm >}}

## Extensions and release cycle

OpenCloud is extended mainly in the web UI, either as a separate app or as a section of the interface. The community has built a NES emulator, draw.io, a DICOM viewer for X-rays and Pastebin, among others.

OpenCloud has two release types. After every three-week sprint there is a rolling release with the new features. About every six months there is a production release that we support commercially and maintain for longer. Small instances and community installations do well with rolling.

## Essentials, teams, reliability

In short:

1. Strip the interface down to what matters.
2. Design sharing for teams, not individuals.
3. Keep things simple and reliable instead of over-engineering them endlessly.

## Common questions

You can't remove the last manager of a space without appointing a new one first. Without a database, OpenCloud stays fast as long as the file system delivers enough IOPS; key-value caches in NATS do the rest, and they are never persisted. Encryption at rest happens in the layer below, and Klaas has set it up with gocryptfs, for example.

And why does a project that stands for a decentralized internet host its code on GitHub? It's a compromise we aren't happy with. So far there is no alternative with GitHub's reach, and that's a building block Europe's digital sovereignty is still missing.

I also gave this talk [at FrOSCon 2025](/en/file-cloud-froscon/) and [at WICMP11 in Erlangen](/en/file-cloud-wicmp/).

## Sources

- [OpenCloud: Learnings für eine einfache, stabile Filecloud](https://chemnitzer.linux-tage.de/2026/en/programm/beitrag/356), Chemnitzer Linux-Tage
- [Recording Chemnitzer Linux-Tage 2026](https://media.ccc.de/v/clt26-356-opencloud-learnings-fur-eine-einfache-stabile-filecloud), media.ccc.de
- [Unsere Learnings für eine einfache, stabile Filecloud (short paper, PDF)](https://chemnitzer.linux-tage.de/2026/media/programm/shortpaper/356.pdf), Chemnitzer Linux-Tage
- [Open Cloud Mesh (Internet-Draft)](https://www.ietf.org/archive/id/draft-lopresti-open-cloud-mesh-00.html), IETF
- [opencloud-compose](https://github.com/opencloud-eu/opencloud-compose), OpenCloud, GitHub
