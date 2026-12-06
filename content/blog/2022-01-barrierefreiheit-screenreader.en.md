---
date: 2022-01-27
title: "No Mouse, No Sight: Accessibility Lessons From ownCloud Web"
kicker: "Talk · CS3 2022"
description: "How does someone without a mouse use a file cloud, and what does someone who can't see hear? Using ownCloud Web, I show why a visible focus, a “Skip to main” link, landmarks, headings and real HTML elements make the difference. Accessibility isn't about a few people, because digital barriers often come from the situation you're in. My talk at CS3 2022, written up."
teaser: "Visible focus, “Skip to main”, landmarks and real HTML lists: how people without a mouse or without sight use ownCloud Web."
themen: [Talk, a11y, UX]
image: images/posts/barrierefreiheit-screenreader/barrierefreiheit-screenreader-titel.jpg
slug: accessibility-screen-reader
---

> **Talk:** “ownCloud Web UI: Lessons learned from implementing accessibility”, CS3 2022, online, January 27, 2022, 16 minutes, in English. [Video at CERN](https://videos.cern.ch/record/3008848) · [Slides (PDF)](https://indico.cern.ch/event/1075584/contributions/4659068/attachments/2379455/4065364/web%20ui%20accessibility.pdf)
{.vortrag}

Back then at ownCloud, we were building a new web interface, ownCloud Web, to replace the classic UI. Our goal: it should work for everyone, including people who see poorly or not at all or can't tell colors apart. Two examples show what that means in practice: someone without a mouse and someone who can't see.

## Through the file list without a mouse

The first example is a user with a motor impairment. He can't use a mouse and controls everything with Tab, the arrow keys, Enter and Space. He wants to share a document.

When ownCloud Web opens, focus sits at the top left. He presses Tab and moves through the elements of the top bar until he reaches the “Documents” folder. Enter opens it. Then focus jumps back to the top left, where a “Skip to main” link appears. It's only visible when you use the keyboard, and it jumps straight to the file list. That way he doesn't have to tab through the top bar and the sidebar again. In the list he picks the document, adds Marie Curie as a recipient, makes her an editor and shares.

{{< figure src="/images/posts/barrierefreiheit-screenreader/video-1-skip-to-main.jpg" width="800" alt="Slide with Stephen Hawking and the label “No mouse”, next to it ownCloud Web in dark mode. At the top left the “Skip to main” link is shown, below it the “tab” key." caption="Pressing Tab reveals “Skip to main” at the top left (screenshot from the recording, CERN)" >}}

Four takeaways:

- Keyboard navigation is linear. Unlike with a mouse, you can't jump anywhere at will.
- The expected order runs left to right and top to bottom, at least in Western cultures, like in a book.
- Focus must always be clearly visible. Without it you get completely lost.
- Good keyboard support improves usability for everyone. A form where Tab doesn't take you to the next field, or a dialog you can't close with Escape, drives any power user crazy.

{{< diagramm src="/images/posts/barrierefreiheit-screenreader/folie-1-tastatur.en.svg" alt="Slide “Takeaways: keyboard navigation”. Linear: control via keyboard only is linear. Sequence: left to right, top to bottom, in western culture. Focus: keyboard users need a clearly visible focus. UX gain: keyboard navigation also improves the general UX a lot." >}}Slide from the talk: what matters for keyboard navigation.{{< /diagramm >}}

## Reading glasses and sunshine

I distinguish three kinds of visual impairment: situational, temporary and permanent. The first two affect me personally. I need reading glasses, and sometimes the sun shines right on my display. High contrast and text you can zoom in the browser help me a lot then. But accessible means that people who see almost nothing, or nothing at all, can use the interface too.

## What the screen reader says

The second example is a blind user. He uses only the keyboard and a screen reader that reads the interface aloud. He starts at the top left again and hears: “Application Switcher, collapsed, button, Main navigation, navigation”. In real life the screen reader talks so fast that you barely understand anything if you're not used to it. I recommend trying it yourself.

Breaking down the announcement:

- “Application Switcher” isn't written anywhere in the visible interface. The name comes from an `aria-label`, an extra text that makes the function of an icon without a label machine-readable.
- “collapsed” is the state: the menu is closed.
- “button” is the role. That's useful, because a button changes something on the current page, while a link takes you to a new one. Using buttons and links properly is already a step toward accessibility.
- “Main navigation” is the name of the navigation.
- “navigation” comes from the HTML `nav` element, a so-called landmark.

{{< diagramm src="/images/posts/barrierefreiheit-screenreader/folie-2-ansage-menue.en.svg" alt="Slide “Example: blind user”. At the app switcher the screen reader says: “Application Switcher, collapsed, button, Main navigation, navigation”. The parts explained: Application Switcher comes from an aria-label, an extra text describing the icon. collapsed is the current status. button is the role of the button element. Main navigation is the name of the navigation, also an aria-label. navigation comes from the nav element, which is recognized as a landmark." >}}Slide from the talk: what the screen reader says at the app switcher and where each part comes from.{{< /diagramm >}}

## Landmarks and headings

Landmarks like `header`, `nav`, `main`, `aside` and `footer` divide the interface into its main areas. Screen reader users can jump straight to a landmark instead of tabbing through everything from the start. In VoiceOver on the Mac, Ctrl + Option + U opens the rotor, which includes a list of all landmarks on the page.

{{< diagramm src="/images/posts/barrierefreiheit-screenreader/folie-3-landmarks.en.svg" alt="Slide “Structure: landmarks”. Layout of the ownCloud Web interface: header at the top with a nav inside, below it nav on the left, main in the middle, aside on the right, footer at the bottom." >}}Slide from the talk: the landmarks of ownCloud Web.{{< /diagramm >}}

The same goes for headings. ownCloud Web has an H1 “All files” and, inside it, an H2 “Details”. The numbers in front of them in the rotor list show the heading level. This only works if headings and their hierarchy are implemented properly. Wikipedia is a good example: as a screen reader user you use the list of headings to jump straight to the section you're looking for.

## 6 items in the list

Further along, in the left navigation, the user hears: “current page, visited, link, All files, list 6 items”. Sighted users see from the blue background that this entry is the current page. Blind users learn it from the `aria-current` attribute. “visited” means the link has been clicked before, “link” is the role, “All files” is the link text.

The last part is especially useful for blind users: the list has 6 items. The screen reader can only say so because the navigation is a real unordered list built with `ul`. From a pile of `span`s or `div`s, it couldn't tell the count.

{{< diagramm src="/images/posts/barrierefreiheit-screenreader/folie-4-ansage-liste.en.svg" alt="Slide “Example: blind user”. On the left the ownCloud Web navigation with 6 items: All files (active), Shared with me, Shared with others, Shared via link, Spaces, Deleted files. The screen reader says: “current page, visited, link, All files, list 6 items”. current page comes from aria-current and indicates the current item. visited comes from a:visited, the link has been clicked before. link is the role of the a element. All files is the link text. list 6 items is the number of items in the unordered list ul." >}}Slide from the talk: the announcement in the navigation, part by part.{{< /diagramm >}}

My takeaways for screen readers:

- Use landmarks and headings properly, so people can jump straight to the area they want.
- Use native HTML elements, so `button` instead of a `span` styled like one, plus `ul`, `nav`, `h1`. They bring their role and more metadata with them.
- Learn to navigate with nothing but a keyboard and a screen reader yourself. To start, Tab to move forward and Shift + Tab to move back are enough.

## Directives from the EU

We take on accessibility because we have to: legal requirements are getting more binding. EU Directive 2016/2102 requires public sector bodies such as schools, hospitals, public offices and universities to make their services accessible. With the European Accessibility Act, this extends to parts of the private sector from 2025, such as banks and their ATMs, passenger transport, e-commerce and hospitality.

## 0.5 versus 25 percent

According to WHO figures, blind people make up about 0.5 percent of the world's population. About 25 percent of our effort went into accessibility. This is where you often hear: it only affects a few people, it's not worth the effort.

{{< diagramm src="/images/posts/barrierefreiheit-screenreader/folie-5-aufwand.en.svg" alt="Slide “Efforts and cost-effectiveness” with 2 pie charts. Left, the proportion of blind people worldwide according to the WHO: 0.5 percent blind, 99.5 percent seeing. Right, the effort spent on implementing accessibility in ownCloud Web: 25 percent accessibility, 75 percent all other efforts." >}}Slide from the talk: 0.5 percent blind people, 25 percent of the effort.{{< /diagramm >}}

I strongly disagree, because the 0.5 percent is misleading. All of us run into digital barriers, it just depends on the situation. New parents might use an interface with the keyboard only, because the baby is on the other arm. That's WCAG Success Criterion 2.1.1: all functionality must be operable through a keyboard. Or you're extremely tired and grateful for plain, understandable language. The W3C has its own guidance on making content usable for people with cognitive disabilities.

## A checklist, not a burden

What I'd like you to take away: don't fear accessibility as a burden, see it as a good checklist for improving usability for everyone. Accessibility and usability overlap a lot. From the Web Content Accessibility Guidelines (WCAG 2.1) you can cherry-pick items that help everyone: contrast, text size, keyboard navigation, consistent navigation, large enough targets and forms. The conceptual work is already done, and for this first step you don't need usability testing.

{{< diagramm src="/images/posts/barrierefreiheit-screenreader/folie-6-schnittmenge.en.svg" alt="Slide “Common subset”: Venn diagram of accessibility and usability with a large overlap. Next to it: implement accessibility to improve usability! Cherrypick from WCAG 2.1, for example contrasts, text sizes, keyboard navigation, consistent navigation, target for pointer inputs, forms, etc." >}}Slide from the talk: accessibility and usability overlap a lot.{{< /diagramm >}}

For a quick start:

1. Get the wheelchair pictogram out of your head.
2. Digital barriers often come from the situation you're in.
3. On your to-do list, start with the barriers that affect you personally.
4. Tackle the harder items later, once you know the topic better.

## Custom keyboard shortcuts?

It's tempting to add your own keyboard shortcuts, for example to jump straight to the main menu. Be careful, because you can easily override shortcuts of the operating system or the screen reader. Better to stick to the standards, meaning navigation by headings and the structure of the page.

{{< figure src="/images/posts/barrierefreiheit-screenreader/video-2-tobias.jpg" width="800" alt="Tobias Baader with a headset and an ownCloud sweater during the Q&A on a video call." caption="During the Q&A (screenshot from the recording, CERN)" >}}

I also gave this talk in a longer version together with Benedikt Kulmann at ownCloud Conference 2021: [5 Accessibility Lessons From ownCloud Web](/en/accessibility-lessons/).

## Sources

- [ownCloud Web UI: Lessons learned from implementing accessibility](https://indico.cern.ch/event/1075584/contributions/4659068/), CS3 2022, Indico
- [Recording of the talk at CS3 2022](https://videos.cern.ch/record/3008848), CERN
- [Directive (EU) 2016/2102 on the accessibility of the websites and mobile applications of public sector bodies](https://eur-lex.europa.eu/eli/dir/2016/2102/oj), EUR-Lex
- [European Accessibility Act, Directive (EU) 2019/882](https://eur-lex.europa.eu/eli/dir/2019/882/oj), EUR-Lex
- [Blindness and vision impairment](https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment), WHO
- [Web Content Accessibility Guidelines (WCAG) 2.1](https://www.w3.org/TR/WCAG21/), W3C
- [Understanding Success Criterion 2.1.1: Keyboard](https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html), W3C
- [Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/), W3C
