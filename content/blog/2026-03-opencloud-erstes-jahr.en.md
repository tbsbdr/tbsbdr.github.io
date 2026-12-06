---
date: 2026-03-18
title: "12 Months of OpenCloud: From the Fork to Open Cloud Mesh"
kicker: "Talk · CS3 2026"
description: "In March 2025 we were at CS3 in Munich with no customers and no revenue. A year later in Oslo, I could show what has worked since: a clearly explained business model, an interface that feels like the desktop, spaces instead of personal folders, and metadata stored directly on the storage. And why Open Cloud Mesh is technically almost done but still needs explaining. My talk and my part in the OCM panel at CS3 2026, written up."
teaser: "Started with zero customers: business model, spaces and metadata on storage in the first year after the fork, plus where Open Cloud Mesh stands."
themen: [Talk, Tech, Sovereignty]
image: images/posts/opencloud-erstes-jahr/opencloud-erstes-jahr-titel.jpg
slug: opencloud-first-year
---

> **Talk:** “OpenCloud Rising: Wins and Fails of the last 12 Month”, CS3 2026, University of Oslo, March 18, 2026, 16 minutes, in English. [Video on CERN Videos](https://videos.cern.ch/record/3025435) · [Slides (PDF)](https://indico.cern.ch/event/1560960/contributions/6903879/attachments/3240846/5780674/OpenCloud%20Rising_%20Wins%20and%20Fails%20of%20the%20last%2012%20Month%20-%20Slidev.pdf) · [Indico](https://indico.cern.ch/event/1560960/contributions/6903879/). Same day: panel on Open Cloud Mesh with Björn Schießle, David Walter, Diogo Castro, Giuseppe Lo Presti and Łukasz Opioła. [Video on CERN Videos](https://videos.cern.ch/record/3025507) · [Indico](https://indico.cern.ch/event/1560960/contributions/6915703/)
{.vortrag}

Twelve months before Oslo, we were at CS3 in Munich, and things looked different. Many of us had just quit our jobs to start OpenCloud, with zero customers, zero revenue and a lot of uncertainty. The conversations there made us feel the project mattered and was needed. Without this community, we probably wouldn't have kept going, and we're grateful for that. Today we are part of the Heinlein Group and have found a new home there.

OpenCloud is a file sync and share cloud written in Go. The focus is reliability and linear scaling: as users or requests grow, total cost should grow along with them instead of exploding at some point, the way we know it from classic file clouds. OpenCloud is a fork of ownCloud Infinite Scale, whose first commit came from Hugo González Labrador at CERN in 2019.

## More stars in 6 months than in 6 years

How is it going? Judging by GitHub, pretty well: in six months OpenCloud collected more stars than the upstream project did in the six years before. One reason is the fork itself. The others are lessons we learned.

{{< diagramm src="/images/posts/opencloud-erstes-jahr/folie-1-sterne.en.svg" alt="How is it going? GitHub stars from 2020 to 2026 according to star-history.com. Upstream OCIS (owncloud/ocis) climbs slowly from zero to almost 2,000 stars by early 2026. The fork OpenCloud (opencloud-eu/opencloud) starts at zero in early 2025 and climbs steeply to almost 5,000 stars by early 2026, more than the upstream project in six years." >}}Slide from the talk: GitHub stars of OpenCloud and OCIS.{{< /diagramm >}}

## Free software, paid services

The first lesson: state the business model clearly. The application is 100% under OSI licenses, with no CLA, free as in beer. We make money with deployment services, billed per user: support, Helm charts for high availability on Kubernetes, branding, mass rollouts, a compliance kit, and early security advisories for anyone who doesn't want to learn about a vulnerability from the press. The money goes back into development, which brings more deployments, and the wheel keeps turning.

## Simple for users

The second lesson is KISS, keep it simple, stupid. Sharing used to mean ticking a separate checkbox for every permission, which was error-prone. Now you pick a role that bundles the permissions. The principle behind it is progressive disclosure: you see the essentials first and more on click. That keeps the interface calm and doesn't overwhelm new users. A password generator for public links follows your password policy: if it requires 12 characters, you get 12 characters.

{{< figure src="/images/posts/opencloud-erstes-jahr/video-1-vortrag-rollen.jpg" width="800" alt="Tobias Baader at the lectern of the University of Oslo, next to the slide on sharing: the old UI with checkboxes on the left, the roles “Can view” and “Can edit” on the right." caption="Roles instead of checkboxes (screenshot from the recording, CERN Videos)" >}}

“I hate change,” says every user, me included. So the web UI adopts what people know from the desktop: green spreadsheets, red PDFs, keyboard shortcuts, drag and drop, multi-select. We had a long discussion about right-click in the browser. We offer it, because users don't distinguish between a native app and the browser.

{{< diagramm src="/images/posts/opencloud-erstes-jahr/folie-2-zuhause.en.svg" alt="Make users feel at home: use established interaction patterns, e.g. from desktop file explorers. Color coding, tables are green, PDFs are red. Keyboard shortcuts such as Ctrl+C, Ctrl+V, Ctrl+X, Ctrl+A and Tab. Drag and drop. A right-click context menu similar to desktop environments. Multi-selection with keyboard and mouse. Next to it, a smiling house." >}}Slide from the talk: established patterns from the desktop.{{< /diagramm >}}

## Spaces for teams

Classic sharing is broken. Alan shares a project folder with Mary, Alan leaves the organization, his files get deleted. For Mary that's data loss, for the admins a ticket. Multiply that by four and you get spaghetti sharing.

That's why there are spaces. The personal area stays, because users expect it. But 99% of the files created in an organization belong to the organization. A space can have several managers. When one leaves, another is already there, in self-service and without a ticket. And every space has its own quota that doesn't count against personal quota. There's more on this in the [post on our file cloud lessons](/en/file-cloud-lessons/).

## Metadata, PosixFS, SaunaFS

The third lesson is an ideal we're working toward: self-hosting has to be as simple as SaaS. In 15 years, the component that caused the most incidents was the database, because metadata and file live apart and have to stay in sync. So OpenCloud stores metadata directly on the storage. I described the principle in my [SFSCON post](/en/open-source-mistakes/).

{{< diagramm src="/images/posts/opencloud-erstes-jahr/folie-4-metadaten.en.svg" alt="Metadata on storage. Architectural solution: no more database, the metadata lives on storage. Advantages: massive reliability gains, no database maintenance for admins, scales with your storage, single source of truth. Footnote: no DB for long-term data persistence; NATS is used as a cache for performance, but not as a persistence layer. Next to it, a warehouse with long rows of shelves." >}}Slide from the talk: metadata on storage and its advantages.{{< /diagramm >}}

What this unlocks: migration with rclone, backups and snapshots at the file-system level, and direct access via POSIX. Microscopes or copiers can write straight to the storage, and the changes show up in every client. A year ago, files still lived in DecomposedFS, a hash tree without readable file names. Admins asked us to change that, and we did. PosixFS lays out a readable file tree. OpenCloud steps back, no longer stands between admins and their files, and just watches them and serves them to the clients.

That takes good storage, such as GPFS or CephFS. SaunaFS from Leil Storage turned out to be a natural fit, a distributed POSIX file system that is robust and fast. The team presented it in two talks of their own at CS3 2026.

{{< diagramm src="/images/posts/opencloud-erstes-jahr/folie-5-saunafs.en.svg" alt="Natural fit: SaunaFS as backend. EFSS on distributed storage: SaunaFS as the robust distributed POSIX file system offering efficiency, security and redundancy. Thanks to Maciej, Piotr, David, Krzysztof, David et al. Talks the next conference day by Leil Storage on SaunaFS: at 14:30 “Bringing legacy (filesystem) storage systems to the S3 cloudy world”, at 16:00 “HDD Native Parallel Filesystem: Maximizing Throughput for Highest Capacity CMR and HM-SMR Drives”." >}}Slide from the talk: SaunaFS as backend.{{< /diagramm >}}

## OCM as a communication problem

Behind this is a problem I call tech narcissism. If email were invented today, Gmail could only talk to Gmail. That's how big tech treats communication today, as a gated community, like WhatsApp. Email being federated took hard work. That's why we support Open Cloud Mesh (OCM), the open standard for sharing across different clouds. OCM matters more than most people think. Without a central gatekeeper there is no lock-in, and that builds resilience against authoritarian regimes, concentrated platform power and tech oligarchs.

{{< diagramm src="/images/posts/opencloud-erstes-jahr/folie-3-tech-narzissmus.en.svg" alt="Avoid tech narcissism. If email were invented today, services could only talk to their equals: gmail only to gmail, outlook only to outlook, yahoo only to yahoo. Luckily, reality is different: email is a federated system, and that is not by accident." >}}Slide from the talk: why email is federated.{{< /diagramm >}}

Our view on OCM in three points:

1. Standardization is no longer the bottleneck. Thanks to Giuseppe Lo Presti at CERN and all contributors, OCM is ready for the IETF. What's left is work, not a hard problem.
2. The challenge is communication. OCM needs to move beyond the research community to the public sector and to end users. Even sovereignty is hard to explain to customers, and big tech is very good at lobbying. Ask decision-makers and they want faster horses, not cars. We need to explain why they want OCM.
3. A seamless experience is non-negotiable. Sharing across clouds has to be as simple as within one platform. Microsoft and Google get there through a shared user base. Our goal is the same, just without a single platform.

{{< diagramm src="/images/posts/opencloud-erstes-jahr/folie-6-ocm.en.svg" alt="Federation via OCM at OpenCloud. 1. Standardization is no longer the bottleneck: thanks to Giuseppe Lo Presti and contributors, OCM is ready for IETF-level adoption. 2. OCM is a strategic advantage for the public sector; the challenge is communication, not technology. 3. Seamless experience is non-negotiable: sharing across clouds must feel as simple as within one platform, and user acceptance is crucial. Next to it, names of storage services: Dropbox, Seafile, Box, OpenCloud, OneDrive, ownCloud, Nextcloud, Onedata, Google Drive and many more." >}}Slide from the talk: our three points on OCM, shown in the panel.{{< /diagramm >}}

That leaves the commercial incentive for federation. Customers don't ask for OCM because they don't know it and don't see its benefits. They want faster horses. To give OCM a firm place on the roadmap anyway, it takes funding.

{{< figure src="/images/posts/opencloud-erstes-jahr/video-2-ocm-panel.jpg" width="800" alt="Panel on Open Cloud Mesh at the University of Oslo: six people on chairs, Tobias Baader holding the microphone, next to the slide “Federation via OCM” with three points and logos of various storage services." caption="The panel on Open Cloud Mesh (screenshot from the recording, CERN Videos)" >}}

## 3 lessons

1. Strip the interface down to what matters.
2. Build sharing for teams, not individuals.
3. Keep things simple and reliable, so admins like your software.

## Sources

- [OpenCloud Rising: Wins and Fails of the last 12 Month](https://indico.cern.ch/event/1560960/contributions/6903879/), CS3 2026, Indico
- [Recording of the talk](https://videos.cern.ch/record/3025435), CERN Videos
- [Slides of the talk (PDF)](https://indico.cern.ch/event/1560960/contributions/6903879/attachments/3240846/5780674/OpenCloud%20Rising_%20Wins%20and%20Fails%20of%20the%20last%2012%20Month%20-%20Slidev.pdf), CS3 2026, Indico
- [Panel on interoperability and Open Cloud Mesh](https://indico.cern.ch/event/1560960/contributions/6915703/), CS3 2026, Indico
- [Recording of the panel](https://videos.cern.ch/record/3025507), CERN Videos
- [Open Cloud Mesh (Internet-Draft)](https://www.ietf.org/archive/id/draft-lopresti-open-cloud-mesh-00.html), IETF
