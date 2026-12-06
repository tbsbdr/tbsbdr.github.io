---
date: 2026-02-28
title: "Calendars, Locking, Backups: File Cloud Lessons from Erlangen"
kicker: "Talk · WICMP 2026"
description: "At WICMP11 in Erlangen, a year after the fork, Klaas Freitag and I talked about what more than ten years of file clouds taught us: roles for sharing, live updates without F5, spaces instead of spaghetti shares, metadata on storage. Klaas explained why our first, unreadable file tree found no acceptance and what to watch out for in backups. In 17 minutes of Q&A we covered calendars and contacts with Radicale and locking for local editing."
teaser: "Radicale for calendars, locking for local edits, backups with extended attributes: our file cloud lessons and the Q&A at WICMP11."
themen: [Talk, Tech, OpenCloud]
image: images/posts/filecloud-wicmp.svg
slug: file-cloud-wicmp
---

> **Talk:** “OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud” (Our lessons for a simple, stable file cloud), WICMP11, Erlangen, Germany, February 28, 2026, with Klaas Freitag, about 55 minutes including Q&A, in German. [Video on media.ccc.de](https://media.ccc.de/v/wicmp11-65-opencloud-unsere-learnings-fur-eine-einfache-stabile-filecloud) · [Video on YouTube](https://www.youtube.com/watch?v=D7Y2ISRPEJ8)
{.vortrag}

Klaas introduced himself: many years at SUSE, a long-time KDE developer, a C++ developer at heart, working on file sync and share for many years and long responsible for the desktop client, now CTO of OpenCloud. I've spent six years making open source software work well for everyone, and I get paid for it.

I wrote up the opening, with Smaug as the richest fictional character, in my [SFSCON post](/en/open-source-mistakes/). In Erlangen the front row shouted Scrooge McDuck, Batman, Lara Croft and Mr. Burns. In short: this kind of centralization endangers a free internet, and that's what drives me to work on OpenCloud as free software.

When people ask, I say it's something like OneDrive, minus the snooping. Our goal is that admins can run it easily. They're the people who sleep badly when there's bad software on the server holding the files of a thousand people.

## One year old, in the code since 2019

Can you use OpenCloud in production when it's only a year old? Yes. The PHP line with ownCloud from Nuremberg and the Nextcloud fork is more than ten years old. In 2019 came the first commit for Infinite Scale in Go, which we forked as OpenCloud a year ago. In 2022 the code was already running in a deployment with 2 million users and 51 petabytes.

The first lesson: open source saved my job. The old company was bought, I didn't want to stay, and we were able to fork the software. What I had built until then didn't belong to the company alone. I could take it with me and carry on under a new roof.

## Roles instead of checkboxes

The second lesson is KISS. When sharing, you used to have to think carefully about what someone may do: share, edit and so on. Today you pick a role, such as view only or edit. You can make it as complex as you like again, but the simple version is what ships. Behind it is progressive disclosure: the most important things first, advanced features further back. The hard part is figuring out what's most important.

Public links require a password by default. If it has to be twelve characters with special characters, many people fail, and not everyone has a password manager. So there's a password generator.

Search suggests new results with every keystroke, also searches file contents, and filters by document type, for example. Collabora is included as the web office, with live co-editing.

## No F5 in the classroom

The teacher hands out worksheets, the students wait in the folder, and the first hand goes up: “I didn't get anything.” We developers press F5, but nobody out there does, especially on tablets. With server-sent events, the interface updates itself.

On top of that, all users hate change. The interface has to feel familiar right away: the same file type colors as on Windows, drag and drop, multi-select, Ctrl+A. We spent so long debating right-click! Yet it's a no-brainer, because people don't distinguish between browser and desktop. The first feedback is usually: “Wow, that's fast.”

## Accessibility by the WCAG

We, too, first thought accessibility was a lot of effort for a small group. Then it clicked: everyone is impaired at some point. I wear glasses, a father has a child on his arm, and someone on the subway who can't hear needs subtitles. OpenCloud can be operated entirely by keyboard. And the WCAG are a template for good usability, even before you run usability tests. Work through them step by step and you get an interface that's easy to use. It won't be pretty yet.

## Spaces with a caretaker

Classic sharing is broken. Alan shares a project with Mary, then Alan goes on parental leave or leaves the organization, and the file is gone. For Mary that's data loss, for the admins a ticket. If Alan shares with four people, you get spaghetti shares, and that's a security problem too: if you no longer know who you shared what with, you've lost control.

So project files live in spaces, which belong to the organization. Alan can appoint people as equals, a kind of caretaker who handles access, as many as he likes. At a school, when a class moves from sixth to seventh grade, a teacher hands the subject folder to her successor in self-service, without a ticket. And every space has its own quota.

## Metadata attached to the file

Why another file cloud? Plot load against effort, and with the old architecture the effort eventually rose so steeply that nobody wanted to maintain the system anymore, think Galera cluster. OpenCloud should scale linearly. The database caused the most support cases. Metadata in the “office,” files in the “warehouse,” and the two must always be in sync, or the file no longer exists for the user. So we stick the metadata to the files on storage like notes. There's still a database, but it doesn't store anything permanently. Growing from 5,000 to 50,000 users means adding more disks.

## Caches instead of a database

Klaas took over with the architecture. In PHP, every request starts a process in which any code can reach everything, plugins included. A bug in one app often led to crashes. OpenCloud consists of encapsulated services with defined interfaces. That isn't black and white either, Klaas admitted, you can build poor interfaces here too. But the architecture is easier to control.

For user management, OpenCloud uses existing software. The downside of having no database: you can't search a file system, a `find` across everything doesn't work. So OpenCloud builds caches in NATS and other in-memory key-value stores.

## From a UUID tree to a readable file tree

In ownCloud and Nextcloud you can't simply change files in the file system, only with a tool and the hope that the sync works out. OpenCloud initially had DecomposedFS: files stored under UUIDs in nested trees, technically interesting and fast for lookups. But it found no acceptance whatsoever. No admin wants a file system where they can't find their JPEG.

Today the tree is readable, and in a controlled environment you can work in it live. Change a file and it gets a new timestamp in the browser and syncs to the desktop. Locally, inotify helps; GPFS and CephFS bring their own notifications. All events go into a queue, are debounced and processed, and you have to watch out for concurrent changes along the way.

For a migration from Nextcloud that means: install OpenCloud, copy the file tree. For backups a snapshot is enough, instead of backing up database and file system so they match. Klaas' most important tip: back up the extended attributes too.

## Compose, Kubernetes, curl

The variety of deployment options can kill a team, Klaas said. Docker Compose is well supported: everything included, modules switchable on and off, with web office and OCR, set up in ten minutes, but without high availability. For Kubernetes, customers get Helm charts supported by us, and the community maintains its own. We couldn't manage the variety of community charts anymore. Klaas had fixed the `curl` installer that very morning.

Extensions come as full apps, such as a console emulator with Super Mario, or as part of the interface, such as image metadata in the preview, now enabled by default. Rolling releases follow every three-week sprint, production releases come every six months with LTS. Thanks to extensive automated tests, Klaas said, no rolling release all year was seriously broken or lost data.

Everything is licensed under Apache 2 or AGPL. The Helm charts for customers aren't public, and we're still looking for a sensible solution there. The roadmap is public. And because someone at FOSDEM said that if you want contributions you have to say so out loud: we want them, and there's no CLA.

## From the Q&A

An install party? Happy to, if there's interest.

We had forgotten calendars and contacts in the talk. OpenCloud ships an integration with Radicale, a calendar and contacts backend written in Python. There's no web interface, but it works with the calendars on phones and tablets. In the Compose setup you enable Radicale in the `.env` file. Since calendar clients can't do OpenID Connect, you create an app token in OpenCloud.

The next question was about local editing: can someone in the web see live what another person changes locally? Klaas separated two steps. OpenCloud supports locking via WebDAV, the clients don't use it yet, and we want to tackle that. The next step would be collaborative editing with local applications. Klaas suspected I'd prefer that option; he sees locking as the right first step. An audience member objected that file formats like zipped office files don't allow it. Klaas agreed that going through the file format is a dead end. Concepts exist, but this has to come from Collabora. Someone added that if you know Collabora from years ago, take another look, co-editing has become much better. Important for admins: install the fonts, or the layout gets distorted.

I also gave this talk [at FrOSCon 2025](/en/file-cloud-froscon/) and [at Chemnitzer Linux-Tage 2026](/en/file-cloud-lessons/).

## Sources

- [OpenCloud: Unsere Learnings für eine einfache, stabile Filecloud](https://media.ccc.de/v/wicmp11-65-opencloud-unsere-learnings-fur-eine-einfache-stabile-filecloud), WICMP, media.ccc.de
- [Recording on YouTube](https://www.youtube.com/watch?v=D7Y2ISRPEJ8), WICMP, YouTube
- [Radicale](https://radicale.org/), Radicale
- [opencloud-compose](https://github.com/opencloud-eu/opencloud-compose), OpenCloud, GitHub
