---
date: 2026-05-12
title: "Shorter paths through the OpenCloud Web UI"
kicker: "OpenCloud · Navigation"
description: "Between 5.2.0 and 6.2.0, OpenCloud cleaned up the paths through its web UI. Everything you create or upload now sits behind a single button that is always in the same place. Files and folders you use often can be marked as favorites, which the server stores. Breadcrumbs take you one step back even in deep folders, and you reach search with `s` or `/` without touching the mouse."
themen: [OpenCloud, UX]
image: images/posts/navigation.svg
slug: navigation
---

A large part of working with file storage has little to do with content. You look for the upload button, click through five folder levels to the same project folder for the third time that day, and get stuck in a deep path because the way one level up has vanished behind three dots. Each of these costs seconds. For people who don't use the interface every day, they are the points where they end up asking someone. OpenCloud aims to be usable without a manual, and releases 5.2.0 to 6.2.0 worked on exactly these points.

## Floating action button “New”

Up to 5.1, there were two buttons above the file list, “New” and “Upload”. If you wanted to put a file somewhere, you first had to decide which of the two was responsible. Since 5.2.0, there is just one button, “New”. Behind it you'll find creating folders and files, uploading files and entire folders, and entries that extensions add there.

{{< figure src="/images/posts/navigation/vorher-5.1.png" width="330" alt="OpenCloud 5.1.0: the buttons “New” and “Upload” side by side above the file list." caption="Up to 5.1: two buttons, “New” and “Upload”, above the file list." >}}

{{< figure src="/images/posts/navigation/nachher-6.2-menue.png" width="480" alt="OpenCloud 6.2.0: open menu of the “New” button at the top of the sidebar with Folder, Files Upload, Folder Upload, Plain text file, Markdown file and Shortcut." caption="From 5.2.0: one “New” button at the top of the sidebar, with create and upload behind it (shown in 6.2.0)." >}}

The button has also moved. It is now a so-called floating action button at the top of the left sidebar, where it takes up the full width. On a smartphone it floats in the bottom right corner above the list and opens its menu as a drawer from the bottom edge. Since 6.2.0, the same applies to tablets in portrait mode.

{{< video src="/images/posts/navigation/fab-mobil.mp4" poster="/images/posts/navigation/fab-mobil-poster.png" >}}On a smartphone (375 px wide), the button floats in the bottom right corner. A tap opens the “New” menu as a drawer from the bottom edge (OpenCloud 6.2.0).{{< /video >}}

{{< figure src="/images/posts/navigation/tablet-hochformat.png" width="410" alt="OpenCloud 6.2.0 on a tablet in portrait mode (820 × 1180): file list of the Marketing space, sidebar collapsed behind the menu icon, the round button with a plus sign in the bottom right corner." caption="Since 6.2.0 on tablets in portrait mode too: the button floats in the bottom right corner." >}}

On desktop, the button stays in place even where you can't create anything, such as in the trash bin, in search results or on the sharing pages. It is grayed out there, and the layout doesn't jump. On a smartphone it is hidden in those places. The same principle applies in other areas: in the spaces overview, the same button opens the dialog for a new space directly, provided you're allowed to create spaces, and in the admin settings it creates users, groups and spaces. So whenever you want to create something new, you look in the same place.

{{< figure src="/images/posts/navigation/fab-ausgegraut-papierkorb.png" width="420" alt="“Deleted files” page: the “New” button at the top of the sidebar is grayed out but stays in the same place." caption="In the trash bin, “New” is grayed out but stays put (OpenCloud 6.2.0)." >}}

{{< klickstrecke "The same button in three areas" >}}

{{< schritt src="/images/posts/navigation/fab-1-dateien.png" alt="Marketing space in the file view, with the “New” button at the top of the sidebar." >}}In Files, “New” creates folders and files or uploads.{{< /schritt >}}

{{< schritt src="/images/posts/navigation/fab-2-spaces.png" alt="“Spaces” overview with the “Create a new space” dialog open and the “Space name” field." >}}In the spaces overview, the same button opens the “Create a new space” dialog directly.{{< /schritt >}}

{{< schritt src="/images/posts/navigation/fab-3-admin.png" alt="Admin settings, “Users” page, with the “New” button in the same place at the top of the sidebar." >}}In the admin settings it creates users, groups and spaces (OpenCloud 6.2.0).{{< /schritt >}}

{{< /klickstrecke >}}

The same release dropped the collapsed state of the left sidebar. It was hard to tell whether it was currently collapsed or expanded, and the layout jumped when you toggled it. On desktop it is now always open.

## Favorites stored on the server

The web UI had favorites for a while, but they were turned off by default because the backend couldn't store them permanently. OpenCloud rebuilt this in 6.0.0: favorites are set through the Graph API and listed through the search service. The `FRONTEND_ENABLE_FAVORITES` switch is gone, so favorites are on for everyone without an admin having to do anything.

In daily use it looks like this: you mark files and folders as favorites through the context menu or batch actions, in personal areas as well as in project spaces and their subfolders. A star shows the status in file lists and search results. Since 6.1.0 it sits right after the file name instead of in the status column, and you can also favorite a file from within the preview app. A dedicated page in the left sidebar collects all favorites, as a list or as tiles. Because the status lives on the server, you see the same favorites in every browser you sign in from.

{{< klickstrecke "Setting and finding favorites" >}}

{{< schritt src="/images/posts/navigation/favoriten-1-kontextmenue.png" alt="Context menu of the file Campaign-Q3.pptx in the Marketing space with the entry “Add to favorites”." >}}A file's context menu has “Add to favorites”.{{< /schritt >}}

{{< schritt src="/images/posts/navigation/favoriten-2-stern.png" alt="File list: a filled star after the name Campaign-Q3.pptx." >}}The star sits right after the file name.{{< /schritt >}}

{{< schritt src="/images/posts/navigation/favoriten-3-seite.png" alt="“Favorites” page in the left sidebar with the folder Brand-Assets and the file Campaign-Q3.pptx, each with the Marketing space below it." >}}The “Favorites” page in the sidebar collects all favorites, along with the space they're in (OpenCloud 6.2.0).{{< /schritt >}}

{{< /klickstrecke >}}

There are two limitations. In 6.0.0, spaces and shared folders could not yet be marked as favorites. And favorites arrived in the web UI first. The discussion around the feature says explicitly that further steps are needed before they reach all clients.

## Breadcrumbs and search shortcuts

In deep folder structures, OpenCloud shortens the breadcrumbs. The start of the path stays visible, so in a space that's the space's name, and the rest disappears behind three dots. A GitHub issue described what bothered people about this: beyond a certain depth, the breadcrumbs no longer let you go back even a single step. Since 6.1.0, the three dots are clickable and open a menu with the hidden folders in between. Every level of the path is reachable with one click again.

{{< video src="/images/posts/navigation/brotkrumen-menue.mp4" poster="/images/posts/navigation/brotkrumen-menue-poster.png" >}}One click on the three dots shows the hidden folders “2026”, “Campaigns” and “Autumn”, another one jumps straight there (OpenCloud 6.2.0).{{< /video >}}

Also since 6.1.0, you can reach the global search from the keyboard. Pressing `s` or `/` puts the cursor into the search field, which is visibly highlighted. The shortcuts only work when you're not typing in an input field or editor, so an `s` in your text stays an `s`. Since 6.2.0, `Esc` clears the search field, the way you know it from GitHub or OneDrive. If you try several search terms in a row, you no longer have to select and delete the old one.

Smaller, but in the same direction: since 6.1.0, the left sidebar clearly shows which area you're in. Before, the “Personal” icon, for example, stayed highlighted long after you had left that area.

## Admin option: open files in a new tab

People coming from other file storage are often used to a file opening in a new browser tab while the folder view stays where it is. Since 6.0.0, this can be set for an entire instance. The option is off by default. You turn it on with the environment variable `WEB_OPTION_OPEN_FILES_IN_NEW_TAB=true` or with `openFilesInNewTab` in the web configuration. Previously this behavior was only available together with other special features behind the `cernFeatures` switch. The person who asked for a standalone option in the issue also contributed the change.

## Sources

- [Product Scope: What OpenCloud Is and What It Isn't](https://github.com/opencloud-eu/.github/blob/main/SCOPE.md), GitHub, 2026-12-04
- [Release Notes OpenCloud 5.2.0](https://github.com/opencloud-eu/opencloud/releases/tag/v5.2.0), GitHub, 2026-12-04
- [Release Notes OpenCloud 6.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v6.0.0), GitHub, 2026-12-04
- [Release Notes OpenCloud 6.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v6.1.0), GitHub, 2026-12-04
- [Release Notes OpenCloud 6.2.0](https://github.com/opencloud-eu/opencloud/releases/tag/v6.2.0), GitHub, 2026-12-04
- [Unify New+Upload Button](https://github.com/opencloud-eu/web/issues/1906), GitHub, 2026-12-04
- [feat: unifiy create and upload button](https://github.com/opencloud-eu/web/pull/1989), GitHub, 2026-12-04
- [Make "Create or Upload" the FAB of the files app](https://github.com/opencloud-eu/web/issues/1960), GitHub, 2026-12-04
- [feat: create or upload floating action button](https://github.com/opencloud-eu/web/pull/1997), GitHub, 2026-12-04
- [Context sensitive behaviour of the "+ New" FAB in files app](https://github.com/opencloud-eu/web/issues/2008), GitHub, 2026-12-04
- [feat: add fab to admin settings and spaces overview](https://github.com/opencloud-eu/web/pull/2025), GitHub, 2026-12-04
- [feat: show mobile sidebar and FAB on tablets in portrait mode](https://github.com/opencloud-eu/web/pull/2433), GitHub, 2026-12-04
- [Kill the collapsed state of the left sidebar](https://github.com/opencloud-eu/web/issues/1964), GitHub, 2026-12-04
- [Implement favorites](https://github.com/opencloud-eu/opencloud/pull/2454), GitHub, 2026-12-04
- [Always enable favorites, remove FRONTEND_ENABLE_FAVORITES flag](https://github.com/opencloud-eu/opencloud/pull/2494), GitHub, 2026-12-04
- [Quickly Way to Access Frequently Needed files](https://github.com/opencloud-eu/web/issues/920), GitHub, 2026-12-04
- [Use favorites from graph api](https://github.com/opencloud-eu/web/pull/2171), GitHub, 2026-12-04
- [feat: add to favorites in preview app](https://github.com/opencloud-eu/web/pull/2251), GitHub, 2026-12-04
- [feat: move favorite resource indicator to resource name](https://github.com/opencloud-eu/web/pull/2261), GitHub, 2026-12-04
- [Favorites (user docs)](https://github.com/opencloud-eu/docs/blob/main/versioned_docs/version-7.2/user/files-and-folders/favorites.md), GitHub, 2026-12-04
- [Change in breadcrumb navigation](https://github.com/opencloud-eu/web/issues/2038), GitHub, 2026-12-04
- [feat: add drop with truncated items to oc-breadcrumb](https://github.com/opencloud-eu/web/pull/2309), GitHub, 2026-12-04
- [feat: focus global search bar via keyboard shortcut](https://github.com/opencloud-eu/web/pull/2274), GitHub, 2026-12-04
- [feat(search): clear on esc keypress + misc fixes](https://github.com/opencloud-eu/web/pull/2423), GitHub, 2026-12-04
- [feat: active state for navigation in sidebar](https://github.com/opencloud-eu/web/pull/2374), GitHub, 2026-12-04
- [feat: add openFilesInNewTab config option](https://github.com/opencloud-eu/web/pull/2218), GitHub, 2026-12-04
- [feat: add openFilesInNewTab web config option](https://github.com/opencloud-eu/opencloud/pull/2522), GitHub, 2026-12-04
