---
date: 2026-08-31
title: "OpenCloud as the File Layer for GovStack's File Management Building Block"
kicker: "Talk · GovStack Meetup 2026"
description: "GovStack describes building blocks for digital government, one of them is file management. What OpenCloud already runs in production: spaces owned by the organization, versions, federation between agencies, metadata stored with the file instead of in a database. And where we deliberately say no, as with automatic deletion rules, or don't have an answer yet. My thesis: the building block is the file layer, not document management."
teaser: "Versions, federation between agencies, metadata stored with the file, no auto-deletion: OpenCloud as the file layer for GovStack file management."
themen: [Talk, Sovereignty, Tech]
image: images/posts/dateilebenszyklus.svg
slug: file-lifecycle
---

> **Talk:** “The file lifecycle and OpenCloud's experience”, GovStack Public Meetup, online, August 31, 2026, in English. [Announcement by GovStack](https://govstack.global/?p=9910). No public recording.
{.vortrag}

GovStack collects building blocks that countries can combine into digital government services. For the File Management Building Block (FMS), one question is still open: should the building block manage a file's whole lifecycle, or plug into existing tools? What we learned building a self-hosted open source file cloud helps answer it.

## Three problems after ten years

I like to describe OpenCloud like this: like OneDrive, but without the spying. A file cloud for sync and share, written in Go, scaling linearly, with the goal of being easy for admins to run. It's a fork of ownCloud Infinite Scale, whose first commit Hugo González Labrador of CERN wrote in 2019.

Why another file cloud? After ten years of file clouds, we keep seeing the same three problems: no focus, because all-in-one suites do a bit of everything and nothing well; hard integration, because there's always an existing system you have to fit into; and high running costs that grow with every file and every user. These problems aren't new. The Unix philosophy answered them long ago: programs should do one thing well, work together and use a universal interface.

## When Alan leaves

Classic sharing is broken. Alan shares the folder “Project” with Mary. Then Alan leaves the organization, his files are deleted, and Mary can no longer get to the project. For users that's data loss, for admins a support ticket.

{{< diagramm src="/images/posts/dateilebenszyklus/folie-1-teilen.en.svg" alt="Slide: Classic sharing is broken. Alan shares the folder “Project” with Mary. Alan is leaving the organization. His files will be deleted. Mary can no longer access the project. User and admin perspective: data loss, support ticket." >}}Slide from the talk: classic sharing is broken{{< /diagramm >}}

Our lesson: if people leave, files must stay. That's why there are spaces. They belong to the organization, can be managed by several people and have their own quota.

## The file system as the interface

The component that caused the most incidents in the PHP world's file clouds is the database. After upload, the metadata sits in the database and the file itself in storage. The two have to stay in sync, or data gets lost. So OpenCloud stores metadata on the storage, right with the file. NATS is only a cache for speed, nothing is stored there permanently.

For government, this has a consequence that matters even more than reliability: the file system becomes the interface. Any program can read and write files directly, with no API and no sync. Workflow engines, scanners and legacy systems integrate by touching files. OpenCloud is an interface to your files, not their gatekeeper. Switch it off, and every file and its metadata is still there. Brownfield integration stops being a project. It becomes a mount point.

{{< diagramm src="/images/posts/dateilebenszyklus/folie-2-dateisystem.en.svg" alt="Slide: What this unlocks. The file system is the API. Any program reads and writes the files directly, no API, no sync. Workflow engines, scanners, legacy systems integrate by touching files. OpenCloud is an interface to your files, not their gatekeeper. Switch it off: every file and its metadata is still there. Brownfield integration stops being a project. It becomes a mount point." >}}Slide from the talk: the file system is the API{{< /diagramm >}}

## Where does the document live?

Where does a government document actually live? Today, nowhere in particular. Citizens upload evidence and receive decisions back, built on external services or an application's folder structure. There's no lifecycle, officials can't update what they issued, and only the admins of each service can reach the files.

My starting thesis, explicitly as thinking aloud: one source of truth that every application writes to, with one shared access management on top. Whether that's possible depends on where you draw the boundary of the FMS.

## A tool, not a platform

I see the building block as a tool, not a platform. It's just the file layer, records management, workflow and signing live elsewhere. It attaches to what already exists and is never built on a greenfield. That fits OpenCloud, with stateless microservices in containers and no database.

The second principle is “exit first”: think from the end. Data must be fully extractable, in a readable layout on standard storage, with the metadata traveling with the file. Being able to reverse the adoption is what makes it procurable in the first place.

{{< diagramm src="/images/posts/dateilebenszyklus/folie-3-werkzeug.en.svg" alt="Slide The building block: Tool, or platform? A tool: The file layer only: records, workflow and signing sit elsewhere. Brownfield, never greenfield: we attach to what exists. Stateless microservices, containerised, horizontally scalable. No database, every instance is self-contained. Exit first: Think from the end: data must stay fully extractable. Files in a readable layout on standard storage. Metadata travels with the file, not in a database. Reversible adoption, that is what makes it procurable." >}}Slide from the talk: tool, or platform?{{< /diagramm >}}

## Versions, metadata, formats

Between upload and archive, this is what happens in OpenCloud:

- **Versions:** Every change becomes a version, and any version can be restored at any time. An activity trail shows who changed what and when. The same mechanism recovers from ransomware and accidental overwrites.
- **Metadata:** simple key-value pairs plus tags, searchable with KQL next to full text, stored with the file. We don't impose a schema, Dublin Core belongs one level up.
- **Formats:** Storage treats every format the same. WOPI connects Collabora, Euro Office and Microsoft Office Online, the sync client opens exotic formats in the local native app, and co-editing produces versions instead of conflicting copies.

{{< diagramm src="/images/posts/dateilebenszyklus/folie-4-lebenszyklus.en.svg" alt="Slide Document life cycle: What happens between upload and archive? Versions: Every change becomes a version, no change without one. Any version restorable, any time. Activity trail: who changed what, when. Same mechanism recovers from ransomware and overwrites. Metadata: Simple key-value plus tags. Searchable through KQL, next to full text. Stored with the file, not in a database. No schema imposed: Dublin Core belongs above us. Any format, any editor: Storage is format-agnostic, no file type is special. WOPI: Collabora, Euro Office, Microsoft Office Online. Sync client opens exotic formats in the local native app. Co-editing produces versions, not conflicting copies." >}}Slide from the talk: what happens between upload and archive{{< /diagramm >}}

## From citizen to agency

Between citizens and government there are upload-only links for submitting evidence without an account, and links with password and expiry for issued documents. With a national eID, citizens become authenticated users. Inside government, teams work in spaces with roles, groups come straight from the identity provider, and the sync client replaces email attachments and USB sticks. One file, no copies.

And whose document is it when two ministries need it? With federation, each agency runs its own instance with its own storage and its own identity provider. Documents are exchanged, not centralized, with no central hub, and a trust list decides who the partners are. What's missing: binding a share to the citizen's consent doesn't exist yet, and that interface belongs to the Consent Building Block. Whether the OCM protocol meets the cross-ministry requirements is something we want to check in detail before claiming it.

## Access and deletion

OpenCloud assigns permissions through system roles and per-space roles, groups come from the identity provider, and permissions inherit down the folder tree. Web, API, search and sync all go through the same check. Admins run the system without reading content. On upload, a file firewall with allow and deny lists and an ICAP virus scanner, such as ClamAV, Sophos or Kaspersky, check what comes in. Identities stay in the identity provider, and OpenCloud keeps no shadow copy of users.

Storage can be a POSIX file system such as ext4, XFS, ZFS, CephFS, GPFS or NFS, or S3. Since there's no database, a snapshot is a complete backup, and restoring simply means putting files back, per space if needed.

On deletion we're deliberately cautious. Keeping is the default, and old files can be moved to cheaper storage at any time. We stepped back from automatic deletion rules. Thinning out versions, yes, but “delete after 24 months” is a workflow and belongs in the process that created the document. Losing data is the failure we optimize against.

{{< diagramm src="/images/posts/dateilebenszyklus/folie-5-speicher.en.svg" alt="Slide Storage and end of life: What is kept, and who decides what goes? Storage and backup: POSIX (ext4, XFS, ZFS, CephFS, GPFS, NFS) or S3. No database, so a snapshot is a complete backup. Restore is just files, per space if needed. No limit on file size or file count. Deletion: Keeping is the default, everything is a file. Move old files to cold storage whenever you like. We stepped back from automatic deletion rules. Version thin-out yes; “delete after 24 months” is a workflow. Losing data is the failure we optimise against." >}}Slide from the talk: storage, backup and deletion{{< /diagramm >}}

## Open points

For integration, OpenCloud offers WebDAV with resumable uploads, the Graph API, OCS and OCM, plus WOPI for editors, server-sent events, KQL for search and ICAP for virus scanning. Every action in the UI has an API behind it. Other building blocks can write files directly to disk, and authentication goes through the IAM building block. There's a proof of concept for workflows with n8n, and we're working on the EUDI wallet with esatus.

Still open:

- Shares aren't bound to a citizen's consent (Consent Building Block).
- Scheduled publication and automatic removal belong to the CMS Building Block.
- Access by document class (ABAC) doesn't exist.
- A CMIS adapter is conceivable, but we haven't looked into it.
- Retention periods, legal hold and OAIS are deliberately not the file layer's job.

{{< diagramm src="/images/posts/dateilebenszyklus/folie-6-offene-punkte.en.svg" alt="Slide Open points: Where do we have no answer yet? Gaps: Consent BB: shares are not bound to a citizen’s consent. Publication scheduling and automatic removal: CMS BB. Access by document class (ABAC) does not exist. CMIS and OASIS: an adapter is conceivable, we have not looked. Retention, legal hold, OAIS: deliberately not the file layer." >}}Slide from the talk: where we have no answer yet{{< /diagramm >}}

What we offer the group: a running implementation to test sections 6 to 9 of the specification against, our APIs as input for the service APIs, sizing for 10, 1,000 and 500,000 users with linear scaling, and one argument about scope: the FMS is the file layer, not the document management system. The file layer provides the static parts like versions, metadata, permissions, audit trail and deletion mechanics. Which rule applies to which document and for how long has to come from the process that created it.

## Sources

- [Public Meetup: The file lifecycle and OpenCloud's experience](https://govstack.global/?p=9910), GovStack
- [GovStack Specifications](https://specs.govstack.global/), GovStack
- [OpenCloud documentation](https://docs.opencloud.eu), OpenCloud
- [OpenCloud on GitHub](https://github.com/opencloud-eu), OpenCloud
- [Open Cloud Mesh](https://github.com/cs3org/OCM-API), CS3
