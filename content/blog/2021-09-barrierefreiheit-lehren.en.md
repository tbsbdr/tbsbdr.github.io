---
date: 2021-09-27
title: "5 Accessibility Lessons From ownCloud Web"
kicker: "Talk · ownCloud Conference 2021"
description: "Many people see accessibility as an expensive effort for a few people. While rebuilding ownCloud Web, we learned that most barriers come from the situation you're in: a child on your arm, sun on your screen, 40 open tabs. Unique page titles, visible form hints, confirmation before deleting, full keyboard support and good contrast help everyone. Our talk at ownCloud Conference 2021, written up."
teaser: "Unique page titles, visible form hints, confirm before delete, keyboard and contrast: 5 lessons from ownCloud Web that help everyone."
themen: [Talk, a11y, UX]
image: images/posts/barrierefreiheit-lehren.svg
slug: accessibility-lessons
---

> **Talk:** “4 Lessons learned from implementing accessibility”, ownCloud Conference 2021, online, September 27, 2021, 40 minutes, in English, with Benedikt Kulmann. [Video on YouTube](https://www.youtube.com/watch?v=fv2fN2GBpm4)
{.vortrag}

Back then at ownCloud, we were building a new web interface, ownCloud Web, to replace the classic UI. It should work for everyone, including people who see poorly or not at all or can't use a mouse. At ownCloud Conference 2021 I presented what we learned together with Benedikt Kulmann. We were both on the web team. I explained why we took on accessibility, and Benedikt showed what we actually changed.

## Ramps and regulation

Everyone knows accessibility from everyday life, like the ramp that lets you roll onto a tram in a wheelchair. On the web, barriers are less visible. Text that's too small is a barrier for anyone with poor eyesight.

Why we took this on is quickly told: we had to. EU Directive 2016/2102 requires the digital services of public sector bodies to be accessible. With the European Accessibility Act, this extends to parts of the private sector from 2025, such as banks and their ATMs or passenger transport. Many of our customers were in the public sector.

## A lot of effort for a few?

When we started implementing it, we met two camps, the same ones you find in any chat room on the topic. One said: great, let's make the world a little better. The other said: so much effort for so few people. That's a problem, because accessibility is a long-term project. If you're not convinced, you won't see it through.

The objections I heard most: it doesn't pay off because it's a lot of effort for a few people. It makes the design ugly. And nobody is motivated because it's only required by law.

Other obligations met less resistance. Around 2010 came mobile websites, and suddenly you needed a second front end. From about 2018, HTTPS became the standard, pushed by the GDPR, Google and the browsers. Both meant extra work, as does every software update, yet hardly anyone pushed back inside. My guess: when people hear disability, most think of the wheelchair pictogram, a personal health condition. And so they conclude: this isn't about me.

## Disability as a situation

I disagree. In terms of accessibility, disability depends on the situation you're in when you use digital media. New parents are often extremely tired and use the laptop with one hand because the baby is on the other arm. That matches accessibility requirements exactly. Other examples are a car ride, or sun on the screen that makes low contrast unreadable.

My suggestion for a quick start:

1. Get the wheelchair pictogram out of your head.
2. Digital barriers often come from the situation you're in.
3. On your to-do list, start with the barriers that affect you personally. That gives you a personal connection.
4. Tackle the harder items later, once you know the topic better.

## BITV 2.0 certification

Benedikt then told how we went about it. In early 2021 we set the goal of meeting the Web Content Accessibility Guidelines (WCAG 2.1) and the German BITV 2.0 and getting certified. An accessibility expert reviewed ownCloud Web and left us a long list of GitHub issues. Then came two hands-on sessions with a testing agency, each producing a new to-do list. The actual test is done by the agency in one go on a demo system, with no way to step in.

The report listed 89 percent of the criteria as met. Certification requires 100 percent. At the time of the talk, the second attempt was still pending because other priorities got in the way. Benedikt's advice: don't try everything at once, start with the easy items and get to know the topic along the way. He showed four of them, each comparing the state at the start of the year with the state at the time of the talk.

## Unique page titles

In a tech preview from January 2021, every ownCloud Web tab had the same title. If you opened the “Marketing” folder, the trash bin and your shared-with-me files in three tabs, you couldn't tell them apart. That doesn't just hit screen reader users, it hits anyone with lots of tabs open, and some people have 40.

The fix was a fixed pattern: active item, page, brand, for example “Marketing - All files - ownCloud”. The brand comes from theming. Technically it was easy because every app in the extension system already has to provide a title for its H1. A watcher on the route sets the document title on every change, by Benedikt's estimate 30 to 40 lines of code.

## Hints below the form field

In the sharing dialog, the instructions sat in the input as a placeholder. As soon as you type, they're gone. Get distracted by your kid in the next room for a moment, and you no longer know what goes into the field. That affects people with short-term memory impairments, but really everyone else too. A worse variant is common across the web: the placeholder replaces the label. Then you have to clear a prefilled value just to see what the field is for.

Now a label sits above the field and a description that is always visible sits below it. Benedikt's most surprising lesson: HTML used correctly solves a lot on its own. Tie the `label` to the field's ID with `for`, connect the description with `aria-describedby`. You don't need an extra `aria-label`, it would only override what's already there.

## Confirm before deleting

Clicking the delete icon of a public link removed it instantly. On a bumpy bus that happens by accident, and people with motor impairments, for example Parkinson's disease, click unintentionally more often. The link is then gone for good, and you have to share again and send the new link to everyone.

Now a dialog asks first and also says that the same link can't be restored. The dialog gets a focus trap so the Tab key doesn't lead out of it. After “Cancel” the focus returns to the button that opened it, after deleting it moves to the next link in the list.

## Everything by keyboard

Benedikt's favorite: use the whole application with nothing but the keyboard. When we tried, it didn't work. Good keyboard support matters for power users who want to be productive and for people who can't use a mouse, such as blind people with a screen reader.

The rules are manageable. Tab reaches every interactive element, no exceptions. Focus is always clearly visible; for us that's a blue outline the design system provides for every component. If you write an extension for ownCloud Web, you don't have to think about it. Escape cancels, Enter and Space trigger, arrow keys in lists are a bonus.

HTML helps here too. On a `span` styled like a button, often only the click handler works, and it only becomes focusable with a `tabindex`. A real `button` brings keyboard support and focus out of the box.

## Contrast of 4.5 to 1

The talk's title promised 4 lessons. We had fibbed there, and Benedikt added a fifth. It came last because it's harder to implement than the others.

The contrast ratio compares the luminance of foreground and background, from 1:1 for identical colors to 21:1 for black on white. Benedikt showed a green on blue that looks distinguishable but only reaches 1.12:1 and is barely readable. WCAG requires at least 4.5:1 for text and 3:1 for controls against their background. The primary color of our design system came in at 4.68:1 against white.

Poor contrast affects people who have trouble seeing certain colors, but also anyone with a laptop on their lap in the sun. Even in a calm office, good contrast is easier on the eyes.

Getting there was tedious, and trying colors by hand led nowhere. So we built a tool into the design system that checks contrast against the guidelines and suggests compliant colors when a pair fails. If you build an extension for ownCloud Web with the design system's components, you get that work for free.

I also gave this talk in a shorter version on my own at CS3 2022, focusing on keyboard and screen reader: [No Mouse, No Sight: Accessibility Lessons From ownCloud Web](/en/accessibility-screen-reader/).

## Sources

- [4 Lessons learned from implementing accessibility](https://www.youtube.com/watch?v=fv2fN2GBpm4), ownCloud, YouTube
- [Directive (EU) 2016/2102 on the accessibility of the websites and mobile applications of public sector bodies](https://eur-lex.europa.eu/eli/dir/2016/2102/oj), EUR-Lex
- [European Accessibility Act, Directive (EU) 2019/882](https://eur-lex.europa.eu/eli/dir/2019/882/oj), EUR-Lex
- [Web Content Accessibility Guidelines (WCAG) 2.1](https://www.w3.org/TR/WCAG21/), W3C
