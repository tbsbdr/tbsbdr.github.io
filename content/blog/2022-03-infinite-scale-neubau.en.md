---
date: 2022-03-13
title: "No Central Database: ownCloud Infinite Scale After 10 Years of PHP"
kicker: "Talk · Chemnitzer Linux-Tage 2022"
description: "After 10 years of PHP, ownCloud rewrote its server: in Go, as microservices, without a central database. Metadata lives in extended file attributes, and spaces split the file tree into units that can be processed in parallel. A new web interface came with it, built in 4 steps from usability test to final design. Our talk at Chemnitzer Linux-Tage 2022, written up."
teaser: "Rewritten in Go, no central database, metadata in file attributes and a web UI built in 4 usability steps: the rebuild of ownCloud Infinite Scale."
themen: [Talk, Tech, UX]
image: images/posts/infinite-scale-neubau/infinite-scale-neubau-titel.jpg
slug: infinite-scale-rebuild
---

> **Talk:** “ownCloud Infinite Scale – die neue Private Cloud für Dich” (the new private cloud for you), Chemnitzer Linux-Tage 2022, online, March 13, 2022, 56 minutes including Q&A, in German, with Klaas Freitag. [Video (MP4)](https://chemnitzer.linux-tage.de/2022/media/video/194.mp4) · [Slides (HTML)](https://chemnitzer.linux-tage.de/2022/media/programm/folien/194.html)
{.vortrag}

Back then I worked in product management at ownCloud and was responsible for usability. At Chemnitzer Linux-Tage 2022, held online because of the pandemic, Klaas Freitag, ownCloud's CTO at the time, and I presented the new ownCloud Infinite Scale project. At the time, Infinite Scale was a technical preview, with general availability planned for summer 2022.

## A rebuild after 10 years

The question ownCloud heard most often back then: do you even still exist? Yes. The community had been around since about 2010, and the company in Nuremberg had a little over 60 employees.

So why move stable, established software to a completely new platform? In 10 years we had learned a lot, and the PHP server had architectural weaknesses that were very hard to fix. Aging code needed to be cut back to the essentials. We wanted to collaborate more with other projects instead of building everything ourselves, integrate better with existing identity providers and storage systems, save resources and scale far. “Infinite Scale” is meant as a design principle: a system with no fundamental limits to scaling.

{{< diagramm src="/images/posts/infinite-scale-neubau/folie-1-warum.en.svg" alt="Slide “Why?”: our motivation for a radical renewal of our server implementation. In ten years of ownCloud we have learned a lot: overcome architectural weaknesses, reduction, collaboration instead of home-grown. Plus integration capability, resource efficiency, scalability, simplicity." >}}Slide from the talk: why we rewrote the server.{{< /diagramm >}}

The server is written in Go. That's explicitly not a knock on PHP; you can write good and bad code in any language. What matters is picking the right tool and the right community for the job. Add to that microservices talking to each other over gRPC, deployments with Docker and Kubernetes, and a strict separation of client and server. The web client, too, is a real client that talks to the backend only through APIs.

{{< diagramm src="/images/posts/infinite-scale-neubau/folie-2-entwicklung.en.svg" alt="Slide “Development parameters”: Golang; microservices architecture with gRPC internally; cloud native deployment models; strict separation of clients and server; maximum integrability; test-driven, agile development. Below: a new era for ownCloud!" >}}Slide from the talk: the guardrails for development.{{< /diagramm >}}

Partners were central. CERN was already using Infinite Scale as the backend for its CERNBox. The core builds on Reva, a project of the CS3 community, which also gave rise to the EU-funded Science Mesh. Together with Kopano, ownCloud started the LibreGraph initiative to implement Microsoft's Graph API with free components.

## The split-brain problem

The most important decision: no more central database. A database needs servers, energy, money, care and development time for queries and indexes. And it splits the data: files live in the file system, metadata in the database, always with some lag between them. Anyone who has ever worked on ownCloud or Nextcloud knows the strange bugs that come from keeping the two in sync. Hence the principle: keep data as close together as possible.

{{< diagramm src="/images/posts/infinite-scale-neubau/folie-3-keine-datenbank.en.svg" alt="Slide “No central database”. Save resources: energy, money, administration effort, development effort. More cloud native. Solving the split brain problem: information is split between file system and database. Conclusion: data must be kept together as closely as possible." >}}Slide from the talk: why Infinite Scale works without a central database.{{< /diagramm >}}

So in Infinite Scale, metadata lives in extended file attributes, right on the file. `getfattr` shows them: name, size, checksums and parent node as `user.ocis.*` attributes. Where attributes aren't enough, a dedicated metadata storage keeps JSON files that are indexed per space and therefore fast to search.

{{< diagramm src="/images/posts/infinite-scale-neubau/folie-4-dateiattribute.en.svg" alt="Slide “Extended file attributes”: metadata is stored in the extended file attributes. Sample output of getfattr -d for a node under nodes/12/38/b8/a0: user.ocis.blobid, user.ocis.blobsize 1149628, checksums user.ocis.cs.adler32, cs.md5 and cs.sha1, user.ocis.name ksnip_20210127-123506.png and user.ocis.parentid with the ID of the parent node." >}}Slide from the talk: a file's metadata in its extended attributes.{{< /diagramm >}}

## Spaces and Decomposed FS

In ownCloud 10, every user had a single file tree, and external storage got mounted into it somehow. Indexing, search and ETag propagation ran across that one tree and were hard as a result. Infinite Scale introduces spaces, another organizational unit that encapsulates a subtree. What used to affect the whole tree now runs per space and can be parallelized. Infinite scaling then basically means: many spaces, each with its own processes.

{{< diagramm src="/images/posts/infinite-scale-neubau/folie-5-spaces.en.svg" alt="Slide “File spaces”: “Infinite” does not work with a single file tree. oCIS file spaces are another organizational unit that encapsulates a file subtree. Indexing, search and ETag propagation are handled at the space level and parallelize well. oCIS identifies files by ID or by a space ID plus a relative path. Keyword: scalable data concept." >}}Slide from the talk: spaces as the unit of scaling.{{< /diagramm >}}

Infinite Scale identifies files by ID, because paths in ownCloud are unreliable: the same file can show up under different paths depending on the user. But finding a file by ID in a regular file system is hard. That's what the Decomposed FS is for. It uses symbolic links to make access by ID fast and separates the tree structure from the binary data. The blobs sit in their own directory or just as well in an S3 bucket. Storage drivers can also use the strengths of a file system, such as built-in versioning with SMB or S3. Every service in the architecture can be scaled on its own.

## ownCloud Web as a frame for apps

The new interface, ownCloud Web, separates the frame from the apps. In the middle sits the app area, where the file explorer, a photo gallery, Collabora, ONLYOFFICE, Microsoft Office or Jupyter Notebooks can run. The file explorer is just the first app, with more to follow.

It's fully API-driven, built with Vue and TypeScript, and works with Infinite Scale as well as ownCloud 10. There's also an open design system with ready-made Vue components so extensions look consistent. And it's meant to be accessible: for people who don't use a mouse, for blind people with a screen reader and for parents with a child on their arm.

{{< figure src="/images/posts/infinite-scale-neubau/video-1-eckdaten.jpg" width="800" alt="Slide “Eckdaten” (key facts) about ownCloud Web: API driven, Vue and TypeScript, built for oCIS and compatible with ownCloud 10, open design system, accessible. On the right, Tobias Baader on camera." caption="Key facts about ownCloud Web (screenshot from the recording, Chemnitzer Linux-Tage)" >}}

Officially it wasn't ready for production yet. The beta was planned for early May 2022, a version 1.0 for the summer or the third quarter. It was in use anyway, at CERN, at ownCloud itself and at a few others. In ownCloud 10 you could switch back and forth between the old and the new interface.

## Usability tests with 4 to 6 people

In my experience, open source and usability aren't the best of friends. Our process for it has 4 steps. To me, usability means what Steve Krug says: a normal person can use a product without finding it frustrating. His example is spoons.

Step 1 is looking over users' shoulders. We define the 10 or so most important actions, from logging in to uploading to sharing, and turn them into test tasks with a little backstory: you went on vacation with friends. Upload the photos to a folder called “Spanien” and share it as a link in your usual channel. Testing is as elaborate as it needs to be, from a hallway test to friends and acquaintances to remote tests with screen sharing. Once I asked the DHL delivery guy to take a quick look. 4 to 6 people are enough; after that the answers repeat. Qualitative tests answer questions you never asked. If you face internal resistance, let the skeptics watch a test. And above all: any usability test is better than none.

{{< diagramm src="/images/posts/infinite-scale-neubau/folie-6-usability-tests.en.svg" alt="Slide “Usability tests”: 4 to 6 test users are enough. Qualitative vs. quantitative tests. If there is internal resistance to usability improvements, let those people watch the test live, it works wonders, but they must not interrupt. Most important: any usability test is better than no test." >}}Slide from the talk: what matters in usability tests.{{< /diagramm >}}

## From user story to scribble

Step 2 is the debrief, ideally with a screen recording, because memory deceives. We sort problems into 4 classes: critical, severe, minor, trivial. One example: many people thought a public link with a password was a private link. That becomes a user story: as an ownCloud user sharing a file via link, I want to understand who gets access through the link. If a story sounds off, you haven't understood the problem yet.

Step 3 is the concept, as a GitHub issue with scribbles. First I look at how other products solve it, because learned patterns shouldn't be changed. In one test a user said: “I hate change.” Scribbles are about ten times faster than a final design, and I throw them away more easily because there's little work in them.

Step 4 is the final design in Figma. Honestly, we weren't that good at it, so we brought in an agency. The result is a design kit in Figma that we shared openly. After that it goes to implementation or back into testing.

## Everything in one binary

Microservices and Kubernetes sound like a complex deployment. That's why there's the single binary to get started: download it, make it executable, start it, point your browser at port 9200. It contains all services and can also start them individually for larger setups. The version was 1.18, because a release came out after every three-week sprint.

## Details from the tests

Many details of the interface came out of tests. Many people use ownCloud at low resolutions, so the sidebars can be collapsed. From search you can jump straight into the folder of a found file, because the next file you need is often right next to it. The right-click context menu led to discussions with the developers, who wanted to keep right-click for the developer tools. CERN told us they no longer want to do without it. On touch devices, the three-dot menu opens the same actions. With spaces, a folder no longer belongs to one person but to roles that can be handed over, and the quota doesn't count against your personal account.

{{< figure src="/images/posts/infinite-scale-neubau/video-2-spaces-demo.jpg" width="800" alt="Live demo of ownCloud Web in the browser: a space called “Weltraum” with a galaxy cover image and the greeting “Hallo!”, with the navigation on the left showing “Spaces”. Top right, Tobias Baader on camera." caption="Demo of a space in ownCloud Web (screenshot from the recording, Chemnitzer Linux-Tage)" >}}

## Common questions

Why Go and not Rust, if saving resources was a goal? The decision was made before Klaas rejoined. Most likely the larger Go community at the time and its roots in the cloud-native world tipped the scales.

Does Infinite Scale still run on the family's shared web hosting? The company's focus was on business customers. But a virtual server cost hardly more than classic PHP web hosting, and Docker hosting already existed. The single binary also ran on a Raspberry Pi.

Is the Decomposed FS open source? Yes, under the Apache license as part of Reva. The container only needs a POSIX storage location and creates it on first start.

How does user management work without a database? Through LDAP or, on a family server for example, simply put, through a file.

## Sources

- [ownCloud Infinite Scale – die neue Private Cloud für Dich](https://chemnitzer.linux-tage.de/2022/de/programm/beitrag/194), Chemnitzer Linux-Tage
- [Recording of the talk (MP4)](https://chemnitzer.linux-tage.de/2022/media/video/194.mp4), Chemnitzer Linux-Tage
- [Slides of the talk (HTML)](https://chemnitzer.linux-tage.de/2022/media/programm/folien/194.html), Chemnitzer Linux-Tage
- [Reva](https://github.com/cs3org/reva), CS3 Organisation, GitHub
- [CS3MESH4EOSC](https://cs3mesh4eosc.eu/), CS3MESH4EOSC
