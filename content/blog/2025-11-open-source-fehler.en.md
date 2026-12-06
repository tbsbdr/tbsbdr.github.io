---
date: 2025-11-08
title: "3 Mistakes We Made in 5 Years of Open Source Development"
kicker: "Talk · SFSCON 2025"
description: "After the fork, OpenCloud collected as many GitHub stars in 6 months as Infinite Scale had in the 5 years before. So what went wrong earlier? We never explained the value of open source, we opened the code but not the process, and we ran a database that caused most of our incidents. My talk at SFSCON 2025 in Bolzano, written up."
teaser: "Cost savings instead of freedom, open code with a closed process, a database that caused most incidents: 3 mistakes from 5 years and what we changed."
themen: [Talk, Org, Tech]
image: images/posts/open-source-fehler/open-source-fehler-titel.jpg
slug: open-source-mistakes
---

> **Talk:** “Lessons learned: Guidance on how to make open source development a success”, SFSCON 2025, Bolzano, November 8, 2025, track “Community Building”, 15 minutes, in English. [Video on YouTube](https://www.youtube.com/watch?v=qSZy996yUVc) · [Video on Vimeo](https://vimeo.com/1140796206) · [Slides (PDF)](https://www.sfscon.it/wp-content/uploads/2025/11/17621952265992025-11-08-SFSCON-Bozen.pdf)
{.vortrag}

OpenCloud is a file cloud like OneDrive that you host yourself. It is fully open source under Apache 2 and AGPLv3. It is developed by a company that doesn't sell the software, it sells support and services. Community contributions are welcome.

{{< figure src="/images/posts/open-source-fehler/video-1-was-ist-opencloud.jpg" width="800" alt="Slide “What is OpenCloud? File Cloud (Your files are where you are, like OneDrive)” with the points Focus on self-hosting → privacy & sovereignty, 100% Open Source, Reliable and simple to maintain ♥ admins, next to screenshots of the OpenCloud web interface and mobile app; on the right, Tobias Baader at the lectern." caption="What is OpenCloud? (Screenshot from the recording, NOI Techpark, YouTube)" >}}

The project is almost 5 years old. Until early 2025 it was called Infinite Scale, then we forked our own project. How that happened is a story of its own. What matters here is a number: on GitHub, OpenCloud got as many stars in 6 months as Infinite Scale got in the 5 years before. So the question is: what did we do wrong before?

{{< diagramm src="/images/posts/open-source-fehler/folie-1-github-sterne.en.svg" alt="The project gained more stars in 6 months than in the previous 5 years. Chart of GitHub stars 2020 to 2025: Infinite Scale grows steadily over 5 years to about 1,700, OpenCloud rises almost vertically from 2025 to about 2,400 and overtakes it." >}}Slide from the talk: GitHub stars of Infinite Scale and OpenCloud{{< /diagramm >}}

## Smaug and the free internet

Who is the richest fictional character? According to Forbes’ 2013 list of the richest fictional characters, it is Smaug, the dragon from “The Hobbit”, worth 62 billion dollars. The richest real person stood at 320 billion dollars at the time, more than five times as much.

Usually fiction exaggerates reality. Here it’s the other way around. I see every form of centralization as a threat to the free internet, which depends on decentralization, open access, open formats and net neutrality. OpenCloud is meant to be one of its building blocks.

## Cost savings instead of freedom

The first mistake: we never explained what open source is worth. When we asked customers and prospects what open source gives them, the most common answer was saving money. That’s bad news if you want to pay the salaries of an entire team from it.

Bitkom’s “Open Source Monitor 2025” confirms this. Companies name cost savings as the biggest advantage of open source (26 percent), followed by access to the source code (19 percent). Only 5 percent name the option to switch vendors and avoid lock-in. In public administration, cost savings also come first, at 19 percent.

We could have asked a different question: if you buy a coffee machine, do you want one for Nespresso capsules or one for ground coffee? Most people answer that quickly. They want to decide what goes into their machine, and they want to own it.

We almost always talked about open source on the wrong level:

- **Feature:** the source code is available. Few people care.
- **Benefit:** you can inspect, adapt and modify the code. Some people care, but it rarely changes a decision.
- **Value:** freedom, no lock-in. We hardly ever talked about this because we thought it was obvious.

{{< diagramm src="/images/posts/open-source-fehler/folie-2-wert.en.svg" alt="Almost nobody understands the real value of Open Source Software. Open Source: Feature: Source code available; Benefit: Inspect, adapt & modify; Value: Freedom, no lock-in. We never really communicated the value." >}}Slide from the talk: Feature, benefit, value{{< /diagramm >}}

## Open code, closed process

The code of Infinite Scale was on GitHub under free licenses. Discussions, planning and the roadmap, however, lived in private Jira tickets. From the outside, the project was a black box: you could see what went in and what came out, but not how we made our decisions.

{{< diagramm src="/images/posts/open-source-fehler/folie-3-offener-code.en.svg" alt="Open code is not enough. We opened the code, but not the process. Free licensed: the code was published under proper Apache2 and AGPL licenses on GitHub. Closed organization: discussions, planning, roadmap etc. took place in non-public Jira tickets. Blackbox: from outside, the project was a blackbox." >}}Slide from the talk: Open code, closed process{{< /diagramm >}}

Luckily, Atlassian discontinued Jira’s server licenses. We had to move and put everything on GitHub: issues, discussions, planning and decisions. Since then our rule is “open by default”. Every ticket is public unless there is no other way. Customer-related topics go into a private repository, which covers less than 10 percent of the tickets.

{{< diagramm src="/images/posts/open-source-fehler/folie-4-github.en.svg" alt="Open code is not enough. We moved all process related work to GitHub. By default, any ticket we open is public: Roadmap, Issues, Discussions, Decisions (ADR). → Open by default. For customer related tickets, we still have a non-public repo, about 10% of the tickets – works perfectly for us." >}}Slide from the talk: Everything moved to GitHub, open by default{{< /diagramm >}}

Now public:

- the team board with every sprint, including effort estimates, priorities and epics,
- the roadmap with our plans,
- the Architecture Decision Records (ADRs): short notes on important technical decisions and the reasons behind them. They keep us from wondering in a few years why we built something the way we did.

Nothing happens behind the scenes anymore. That also changed how we work with others. The open roadmap brings transparency and ideas from outside: we get pushback and thumbs-up, and people write: that’s exactly what I’m waiting for, please also think of this and that.

## The database as the main source of incidents

The third and maybe most important lesson is to keep things simple. We have more than 14 years of experience with PHP file clouds such as ownCloud and Nextcloud. Asked which component causes the most incidents there, there is a clear winner: the database.

When you upload a file in these systems, it is split into two parts. The file itself, say a photo, goes to storage as a blob. The metadata, such as file name, path, modification date, size and shares, goes into the database. Think of the database as the office with all the paperwork and the storage as the warehouse.

The problem is that office and warehouse always have to match. If a piece of paper gets lost in the office, the file is gone for the user, even though it is still in the warehouse. That’s data loss, the worst case for a file cloud.

{{< diagramm src="/images/posts/open-source-fehler/folie-5-split-brain.en.svg" alt="Most incidents: the database. Split-Brain-Problem: After the upload, metadata and the file blob are stored separately. Metadata → Database, Blob → Storage. Split-Brain-Problem: Database and storage must always be consistent, otherwise there is a risk of data loss! File Metadata: Filename Mountains.jpg, Path /photos/, Shared with Alan, Mary, mtime 179430, size 30424. Sketch: database and storage with a question mark between them." >}}Slide from the talk: The split-brain problem{{< /diagramm >}}

Our solution: OpenCloud no longer keeps metadata permanently in a database. It stores it right on the file, in extended file attributes. We pinned the paperwork to every box in the warehouse. That gives you:

- Reliability: there’s nothing left that can drift apart.
- No database skills needed: nobody has to run a database or know SQL.
- Scaling with storage: if you start with 500 users and grow to 50,000, you add more disks, to put it simply.
- A single source of truth: admins look after one system instead of two that have to stay in sync.

What about speed? Databases are fast, after all. OpenCloud still uses a fast in-memory store, NATS, similar to Redis. It only serves as a cache. Nothing is stored there permanently.

{{< diagramm src="/images/posts/open-source-fehler/folie-6-metadaten-storage.en.svg" alt="Solution: saving metadata on storage. No more database. System gains massive reliability; No database knowledge required; System scales with storage; Single source of truth (you can edit files e.g. via command line and see changes in all clients). Massive reduction of complexity for admins. Sketch: boxes in a warehouse, each with a note of metadata attached." >}}Slide from the talk: Metadata on storage instead of in a database{{< /diagramm >}}

{{< figure src="/images/posts/open-source-fehler/video-2-metadaten-storage.jpg" width="800" alt="Slide “Solution: Saving metadata on storage” with the point System gains massive reliability and a photo of a long warehouse aisle full of boxes; on the right, Tobias Baader at the lectern." caption="The solution: metadata on storage (Screenshot from the recording, NOI Techpark, YouTube)" >}}

## 3 lessons

1. Explain your value: freedom and no lock-in, not just available source code.
2. Develop in the open: open code isn’t enough, the process has to be public too.
3. Keep it simple, for us above all for admins. To me they’re the heroes, because they’re the ones who keep everything running.

## Sources

- [Lessons learned: Guidance on how to make open source development a success](https://www.sfscon.it/talks/lessons-learned-guidance-on-how-to-make-open-source-development-a-success/), SFSCON
- [Recording of the talk](https://www.youtube.com/watch?v=qSZy996yUVc), NOI Techpark, YouTube
- [Slides of the talk (PDF)](https://www.sfscon.it/wp-content/uploads/2025/11/17621952265992025-11-08-SFSCON-Bozen.pdf), SFSCON
- [Open Source Monitor 2025](https://www.bitkom.org/sites/main/files/2025-09/Bitkom-Studienbericht-Open-Source-Monitor-2025.pdf), Bitkom (German)
- [Roadmap](https://github.com/orgs/opencloud-eu/projects/2), OpenCloud, GitHub
- [OpenCloud Team Board](https://github.com/orgs/opencloud-eu/projects/4), OpenCloud, GitHub
- [Architecture Decision Records](https://github.com/opencloud-eu/opencloud/tree/main/docs/adr), OpenCloud, GitHub
