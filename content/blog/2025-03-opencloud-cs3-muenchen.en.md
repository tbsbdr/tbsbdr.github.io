---
date: 2025-03-20
title: "Introduction to OpenCloud: Team, Key Features and Plans"
kicker: "Talk · CS3 2025"
description: "Three months after we started, I introduced OpenCloud at CS3 2025 in Munich: who's behind it, why we follow the UNIX philosophy and stick to file management, and what that means for users and admins. Plus one link for internal and external users, Spaces with their own quota, metadata without a database, two release types and the services we make money with. The talk, written up."
teaser: "One link for internal and external users, Spaces with their own quota, metadata without a database: OpenCloud at CS3, three months in."
themen: [Talk, OpenCloud, Tech]
image: images/posts/opencloud-cs3-muenchen/opencloud-cs3-muenchen-titel.jpg
slug: opencloud-at-cs3
---

> **Talk:** “Introduction to OpenCloud: Team, Key Features and Plans”, CS3 2025, Munich, March 20, 2025, 21 minutes, in English. [Video on CERN CDS](https://cds.cern.ch/record/2933632) · [Video on videos.cern.ch](https://videos.cern.ch/record/3021392) · [Slides (PDF)](https://indico.cern.ch/event/1467643/contributions/6317021/attachments/3035372/5361189/2025-03-20%20Introduction%20to%20OpenCloud%20Team%20Key%20Features%20Future%20Plans%20-%20cs3.pdf) · [Program](https://indico.cern.ch/event/1467643/contributions/6317021/)
{.vortrag}

The richest fictional character is Smaug, the dragon from The Hobbit, estimated at 62 billion dollars. And yet he's poor: he owns only a fifth of what the richest real person has. To me that's a sign we're heading toward centralization, and any kind of centralization threatens the free internet as we know it. Openness and decentralization are among its pillars. I wrote more about that in my [post on SFSCON](/en/open-source-mistakes/).

That's why I'm glad to talk about OpenCloud as free software, free as in freedom, under the Apache 2 license.

## Team and mission

The Heinlein Group founded OpenCloud, and work started in January 2025. Three months in, two releases were already out, with version 1.1.0 public. We started with about 20 people in development, support, product management and sales. The foundation is exclusively a fork of the open source code of ownCloud Infinite Scale on GitHub. The attention surprised me: by my count back then, we collected as many GitHub stars in three months as the upstream project did in three years.

For the CS3 community, the core team had plenty of familiar faces. OpenCloud is a for-profit company, and commercial services and support were due by the end of Q1 2025. OpenCloud is made for everyone who needs digital sovereignty, open source software, scalability and data security.

{{< figure src="/images/posts/opencloud-cs3-muenchen/video-1-buehne.jpg" width="800" alt="Tobias Baader in an OpenCloud T-shirt at the lectern of CS3 2025 in Munich, in front of a green blackboard." caption="At CS3 2025 in Munich (screenshot from the recording, CERN)" >}}

## Do one thing well

Do we really need another file cloud? About six years ago, when the project started, we drew a chart. The x-axis shows load: users, amount of data, requests per second. The y-axis shows total cost of ownership, including licenses and staff. With the old architecture, the curve eventually grew exponentially. Our design goal was to turn it into a straight line. We're not there yet. It's the ideal we're working toward.

{{< diagramm src="/images/posts/opencloud-cs3-muenchen/folie-1-kostenkurve.en.svg" alt="Slide: Chart with total cost of ownership on the y axis and load on the x axis. The curve of the old architecture rises exponentially as load grows. The OpenCloud line rises only gently and straight." >}}Slide from the talk: turning the curve into a straight line{{< /diagramm >}}

A principle from the 1978 UNIX philosophy helped: make each program do one thing well, and to do a new job, build afresh rather than complicate old programs with new features. We took that as our guide. OpenCloud does one thing really well, and that's file management. It's no jack of all trades. What that means looks different from two angles: end users and admins.

## Roles and password policies

For end users, we simplified sharing a lot. Roles like “Editor” or “Viewer” bundle permissions so nobody has to check each one separately. Roles can be customized: if you integrate Collabora with Secure View, you can add a role for viewing securely. Shares can expire after a set time, say 2 weeks.

You can have multiple public links per file, with a password and an expiration date. If a password policy applies, say at least 12 characters, the built-in generator creates passwords that match it exactly. A list of forbidden passwords like “Password123!” is configurable. That's what you want to show when the German Federal Office for Information Security (BSI) gives you a call.

## One link for everyone

There used to be two kinds of links. Public links need no login, but you only get the link's permissions, you don't know where the file sits in the tree, and you need a bookmark or the old email. Private links require a login, but give you your account's permissions and show the location in the tree.

{{< diagramm src="/images/posts/opencloud-cs3-muenchen/folie-2-links-vorher.en.svg" alt="Slide: Before. Public Link: plus no login required, minus restricted permissions according to the link, minus location in filetree is unknown, minus requires a bookmark. Private Link: minus requires login, plus account based permissions, plus location in filetree is revealed, plus no bookmark required." >}}Slide from the talk: public and private links before{{< /diagramm >}}

In OpenCloud, logging in is optional for public links. If you log in, you get everything a private link used to offer: your account's permissions, the location in the file tree, all actions. So one link works for internal and external users. Private links are still there.

{{< diagramm src="/images/posts/opencloud-cs3-muenchen/folie-3-links-jetzt.en.svg" alt="Slide: Now. Public Link: plus login is optional, plus account based permissions, plus location in filetree is revealed, plus no bookmark required. One link to rule them all: One link brings the best of two worlds to both internal users and external users." >}}Slide from the talk: one link for internal and external users{{< /diagramm >}}

## Live updates, search, Collabora

The web UI uses server-sent events. When one user renames a file, the other sees it right away without reloading the browser, and the same goes for uploads, moves and deletions. On top of that, it has the controls you know from the desktop: drag and drop, keyboard shortcuts, right-click.

If you install with Docker Compose, you get the advanced search out of the box. Apache Tika extracts the content, and KQL serves as the query language, also for your own clients. Search shows results with previews as you type, searches full text and highlights matches, including in scanned documents and images. If you can't remember the file name, filter by document type, last modified, location or tags.

Collabora is connected through our collaboration service, which speaks WOPI. We rewrote that service.

{{< figure src="/images/posts/opencloud-cs3-muenchen/video-2-collabora.jpg" width="800" alt="Slide “Web Office: Real-Time Collaboration”: Collabora in the browser in OpenCloud, the document reads “Hello World! Hello Alan!”, with a second cursor of another person visible. On the left the list Writer, Impress, Calc, Draw and API: WOPI. On the right, Tobias Baader at the lectern." caption="Writing together in Collabora (screenshot from the recording, CERN)" >}}

## Spaces instead of spaghetti shares

Alan shares the folder “Project” with Mary. Then Alan leaves the organization, his files are deleted, and Mary loses access. In the best case, that means a support ticket to transfer ownership; in the worst, data loss. On top of that, the project eats into Alan's personal quota. Do this with several people and you get spaghetti shares and chaos in “Shared with me” and “Shared with others.”

{{< diagramm src="/images/posts/opencloud-cs3-muenchen/folie-4-teilen-problem.en.svg" alt="Slide: The problem of classic sharing. Can lead to dataloss. Quota: personal quota is drained by the project. Creates support tickets to transfer the ownership (occ files:transfer-ownership). Spaghetti shares: chaos in “Shared with me” and “Shared with others”. Next to it two sketches: at the top Alan shares a folder with Mary, the share works. At the bottom Alan is gone, his folder deleted, and Mary's share is crossed out." >}}Slide from the talk: when Alan leaves, the share is gone{{< /diagramm >}}

With Spaces, shared project files no longer live in someone's personal folder but in a place that belongs to the organization. A Space can have several managers. When Alan leaves, the next ones are already in place, and nothing is orphaned. And every Space has its own quota instead of counting against one user's quota as before.

## Metadata on the storage

For admins, reliability comes first. Take a picture of my cat: when you upload “My-cat.jpg” to a classic file cloud, metadata and file are split: metadata goes to a fast database, the file to cheap storage. That makes sense. But if database and storage drift apart, you get inconsistencies and in the worst case data loss, a classic split-brain problem with two single points of failure.

{{< diagramm src="/images/posts/opencloud-cs3-muenchen/folie-5-split-brain.en.svg" alt="Slide: Reliability, the split-brain problem. Previous solutions always use two systems to persist data: database (metadata catalog) and storage (the actual file). The consequence: If either one fails, users can no longer access their files, leading to data inconsistencies and data loss. “Single Point of Failure”. On the left a sketch of storage and database, linked by a dashed line." >}}Slide from the talk: two systems, two single points of failure{{< /diagramm >}}

OpenCloud stores the metadata right on the storage instead of in a relational database. The system becomes very robust, needs no database expert, scales with the storage without extra database clusters like Galera, and has a single source of truth.

## Production every 6 months, rolling every 3 weeks

There are two release types. The production release comes out every 6 months, has passed the full quality assurance, is commercially supported and has optional LTS: we backport security and stability fixes for up to 2 years. The rolling release comes out every 3 weeks with the newest features. It's “only” automatically tested, according to my colleague Michael back then with test coverage of around 90 percent, but without commercial support. If you want the latest at home, take rolling.

{{< diagramm src="/images/posts/opencloud-cs3-muenchen/folie-6-release-typen.en.svg" alt="Slide: 2 Release Types. Production Release: every 6 months, all features from the previous rolling releases, has passed the comprehensive quality assurance process, commercially supported, LTS available. Rolling Release: every 3 weeks, latest greatest features, good stability, “only” automated tested, no commercial support or services." >}}Slide from the talk: production and rolling release compared{{< /diagramm >}}

## Support, services, migration

Commercially, we offer support by email and phone and LTS for 2 years. Then there are services: branding, early security advisories before the patch, Kubernetes charts, integration with storage clusters running CephFS and GPFS (IBM Spectrum Scale), and migration. Lots of people ask about it. We migrate with the specialist audriga, in 8 steps, from SharePoint, Dropbox, OneDrive, Google Drive, ownCloud or Nextcloud. audriga has automated tooling for this, but large migrations still involve manual work.

## Getting started and plans

The quickest way in is demo.opencloud.eu; the credentials are on the login page. To try it yourself, there's one curl command for bare metal or three commands for Docker Compose. The docs are at docs.opencloud.eu, the chat at #opencloud:matrix.org, and the public roadmap at opencloud.eu/roadmap.

## POSIX and changelogs

On a POSIX file system, the new POSIX driver maps files one to one, so you'll see them even if you mount the storage differently. A colleague presented the driver at CS3 the day before.

Distributed file systems have journals or changelogs that deliver changes fast, even for billions of files. OpenCloud's architecture is prepared to use such file system features, and we already do so for CephFS.

I also gave this talk at [Grazer Linuxtage](/en/opencloud-at-grazer-linuxtage/) and [SLAC in Berlin](/en/opencloud-at-slac/), both times with Klaas Freitag, at the [IHK Open Source Day in Nuremberg](/en/opencloud-at-ihk-nuremberg/) and at [Open Source Experience in Paris](/en/opencloud-at-osxp/).

## Sources

- [Introduction to OpenCloud: Team, Key Features and Plans](https://indico.cern.ch/event/1467643/contributions/6317021/), CS3 2025, Indico
- [Recording of the talk](https://videos.cern.ch/record/3021392), CERN
- [UNIX Time-Sharing System: Foreword](https://archive.org/details/bstj57-6-1899), M. D. McIlroy, E. N. Pinson, B. A. Tague, Bell System Technical Journal
- [OpenCloud Roadmap](https://opencloud.eu/roadmap), OpenCloud
- [OpenCloud Demo](https://demo.opencloud.eu), OpenCloud
