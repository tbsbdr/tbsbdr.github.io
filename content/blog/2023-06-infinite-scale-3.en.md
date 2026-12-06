---
date: 2023-06-28
title: "Spaces Instead of Orphaned Files: ownCloud Infinite Scale 3.0"
kicker: "Talk · ownCloud Expert Talk 2023"
description: "When a colleague leaves, their files get orphaned. Vacation photos slow down the whole server. As the database grows, so do the costs. ownCloud Infinite Scale 3.0 answers with spaces that have several managers, microservices and metadata stored right on the storage. Plus sharing roles, Secret File Drop, space templates and a web UI that works like Explorer. My Expert Talk from 2023, written up."
teaser: "Spaces with several managers, microservices, no database, space templates and Secret File Drop: what's new in ownCloud Infinite Scale 3.0."
themen: [Talk, Tech, Sovereignty]
image: images/posts/infinite-scale-3/infinite-scale-3-titel.jpg
slug: infinite-scale-3
---

> **Talk:** “Introducing ownCloud Infinite Scale 3.0”, ownCloud Expert Talk, online, published June 28, 2023, 21 minutes, in English. [Video on YouTube](https://www.youtube.com/watch?v=FUXss9VUUsM)
{.vortrag}

Back then I was the product manager at ownCloud for Infinite Scale, the file cloud for self-hosting rewritten in Go. This Expert Talk covered what's new in version 3.0 and what sets Infinite Scale apart from the PHP-based ownCloud.

## Network drive, FTP server, VPN

ownCloud is meant to make working with files simpler: access them from anywhere, share them and collaborate on them. Our users replace things like a Windows network drive or an old FTP server they used to exchange files. Many want to get rid of the VPN client they needed to reach the organization's files. And many are happy that they can edit Office documents in the browser, without a desktop app.

So what makes Infinite Scale different from other platforms like these?

## Apache 2 against lock-in

The first difference is the license. With proprietary software you risk vendor lock-in, meaning you depend on one vendor's products, services and systems. The Infinite Scale code is licensed under Apache 2, which keeps you independent of any single vendor. Open source software doesn't depend on one company's finances or strategic decisions: if the original maker stops, the community can carry on. You can adapt the code to your needs, and anyone can check it for vulnerabilities and understand how the software works.

{{< diagramm src="/images/posts/infinite-scale-3/folie-1-open-source.en.svg" alt="Slide: What makes Infinite Scale different from other solutions? 1. Open Source: Vendor Independence, Longevity and Sustainability, Flexibility and Freedom, Transparency. Next to it the GitHub repository ocis with the label Apache-2.0 license. 2. Data Sovereignty: Your data under your control. Runs on your infrastructure, on-premises, as a managed service or in the cloud of your choice." >}}Slide from the talk: open source and data sovereignty{{< /diagramm >}}

That often goes hand in hand with data sovereignty. You run the system on your own infrastructure, as a managed service or in the cloud of your choice, and stay in control of your data.

## 1,000 vacation photos

What's new compared to the PHP-based ownCloud, which had been around for over 10 years, is the cloud-native architecture with microservices. The problem with the old approach can hit any monolithic architecture, ownCloud and Nextcloud alike. A typical setup is a Linux server with a web server, MySQL and PHP, the LAMP stack. If someone uploads 1,000 high-resolution vacation photos and wants to see thumbnails, the server has to generate a smaller copy of each photo. That slows down the database and PHP and with them every user. In the worst case the server stops responding at all.

{{< diagramm src="/images/posts/infinite-scale-3/folie-2-monolith.en.svg" alt="Slide: Why we moved to Microservices. Problem of a monolithic architecture, e.g. in ownCloud 10 / Nextcloud. A user asks: “Please generate small previews for all of my 1.000 High-Res Photos!” The photos go into a server stack of Web Interface, PHP, MySQL Database, Apache Web Server and Linux, the initials spell LAMP. The Apache Web Server is highlighted in red, it is struggling under the load." >}}Slide from the talk: 1,000 photos make the LAMP stack sweat{{< /diagramm >}}

In Infinite Scale, thumbnails, search and virus scanning are separate services. If the thumbnail service fails or slows down, you see placeholders instead of thumbnails, but the system stays stable and responsive. Each service can be scaled on its own or run on its own server. In the cloud, where you pay per resource, that saves money.

{{< diagramm src="/images/posts/infinite-scale-3/folie-3-fehlerisolation.en.svg" alt="Slide: Advantages of Microservices. Seven cubes linked by dashed lines into a hexagon stand for the services. One cube is highlighted in red: the microservice to generate preview images fails. Check mark for fault isolation: it does not directly affect the other services." >}}Slide from the talk: if the preview service fails, the others keep running{{< /diagramm >}}

## Office and warehouse

The second big change: Infinite Scale runs without a database. When you upload a file to a file cloud with a database, it gets recorded twice. Think of it as an office doing the paperwork for a warehouse. The office, the database, manages the metadata, and the warehouse, the storage, holds the actual content. When someone wants to download a file, the office checks whether it exists and has it fetched from the warehouse. If either one fails, everything stops.

{{< diagramm src="/images/posts/infinite-scale-3/folie-4-buero-lager.en.svg" alt="Slide: The Problem. On the left an office for the paperwork, metadata like the filename, shares etc. On the right a warehouse for the file, the actual file with its binary data. A double arrow connects the two. Both are crossed out in red and marked Single Point of Failure. Warning: If only one of both fails, the entire system will fail!" >}}Slide from the talk: office and warehouse, two single points of failure{{< /diagramm >}}

More data means more databases. At some point the system becomes complex, error-prone and expensive, because it needs a lot of maintenance and good people to do it. That's why Infinite Scale stores the metadata right next to the data on the storage, as the single source of truth. If you need to grow, you add storage and don't have to deal with a database cluster.

## Spaces with several managers

When Albert used to share files with colleagues, they only saw the files, without the folders around them. “Shared with me” quickly got messy. Two files with the same name could only be told apart by their path, which wasn't shown there. If Albert leaves the organization without a proper handover, his files get orphaned. People leave with their projects and take the files with them.

The answer is spaces. They're separate from personal files and are the place for projects or a department's files. A space can have its own quota, so you keep storage use under control. Most important: a space has one or more managers. They decide who gets access as a member and who else becomes a manager. With several managers, handing over a project is easy when someone leaves. That avoids personal data silos, and users manage their spaces themselves. That was exactly our goal: taking work off the admins' plate.

{{< diagramm src="/images/posts/infinite-scale-3/folie-5-spaces.en.svg" alt="Slide: Spaces simplify collaboration on files. Separate location from the Personal files. Collaborate: Ideal for shared files e.g. for projects, departments or school classes. Quota: Spaces can have a quota. Manager: Spaces always have a Manager who is responsible for quota and access. Transfer: Spaces can have multiple Managers e.g. to transfer a Project. Next to it the member list of the space Cassini: Albert Einstein and Maurice Moss both can manage. Below, a transfer from one person to another." >}}Slide from the talk: spaces with several managers{{< /diagramm >}}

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

{{< figure src="/images/posts/infinite-scale-3/video-2-kachelansicht.jpg" width="800" alt="ownCloud Infinite Scale in the browser: the folder “Personal Photos” in tile view with very large tiles, top right the menu with the tile size slider. On the left, Tobias Baader on camera." caption="Large tiles in the web interface (screenshot from the recording, ownCloud, YouTube)" >}}

## Space templates

The template is a regular folder, such as “Project Template”, set up once by hand with the folder structure you want. Clicking “Create Space from selection” asks for a name, creates the space, say “Project Moonshot”, and copies all files and folders from the template into it. That way you create lots of spaces in seconds, with a consistent structure across the whole organization.

{{< figure src="/images/posts/infinite-scale-3/video-1-space-vorlage.jpg" width="800" alt="Live demo in ownCloud Infinite Scale: in the folder “Project Template” with the subfolders 01_Experiment to 09_Appendix the context menu is open, a red arrow points to “Create Space from selection”. On the left, Tobias Baader on camera." caption="The template folder becomes a space via “Create Space from selection” (screenshot from the recording, ownCloud, YouTube)" >}}

## Firewall, virus scanning, WCAG

For security and compliance, the release brings two new features: the File Firewall and virus scanning. I was also proud that Infinite Scale meets the WCAG accessibility guidelines and so gives people with disabilities good access.

{{< diagramm src="/images/posts/infinite-scale-3/folie-6-sicherheit.en.svg" alt="Slide: Security and Compliance, nine tiles. Digital Sovereignty: open and transparent. 100% Control: your data under your control. File Firewall: block unwanted interactions. GDPR: regulative compliance. Spaces: data owned by the organization, not individuals. Antivirus: prevent malicious activities. Accessibility: compliant with WCAG 2.1 AA / BITV 2.0. Non Discriminatory Language: gender neutral & inclusive language. Audit Log: keep track of all activities." >}}Slide from the talk: security and compliance in Infinite Scale 3.0{{< /diagramm >}}

To sum up, Infinite Scale has four goals: secure and compliant, cloud native, cost-effective and easy to use.

I also gave this talk in a similar form a year later at openSUSE Conference 2024: [Quick Start With ownCloud Infinite Scale](/en/infinite-scale-quick-start/).

## Sources

- [Expert Talk: Introducing ownCloud Infinite Scale 3.0](https://owncloud.com/blogs/expert-talk-introducing-owncloud-infinite-scale/), ownCloud
- [Recording of the Expert Talk](https://www.youtube.com/watch?v=FUXss9VUUsM), ownCloud, YouTube
