---
date: 2026-12-06T11:00:00+01:00
title: "Open source business models"
kicker: "Open Source"
description: "How do you sell software anyone can download for free, and why does business-critical software always need a company behind it? Peter Levine of Andreessen Horowitz gives a good introduction, which I summarize here. He shows how developers and users turn into paying customers and where open source companies often go wrong."
teaser: "How do you make money with software anyone can get for free? Levine's path from project to company, and why business-critical software needs a company."
themen: [Org, Tech]
image: images/posts/open-source-business.svg
slug: open-source-business
aliases: [/2026/12/open-source-business/]
---

Anyone can download the code of an open source project for free. So how do you sell it? Companies pay for what they need on top: someone who fixes bugs and closes security holes, runs the product if they want, and is accountable for it under contract.

For business-critical software, I think that's essential. A company that depends on a piece of software needs a point of contact with a contract and guaranteed response times. And someone has to earn enough from it to maintain the project for years. A project that runs on volunteers alone can stall at any time.

Peter Levine is a general partner at the venture capital firm Andreessen Horowitz (a16z) and has worked on open source for decades, including at XenSource. In October 2019 he gave a talk on how an open source project turns into a business. Details are in the video, see [Sources](#sources).

## Investment since 2010

Most venture capital for open source companies came in between 2009 and 2019. Open source went through a renaissance in that decade.

{{< diagramm src="/images/posts/open-source-business/investitionen.en.svg" alt="Two charts, 1991 to 2018. Top, deal volume for open source companies: near zero until 2001, $2.75 billion each in 2011 and 2012, a peak of $8.75 billion in 2014, and $4.3 to 7.5 billion from 2015 to 2018. Bottom, number of deals: at most eight a year until 2004, 15 to 20 from 2005, 22 to 34 from 2011, peaking at 34 in 2016." >}}Venture capital for open source companies, 1991 to 2018.{{< /diagramm >}}

Until the early 2000s, almost no money came in. From 2005 there were 15 to 20 deals a year, and from 2011 more than 20. Between 2010 and 2014, volume grew sevenfold to almost $9 billion. After that it stayed between $4 and 7.5 billion.

## Billion-dollar exits

The money brought bigger IPOs and acquisitions with it. In 2008, Sun Microsystems bought MySQL for $1 billion. Levine was there at the time and assumed no open source company would ever be valued higher. By 2019, Cloudera, MongoDB, MuleSoft, Elastic, and GitHub had each gone for several billion.

{{< diagramm src="/images/posts/open-source-business/exits.en.svg" schmal="/images/posts/open-source-business/exits-schmal.en.svg" alt="Timeline of open source IPOs and acquisitions from 1999 to 2019, values in billions of dollars. 1999 Red Hat 3.6. 2004 SUSE 0.2. 2005 Android 0.05. 2006 JBoss 0.4. 2007 Zimbra 0.3, Xen 0.5. 2008 MySQL 1. 2010 Zimbra 0.1. 2011 Magento 0.1, Cloud.com 0.2. 2012 Zmanda 0.01, Gluster 0.13, and one more small acquisition. 2014 eNovance 0.005, Inktank 0.01, Hortonworks 0.13. 2015 Magento 0.02, Zimbra 0.03, Onyara 0.03, Pentaho 0.6. 2016 Hexatier 0.04, Talend 0.5. 2017 Black Duck 0.5, MongoDB 1.2, MuleSoft 2.1. 2018 CoreOS 0.2, Elastic 5.9, Heptio 0.4, Magento 1.7, MuleSoft 6.5. 2019 dataArtisans 0.1, smile.io 0.1, NGINX 0.6, SUSE 2.5, Hortonworks 5.2, Red Hat 34." >}}IPOs and acquisitions, 1999 to 2019, in billions of dollars.{{< /diagramm >}}

Red Hat shows the jump most clearly. It went public in 1999 at $3.6 billion, and IBM bought it in 2019 for $34 billion.

## From infrastructure to every industry

Open source started out mostly as enterprise infrastructure, meaning databases and operating systems. Today it shows up in almost every industry, including FinTech, e-commerce, EdTech, and cybersecurity.

{{< diagramm src="/images/posts/open-source-business/branchen.en.svg" schmal="/images/posts/open-source-business/branchen-schmal.en.svg" alt="Ranking of the sectors where open source companies raised venture capital, from largest to smallest: big data, mobile, AI and machine learning, cybersecurity, FinTech, Internet of Things, e-commerce, industrials, marketing tech, crypto and blockchain, EdTech, autonomous cars, virtual reality, space, robotics and drones, gaming. Big data accounts for about a third, mobile for about a fifth, all others much less." >}}Sectors of open source investment.{{< /diagramm >}}

Big data and mobile account for just over half of the investment. AI, cybersecurity, and FinTech come next. Space, robotics, and gaming are at about one percent each.

## Cycle of technology and business

Open source moved from the fringe to the center because technology and business innovation keep pushing each other forward.

{{< diagramm src="/images/posts/open-source-business/kreislauf.en.svg" schmal="/images/posts/open-source-business/kreislauf-schmal.en.svg" alt="Cycle: technology innovation (faster innovation, wider adoption, better reliability) and business innovation (paid support, open core, SaaS) drive each other." >}}Technology and business innovation drive each other.{{< /diagramm >}}

On the technical side, open source is the best way to build software. Feedback comes faster, software spreads more easily, and it gets more reliable.

That alone wouldn't have been enough. Paid support, open core, and above all SaaS made the renaissance possible. Companies that make money with open source build bigger communities. Those communities move the technology forward, which makes open source more attractive to companies again.

## Community, users, revenue: three pillars

An open source business rests on three pillars. Each one targets a different group, has its own measure, and they come one after another.

{{< diagramm src="/images/posts/open-source-business/saeulen.en.svg" schmal="/images/posts/open-source-business/saeulen-schmal.en.svg" alt="Three pillars: project-community fit for developers, measured by GitHub stars; product-market fit for users, measured by downloads; value-market fit for buyers, measured by revenue." >}}Three pillars, each with a persona and a measure.{{< /diagramm >}}

## Project-community fit

The first pillar is about reaching a critical mass of contributors. You measure it by GitHub stars, number of contributors, and pull requests.

{{< diagramm src="/images/posts/open-source-business/contributors.en.svg" alt="Line chart, 2010 to 2019: contributors to five open source projects. The strongest curve rises from 50 in 2010 to about 2,320 in September 2019; the others end at 1,020, 640, 540, and 450. Markers: Databricks 2011, Imply 2013, Superset 2016, Confluent 2017, MongoDB 2018." >}}Contributors to five projects over ten years. Markers: Databricks, Imply, Superset, Confluent, and MongoDB.{{< /diagramm >}}

A project can start inside a large company, at a university, or as one person's idea. What it needs is a project leader who drives it. That person usually ends up as CEO. a16z prefers to fund project leaders for that reason: they own the project, set the roadmap, and know the code inside out.

{{< diagramm src="/images/posts/open-source-business/project-community-fit.en.svg" alt="Two roles joined by a two-way arrow. Left, the project leader: owns the roadmap and innovation for the open source project. Right, the collaborators: work on the codebase. Above them the focus: delight your developers." >}}Focus of the first pillar: delight your developers.{{< /diagramm >}}

## Product-market fit

The second pillar is organic adoption, measured by downloads. Ideally, these early users become the first leads for the paid offering later. Until then they act almost like part of the company and recommend the project to others in the community.

{{< diagramm src="/images/posts/open-source-business/product-market-fit.en.svg" alt="Three roles: at the top, users who download the project to solve a problem. Below them, joined by two-way arrows, the project leader, who owns the open source roadmap, and the collaborators, who work on the codebase. Above them the goal: organic adoption." >}}Goal of the second pillar: organic adoption.{{< /diagramm >}}

One example is apollo-client, a GraphQL library. From January 2017 to October 2018, its monthly downloads grew from 160,000 to about 1.75 million.

{{< diagramm src="/images/posts/open-source-business/apollo.en.svg" alt="Line chart of monthly apollo-client downloads: January 2017 160,000, July 2017 315,000, December 2017 515,000, April 2018 905,000, July 2018 1.5 million, October 2018 1.75 million." >}}Monthly apollo-client downloads, January 2017 to October 2018.{{< /diagramm >}}

This is the phase to work out what the commercial product will be. What would someone pay for?

## Value-market fit

For a company, the third pillar matters most. Product-market fit usually concerns individuals, while value-market fit concerns buyers in departments and enterprises. It's measured by revenue.

{{< diagramm src="/images/posts/open-source-business/value-market-fit.en.svg" schmal="/images/posts/open-source-business/value-market-fit-schmal.en.svg" alt="Five features enterprises pay for: performance, auditing, services, RAS (reliability, availability, security), tooling and add-ons." >}}Goal of the third pillar: revenue from value to the enterprise.{{< /diagramm >}}

Open source can also be too good. If the free version covers everything, nobody buys the paid one.

## Support, open core, SaaS

There are three business models for value-market fit, and each has a catch.

{{< diagramm src="/images/posts/open-source-business/modelle.en.svg" schmal="/images/posts/open-source-business/modelle-schmal.en.svg" alt="Three business models. Support, example Red Hat: hard to scale, and Red Hat may become a competitor. Open core, examples Confluent and Elastic: good fit for on-prem, but tension over what stays open. SaaS, examples Automattic and Databricks: users don’t care about the code, but big clouds may copy it." >}}Three business models with examples, pros, and cons.{{< /diagramm >}}

**Support and services.** The software is free and the money comes from support, as with Red Hat. This model is hard to scale. And if you pick it, you'll soon be competing with Red Hat, which has built a large organization for exactly this.

**Open core.** Parts under a different license sit around an open core. This suits software that runs on-prem. The question of what stays open and what becomes proprietary keeps coming back and can alienate the community.

**SaaS.** The product runs as a hosted service. Cloud computing is what unlocked the full value of open source, because users of a service don't care whether open or proprietary code runs behind it. The big cloud providers could offer the same service, though.

## Cloud and licensing

As a company grows, two topics come up: the big clouds and the license. Two headlines from that time:

- **[Why some open-source companies are considering a more closed approach](https://www.geekwire.com/2018/open-source-companies-considering-closed-approach/)**, GeekWire, November 19, 2018
- **[AWS launches MongoDB competitor amid criticism over Amazon’s in-house products](https://www.fastcompany.com/90290754/aws-launches-mongodb-competitor-amid-criticism-over-amazons-in-house-products)**, Fast Company, January 10, 2019

Licensing gets argued about a lot, and many young companies put too much energy into it too early. It works better to figure out your competitive advantage first and then pick a license that fits your go-to-market strategy.

The fear of the clouds is overblown, too. At a16z, the question came up whether a cloud provider had ever fully displaced an open source company. Nobody could name one. Many open source companies now work closely with the clouds, which lowers the risk further.

## Three advantages over cloud providers

Against AWS and the like, open source companies have three arguments.

{{< diagramm src="/images/posts/open-source-business/vorsprung.en.svg" schmal="/images/posts/open-source-business/vorsprung-schmal.en.svg" alt="Three advantages over cloud providers: customers don’t want vendor lock-in, customers want to buy from the people who wrote the code, and big companies lack your expertise in the project." >}}Lock-in, code, expertise: what works in favor of open source companies.{{< /diagramm >}}

Big companies know a lot, but rarely much about one specific project. If you own the roadmap and wrote the code in-house, you know it better than anyone else.

At XenSource, everyone who had built the project worked at the company. Another company built a very similar product on the same code. Customers often asked what the difference was. XenSource always gave the same answer: we wrote the code, so we can support you better, lead the roadmap, and ship features. Customers didn't need to hear more.

The same goes for cloud providers today. A company that knows the code, can add features quickly, and has the people around the founders on staff is hard to replace.

## Permissive or copyleft

Most projects use permissive licenses like MIT and Apache. They keep the barrier to contributing low.

{{< diagramm src="/images/posts/open-source-business/lizenzen.en.svg" alt="Bar chart of the top 10 licenses in 2018. Permissive, 55.2 percent in total: MIT 26, Apache 2.0 22, BSD 7.2. Copyleft, 33 percent in total: GPL 3.0 16, GPL 2.0 10, LGPL 2.1 6, Eclipse 1. Others, 12 percent in total: Microsoft Public 3, Zlib 1, other 8." >}}The top 10 open source licenses in 2018.{{< /diagramm >}}

Permissive licenses add up to just over half, copyleft to a third. Young founders shouldn't spend long on the choice. It's enough to know the options, focus on product and community, and ask a lawyer. The market comes first: who buys, how the software gets delivered, which markets you're going after. Then you fit the license to that.

## Four-stage sales funnel

Open source is the top of a sales funnel that developers fill. The funnel itself matters less than the teams a company builds for it and how they take people from first contact to purchase. The money only comes once a strong commercial product is waiting at the bottom.

{{< diagramm src="/images/posts/open-source-business/trichter.en.svg" schmal="/images/posts/open-source-business/trichter-schmal.en.svg" alt="Funnel in four stages from top to bottom. Stage 1, awareness and interest: developer community management. Stage 2, consideration: product management. Stage 3, evaluation and intent: lead generation and business development. Stage 4, purchase and expansion: self-serve and sales-serve." >}}Four stages, each with its own team.{{< /diagramm >}}

### 1. Community management

The first stage is awareness and interest, which means developers and community.

{{< diagramm src="/images/posts/open-source-business/stufe-1.en.svg" schmal="/images/posts/open-source-business/stufe-1-schmal.en.svg" alt="Stage 1, awareness and interest: developer evangelism, technical experts spread the word. Branding: project name for the company or a separate one, separate like Databricks and Spark, same like Xen and XenSource. Measure: registrations and downloads." >}}Stage 1: awareness and interest.{{< /diagramm >}}

**Developer evangelism** fills the funnel. The community should see the project as its own, and technical experts should recommend it. Community management explains the roadmap and tells the community what to expect.

**Branding.** Early on, the question comes up whether the company should share the project's name. Both approaches have worked. Separate names cause less confusion, protect the brand, and leave more room on licensing, as with Databricks and Spark. A shared name rides the project's momentum but can annoy the community, as with Xen and XenSource.

**Measuring** belongs in every stage, so you can see how people move along. At the start you count registrations and downloads. XenSource first counted only downloads and then found that about half never finished. Of the finished ones, only about half were used. From then on, XenSource combined downloads with a registration.

### 2. Product management

The second stage is consideration. Developers should like the product, use it, and see value in it. That's the job of product management, a key role in any software company. In open source companies, it connects engineering with sales and the community with the roadmaps.

{{< diagramm src="/images/posts/open-source-business/stufe-2.en.svg" schmal="/images/posts/open-source-business/stufe-2-schmal.en.svg" alt="Stage 2, consideration: two roadmaps on one slide with a clear rule for free versus paid; say openly how much goes into open source; analytics and telemetry with usage data that predicts later sales." >}}Stage 2: consideration.{{< /diagramm >}}

**Two roadmaps.** The usual setup is an open roadmap for core features and a closed one for paid features. Put both on a single slide. Then you can see what moves from an open source release into the commercial product and how the two fit together. You also need a clear rule for what's free and what costs money. CEOs who come from leading the project often spend most of their time on this. They still shouldn't hand it off.

**Communication.** The company should say openly how much it spends on R&D and how much of that goes into open source.

**Analytics and telemetry.** The product has to be easy to find, easy to install, and well documented. Above all, it needs built-in analytics on how people use and upgrade it. That shows where product-market fit turns into value-market fit. You're looking for usage metrics that predict later sales, and those are hard to find. Over time you want to know the conversion rate for each stage. If a given number of developers go in at the top, how much revenue comes out at the bottom? With SKUs, experimenting helps: bundle features, split them again, until the line between free and paid is right. You're never done with it.

### 3. Leads and sales development

In the third stage, evaluation and intent, outbound marketing and sales development take over.

{{< diagramm src="/images/posts/open-source-business/stufe-3.en.svg" schmal="/images/posts/open-source-business/stufe-3-schmal.en.svg" alt="Stage 3, evaluation and intent: outbound marketing for specific segments, SDRs who ask how users put the product to work, and lead filtering by organization. Measured by sales-qualified leads." >}}Stage 3: evaluation and intent.{{< /diagramm >}}

**Outbound marketing.** Campaigns aim at specific groups, development managers for example. What you already know from developer evangelism and inbound requests shows which groups are worth it. General campaigns bring in less.

**SDRs.** Sales development reps work more like customer success. They ask what developers need and how users put the product to work, beyond what the product data shows. They shouldn't come across as salespeople.

**Filtering leads.** Leads then get sorted by the organization a developer works for. Is there a large enterprise behind it, or a hobby project? The measure is sales-qualified leads, which then go to sales.

### 4. Self-serve and sales-serve

The last stage is purchase and expansion. Two paths work together here to grow revenue per customer.

{{< diagramm src="/images/posts/open-source-business/stufe-4.en.svg" schmal="/images/posts/open-source-business/stufe-4-schmal.en.svg" alt="Stage 4, purchase and expansion: self-serve bottom-up in one department, sales-serve top-down across the enterprise. Goal: new logos plus expansion and upsell." >}}Stage 4: purchase and expansion.{{< /diagramm >}}

With self-serve, users adopt the product on their own, in one department or part of the enterprise. With sales-serve, the sales team expands the account from the top across the whole enterprise. What counts in this stage is new customers and growing existing accounts.

## Three failure modes

When growth at the top of the funnel and enterprise sales at the bottom don't fit together, things usually go wrong in one of three ways.

{{< diagramm src="/images/posts/open-source-business/fehlerbilder.en.svg" schmal="/images/posts/open-source-business/fehlerbilder-schmal.en.svg" alt="Three failure modes, each with a curve for open source growth and one for sales. 1. Users don’t become buyers: growth rises, sales drops at the end. 2. Project falls behind sales: sales climbs steeply, growth stays flat. 3. Sales kills developer street cred: both peak, then fall." >}}Open source growth and sales drift apart.{{< /diagramm >}}

**Users don't become buyers.** Product-market fit is there, but value-market fit is missing. Lots of people use the project, nobody buys.

**The project falls behind sales.** The open and proprietary parts are out of balance. At some point the company is seen as a proprietary vendor.

**Sales kills developer street cred.** Too many features end up in the paid product, until little is left of the open source roots.

## Self-serve, inside sales, field sales

When all four stages work together, revenue per customer looks like it did at GitHub. The x-axis is time, the y-axis revenue per customer.

{{< diagramm src="/images/posts/open-source-business/erfolg.en.svg" alt="Revenue per customer at GitHub over time, schematic: self-serve for individuals is the lowest curve, inside sales for departments branches off later, and field sales for enterprises branches off last and climbs steepest. Below, the question: how do your open source and paid offerings create value for users?" >}}Three sales channels that come in one after another.{{< /diagramm >}}

Orange is self-serve, selling to individual users, usually without any contact with sales. As the product becomes more valuable to departments and whole enterprises, two more curves join. Inside sales sells to departments and field sales to enterprises, both top-down. If the company has the right offer for each case, revenue grows from the bottom and the top at once.

The picture is simplified. Some companies have no field sales at all, only inside sales and self-serve. Every company has to adapt the model to its markets and keep asking what value open source and the paid offering bring to users.

## Open source 3.0

Between 2016 and 2019, many companies with proprietary technology also turned to open source. Airbnb has released more than 30 projects, Google more than 2,000.

Software is eating the world, and open source is eating software. Open source includes Red Hat, Elastic, Databricks, and Cloudera, and also parts of Facebook, Airbnb, and Google. Counted that way, the renaissance is just getting started, and the market is much bigger than anyone assumed.

{{< diagramm src="/images/posts/open-source-business/open-source-3.en.svg" schmal="/images/posts/open-source-business/open-source-3-schmal.en.svg" alt="Cycle with new examples. Technology: artificial intelligence, open data, blockchain. Business: ad-supported, data-driven revenue, crypto tokens. Below: open source becomes part of every company." >}}The cycle continues, with new examples on both sides.{{< /diagramm >}}

Technology examples for the coming years are artificial intelligence, open data, and blockchain. On the business side, crypto tokens and data-driven revenue join ad-supported models. In five or ten years both sides will have new ideas, and open source will be part of every company.

## Sources

- [How to Build an Open Source Business](https://www.youtube.com/watch?v=c9SJAPxU5bs), a16z, YouTube
- [Why some open-source companies are considering a more closed approach](https://www.geekwire.com/2018/open-source-companies-considering-closed-approach/), GeekWire
- Steven Melendez: [AWS launches MongoDB competitor amid criticism over Amazon’s in-house products](https://www.fastcompany.com/90290754/aws-launches-mongodb-competitor-amid-criticism-over-amazons-in-house-products), Fast Company
- Data in the charts: PitchBook (investment, exits, sectors), WhiteSource Research (licenses), Apollo GraphQL (apollo-client downloads)
