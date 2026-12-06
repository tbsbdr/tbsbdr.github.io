---
date: 2025-10-30
title: "Calendar and contacts in OpenCloud with CalDAV and CardDAV"
kicker: "OpenCloud Feature Drop · Calendar"
description: "If you move your files away from the big providers, your appointments and addresses often stay behind with them. Since 2.3.0, OpenCloud can run the free CalDAV and CardDAV server Radicale behind its own login, so every user gets a personal calendar and address book. Since 3.0.0, the account page shows the credentials for Thunderbird, Apple Calendar and other programs, and since 3.6.0 a dedicated entry in the app switcher leads there. OpenCloud does not include a calendar view in the browser, and the operator has to turn Radicale on explicitly."
teaser: "Your calendar and contacts belong next to your files. How OpenCloud runs CalDAV and CardDAV with Radicale, and how to connect Thunderbird or Apple Calendar."
themen: [OpenCloud, Sovereignty, Tech]
image: images/posts/kalender.svg
slug: calendar
aliases: [/2025/10/calendar/]
---

If you run your own cloud to be independent, you soon notice that files are only part of the picture. For many people, the dentist appointment, parent-teacher evenings and colleagues' phone numbers still live in an account with Google, Apple or Microsoft. The wish to bring those onto your own server came up early. The user story [opencloud#206](https://github.com/opencloud-eu/opencloud/issues/206) puts it like this: as a user, I want to use OpenCloud as the backend for calendar and contacts to be independent of Big Tech. It has collected 13 thumbs-up on GitHub.

## Radicale instead of a custom build

Calendars and address books have had open standards for a long time: CalDAV and CardDAV. Thunderbird, Apple Calendar and Contacts on Mac and iPhone, DAVx⁵ on Android and many other programs speak them. Writing a calendar server from scratch would have meant rebuilding a proven solution. The team therefore chose [Radicale](https://radicale.org), a small open source CalDAV and CardDAV server written in Python. Baïkal was also considered in the discussion on opencloud#206. The deciding factor was that Radicale is more flexible to integrate in terms of authentication and extensions.

Radicale stores events, tasks and contacts; OpenCloud handles login and forwards requests. For this, since 2.3.0 the OpenCloud proxy can add extra headers to individual routes ([opencloud#756](https://github.com/opencloud-eu/opencloud/pull/756)). In the bundled example, it forwards the paths `/caldav/` and `/carddav/` as well as `/.well-known/caldav` and `/.well-known/carddav` to the Radicale container and sets the `X-Remote-User` header to the ID of the logged-in user. Radicale is configured with `type = http_x_remote_user` and trusts that value. This doesn't create a second user management: anyone allowed to log in to OpenCloud also has a calendar, and anyone who gets locked out loses access to their appointments as well.

On first access, Radicale creates a “Personal Calendar” for events, notes and tasks (`VEVENT`, `VJOURNAL`, `VTODO`) and a “Personal Address Book” for each user. Most programs therefore find both without further setup.

## Setup with Thunderbird and other clients

Radicale doesn't run out of the box. With 2.3.0 it was added as a building block to the `opencloud_full` deployment example ([opencloud#773](https://github.com/opencloud-eu/opencloud/pull/773)), and with 3.6.0 it is part of the [`opencloud-compose`](https://github.com/opencloud-eu/opencloud-compose) example. There you add `radicale/radicale.yml` to the `COMPOSE_FILE` variable in `.env`, for example:

```bash
COMPOSE_FILE=docker-compose.yml:traefik/opencloud.yml:radicale/radicale.yml
```

After `docker compose up -d`, an additional container with the `opencloudeu/radicale` image starts, and OpenCloud takes over the routes. By default Radicale stores its data in a Docker volume; with `RADICALE_DATA_DIR` you can specify a local directory instead. The [guide in the docs](https://github.com/opencloud-eu/docs/blob/be5f0bc3313e40c0b54c03e4fe6bc925361ce236/docs/admin/configuration/radicale-integration.md) describes the steps and lists 2.3.0 as the minimum version.

On the user side, an app token is all it takes. Only a few calendar programs support login via OpenID Connect, so they sign in with the username and an app token as the password. You create app tokens in the account settings, and the proxy accepts them by default (`PROXY_ENABLE_APP_AUTH` defaults to `true`). The address of the OpenCloud instance itself is enough as the server address, for example `https://cloud.example.com`. Through the `.well-known` paths, Thunderbird or Apple Calendar then find the calendar and address book on their own.

{{< klickstrecke "Creating an app token for your calendar program" >}}

{{< schritt src="/images/posts/kalender/app-tokens-seite.png" alt="Account settings in OpenCloud 3.6.0 with navigation on the left and the “App Tokens” page: a “New” button, below it “No app tokens available.”" >}}In the account settings, open “App Tokens” and click “New”.{{< /schritt >}}

{{< schritt src="/images/posts/kalender/app-token-neu.png" alt="Dialog “Create a new app token” with the note “Thunderbird Laptop” and an expiration date." >}}A note tells you later what the token is for; the expiration date is optional.{{< /schritt >}}

{{< schritt src="/images/posts/kalender/app-token-angezeigt.png" alt="Dialog noting that the token is shown only this once; the token itself is blurred for the screenshot, below it the expiration date and “Close”." >}}The token appears exactly once. It goes into the calendar program as the password (blurred here for the screenshot).{{< /schritt >}}

{{< /klickstrecke >}}

## Calendar in the app switcher

So that users don't have to dig through the docs for their credentials, the account page has had a “Calendar” section since 3.0.0 ([web#693](https://github.com/opencloud-eu/web/pull/693)). It shows the server address and the username, each with a copy button, and a note that an app token serves as the password. The UI checks by itself whether Radicale is set up: it calls `/.well-known/caldav` and only shows the section if the request ends up at `/caldav`.

That wasn't enough. At FrOSCon 2025, a free and open source software conference in Germany, “Do you have a calendar?” was one of the most frequent questions at the booth, and even a journalist who knew OpenCloud hadn't heard of the feature ([web#1119](https://github.com/opencloud-eu/web/issues/1119)). The section sat at the very bottom of a long account page, and Radicale wasn't turned on in the public demo.

{{< figure src="/images/posts/kalender/kontoseite-3.5.png" width="640" alt="The long “My Account” page in OpenCloud 3.5.0: profile, preferences, extensions, GDPR and app tokens, with the highlighted “Calendar” section with CalDAV URL and username at the very bottom." caption="Up to 3.5: the “Calendar” section sits at the very bottom of the account page (OpenCloud 3.5.0, highlight added for this post)." >}}

With 3.6.0, the account page is split into separate subpages with navigation on the left ([web#1200](https://github.com/opencloud-eu/web/pull/1200)). The calendar has its own page there, and the app switcher at the top left gets a “Calendar” entry that leads straight to it. If Radicale isn't set up, the page says so and links to the guide for enabling it. That way, even users of an instance without a calendar learn that the feature exists and can ask their admin about it.

{{< klickstrecke "Since 3.6.0: from the app switcher to the credentials" >}}

{{< schritt src="/images/posts/kalender/app-switcher-calendar.png" alt="Open app switcher at the top left with the entries “Files”, “Text Editor” and, highlighted, “Calendar”." >}}The app switcher at the top left now lists “Calendar”.{{< /schritt >}}

{{< schritt src="/images/posts/kalender/kalenderseite-3.6.png" alt="Account settings in OpenCloud 3.6.0 with navigation on the left (Profile, Preferences, Extensions, Calendar, GDPR, App Tokens) and the “Calendar” page with CalDAV URL, username and the note about the app token." >}}The entry leads to the dedicated “Calendar” page in the account settings.{{< /schritt >}}

{{< schritt src="/images/posts/kalender/kopieren-haken.png" alt="Rows “CalDAV URL” and “Username”; after the click, a checkmark replaces the copy icon next to “Copy CalDAV URL”." >}}After copying, the button briefly shows a checkmark; there is no separate notification.{{< /schritt >}}

{{< /klickstrecke >}}

{{< figure src="/images/posts/kalender/kalenderseite-ohne-radicale.png" width="690" alt="“Calendar” page in OpenCloud 3.6.0 without Radicale: the notice “The calendar is not yet configured on your system, in order to learn how to enable click”, with CalDAV URL and username still shown below." caption="Without Radicale, the page reports that the calendar isn’t set up. In 3.6.0, though, the sentence ends with “click” and no link, and the credentials are still listed below." >}}

## Limitations

You view and edit appointments in Thunderbird, Apple Calendar or an Android app. OpenCloud doesn't include a calendar or address book view in the browser; the page in the app switcher only shows the credentials. Radicale's web interface is disabled in the example. If you need it, for instance to import an existing calendar file, you'll find a commented-out route in the proxy configuration and have to set `type` under `[web]` to `internal` in the Radicale configuration.

Calendars and address books each belong to one user and can't be shared with others. Shared team or room calendars are therefore not possible. In the `opencloud-compose` example the feature is turned off, and the operator has to turn it on.

Organizations face one more restriction. According to the docs, the calendar and contacts feature is intended for non-customers until further notice. It is not part of the Business license, there is no professional support, and it is maintained on a best-effort basis without warranty.

If you run your own cloud at home, in a club or in a small office, all you need is an additional container, one line in `.env` and an app token per device. After that, your appointments and contacts live on the same server as your files.

## Sources

- [Calendar and Contacts Backend Integration (opencloud#206)](https://github.com/opencloud-eu/opencloud/issues/206), GitHub
- [deployment: Adapt opencloud_full to include radicale (opencloud#773)](https://github.com/opencloud-eu/opencloud/pull/773), GitHub
- [proxy(router): Allow to set some outgoing headers (opencloud#756)](https://github.com/opencloud-eu/opencloud/pull/756), GitHub
- [feat: Added CalDAV URL to the Accountpage (web#693)](https://github.com/opencloud-eu/web/pull/693), GitHub
- [Make Calendar feature easier to find in the interface (web#1119)](https://github.com/opencloud-eu/web/issues/1119), GitHub
- [enhancement: redesign account page (web#1200)](https://github.com/opencloud-eu/web/pull/1200), GitHub
- [Calendar and Contacts Integration with Radicale](https://github.com/opencloud-eu/docs/blob/be5f0bc3313e40c0b54c03e4fe6bc925361ce236/docs/admin/configuration/radicale-integration.md), OpenCloud Docs
- [opencloud-compose README](https://github.com/opencloud-eu/opencloud-compose/blob/f5df55fedc4d6b02ecd3b7dd9b87a0f8eba3702a/README.md), GitHub
- [Release notes OpenCloud 2.3.0](https://github.com/opencloud-eu/opencloud/releases/tag/v2.3.0), GitHub
- [Release notes OpenCloud 3.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.0.0), GitHub
- [Release notes OpenCloud 3.6.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.6.0), GitHub
