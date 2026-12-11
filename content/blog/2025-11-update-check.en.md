---
draft: true # temporär ausgeblendet
date: 2025-11-18
title: "In-app update notice"
kicker: "OpenCloud Feature Drop · Update check"
description: "With a rented cloud service, the provider takes care of updates; if you run it yourself, you have to notice them. Since OpenCloud 3.6.0, the web interface checks on load whether a newer version exists and shows the result unobtrusively below the version number. It transmits the version number, the release channel and a SHA-256 hash of the server URL. The check is on by default and can be switched off with `FRONTEND_CHECK_FOR_UPDATES=false`."
teaser: "If you run it yourself, updates are easy to miss. Since 3.6.0, OpenCloud shows new versions. What it sends and how to turn it off."
themen: [OpenCloud, Tech]
image: images/posts/update-check.svg
slug: update-check
aliases: [/2025/11/update-check/]
---

If you store files with a large provider, you don't think about updates. The provider rolls them out, and the next morning the interface looks a little different. In a club, a family or a small office where the cloud runs on its own servers, that work falls to the operators. Updates are easy to forget, because nothing breaks if you put them off. A server that hasn't been updated for months keeps working, it just lacks bug fixes and security patches. Without regularly checking the release page on GitHub or subscribing to a feed, nobody notices.

For self-hosting not to take more effort than a rented service, OpenCloud itself has to tell you when a new version is available.

## Two channels: Rolling and Production

Since version 1.0.0 in February 2025, OpenCloud has been published as a rolling release every three weeks. The 1.0.0 release notes state this cadence and point out that rolling releases are not intended for production use. For production there is the Production channel, whose first version, 2.0.0, came out in March 2025 and which, according to the release lifecycle in the documentation, gets a new major version roughly every six months, with patch releases in between. Rolling delivers new features early and is tested automatically; Production goes through full quality assurance and comes with professional support.

Between 1.0.0 and 3.7.0, that added up to 14 rolling releases. If you want to stay on this channel, you should update about every three weeks. That is exactly where a notice in the interface helps.

## Notice in the web UI

With OpenCloud 3.6.0, the bottom of the left sidebar shows below the version number whether there is something new. While the check runs, it shows “Checking for updates”, then either “Up to date” with a check mark or “Version x.y.z available”. Clicking this notice opens the release notes for the new version. There are no banners, pop-ups or email reminders; the information sits where you also read your own version.

{{< klickstrecke "The three states in the sidebar" >}}
{{< schritt src="/images/posts/update-check/seitenleiste-1-checking.png" alt="Bottom of the sidebar: “OpenCloud 3.7.0”, below it “Checking for updates” with a loading spinner." >}}While the check runs: “Checking for updates”.{{< /schritt >}}
{{< schritt src="/images/posts/update-check/seitenleiste-aktuell.png" alt="Bottom of the sidebar: “OpenCloud 3.7.0”, below it “Up to date” with a check mark." >}}No newer version: “Up to date”. This is how it looked on November 18, 2025 with 3.7.0 (update server response recreated).{{< /schritt >}}
{{< schritt src="/images/posts/update-check/seitenleiste-verfuegbar.png" alt="Bottom of the sidebar: “OpenCloud 3.7.0”, below it “Version 4.0.0 available” with a refresh icon." >}}If there is a newer version, it appears as a link, and a click opens the release notes. Simulated: the update server response was recreated for the screenshot, with 4.0.0 as the actual next version.{{< /schritt >}}
{{< /klickstrecke >}}

Narrow screens have no sidebar, so at first the check didn't run there at all (issue web#1317). Still within 3.6.0, the notice was added to the mobile navigation (web#1323). OpenCloud 3.7.0 also shows it in the admin settings on the “General” page below the server version (web#1455).

The check runs once when the interface loads, not at regular intervals. Which channel it queries is determined by the server's edition from `OC_EDITION`; if that isn't set, the interface compares against the Rolling channel. It compares versions according to Semantic Versioning, ignoring build metadata after a `+`.

{{< figure src="/images/posts/update-check/admin-verfuegbar.png" width="350" alt="Admin settings, “Info” section: “Version 3.7.0”, below it “Version 4.0.0 available”." caption="The same notice appears in the admin settings under “General” (update server response simulated)." >}}

## Privacy: version, edition, hash

The request goes to `https://update.opencloud.eu/server.json` and contains three parameters:

- `version`: the server's version number, for example `3.7.0`
- `edition`: the channel, `rolling` unless configured otherwise
- `server`: a SHA-256 hash of the server URL, as a hex string

At first, the server URL was sent in plain text. This was changed before the 3.6.0 release (web#1311, issue web#1308); since then only the hash is in the request. That makes it possible to count how many instances run a version without storing their addresses. A hash is not anonymization, though: anyone who knows a particular URL can compute its hash and compare it with the stored ones.

Usernames, files or contents are not part of the request. But it comes from the browser, not from the server. So, as with any request from the browser, the update server sees the IP address and the browser's usual headers. Because the request goes to a different domain, the browser also sends the address of the OpenCloud instance in the `Origin` header. The check is triggered every time the interface loads after sign-in and when someone opens a public link, so it runs for everyone who uses OpenCloud in the browser, not just admins.

## Switching it off and CSP

The check is on by default. You can switch it off for the whole instance with the environment variable `FRONTEND_CHECK_FOR_UPDATES=false` on the OpenCloud service; in the configuration file the setting is called `check_for_updates`. The server passes the value to the web interface via the `check-for-updates` capability. If it is `false`, the browser makes no request to the update server and hides the notice.

For the browser to be allowed to reach the update server, `https://update.opencloud.eu/` has to be listed under `connect-src` in the Content Security Policy. The opencloud-compose CSP file has included the entry since October 2025. The built-in default CSP of 3.6.0 and 3.7.0 does not include it. Without your own CSP file, 3.6.0 therefore shows “Version check failed”. Since 3.7.0, the interface hides the notice if the check fails and only shows the version number (web#1455, issue web#1454). If you want to use the check, add the entry to your own CSP file and load it via `PROXY_CSP_CONFIG_FILE_LOCATION`.

{{< figure src="/images/posts/update-check/vorher-3.6-check-failed.png" width="360" alt="Bottom of the sidebar: “OpenCloud 3.6.0”, below it “Version check failed” with a crossed-out circle." caption="Before: 3.6.0 with the built-in default CSP reports “Version check failed”." >}}

{{< figure src="/images/posts/update-check/nachher-3.7-ausgeblendet.png" width="360" alt="Bottom of the sidebar shows only “OpenCloud 3.7.0”, with no notice below it." caption="After: 3.7.0 with the same default CSP shows only the version number." >}}

The check only reports that a new version exists. It doesn't install it and doesn't distinguish between regular and security-critical updates. The update itself remains a step for the operator, with opencloud-compose usually a new image and a restart.

## Sources

- [OpenCloud 1.0.0 Release Notes](https://github.com/opencloud-eu/opencloud/releases/tag/v1.0.0), GitHub
- [OpenCloud 3.6.0 Release Notes](https://github.com/opencloud-eu/opencloud/releases/tag/v3.6.0), GitHub
- [OpenCloud 3.7.0 Release Notes](https://github.com/opencloud-eu/opencloud/releases/tag/v3.7.0), GitHub
- [Inform Users about new OpenCloud version](https://github.com/opencloud-eu/web/issues/1158), GitHub
- [feat: add update check](https://github.com/opencloud-eu/web/pull/1264), GitHub
- [feat: send server url sha256 encoded to update server](https://github.com/opencloud-eu/web/pull/1311), GitHub
- [feat: add update check for mobile view](https://github.com/opencloud-eu/web/pull/1323), GitHub
- [feat: hide update check if server is not available, show update check in admin settings](https://github.com/opencloud-eu/web/pull/1455), GitHub
- [chore: add config for capability CheckForUpdates](https://github.com/opencloud-eu/opencloud/pull/1556), GitHub
- [chore: add update server to csp.yaml](https://github.com/opencloud-eu/opencloud-compose/commit/6be2c824eac5d2485884ce1d58c94add35318c37), GitHub
- [Release Lifecycle](https://docs.opencloud.eu/docs/admin/resources/lifecycle), OpenCloud Docs
