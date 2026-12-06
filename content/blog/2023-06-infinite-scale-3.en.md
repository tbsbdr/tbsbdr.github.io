---
date: 2023-06-28
title: "Spaces Instead of Orphaned Files: ownCloud Infinite Scale 3.0"
kicker: "Talk · ownCloud Expert Talk 2023"
description: "When a colleague leaves, their files get orphaned. Vacation photos slow down the whole server. As the database grows, so do the costs. ownCloud Infinite Scale 3.0 answers with spaces that have several managers, microservices and metadata stored right on the storage. Plus sharing roles, Secret File Drop, space templates and a web UI that works like Explorer. My Expert Talk from 2023, written up."
teaser: "Spaces with several managers, microservices, no database, space templates and Secret File Drop: what's new in ownCloud Infinite Scale 3.0."
themen: [Talk, Tech, Sovereignty]
image: images/posts/infinite-scale-3.svg
slug: infinite-scale-3
---

> **Talk:** “Introducing ownCloud Infinite Scale 3.0”, ownCloud Expert Talk, online, published June 28, 2023, 21 minutes, in English. [Video on YouTube](https://www.youtube.com/watch?v=FUXss9VUUsM)
{.vortrag}

Back then I was the product manager at ownCloud for Infinite Scale, the file cloud for self-hosting rewritten in Go. In this Expert Talk I presented what's new in version 3.0 and explained what sets Infinite Scale apart from the PHP-based ownCloud.

## Network drive, FTP server, VPN

ownCloud is meant to make working with files simpler: access them from anywhere, share them and collaborate on them. Our users replace things like a Windows network drive or an old FTP server they used to exchange files. Many want to get rid of the VPN client they needed to reach the organization's files. And many are happy that they can edit Office documents in the browser, without a desktop app.

A quick poll at the start showed that almost everyone in the audience already had such a platform. So the question was: what makes Infinite Scale different?

## Apache 2 against lock-in

First, the license. With proprietary software you risk vendor lock-in, meaning you depend on one vendor's products, services and systems. The Infinite Scale code is licensed under Apache 2, which keeps you independent of any single vendor. Open source software doesn't depend on one company's finances or strategic decisions: if the original maker stops, the community can carry on. You can adapt the code to your needs, and anyone can check it for vulnerabilities and understand how the software works.

That often goes hand in hand with data sovereignty. You run the system on your own infrastructure, as a managed service or in the cloud of your choice, and stay in control of your data.

## 1,000 vacation photos

What's new compared to the PHP-based ownCloud, which had been around for over 10 years, is the cloud-native architecture with microservices. The problem with the old approach can hit any monolithic architecture, ownCloud and Nextcloud alike. A typical setup is a Linux server with a web server, MySQL and PHP, the LAMP stack. If someone uploads 1,000 high-resolution vacation photos and wants to see thumbnails, the server has to generate a smaller copy of each photo. That slows down the database and PHP and with them every user. In the worst case the server stops responding at all.

In Infinite Scale, thumbnails, search and virus scanning are separate services. If the thumbnail service fails or slows down, you see placeholders instead of thumbnails, but the system stays stable and responsive. Each service can be scaled on its own or run on its own server. In the cloud, where you pay per resource, that saves money.

## Office and warehouse

The second big change: Infinite Scale runs without a database. When you upload a file to a file cloud with a database, it gets recorded twice. I compare it to an office doing the paperwork for a warehouse. The office, the database, manages the metadata, and the warehouse, the storage, holds the actual content. When someone wants to download a file, the office checks whether it exists and has it fetched from the warehouse. If either one fails, everything stops.

More data means more databases. At some point the system becomes complex, error-prone and expensive, because it needs a lot of maintenance and good people to do it. That's why Infinite Scale stores the metadata right next to the data on the storage, as the single source of truth. If you need to grow, you add storage and don't have to deal with a database cluster.

## Spaces with several managers

Then the user's side. When Albert used to share files with colleagues, they only saw the files, without the folders around them. “Shared with me” quickly got messy. Two files with the same name could only be told apart by their path, which wasn't shown there. If Albert leaves the organization without a proper handover, his files get orphaned. People leave with their projects and take the files with them.

The answer is spaces. They're separate from personal files and are the place for projects or a department's files. A space can have its own quota, so you keep storage use under control. Most important: a space has one or more managers. They decide who gets access as a member and who else becomes a manager. With several managers, handing over a project is easy when someone leaves. That avoids personal data silos, and users manage their spaces themselves. That was exactly our goal: taking work off the admins' plate.

## Roles, links and Secret File Drop

More new features in brief:

- 3 web office integrations.
- Predefined sharing roles like “Can view” and “Can edit”, plus custom roles and fine-grained permissions when you need them.
- Secret File Drop: anyone with the link can drop files into a folder without signing in, for example homework, photos or documents.
- Version history to track how a file changed and restore any version.
- Links with an expiration date and a password. You can create several links for the same file, for different recipients, and revoke them one by one.
- Tags to organize files and folders independently of names and folder structure.
- Full-text search across many document formats.

## Works like Explorer

Usability was close to my heart. Drag and drop and the usual keyboard shortcuts work, so the web UI feels almost like a native application, like Windows Explorer or the Mac Finder. You can switch between list and tile view, make the tiles very large and switch to a light mode.

## Space templates

As a bonus I showed space templates. I had once set up a “Project Template” folder by hand with the folder structure I wanted. Clicking “Create Space from selection” asks for a name, creates the space and copies all files and folders from the template into it, in the demo into a new space called “Project Moonshot”. That way you create lots of spaces in seconds, with a consistent structure across the whole organization.

## Firewall, virus scanning, WCAG

On security and compliance, I highlighted two new features of the current release: the File Firewall and virus scanning. I was also proud that Infinite Scale meets the WCAG accessibility guidelines and so gives people with disabilities good access.

To sum up, Infinite Scale has four goals: secure and compliant, cloud native, cost-effective and easy to use.

I also gave this talk in a similar form a year later at openSUSE Conference 2024: [Quick Start With ownCloud Infinite Scale](/en/infinite-scale-quick-start/).

## Sources

- [Expert Talk: Introducing ownCloud Infinite Scale 3.0](https://owncloud.com/blogs/expert-talk-introducing-owncloud-infinite-scale/), ownCloud
- [Recording of the Expert Talk](https://www.youtube.com/watch?v=FUXss9VUUsM), ownCloud, YouTube
