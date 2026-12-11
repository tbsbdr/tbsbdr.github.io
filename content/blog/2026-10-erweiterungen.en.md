---
draft: true # temporär ausgeblendet
date: 2026-10-06
title: "Extensions in OpenCloud: lean core, many apps"
kicker: "OpenCloud Feature Drop · Extensions"
description: "Since OpenCloud 6.0.0, there are two small extensions: a calculator in the search bar and a pastebin for sharing text snippets by link. Neither is part of the core; they are downloaded from the App Store and installed by the admin. By 8.1.0 the foundation underneath had changed: extensions now load as ES modules, old AMD builds stopped working with 6.2.0, and admins can see in the settings which apps are active in which version."
teaser: "A calculator in the search bar, a pastebin with share links, and an app store. Why OpenCloud ships features as extensions instead of in the core."
themen: [OpenCloud, Tech]
image: images/posts/erweiterungen.svg
slug: extensions
aliases: [/2026/10/extensions/]
---

Every organization has its own wishes for a file platform. One department wants to edit BPMN diagrams, the next wants to see GPX tracks on a map, and IT wants to send log excerpts to a service provider quickly. Each of these wishes is reasonable on its own. If all of them end up in the core, every installation has to carry every feature, every update has to test every feature, and the interface grows menu items most people never need.

OpenCloud has written a rule for this into its product scope: where it makes sense to integrate other tools, that happens through extensions, so the core application stays stable and manageable. The officially maintained extensions live in the `opencloud-eu/web-extensions` repository, which describes itself as a collection of apps that are not in the main repository “for various reasons”. Each has its own changelog and its own version number, and all are licensed under AGPL-3.0. Two small examples arrived with OpenCloud 6.0.0 on March 31, 2026.

## Calculator in the search bar

The “Calculator” extension is an additional search provider. If you type an equals sign followed by an expression into the search bar, such as `=1+2` or `=(1200*0.19)`, you see the result right away in the preview below the search field. A button next to it copies it to the clipboard. The number is formatted for the selected language, so in German with a decimal comma.

{{< video src="/images/posts/erweiterungen/rechner.mp4" poster="/images/posts/erweiterungen/rechner-poster.png" >}}Type “=(1200*0.19)” into the search bar and the result 228 appears immediately. A click on the copy icon puts it on the clipboard (OpenCloud 6.0.0, Calculator 1.0.0, English UI).{{< /video >}}

Evaluation uses the mathjs library, in its numbers-only variant. Basic arithmetic, parentheses, powers and the common mathematical functions work; units and matrices are not supported. Dividing by zero shows an error message instead of “Infinity”. An expression mathjs doesn't understand simply returns no result, and the normal file search keeps running alongside. All calculation happens in the browser; nothing is sent to the server.

{{< figure src="/images/posts/erweiterungen/durch-null.png" width="260" alt="Search bar with “=1/0”, below it in the “Calculator” section the message “Cannot divide by zero”." caption="For a division by zero, the calculator reports an error." >}}

That's little code for a small convenience you may know from KRunner on KDE or from macOS search. It would be too little for the core, but it fits as an extension: if you don't want it, you don't install it, and the core is unaffected.

## Pastebin

The pastebin solves an everyday problem: a configuration snippet, a log excerpt or a piece of code needs to go to someone, and chat or email mangle the formatting. Public pastebin services are convenient for this, but you hand the content to an outside provider.

The extension adds a “Pastebin” entry to the app menu. There you enter an optional title and one or more text blocks with file names. On saving, the app creates a folder in your personal space under `.space/pastebin/` named with a timestamp, the title and the `.pastebin` extension, writes the texts into it as files and creates a public link. The link goes straight to the clipboard. Whoever opens it sees the files with syntax highlighting, can copy and download individual files, and can link directly to a file via an anchor. A “Your Pastebins” list shows your own entries, which you can edit or delete there.

{{< klickstrecke "Share a log excerpt" >}}

{{< schritt src="/images/posts/erweiterungen/pastebin-1-umschalter.png" alt="Open app switcher with Files, Text Editor, Pastebin and Calendar, Pastebin outlined in red." >}}Open “Pastebin” in the app switcher.{{< /schritt >}}

{{< schritt src="/images/posts/erweiterungen/pastebin-2-formular.png" alt="Form “Your Pastebins / New” with the title “nginx error” and two text blocks nginx.conf and error.log, at the bottom “Add file” and the “Create Pastebin” button outlined in red." >}}Enter a title and text blocks with file names; “Add file” adds more blocks.{{< /schritt >}}

{{< schritt src="/images/posts/erweiterungen/pastebin-3-erstellt.png" alt="View “nginx error” with error.log and nginx.conf in syntax highlighting, at the bottom right the message “Pastebin created and link copied to clipboard!” with the link." >}}After “Create Pastebin”, the public link is already on the clipboard (OpenCloud 6.0.0, Pastebin 1.0.0).{{< /schritt >}}

{{< /klickstrecke >}}

The app follows the server's rules. It uses the default link type configured there. If the server requires passwords for links, the app asks for one and checks it against the password policy; the password is then copied together with the link. The app doesn't set an expiration date itself. The contents are normal files in your personal space, so they count against your own quota. The `.space` folder starts with a dot and is therefore usually hidden in the file list. No separate service or database is needed.

## App Store and installation

Extensions aren't installed with one click. The App Store is one of the apps OpenCloud ships by default and is reachable through the app switcher. It reads a catalog from the `opencloud-eu/awesome-apps` repository, where Calculator and Pastebin have been listed since March 24, 2026. The store only offers the apps for download, though. The admin unpacks the archive into the apps directory, by default `web/assets/apps` below `OC_BASE_DATA_PATH`, configurable via `WEB_ASSET_APPS_PATH`, and restarts OpenCloud. In an opencloud-compose setup, that is the `config/opencloud/apps` folder. Settings for individual apps go into the `apps.yaml` file. Calculator and Pastebin have nothing to configure.

{{< klickstrecke "Find an app in the App Store" >}}

{{< schritt src="/images/posts/erweiterungen/appstore-1-umschalter.png" alt="App switcher of an admin account with the “App Store” entry outlined in red." >}}Admins find the “App Store” in the app switcher.{{< /schritt >}}

{{< schritt src="/images/posts/erweiterungen/appstore-2-katalog.png" alt="“App Store” catalog with tiles for Arcade, Calculator, Development boilerplate, Draw.io, External Sites and JSON Viewer, each with a “Download” button." >}}The catalog comes from awesome-apps, here as of March 24, 2026.{{< /schritt >}}

{{< schritt src="/images/posts/erweiterungen/appstore-3-download.png" alt="“Releases” section of the detail page: App Version v1.0.0 “most recent”, OpenCloud Version v1.0.0, “Download” button." >}}On the detail page, each release only has “Download”, no install button (OpenCloud 6.0.0).{{< /schritt >}}

{{< /klickstrecke >}}

Under the hood, a lot shifted between 6.0.0 and 8.1.0. 6.0.0 added support for Module Federation, and extensions have been built as ES modules since then. The old AMD format was deprecated from that point and removed in 6.2.0. Extensions in the old format no longer load from 6.2.0 on and have to be replaced with current versions before the update. Calculator, Pastebin and Draw.io got their ESM version 2.0.0 on April 7, 2026, which only runs on OpenCloud 6 and later. The Importer didn't get it until August. For developers, some file and space actions are no longer imported directly from `web-pkg` but fetched by their ID from the extension registry.

With 7.4.0, admins got an overview in the admin settings. It lists all installed apps with name, version and a status showing whether the app loaded or failed at startup. The version comes from `manifest.json`, into which the `extension-sdk` writes it from `package.json` at build time. When something goes wrong, that's the first place to look instead of digging through the browser console. In 7.5.0, the section was renamed from “Extensions” to “Apps”.

{{< figure src="/images/posts/erweiterungen/admin-apps.png" width="600" alt="Admin settings, “Apps” section: Calculator with version 2.1.0 and status “Active”, pastebin without a version and status “Failed”." caption="Admin settings > Apps in 7.5.0: Calculator 2.1.0 is running, the old Pastebin 1.0.0 in AMD format no longer loads." >}}

## BPMN, Importer and more

Calculator and Pastebin aren't the only new extensions this year. In July 2026, a BPMN editor based on bpmn-js was released, with a properties panel, minimap and SVG export. The Importer, which brings in files from Google Drive, OneDrive and via public links from OpenCloud and Nextcloud, has been in the App Store as version 2.0.0 since August 2026; it needs its own Uppy Companion server. With 8.1.0, Excalidraw arrived as a shared whiteboard, also as an extension. It uses the Yjs service OpenCloud has included since 8.0.0 for co-editing in the editor; there is a separate post about it.

The catalog now also lists apps that don't come from the OpenCloud repository, such as an RSS reader, a notes app and a photo timeline, which were added in September 2026. For these, the respective authors' information applies. Whether an organization offers the calculator, the pastebin or a whiteboard is decided by the admin for their own installation, and anyone who doesn't need one of them doesn't have it on the server either.

## Sources

- [Product Scope: What OpenCloud Is and What It Isn't](https://github.com/opencloud-eu/.github/blob/12b89488c42cecfd4754c2a4c8c2ea144b4034c4/SCOPE.md), GitHub
- [Release OpenCloud 6.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v6.0.0), GitHub
- [Release OpenCloud 6.2.0](https://github.com/opencloud-eu/opencloud/releases/tag/v6.2.0), GitHub
- [Release OpenCloud 8.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v8.1.0), GitHub
- [opencloud-eu/web-extensions](https://github.com/opencloud-eu/web-extensions), GitHub
- [feat(calculator): add calculator search provider](https://github.com/opencloud-eu/web-extensions/pull/384), GitHub
- [feat(pastebin): add pastebin web app](https://github.com/opencloud-eu/web-extensions/pull/268), GitHub
- [feat: add module federation support for external apps](https://github.com/opencloud-eu/web/pull/2213), GitHub
- [feat!: remove amd app loading](https://github.com/opencloud-eu/web/pull/2405), GitHub
- [feat(admin-settings): extension overview](https://github.com/opencloud-eu/web/pull/2889), GitHub
- [Rename extensions to apps in admin and account settings](https://github.com/opencloud-eu/web/pull/3190), GitHub
- [awesome-apps: webApps/apps.json](https://github.com/opencloud-eu/awesome-apps/blob/main/webApps/apps.json), GitHub
- [Web Applications](https://docs.opencloud.eu/docs/admin/configuration/web-interface/web-applications), OpenCloud Docs
