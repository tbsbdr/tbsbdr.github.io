---
draft: true # temporär ausgeblendet
date: 2025-12-16
title: "Tiles instead of tables"
kicker: "OpenCloud Feature Drop · Tile view"
description: "The OpenCloud web UI showed files as tiles on some pages and as a table on others, and remembered your choice separately for each page. Since 3.5.0, tile view is the default; since 3.6.0, the view you pick applies to every page of the file management, and shares and the trash bin have gained tiles. With 3.7.0, search results follow. If you prefer working with tables, you switch once and keep it everywhere."
teaser: "Pick tiles or table once and get the same view everywhere. Since OpenCloud 3.6.0, the web UI remembers your choice on every page."
themen: [OpenCloud, UX]
image: images/posts/kachelansicht.en.svg
slug: tile-view
aliases: [/2025/12/tile-view/]
---

When you're looking for a file, you often recognize it faster by how it looks than by its name: the photo from the construction site, the slide with the blue title image, the PDF with the supplier's logo. A table shows size, modification date and sharing status instead, which you don't need in that moment. OpenCloud had a tile view for a while, but only on some pages and not as the default. Switching from your own files to “Shared with me” dropped you into a table, and so did a look into the trash bin. The issue about unifying this describes it from the users' point of view: switching from tiles to a table breaks the rhythm and forces you to reorient yourself.

## Tiles first

With OpenCloud 3.5.0, which ships web UI version 4.0.0, tile view is the default for file management. The starting point in the corresponding issue was that people want to recognize files by their thumbnails and browse them without too much metadata. The table stays. You can switch at any time with the buttons in the top right, and on a smartphone through a dedicated menu. In tile view, the view options offer a slider for tile size with up to six steps, though the screen limits how many of them are usable.

{{< figure src="/images/posts/kachelansicht/tabelle-3.4.png" width="720" alt="Folder “Construction June” in OpenCloud 3.4.0 as a table: columns Name, Status, Size, Tags, Modified and Actions, PDFs, a document and a presentation with icons, photos with small thumbnails." caption="Before: up to 3.4, a folder opens as a table (OpenCloud 3.4.0)." >}}

{{< figure src="/images/posts/kachelansicht/kacheln-3.5.png" width="720" alt="The same folder in OpenCloud 3.5.0 as tiles: four tiles with file icons at the top, large thumbnails of the construction photos below; in the top right, tile view is active in the toggle bar." caption="After: since 3.5, tiles are the default (OpenCloud 3.5.0)." >}}

{{< video src="/images/posts/kachelansicht/kachelgroesse.mp4" poster="/images/posts/kachelansicht/kachelgroesse-poster.png" >}}Moving the tile size slider in the view options, the tiles grow with it (OpenCloud 3.7.0).{{< /video >}}

A tile shows the thumbnail or, where there is none, an icon for the file type, and below it the name, status icons such as for shares, and a three-dot menu for actions. A checkbox selects the file, so you can move or delete several files at once in tile view too.

{{< figure src="/images/posts/kachelansicht/kachel-einzeln.png" width="374" alt="Single tile “site-photo-01.jpg”: a checkbox on the thumbnail in the top left, below it the name, a person icon for the share and the three-dot menu." caption="One tile: checkbox, preview, name, share icon and menu (OpenCloud 3.7.0)." >}}

{{< figure src="/images/posts/kachelansicht/auswahl-drei-kacheln.png" width="720" alt="Tile view with three selected photos; above the tiles, next to “New” and “Upload”, the actions “Download”, “Cut”, “Copy” and “Delete” appear." caption="Three selected tiles, with the actions for the selection at the top (OpenCloud 3.7.0)." >}}

Administrators have no setting to switch an instance's default back to the table. The choice is up to users.

## One setting for all pages

Up to 3.5.0, the web UI remembered the chosen view separately for each page. After switching to the table in your personal area, project spaces still showed tiles, and you had to choose again there. Since OpenCloud 3.6.0 with Web 4.1.0, there is only one setting. A change on one page applies immediately to all others. The project spaces overview also gains the condensed table, which was previously only available in folders.

{{< video src="/images/posts/kachelansicht/ansicht-ueberall.mp4" poster="/images/posts/kachelansicht/ansicht-ueberall-poster.png" >}}Once switched to the table, it applies in Spaces, “Marketing”, shares and the trash bin; switching back to tiles works everywhere too (OpenCloud 3.7.0).{{< /video >}}

{{< figure src="/images/posts/kachelansicht/spaces-kompakt.png" width="720" alt="Project spaces overview as a condensed table with tightly spaced rows." caption="The spaces overview as a condensed table (OpenCloud 3.7.0)." >}}

For a shared setting to work at all, every page needs every view. So in 3.6.0, the three sharing pages “Shared with me”, “Shared with others” and “Shared via link” got a tile view, and so did the trash bin, both in the overview of all spaces and inside a single space. In a space's trash bin, the tiles also show which folder a file was deleted from. Because deleted files can't be opened, they aren't clickable there.

{{< figure src="/images/posts/kachelansicht/papierkorb-space-kacheln.png" width="720" alt="Trash bin of the “Marketing” space as tiles: “Archive”, “Flyer 2024.pdf”, “Offer.odt” and “old-banner.jpg”, each name with a folder icon and “Marketing” or “Archive” below it." caption="A space's trash bin: below each name is the folder it was deleted from (OpenCloud 3.7.0)." >}}

The setting is stored in the browser. That means you set the view separately on your laptop and your smartphone. After clearing browser data, tile view applies again. There is also a consequence of the change: the choice previously stored per page is not carried over. If you deliberately picked the table before 3.6.0, you'll see tiles after the update and need to switch once.

## Search results as tiles

One gap remained in 3.6.0: the search results page only knew the table. Since OpenCloud 3.7.0 with Web 4.2.0, it follows the shared setting too and offers tiles, table and condensed table. This was prompted by an issue written from the perspective of smartphone users who had to scroll sideways through a wide table. Because search results come from many folders, the tiles there also show the parent folder. If full-text search is set up, the matching text snippet appears below the name with the search term highlighted, trimmed to one line to save space.

{{< figure src="/images/posts/kachelansicht/suche-handy-3.6.png" width="280" alt="Search results for “Offer” on a 375-pixel-wide screen in OpenCloud 3.6.0: table with the columns Name and Actions, the folder below each name." caption="Before: search results on a phone as a table (OpenCloud 3.6.0)." >}}

{{< figure src="/images/posts/kachelansicht/suche-handy-3.7.png" width="280" alt="The same search in OpenCloud 3.7.0: large tile “Offer crane rental.odt” with the folder “Construction June” below it, the view toggle in the top right." caption="After: tiles with the parent folder (OpenCloud 3.7.0)." >}}

## Table still available

Tile view is meant for images, presentations and documents with previews. If you sort folders with hundreds of similarly named files by date or size, the table still serves you better, and it remains available on every page. What's new is that you only choose your view once. Across your own files, shares, the trash bin and search, files look the same everywhere, and you don't have to figure out again where each button is.

## Sources

- [Make tiles view default across the web ui](https://github.com/opencloud-eu/web/issues/1160), GitHub
- [feat: set tiles view as default view option](https://github.com/opencloud-eu/web/pull/1159), GitHub
- [Add tiles view to Shares and Deleted files and make the view setting global](https://github.com/opencloud-eu/web/issues/1304), GitHub
- [feat: set view mode e.G tiles or table view globally, add condensed view to Spaces view](https://github.com/opencloud-eu/web/pull/1306), GitHub
- [feat: tiles view for trash](https://github.com/opencloud-eu/web/pull/1310), GitHub
- [feat: add tiles view for shared via link view](https://github.com/opencloud-eu/web/pull/1343), GitHub
- [feat: add tiles view for shared with others view](https://github.com/opencloud-eu/web/pull/1346), GitHub
- [feat: add tiles view for shared with me view](https://github.com/opencloud-eu/web/pull/1352), GitHub
- [Tiles view: Search result page](https://github.com/opencloud-eu/web/issues/1351), GitHub
- [feat: add tiles view to search result page](https://github.com/opencloud-eu/web/pull/1389), GitHub
- [OpenCloud 3.5.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.5.0), GitHub
- [OpenCloud 3.6.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.6.0), GitHub
- [OpenCloud 3.7.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.7.0), GitHub
