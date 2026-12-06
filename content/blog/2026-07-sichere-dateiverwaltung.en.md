---
date: 2026-07-29
title: "Secure File Management With OpenCloud"
kicker: "Talk · Webinar with ETES 2026"
description: "OpenCloud compared with PHP-based file clouds: no database, written in Go, built for containers. And what that means for users and admins: shares with password rules, a search that looks inside files as you type, spaces that are simply handed over when a team changes, and an admin who can clean up without looking into confidential folders."
teaser: "Files belong to the space, not the account: OpenCloud compared with PHP clouds, shown live with sharing, full-text search and web office."
themen: [Talk, OpenCloud, UX]
image: images/posts/sichere-dateiverwaltung.svg
slug: secure-file-management
---

> **Talk:** “Mehr Kontrolle in der Cloud: OpenCloud für sichere Dateiverwaltung” (More control in the cloud: OpenCloud for secure file management), webinar by ETES and OpenCloud, online, July 29, 2026, 36 minutes, in German, with Christian Gleich (ETES). [Video on YouTube](https://www.youtube.com/watch?v=yylbtA_ptBI) · [Announcement](https://opencloud.eu/de/news/webinar-mit-etes-opencloud-fuer-sichere-dateiverwaltung)
{.vortrag}

ETES, based in Stuttgart, is an OpenCloud partner and runs regular webinars. This one was about file management, with Christian Gleich, head of sales at ETES, and me.

## PHP versus cloud-native

Nextcloud and ownCloud are PHP-based file clouds, and Seafile is a special case. OpenCloud comes out of the ownCloud world: after the US company Kiteworks acquired ownCloud, the Heinlein Group forked ownCloud Infinite Scale.

OpenCloud differs from the PHP systems in three ways:

- **Architecture:** OpenCloud was built for containers from day one, consists of microservices and needs no database. The PHP clouds also run in containers and on Kubernetes, but they grew into it later.
- **Performance:** In PHP clouds, PHP and the database largely decide how fast the system is. OpenCloud is written in Go and designed for low load, which matters as compute gets more expensive.
- **Scaling:** When a PHP cloud grows, you add resources, tune the database and eventually cluster it. With OpenCloud you don't have to rebuild when far more people use it next year.

Then there is future readiness: an API for everything, automation with workflow tools like n8n, and AI features to come.

## Files belong to the space

The basics are familiar from any file cloud: store files via web, desktop and mobile apps, restore versions, share internally and externally, including federation with a business partner's OpenCloud. What's new for anyone coming from ownCloud or Nextcloud are spaces. The key difference: files belong to the space, not to an individual user account. When someone leaves the team, the files stay where they are. That's a step toward what people know from SharePoint.

OpenCloud also supports Keycloak directly for single sign-on and comes with Collabora Online as a web office in the browser, also open source and self-hosted, regardless of the operating system on the client.

## Data protection and password rules

OpenCloud is a German solution. For compliance, there are exports of personal data for Article 20 of the GDPR, virus scanning, audit logs and password rules. Password rules matter most when sharing: a public link without a password and expiry date hands the data to anyone who has the link. Admins can therefore require links to have a password and an expiry date, also with NIS 2 in mind.

## Sharing with and without an account

OpenCloud comes as an Android and iOS app, as a desktop client and in the browser. On Windows, the desktop client adds the cloud like an extra drive. That lets you work offline and use specialized applications the way you're used to. Many people use the iOS app to sync photos. And to us, the web interface is just another client.

You can share a folder with other users, either view-only or with edit rights. That requires the other person to have an account. Often, though, you work with outsiders like suppliers who don't have one. That's what public links are for. When you create one, OpenCloud generates a password that matches the password policy, if there is one, say 16 characters with special characters. Admins can adjust that or turn it off entirely. Shares can of course go to whole groups as well.

## Search as you type

Nobody likes clicking through deep folder trees, so we put a lot of work into search. Results update with every keystroke. Search for “Rabbit” and you also get files that contain the word. That's full-text search. If you only want to search file names, a filter narrows it down. The filters may look familiar from Google Drive. That's on purpose: we don't reinvent the wheel, and anyone opening OpenCloud for the first time should feel at home right away.

## Handing over a space like a key

You can give a space a picture or an emoji and share it with others. There's an extra role for that: “Can manage”. Whoever manages a space acts as a kind of caretaker. They decide who has access and look after the quota. A space can have several managers, and that matters when people leave the organization.

An example from schools: teachers create spaces. At the end of the school year, they add the incoming teacher as a member, give her the “Can manage” role and remove themselves. The space has been handed over. The idea is self-service. Our overall goal is to make admins' lives as easy as possible, and that includes few support tickets. In the old world you had to open a ticket for a handover like this, and the tooling around it was really a set of workarounds.

## Web office for two

In the web office, several people can work on the same document at once. What one person types, the other sees live. That works for text documents, spreadsheets and presentations, all the document types Collabora handles.

## Admin without access to content

An admin sees which spaces exist on the server, who manages them and when they were last changed. The admin can't look inside them. A school might have a space for the school psychologist, a company one for HR with contracts and salaries. The admin shouldn't see the content but should be able to clean up: if a space hasn't been touched in a year, they can write to the manager and ask whether it's still needed. We make sure information only reaches the right people.

You can try this yourself at demo.opencloud.eu or with your own installation, which is quick to set up with Docker. Everyone on our team runs their own OpenCloud, at home or with a hosting provider they trust.

## Sources

- [Mehr Kontrolle in der Cloud: OpenCloud für sichere Dateiverwaltung (in German)](https://www.youtube.com/watch?v=yylbtA_ptBI), ETES GmbH, YouTube
- [Webinar with ETES: OpenCloud for secure file management (in German)](https://opencloud.eu/de/news/webinar-mit-etes-opencloud-fuer-sichere-dateiverwaltung), OpenCloud
- [OpenCloud demo](https://demo.opencloud.eu), OpenCloud
- [OpenCloud on GitHub](https://github.com/opencloud-eu), OpenCloud
