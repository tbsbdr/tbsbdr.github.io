---
date: 2026-10-20
title: "A lighter, calmer OpenCloud Web UI"
kicker: "OpenCloud · Web UI"
description: "OpenCloud used to have a dark top bar, and frames and spacing surrounded the actual content. Some people missed the most important button, “New”. Between 7.3.0 and 8.1.0 the web interface became calmer: a light top bar, a clearly visible New button, batch actions in a fixed place, a much flatter space header and new pages for everyone who arrives through a public link. In 8.1.0 you can create a space with image, description, quota and members in a single dialog."
themen: [OpenCloud, UX, a11y]
image: images/posts/ruhige-oberflaeche.svg
slug: calmer-interface
---

If you work with a file store every day, you look at file names, not at frames, colored areas and bars. Every element that competes for attention costs a brief moment of orientation, and over a hundred actions a day that adds up. OpenCloud also got a concrete piece of feedback: users overlooked the “New” button or took it for a navigation item, because the dark top bar and the frame around the content visually tied it to the navigation. In editors the top bar felt too tall, even though it was barely taller than OneDrive's; the heavy color made it look bigger. Over several releases this led to a series of changes that all point in the same direction.

## Light top bar, fewer frames (7.3.0)

The top bar is no longer dark petrol. It now takes on the light surface color of the sidebar. The logo appears in petrol in the light theme and in lilac in the dark theme. Light and dark themes now share the same structure, and the content area stands out as the only white surface. The “New” button got a gradient and a shadow, so it looks like a button again instead of a heading. In the public discussion on the related issue the gradient was controversial: one participant found it too playful, another was reminded of the older oCIS.

{{< klickstrecke "The top bar before and after 7.3.0" >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/kopfleiste-1-7-2.png" alt="OpenCloud 7.2.0: dark petrol top bar with a lilac logo, the content sits inside a frame, showing the folder “Entwürfe” (drafts) in the space “Marketing” with two images and a document." >}}Before (7.2.0): dark top bar, the content sits inside a frame.{{< /schritt >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/kopfleiste-2-7-3.png" alt="OpenCloud 7.3.0: the same view with a light top bar and a petrol logo, the “New” button with gradient and shadow, new file type icons." >}}After (7.3.0): light top bar, “New” with a gradient, new file type icons.{{< /schritt >}}
{{< /klickstrecke >}}

If you run your own theme, note that the new color comes from the bundled theme. If your `theme.json` sets the `chrome` role, you keep your color. If it is missing, the web interface uses `surfaceContainer`.

The bar above an open file, for example in the editor or in Collabora, has a new layout without a frame. On pages with filters or a search field, a strip of empty space is gone, because filters and batch actions now share the same row. The file type icons were redrawn and brought to consistent sizes across all views: in the file list, the New menu, the sidebar, the bar of open files and the type filter in search. 7.5.0 added more icons, including ones for `.drawio`, `.ifc`, `.odg`, `.oform`, `.root`, `.bpmn` and `.dcm`.

{{< figure src="/images/posts/ruhige-oberflaeche/editor-leiste.png" width="650" alt="Two crops of the bar above the open file Protokoll.md: on top in 7.2.0 as a framed box on a dark top bar with file name and folder “Personal”, below in 7.3.0 as a light row without a frame, with a close cross on the left, the file name and icons." caption="The bar above an open file, 7.2.0 on top, 7.3.0 below (demo data)." >}}

## Multi-select and favorites filters (7.3.0 and 7.5.0)

When several files are selected, the matching actions now always sit in the same place: in a bar above the list that temporarily replaces the regular actions in that row. On the right it shows how many items are selected, and a click on the cross next to it clears the whole selection. On narrow screens the bar hides the labels and shows only icons, so all actions fit in one row.

In 7.5.0 the favorites view got the same filters as the search results: by type, such as folder, document, spreadsheet or PDF, and by modification date, such as “last 7 days” or “last year”. Technically the favorites list is a search, and the filters end up in the page URL, so you can bookmark a filtered view.

Also in 7.5.0, the space header shrank. When collapsed, the image is at most 180 by 100 pixels instead of up to 320 by 160, and a long description collapses at 60 pixels of height instead of 150. You can still expand both image and description. The request came from the community: back in April 2025 a user had pointed out that the header takes up a lot of room even without a description.

{{< klickstrecke "The space header before and after 7.5.0" >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/space-kopf-1-alt.png" alt="Space “Marketing” in 7.4.0: large image on the left, next to it title, subtitle and the full three-part description; the folder tiles start much further down." >}}Before (7.4.0): large image, the full description is shown.{{< /schritt >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/space-kopf-2-neu.png" alt="The same space in 7.5.0: smaller image, the description is collapsed after the first paragraph and ends with “Show more”; the folder tiles move up." >}}After (7.5.0): smaller image, the description collapses early, “Show more” expands it.{{< /schritt >}}
{{< /klickstrecke >}}

## Redesigned public link pages (8.0.0)

People who open a public link often see OpenCloud for the first time. Because public links require a password by default (`OC_SHARING_PUBLIC_SHARE_MUST_HAVE_PASSWORD` is set to `true` in the code), that is usually the password page. It now shows a clean card with a lock icon, a short note asking you to enter the password you received, and a more prominent button. The “Access denied” page and the login and logout pages use the same layout. Login and logout flicker less, because the loading indicator and background color match the loaded theme from the first frame.

{{< figure src="/images/posts/ruhige-oberflaeche/passwortseite.png" width="450" alt="Password page of a public link: the OpenCloud logo above a white card, inside the card a lock icon, the heading “This link is password-protected”, the note “Enter the password you received to open this link.”, a password field and the “Continue” button." caption="The password page of a public link in 8.0.0 (demo data)." >}}

The secret file drop, a link through which external people can only upload and see nothing, looked “like a broken page” according to one community member, with no recognizable upload button. Now the middle of a dashed drop area says who you are uploading for, with the “Select files” and “Select folder” buttons below. After the upload, a message confirms how many files arrived and offers to upload more. A note on the page also states the limitation: folder structures are not transferred, and files from subfolders land individually in the drop.

{{< klickstrecke "The secret file drop before and after 8.0.0" >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/dateiablage-alt.png" alt="File drop in 7.5.0: heading “alan shared this folder with you for uploading”, below it just a line of text “Drop files here to upload or click to select file” and the note about folder structures, no button." >}}Before (7.5.0): one line of text, no recognizable button.{{< /schritt >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/dateiablage-neu.png" alt="File drop in 8.0.0: dashed drop area with an upload icon, heading “Upload files for alan”, button “Select files”, link “Select folder” and the note that folder structures are not transferred." >}}After (8.0.0): drop area, “Select files” and “Select folder”, the note about folders stays visible.{{< /schritt >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/dateiablage-erfolg.png" alt="Success message with a green check mark: “3 files transferred”, “alan has successfully received your files.” and the button “Upload more files”." >}}After the upload: “3 files transferred” and “Upload more files”.{{< /schritt >}}
{{< /klickstrecke >}}

## Spaces in one step (8.1.0)

Creating a space used to mean: enter a name, create it, then add image, description and members one by one. Like the public link dialog, the “Create a new space” dialog now has an “Options” button. It opens two groups: “Customize” with image or emoji, subtitle and description, and “Advanced” with quota and members including their role. The quota field only appears for people who are allowed to set quotas. With the options closed, the dialog stays as short as before. If a sub-step fails, such as uploading the image, the space is still created, and a message sums up what is left to do.

{{< klickstrecke "Creating a space in one step" >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/space-1-knapp.png" alt="Dialog “Create a new space” with the name “Marketing”, “Options” in the top right, below it the toggle “End-to-end encrypt this space” and the “Create” button." >}}Without options the dialog stays short.{{< /schritt >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/space-2-anpassen.png" alt="Expanded “Customize” group: a megaphone emoji as the image on the left, buttons “Upload”, “Icon”, “Remove”, subtitle “Kampagnen, Messen, Pressematerial” (campaigns, trade fairs, press material) and a description in the editor." >}}“Customize”: emoji or image, subtitle, description.{{< /schritt >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/space-3-erweitert.png" alt="Expanded “Advanced” group: quota “10 GB”, under “Members” Anna Beispiel with the role “Can edit”." >}}“Advanced”: quota and members with their role.{{< /schritt >}}
{{< schritt src="/images/posts/ruhige-oberflaeche/space-4-fertig.png" alt="The new space “Marketing” with megaphone, subtitle, description and “2 members”." >}}The space is ready, with header and members.{{< /schritt >}}
{{< /klickstrecke >}}

8.1.0 also removed many small inconsistencies between parts of the interface. The right sidebar looks the same in the file view and in the admin settings. Its “Actions” panel is gone, because it only repeated the context menu. Activities and versions appear as a calmer timeline that fits more entries on one screen. When sorting by name, folders always come first, in descending order too. The views are now called “Grid” and “List”, as in other file services. If the “New” button is grayed out in a view, for example in favorites or in the trash bin, a tooltip explains why and what you can do instead.

{{< figure src="/images/posts/ruhige-oberflaeche/neu-ausgegraut.png" width="400" alt="Sidebar in the “Deleted files” view: the “New” button is grayed out, a tooltip above it says “To create or upload files, switch to Personal or a Space”." caption="In the trash bin “New” is grayed out, and the tooltip shows the way (OpenCloud 8.1.0)." >}}

## Accessibility

A calmer interface must not cost readability. In 8.0.0, checkbox borders and placeholder text were deliberately made a little lighter. Calculated with the colors of the bundled light theme, a checkbox border on a white background comes to about 3.1:1. That is just above the 3:1 WCAG requires for controls. Placeholder text in the search field reaches 4.5:1, exactly the threshold for normal text. There is no headroom left.

Elsewhere the redesign helps directly. In grid view, the area for selecting a tile has grown to 44 by 44 pixels and becomes visible on hover; a near miss no longer opens the file. That matches the target size WCAG names for click targets at its strictest level, AAA. The button for clearing the selection has a screen reader label, the file drop's success message is announced, and stacked dialogs when creating a space keep keyboard focus in the topmost window.

## Sources

- [Make the topbar less prominent](https://github.com/opencloud-eu/web/issues/2348), GitHub, 2026-04-10
- [feat: adjust theme chrome colors and logos](https://github.com/opencloud-eu/opencloud/pull/2599), GitHub, 2026-07-01
- [feat: add gradient to new fab button](https://github.com/opencloud-eu/web/pull/2783), GitHub, 2026-07-01
- [feat: redesign app top bar](https://github.com/opencloud-eu/web/pull/2797), GitHub, 2026-07-03
- [feat: remove unnecessary white spaces](https://github.com/opencloud-eu/web/pull/2806), GitHub, 2026-07-07
- [feat: new file type icons](https://github.com/opencloud-eu/web/pull/2822), GitHub, 2026-07-07
- [feat: redesign batch actions](https://github.com/opencloud-eu/web/pull/2589), GitHub, 2026-06-29
- [fix: batch actions space issues](https://github.com/opencloud-eu/web/pull/2852), GitHub, 2026-07-13
- [feat: update more resource icons](https://github.com/opencloud-eu/web/pull/2898), GitHub, 2026-08-11
- [feat: add filters to favorites view](https://github.com/opencloud-eu/web/pull/3087), GitHub, 2026-08-14
- [feat: make space header more compact](https://github.com/opencloud-eu/web/pull/3173), GitHub, 2026-08-20
- [[FR] Space description optional / compact space view](https://github.com/opencloud-eu/web/issues/588), GitHub, 2025-04-24
- [feat: redesign plain layout pages](https://github.com/opencloud-eu/web/pull/3232), GitHub, 2026-08-27
- [feat: redesign secret file drop](https://github.com/opencloud-eu/web/pull/3238), GitHub, 2026-08-27
- [UI Improvements](https://github.com/opencloud-eu/web/issues/1891), GitHub, 2025-11-11
- [feat: improve shares navigation, checkbox contrast, search drop](https://github.com/opencloud-eu/web/pull/3290), GitHub, 2026-09-02
- [feat: create a space with quota, subtitle, description, image and members](https://github.com/opencloud-eu/web/pull/3413), GitHub, 2026-09-22
- [feat: harmonize the right sidebar panels](https://github.com/opencloud-eu/web/pull/3470), GitHub, 2026-09-28
- [feat: remove actions panel from right sidebar](https://github.com/opencloud-eu/web/pull/3484), GitHub, 2026-09-29
- [feat: improve readability of the activities and versions timelines](https://github.com/opencloud-eu/web/pull/3423), GitHub, 2026-09-25
- [feat: add hoverable selection zone to tile checkboxes](https://github.com/opencloud-eu/web/pull/3471), GitHub, 2026-09-28
- [feat: always sort folders above files](https://github.com/opencloud-eu/web/pull/3411), GitHub, 2026-09-21
- [feat: rename view mode labels to grid and list](https://github.com/opencloud-eu/web/pull/3486), GitHub, 2026-09-29
- [feat: explain why the new button is disabled in unsupported views](https://github.com/opencloud-eu/web/pull/3443), GitHub, 2026-09-30
- [Release Notes OpenCloud 7.3.0](https://github.com/opencloud-eu/opencloud/releases/tag/v7.3.0), GitHub, 2026-07-14
- [Release Notes OpenCloud 7.5.0](https://github.com/opencloud-eu/opencloud/releases/tag/v7.5.0), GitHub, 2026-08-25
- [Release Notes OpenCloud 8.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v8.0.0), GitHub, 2026-09-15
- [Release Notes OpenCloud 8.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v8.1.0), GitHub, 2026-10-05
