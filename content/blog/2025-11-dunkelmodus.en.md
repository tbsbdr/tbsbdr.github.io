---
draft: true # temporär ausgeblendet
date: 2025-11-11
title: "Dark mode"
kicker: "OpenCloud Feature Drop · Dark mode"
description: "Since OpenCloud 3.2.0, the default theme includes a dark variant that follows the operating system setting or can be chosen explicitly in your account. In 3.6.0 the date picker turns dark too, and with 3.7.0 Collabora opens documents in the same mode as OpenCloud. If you work in dark mode, you're no longer blinded by a white surface when you open a spreadsheet or set an expiration date."
teaser: "No more white flash when you open a spreadsheet. OpenCloud goes dark, including the date picker and Collabora."
themen: [OpenCloud, UX, a11y]
image: images/posts/dunkelmodus.svg
slug: dark-mode
aliases: [/2025/11/dark-mode/]
---

Many people have set their operating system to dark. Some work in the evening or in dimly lit rooms and find bright surfaces tiring. For others it isn't a matter of taste: with light sensitivity, migraine or some visual impairments, a large white window is unpleasant or makes longer work difficult. These people know dark interfaces from other software, and they expect one in every new program too.

A dark design only helps if it's carried through, though. A dark file list that jumps to white when you click a date field or open a document can be harder on sensitive eyes than a consistently bright interface, because the eye has to readjust with every switch. That's why OpenCloud introduced dark mode in three steps, from the application frame all the way into the office editor.

## Light, dark or system

With OpenCloud 3.2.0, the bundled theme includes a dark design alongside the light one (opencloud#1188). In your account, under “Theme”, there are three options: “Auto (same as system)”, “Light Theme” and “Dark Theme”. The automatic option is the default. When the page loads, it reads whether the operating system or browser prefers a dark mode and picks the matching design. So if you don't set anything, you get the appearance you're used to on your device. A fixed choice is stored in the browser and therefore applies to that device, not to your account across all devices.

{{< klickstrecke "Choosing a theme" >}}

{{< schritt src="/images/posts/dunkelmodus/theme-auswahl.png" alt="“Theme” row in the settings with the text “Select your favorite theme” and the selection “Auto (same as system)”." >}}In the account settings under “Preferences” there's the “Theme” row, set to “Auto (same as system)” by default.{{< /schritt >}}

{{< schritt src="/images/posts/dunkelmodus/theme-optionen.png" alt="Expanded selection with “Auto (same as system)”, “Light Theme” and “Dark Theme”." >}}The selection offers “Auto (same as system)”, “Light Theme” and “Dark Theme”.{{< /schritt >}}

{{< schritt src="/images/posts/dunkelmodus/konto-dunkel.png" alt="The “Preferences” page in the dark theme with “Dark Theme” selected; the logo in the top left is white." >}}After choosing “Dark Theme”, the interface switches immediately, logo included.{{< /schritt >}}

{{< /klickstrecke >}}

The colors aren't picked by hand. Since 2.0.0, OpenCloud builds its palette from Material Design color roles, which can be derived from a single base color. Along with dark mode, color tweaks in the interface that deviated from the generated scheme were removed (web#912), and the light theme's colors were aligned with the generated scheme. Both variants now follow the same rules. In the dark theme, text in `#e1e3e4` sits on `#191c1d`, a contrast ratio of about 13:1. The accent color `#5cd5fb` reaches about 10:1 on this background, and de-emphasized text in `#bfc8cc` also about 10:1. WCAG requires at least 4.5:1 for normal text. The logo changes too: in the dark theme, OpenCloud shows a white version.

{{< figure src="/images/posts/dunkelmodus/marketing-hell.png" width="720" alt="Space “Marketing” in OpenCloud 3.7.0 in the light theme: tiles with a folder, PDF, document, presentation and photos, a petrol header bar with a light purple logo." caption="The “Marketing” space in the light theme (OpenCloud 3.7.0)." >}}

{{< figure src="/images/posts/dunkelmodus/marketing-dunkel.png" width="720" alt="The same space in the dark theme: dark surfaces, light text, the logo in the top left in white." caption="The same space in the dark theme, with a white logo (OpenCloud 3.7.0)." >}}

For operators with their own branding, one restriction matters. The account selection shows the themes listed in `theme.json`. A dark design only exists if the file contains an entry with `"isDark": true`. If you created a custom theme based on the old file before 3.2.0, you'll keep getting only the light variant unless you add that entry, even when the system is set to dark. The bundled theme can serve as a template.

## Dark mode in the date picker

How consistent a dark mode is shows in the corners. Soon after 3.2.0 came a report that the date picker stayed light in dark mode (web#1224). The date picker appears in several places: for a link's expiration date, for the modification date filter in search, for a share's expiration date and when creating an app token. With 3.6.0, it follows the chosen theme (web#1235).

There is one limitation. The calendar popup is a browser element that OpenCloud can only switch through the CSS property `color-scheme`. Chromium-based browsers and Safari honor it; Firefox still shows the calendar in light mode. The component's documentation says so as well.

## Dark mode in Collabora

The biggest break was in the office suite. If you worked in OpenCloud in dark mode and opened a document, Collabora used to appear in light mode, and you had to switch it yourself there. The request had been an issue in the project since May 2025 (web#705): Collabora should follow the OpenCloud setting, and its own dark mode toggle should go away.

{{< figure src="/images/posts/dunkelmodus/collabora-hell-3.6.png" width="720" alt="OpenCloud 3.6.0 in the dark theme with the document “Offer.odt” open: the OpenCloud header bar is dark, Collabora below it has a blue menu bar, a light toolbar and a white document." caption="Up to 3.6: a dark interface, but Collabora opens light (OpenCloud 3.6.0)." >}}

3.7.0 implements this (web#1376). When opening a document, OpenCloud passes the current mode to Collabora as a preset, `UITheme=dark` or `UITheme=light`. The dark mode toggle in the Collabora interface is hidden so that there's only one place to choose the design. OpenCloud was already passing the header bar color to Collabora before, so editor and frame match.

{{< video src="/images/posts/dunkelmodus/collabora-dunkel.mp4" poster="/images/posts/dunkelmodus/collabora-dunkel-poster.png" >}}Since 3.7.0: clicking “Offer.odt” in the dark file list, Collabora opens dark right away. The file highlight was added for the recording; Collabora's welcome window only appears the first time you open it (OpenCloud 3.7.0).{{< /video >}}

{{< figure src="/images/posts/dunkelmodus/ansicht-3.6.png" width="720" alt="“View” tab in Collabora under OpenCloud 3.6.0 with the “Dark Mode” button highlighted." caption="Up to 3.6: Collabora has its own “Dark Mode” toggle under “View” (OpenCloud 3.6.0)." >}}

{{< figure src="/images/posts/dunkelmodus/ansicht-3.7.png" width="720" alt="“View” tab in Collabora under OpenCloud 3.7.0 in the dark theme: the “Dark Mode” toggle is missing, and “Invert Background” is in its place." caption="Since 3.7.0: the toggle is hidden, and the design comes from OpenCloud (OpenCloud 3.7.0)." >}}

Because the mode is passed when a document opens, a theme change only affects Collabora with the next document you open. The handover is built for Collabora; other editors don't receive the mode.

## One setting for all apps

With 3.7.0, you set once whether you want to work in light or dark mode, or leave it to the operating system. The choice then applies in the file list, in dialogs and in the office document. Nobody has to turn anything on: operators using the bundled theme get dark mode with the update. If you maintain your own theme, add a dark entry to `theme.json`.

Two gaps remain. The date picker in Firefox is still light, and a fixed theme choice only applies to the browser where it was made.

## Sources

- [Release notes OpenCloud 3.2.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.2.0), GitHub
- [Release notes OpenCloud 3.6.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.6.0), GitHub
- [Release notes OpenCloud 3.7.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.7.0), GitHub
- [feat(web): add dark mode and adjust light theme colors](https://github.com/opencloud-eu/opencloud/pull/1188), GitHub
- [feat: revert material design color hacks](https://github.com/opencloud-eu/web/pull/912), GitHub
- [Datepicker does not follow dark mode styling](https://github.com/opencloud-eu/web/issues/1224), GitHub
- [feat: add dark mode for OcDatePicker](https://github.com/opencloud-eu/web/pull/1235), GitHub
- [Collabora: Use dark/light mode automatically based on user preference](https://github.com/opencloud-eu/web/issues/705), GitHub
- [feat(external): respect light/dark theme in Collabora](https://github.com/opencloud-eu/web/pull/1376), GitHub
- [Web UI theme store (web v3.2.0)](https://github.com/opencloud-eu/web/blob/v3.2.0/packages/web-pkg/src/composables/piniaStores/theme.ts), GitHub
- [Account settings](https://docs.opencloud.eu/docs/user/general/account-settings), OpenCloud Docs
