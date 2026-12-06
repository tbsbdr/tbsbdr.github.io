---
date: 2024-06-29
title: "Quick Start With ownCloud Infinite Scale"
kicker: "Talk · openSUSE Conference 2024"
description: "Self-hosting costs users the hassle of switching and leaves admins fully accountable. ownCloud Infinite Scale set out to bring SaaS convenience to your own server: a web UI that works like a desktop app and shows changes instantly, spaces that don't get orphaned when someone changes jobs, and no SQL database. With Docker Compose it's up in a few minutes. My talk at openSUSE Conference 2024, written up."
teaser: "A UI without reloading, spaces instead of orphaned files, metadata on the storage and Docker Compose in minutes: a quick start with ownCloud Infinite Scale."
themen: [Talk, Tech, Sovereignty]
image: images/posts/infinite-scale-schnellstart.svg
slug: infinite-scale-quick-start
---

> **Talk:** “Quick Start with ownCloud Infinite Scale”, openSUSE Conference 2024, Nuremberg, June 29, 2024, 20 minutes, in English. [Video on media.ccc.de](https://media.ccc.de/v/4662-quick-start-with-owncloud-infinite-scale) · [Video on YouTube](https://www.youtube.com/watch?v=sbi0ZQ94tas)
{.vortrag}

Back then I was the product manager for Infinite Scale at ownCloud. Infinite Scale is a file cloud for self-hosting and the successor of the PHP-based ownCloud, which shares some history with Nextcloud. It's a complete rewrite in Go with a microservice architecture, licensed under Apache 2. At the openSUSE Conference I explained what it does differently and how to get started.

## The price of self-hosting

I run a home lab, mostly for fun. But self-hosting also brings privacy, independence and compliance, the GDPR first of all. Especially in times of political tension, you don't want to get locked out of a SaaS service.

It comes at a price. When I set up my own cloud for my family, nobody thanks me for the new interface. What I hear is: why doesn't it look like OneDrive or Google Drive? Admins maintain the whole LAMP stack and are 100 percent accountable when something breaks. There's no SaaS provider to point at.

So our ideal was to bring the convenience of SaaS to your own server. The way there is simplicity, and my slide quoted the Unix philosophy from 1978: “Make each program do one thing well.” For us that meant file sharing, done well, with no chat or video features.

## Works like a desktop app

We rewrote the web interface from scratch, with a focus on accessibility. That isn't just about people in wheelchairs or blind people. If you have a baby on one arm and only one hand free for the keyboard, you benefit just as much. At some point, all of us are affected.

The interface is API-driven and decoupled from the server, just another client like the desktop and mobile apps. So you could write your own, and I know of one case where that has happened.

It follows familiar patterns. When people open the web UI for the first time, they try drag and drop and shortcuts like copy and paste. In a video I showed multi-select with Shift and Cmd, selecting with the keyboard, Ctrl+A, drag and drop onto the breadcrumb and the right-click context menu. These are basics, but they make a difference.

## Roles instead of checkboxes

Sharing used to let you set every single permission: view, download, upload, edit. We bundled them into roles like “Can view” and “Can edit”. That lowers cognitive load and prevents mistakes.

The same goes for links. Their password policy can be adjusted to your company's rules, and out of the box it follows the recommendations of Germany's BSI. There's also a list of banned passwords, because something like “Password1!” meets every rule but is used far too often.

## Changes without reloading

What I'm happiest about is that changes show up instantly. In ownCloud 10 it took about 10 seconds for other people's changes to appear, or you had to reload, which regular users never do. In the demo, Albert uploads a file and renames it, and Marie sees it all right away. Marie creates a Markdown file, and when she saves it, the file size updates on Albert's screen.

Search reacts with every keystroke too and shows a preview of the results. Out of the box it also searches file contents and highlights the search term in them. Filters narrow it down: file name only, changed yesterday, documents only, current folder or all files.

## Spaces instead of orphaned files

The most important change for users is how sharing works. Albert and Marie work on the same project, and Albert has shared his files with Marie. Then Albert changes jobs, and Marie can't get to the files anymore. That's common, and it's exactly where sharing gets complicated.

That's why there are spaces: special folders with one or more managers. Managers are the gatekeepers of the space and can appoint other managers, so responsibility rests on several shoulders. Before Albert leaves, he makes Marie a manager, and everything stays as it is. No ticket to the admin needed. Spaces can also have their own quota.

With hundreds of spaces, at some point you want to clean up. That's what the Space Admin role is for. It sees all spaces, their managers and when they were last modified, but not their contents. That way you can ask the managers whether a space is still needed.

## Metadata on the storage

On the back end, the challenge is data growth: data worldwide is growing exponentially. With the old ownCloud we hit the limits of the database and needed a second database or a Galera cluster, and then people who could run it. If you don't have them in-house, you have to hire them. On my slide, total cost of ownership rose steeply with load, where load can mean the number of users, files or requests, or the size of the storage. Infinite Scale was meant to flatten that curve.

Step one: no SQL database. The metadata, for example who a file is shared with, used to live in the database. Now it lives right on the storage. So you scale with the storage, and if you need to grow, you add drives. There's no state outside the storage, which makes the architecture a good fit for cloud environments.

Because we rewrote everything in Go, tasks run asynchronously and in parallel. If someone uploads thousands of vacation photos, generating all the thumbnails used to slow down the whole system. Now it happens in a separate process in the background. You keep working, and at some point the thumbnails are there.

On top of that comes a consistently API-driven design: WebDAV, gRPC between services, LibreGraph as an extension of the Microsoft Graph API, Open Cloud Mesh for sharing with other systems, tus for resumable uploads and Microsoft's WOPI for working together on Office documents, which ONLYOFFICE and Collabora use as well.

## 1.6 million students

As a large deployment I showed the Bavarian school cloud. At the time of the talk, 1.6 million students at 6,200 schools were active there. Each class gets spaces like “Physics 8a” or “Sports 8a”. At the start of a new school year, the new teacher simply takes over the space. The iPad app and web office are used heavily. The project also produced integrations with the Matrix messenger, Moodle and GeoGebra. They work as file pickers, so you get files from the cloud and store them there without downloading them.

## Docker Compose quick start

To try it, colleagues from development who were in the audience had prepared a Docker Compose setup. Clone the repository, enter your domain in the `.env` file, start it. If you're fine with the defaults, there's nothing else to change. You get Infinite Scale, full-text search, Collabora as web office and a Let's Encrypt certificate, in a few minutes. If you try it locally, add the domain to `/etc/hosts` and accept the certificate warning.

I also gave this talk in a similar form a year earlier, as an ownCloud Expert Talk on version 3.0: [Spaces Instead of Orphaned Files: ownCloud Infinite Scale 3.0](/en/infinite-scale-3/).

## Sources

- [Quick Start with ownCloud Infinite Scale](https://media.ccc.de/v/4662-quick-start-with-owncloud-infinite-scale), openSUSE Conference 2024, media.ccc.de
- [Recording on YouTube](https://www.youtube.com/watch?v=sbi0ZQ94tas), openSUSE, YouTube
- [Unix philosophy](https://en.wikipedia.org/wiki/Unix_philosophy), Wikipedia
