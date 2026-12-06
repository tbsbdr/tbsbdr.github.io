---
date: 2026-12-05T12:00:00+01:00
title: "Stop writing emails like essays. Here’s how to be understood"
kicker: "Writing"
description: "Many emails tell their story in order and save the actual request for the last paragraph. But people read email on the fly: the average worker gets 117 a day, and most get less than a minute. Three rules help: a subject line that says what to do, the answer or request in the first sentence, and keeping it short. If you want to restructure an email you've already written, you'll find my Claude skill “minto-umbau” below."
teaser: "117 emails a day, less than 1 minute each. 3 rules so your request still gets through, plus a Claude skill to rework a draft."
themen: [Org]
image: images/posts/bessere-emails.svg
slug: better-emails
aliases: [/2026/12/better-emails/]
---

> **Skip to the skill:** [minto-umbau on GitHub](https://github.com/tbsbdr/tbsbdr-helper-skills/tree/main/minto-umbau). It restructures your emails using the pyramid principle. How it works is [further down](#a-skill-for-restructuring).

Dear colleagues, this post is for you. Every day I get emails where I have to read all the way to the last paragraph to find out what I'm supposed to do. Often it says something like: "Could you let me know by Friday?" Before that come three paragraphs of backstory.

I'm not blaming anyone. In school we learned to write with an introduction, a body, and a conclusion, and that's exactly what a lot of emails look like. It works for an essay. Nobody reads an email from top to bottom.

## How email gets read

For its Work Trend Index, Microsoft analyzed Microsoft 365 usage data: the average worker receives 117 emails a day, and most of them are skimmed in under 60 seconds. On top of that come 153 Teams messages. The data comes from Microsoft 365 accounts outside the EU, but the scale will feel familiar to many.

Back in 2008, Jakob Nielsen calculated that on an average web page, visitors have time to read at most 28 percent of the words, and about 20 percent is more realistic. I don't know of a comparable measurement for email, but the principle is the same. People who skim read the subject, the opening, and maybe the list in the middle. Whatever is in the last paragraph often doesn't get through.

## Bottom line first

Barbara Minto described this as the pyramid principle: the answer on top, the reasons below it, the evidence below that. The US Army calls the same idea "Bottom Line Up Front," or BLUF. The term comes from its regulation on correspondence, AR 25-50.

For an email, that means:

1. The first sentence holds the answer or the request.
2. Then the reasons, most important first.
3. At the end, the next step: who does what by when.

You only need backstory if the reader needs it to decide. Then one sentence is usually enough. If you're answering a question, start with the answer.

## Subject lines that ask for action

The subject line is the one line everybody reads. "Project Atlas" or "Quick question" doesn't say what needs to happen. A better subject names the action and the deadline, such as "Approval by Fri: $3,000 for Atlas migration."

Kabir Sehgal, a former US Navy officer, recommends in Harvard Business Review starting the subject with a keyword such as ACTION, SIGN, or INFO. Anyone who sees INFO knows right away that nothing needs to be done.

## Keep it short

Todd Rogers and Jessica Lasky-Fink of the Harvard Kennedy School sent a survey to 7,002 school board members in the US, in two versions: 127 words and 49 words. The short email got a 4.8 percent response rate, the long one 2.7 percent. Shorter meant almost twice as many responses. Their book "Writing for Busy Readers" covers this in more detail.

Two rules of thumb:

- One request per email. Two requests in one email often means only one gets done.
- Anything the reader doesn't need to respond gets cut or goes into an attachment.

## Before and after

A made-up email, the kind that gets sent every day in some form:

> **Subject:** Project Atlas
>
> Hi all, as you know, we started migrating the file storage in October. At first everything went to plan, but in November it turned out that the existing data, at about 4 TB, is twice as large as estimated. We looked at two options: a second migration wave in January, which would push the project end back by a month, or extra capacity from our service provider for $3,000. I'd suggest the second option. Could you let me know by Friday if that's okay?
{.mail}

The same email, restructured:

> **Subject:** Approval by Fri: $3,000 for Atlas migration
>
> Hi all, please approve booking extra capacity from our service provider for $3,000 by Friday. That keeps the migration on schedule.
>
> The reason: at about 4 TB, the existing data is twice as large as estimated. The alternative, a second wave in January, pushes the project end back by a month.
{.mail}

The content is the same. Only the order and the subject line changed. The request is now at the top, and the backstory has shrunk to one sentence.

## Checklist before you hit send

- Does the subject say what to do and by when?
- Is the request or answer in the first sentence?
- Does the email stick to one request?
- Would the recipient get it from the first two lines alone?
- Does it end with who does what by when?

## A skill for restructuring

For my own emails, memos, and slides, I use a Claude skill that restructures finished text according to the pyramid principle. It rearranges rather than rewrites: facts and tone stay, and it changes the order, subject line, headings, and transitions. It doesn't make anything up. If evidence is missing, it marks the spot with `[LÜCKE: …]` ("gap"). It returns the restructured text, the pyramid as an outline, and a short list of what it moved or cut.

The skill is on GitHub: [minto-umbau](https://github.com/tbsbdr/tbsbdr-helper-skills/tree/main/minto-umbau). For Claude, upload the folder as a ZIP under Skills in the settings; for Claude Code, put it in `~/.claude/skills/minto-umbau/`.

The skill is written in German, but English text stays English when it's restructured. Even without Claude it works as a checklist; the email rules are in the section "Formatregeln" (formatting rules).

One limit: emails with confidential content belong only in tools your company has approved for that. When in doubt, restructure the email yourself using the checklist above.

## Sources

- [Breaking down the infinite workday](https://www.microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday), Microsoft WorkLab
- [How Little Do Users Read?](https://www.nngroup.com/articles/how-little-do-users-read/), Nielsen Norman Group
- [BLUF (communication)](https://en.wikipedia.org/wiki/BLUF_(communication)), Wikipedia
- [How to Write Email with Military Precision](https://hbr.org/2016/11/how-to-write-email-with-military-precision), Harvard Business Review
- [When Writing for Busy Readers, Less Is More](https://behavioralscientist.org/when-writing-for-busy-readers-less-is-more/), Behavioral Scientist
- Barbara Minto: The Pyramid Principle. Logic in Writing and Thinking, Pearson
