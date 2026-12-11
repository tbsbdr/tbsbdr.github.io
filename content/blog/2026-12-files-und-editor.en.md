---
draft: true # temporär ausgeblendet
date: 2026-12-03
title: "Quick create, link details and more: 10 improvements"
kicker: "OpenCloud Feature Drop · Files and editor"
description: "OpenCloud should be usable without a manual. Version 9.3.0 adds buttons for creating files directly, favorites for spaces and shared folders, deleting by dragging into the trash, duplicating and infinite scrolling. The interface also shows more of what it knows: who created a link, new metadata without reloading, and an unobtrusive save status in the editor."
teaser: "Create files in 1 click, favorite spaces, delete by dragging, and 7 more improvements in OpenCloud 9.3.0."
themen: [OpenCloud, UX]
image: images/posts/files-und-editor.svg
slug: files-and-editor
aliases: [/2026/12/files-and-editor/]
---

Hardly anyone reads the manual for a file storage system. Those who do open it are usually looking for an action that should have been obvious. That's why OpenCloud has set out to be usable without a manual. The goal is an interface that behaves the way you know from the file manager on your own computer. At every point it should show what is happening right now. This goal can be measured by the small actions that come up hundreds of times a day in a team, because every deviation there turns into a question for a colleague or for support. OpenCloud 9.3.0 cleans up a number of these spots.

## Quick create above the file list and more

If you wanted to create a new note, the way so far was through the “New” menu, which people had to find out about. Now a row above the file list offers the most common file types directly: note, text document and presentation. One click opens the new file. The row only appears where you're allowed to create files. On a smartphone it shows icons instead of labels. For developers it's also an extension point where apps can register their file types; the Excalidraw whiteboard will be next to do so.

{{< figure src="/images/posts/files-und-editor/schnellanlage.jpg" width="800" alt="OpenCloud in the browser, the “Personal” folder in list view. Above the file list are 3 buttons: Note (“Write together”), Document (“Format for print”) and Presentation (“Present ideas”)." caption="Quick create above the file list" >}}

In your operating system's file manager you're used to dragging things into the trash. That now works in OpenCloud too: dragging files onto “Deleted files” in the left sidebar moves them to the trash of their space, with the same permissions and the same undo option as through the context menu. A new “Duplicate” entry creates a copy in the same folder, which helps teams that work with templates for quotes or meeting minutes.

{{< figure src="/images/posts/files-und-editor/duplizieren.jpg" width="800" alt="In the “Templates” folder, the context menu of the file “Offer template.md” is open, with the “Duplicate” entry highlighted." caption="“Duplicate” in the context menu creates a copy in the same folder" >}}

Until now, favorites were only possible for files and folders in your personal space, so the very places where collaboration happens were missing from the list. If you work in three out of twenty project spaces every day, you can now mark them as favorites, as well as folders others have shared with you. Spaces appear there with their image, and one click opens them.

{{< figure src="/images/posts/files-und-editor/favoriten-spaces.jpg" width="800" alt="The “Favorites” view with 4 entries: the shared folder “Atmosphere processor specs” (Shared with me), the spaces “Gateway Station” and “Nostromo Refit” with their cover images, and the personal folder “Templates”." caption="Spaces and shared folders in favorites" >}}

In folders with hundreds or thousands of files, you can replace pagination with infinite scrolling, as you know it from websites and apps, by choosing “All” for “Items per page” in the view options. Pagination stays the default because screen readers handle it better. The contribution came from the community, from @eriktews.

## Link details and more

A manual also becomes necessary where software has information but doesn't show it. Public links now have a “Details” entry that shows when a link was created, whether it has a password, when it expires and, above all, who created it. If you're cleaning up a team space and come across an old link, you know whom to ask, instead of deleting the link just in case or leaving it out of uncertainty.

{{< figure src="/images/posts/files-und-editor/link-details.jpg" width="800" alt="Sidebar of a folder in the “Nostromo Refit” space. Under “Public links”, the link details for “Hull drawings for Ferro Shipyards” are open: public, password protected, valid until March 31, 2027, created on December 7, 2026 by Alan Turing." caption="Link details show who created a link" >}}

Metadata the server extracts after an upload, such as the location where a photo was taken, appears in the file list and the details view as soon as it's available. Previously it only showed up after reloading the page. The same applies to tags set by another person.

In the text editor, a message used to appear in the bottom right every two minutes saying the document had been saved automatically. It occasionally covered exactly the text you were working on. Now a thin progress bar runs across the top while saving. The icon for the server connection, which many took for a Wi-Fi indicator, has become an indicator that combines the connection status with the avatars of co-editors: a dot shows that collaborative editing is active, and if the connection drops, “Offline” appears in red. There is also a button that marks selected text as code; in technical notes this used to be possible only through code blocks or Markdown characters you had to know.

## Sources

- [Product Scope: What OpenCloud Is and What It Isn't](https://github.com/opencloud-eu/.github/blob/261b9b475c4e896eb94bbe6d76e25b4f6ff701ee/SCOPE.md), GitHub
- [feat: add quick-create buttons above the file list](https://github.com/opencloud-eu/web/pull/4655), GitHub
- [feat: add favorites for project spaces and share roots](https://github.com/opencloud-eu/web/pull/4547), GitHub
- [feat: drag files and folders into the trash](https://github.com/opencloud-eu/web/pull/4643), GitHub
- [feat: add duplicate action for files and folders](https://github.com/opencloud-eu/web/pull/4534), GitHub
- [feat: files infinite scroll](https://github.com/opencloud-eu/web/pull/4429), GitHub
- [feat: show details for public links](https://github.com/opencloud-eu/web/pull/4654), GitHub
- [feat: reload resources on item-metadata-changed SSE events](https://github.com/opencloud-eu/web/pull/3973), GitHub
- [feat: show a save indicator instead of a toast when saving](https://github.com/opencloud-eu/web/pull/4644), GitHub
- [feat: show the editor sync state as a presence pill](https://github.com/opencloud-eu/web/pull/4653), GitHub
- [feat: add inline code to the ocnote toolbar](https://github.com/opencloud-eu/web/pull/4649), GitHub
