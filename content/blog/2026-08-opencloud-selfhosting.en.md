---
date: 2026-08-15
title: "Your Own File Cloud for 50 Euros: OpenCloud on a Home Server"
kicker: "Talk · FrOSCon 2026"
description: "A used thin client for 50 euros, Docker and a Git repository are all you need for your own file cloud with web office, full-text search, calendar and two-factor login. At FrOSCon 2026, Jannik Stehle and I showed it step by step: move the data to a fixed place, back it up, update it and put it on the internet with Let's Encrypt. Because OpenCloud doesn't need a database for metadata, the backup is a copy command."
teaser: "A 50-euro thin client, Docker, Git: set up your own file cloud, back it up with cp -a, update with three commands and go online with Let's Encrypt."
themen: [Talk, OpenCloud, Tech]
image: images/posts/opencloud-selfhosting.svg
slug: opencloud-self-hosting
---

> **Talk:** “Weg von Dropbox & Co.: Einstieg in OpenCloud Selfhosting” (Leaving Dropbox and co.: getting started with self-hosting OpenCloud), FrOSCon 2026, Bonn-Rhein-Sieg University of Applied Sciences, Sankt Augustin, August 15, 2026, 60 minutes, in German, with Jannik Stehle. [Video on media.ccc.de](https://media.ccc.de/v/froscon2026-3605-weg_von_dropbox_co_einstieg_in_opencloud_selfhosting) · [Video on YouTube](https://www.youtube.com/watch?v=FA5cD0JGXTs)
{.vortrag}

This talk was explicitly for beginners: if you've done a few things on the shell, used SSH and started Docker, you can follow along. Kubernetes and high availability were off the table. Jannik, who works on the OpenCloud web interface, rode shotgun for the technical questions.

## Free writing tools

We started with the quiz question I had asked a year earlier: according to Forbes, who is the richest fictional character? Smaug, the dragon from “The Hobbit”, at 62 billion dollars. The richest real person stood at around 800 billion dollars in August 2026, up from 300 billion a year before. Reality has overtaken fiction.

Every form of centralization threatens the free internet with its open standards, decentralization and net neutrality. Nietzsche wrote: “Our writing tools are also working on our thoughts.” Today the internet is the writing tool a society thinks with. The big platforms decide what gets traction: short, fast, emotional, shareable content is rewarded, slow and complex content is held back. There is no free society without free writing tools. OpenCloud is one of them.

In private, I describe OpenCloud like this: like OneDrive, minus the snooping. More precisely, it's a file cloud written in Go, with no extra database for metadata, a fast, accessible web interface, and 100 percent open source under Apache 2.0 and AGPL. Our goal is to make admins' lives as easy as possible. Self-hosting only has a future if it gets nearly as easy as SaaS.

## A 6-watt thin client

My home server is a used Dell Wyse 5070 with 8 GB of RAM and a nine-year-old quad-core CPU, bought for 50 euros without the SSD. It's massive overkill for OpenCloud, and a Raspberry Pi works too. It runs Ubuntu Server LTS. At idle the system draws about 6 watts, which at 33 cents per kilowatt hour comes to around 17 euros a year.

The OpenCloud core covers files, sharing, spaces and WebDAV. Bigger services run as separate containers next to it. For our example we picked Traefik as a reverse proxy with Let's Encrypt, Collabora as the web office, Apache Tika for full-text search, Keycloak with OpenLDAP for user management and MFA, and Radicale for calendar and contacts.

## Four lines in /etc/hosts

OpenCloud always needs an HTTPS address. For the first start on the home network, we therefore add four names to `/etc/hosts` on the laptop, not on the server, all pointing to the home server's IP: `cloud.opencloud.test`, `collabora.opencloud.test`, `traefik.opencloud.test` and `keycloak.opencloud.test`.

On the server, we install Docker following the official guide, enable it permanently with `systemctl enable docker && systemctl start docker`, and fetch the `opencloud-compose` repository. It contains no program code, only the description of which containers start with which settings.

```bash
mkdir -p /srv/apps && cd /srv/apps
git clone https://github.com/opencloud-eu/opencloud-compose.git
cd opencloud-compose
cp .env.example .env
```

From here on, `.env` is the central configuration file. Under “Keycloak Shared User Directory” it contains a commented-out `COMPOSE_FILE=…` line that defines which building blocks start. We remove the `#`, start with `docker compose up -d`, accept the self-signed certificates in the browser, Keycloak's first, and log in with `admin`/`admin`. Now the file cloud, web office, MFA, calendar and full-text search are running.

## Getting data out of the Docker volume

For now, the files live in an internal Docker volume. One `docker compose down -v` or `docker volume prune`, and everything is gone. We want a regular directory:

```bash
mkdir /srv/apps/opencloud-data
mkdir /srv/apps/opencloud-config
chown -R 1000:1000 /srv/apps/opencloud-config /srv/apps/opencloud-data
chmod -R 0700 /srv/apps/opencloud-config /srv/apps/opencloud-data
```

In `.env` we set the paths in `OC_CONFIG_DIR` and `OC_DATA_DIR`. From now on, every uploaded file ends up in that folder on the server.

## Backup without a database

Why are backups so complicated? When we rebuilt OpenCloud, back then as Infinite Scale, we asked ourselves which component caused the most trouble in the PHP clouds. The clear winner was the database. On upload, a file gets split: the metadata, like name and permissions, goes to the office, the database, and the file itself goes to the warehouse on disk. Both have to stay in sync. We call that the split-brain problem. When one side has problems, the file can't be reached anymore, and that's data loss.

OpenCloud stores the metadata in the file system's extended attributes (xattrs), right on the file. We stapled the paperwork from the office to the boxes in the warehouse. So the backup only needs `opencloud-data`, `opencloud-config` and the `.env`. OpenCloud rebuilds the search index when needed. The simplest way:

```bash
docker compose stop
cp -a /srv/apps/opencloud-config /srv/apps/opencloud-data \
  /srv/apps/opencloud-compose/.env /mnt/backup/
docker compose start
```

The `-a` matters, otherwise the xattrs and with them the metadata are missing. `rsync -aAXH` is better because it only transfers changes. restic is better still: incremental, deduplicated, encrypted, and therefore fine for an off-site target. On ZFS or btrfs you can take a snapshot first, which takes seconds, and the cloud keeps running. But a snapshot sits on the same disk and doesn't replace a backup. Whatever method you use: you back up OpenCloud at the file level.

## Updates in three commands

```bash
git pull
docker compose pull
docker compose up -d
```

Two variables in `.env` control which version you get. `OC_DOCKER_IMAGE` is the release channel: `opencloudeu/opencloud-rolling` for new features, which we on the team also use privately, or the stable release that comes out twice a year and is meant more for commercial use. `OC_DOCKER_TAG` sets the version. Left empty, you get the version pinned in `docker-compose.yml`.

OpenCloud uses semantic versioning, and that's often misunderstood. A change in the last digit is a bug fix, the middle one brings new features and stays compatible. When the first digit jumps, say from 7 to 8, it's a breaking change and you need to read the release notes. Marketing versions like Windows 10 and 11 work the other way around. So my recommendation was `OC_DOCKER_TAG=7`, the current major version in August 2026: all updates within 7, but never an automatic jump to 8.

## Turning off the password requirement

Settings from `docker-compose.yml` can go straight into `.env`. If you need more, create your own file such as `custom/opencloud-extra.yml` and append it to `COMPOSE_FILE`. The most common example: OpenCloud ships as secure as possible, and every public link needs a password. With `OC_SHARING_PUBLIC_SHARE_MUST_HAVE_PASSWORD=false`, links without a password are allowed, and `OC_SHARING_PUBLIC_WRITEABLE_SHARE_MUST_HAVE_PASSWORD=true` keeps the requirement for writable links.

## Leaving the home network

Before the cloud goes on the internet, we change the admin password in Keycloak (login `kcadmin`/`admin`). That's also where you create users and groups and enforce MFA. Then four subdomains go into DNS: `cloud`, `collabora`, `keycloak` and `traefik`. Since the public IP at home changes every few days, I use a dynamic DNS service that my Fritz!Box updates, and I add the names as CNAME records. In `.env`, the names go into `OC_DOMAIN`, `COLLABORA_DOMAIN`, `KEYCLOAK_DOMAIN` and `TRAEFIK_DOMAIN`, `INSECURE=true` gets commented out and `TRAEFIK_ACME_MAIL` gets set.

Let's Encrypt has rate limits. If you get the domain check wrong a few times, you have to wait. So test against the staging server first:

```bash
TRAEFIK_ACME_CASERVER=https://acme-staging-v02.api.letsencrypt.org/directory
```

If the certificate in the browser says “Fake LE Intermediate X1”, the chain works. Then stop the cloud, delete the test certificates with `rm -r certs`, which trips up a lot of people, comment the line out again and restart. You'll get a green padlock: your own file cloud under your own domain, easy to back up, easy to update, with the data at your place.

As a bonus I showed web extensions such as Draw.io, Cast for streaming to a Chromecast, and Arcade, which lets you play legally purchased Super Nintendo games in the browser. To install an extension, unzip the file from the App Store into `config/opencloud/apps` and restart OpenCloud.

## Questions from the audience

Is a virtual machine enough? Yes, one core and 4 GB of RAM are fine for a simple setup. The load comes more from the containers around it, such as Tika with lots of files.

Does OpenCloud really need no database? Not for the metadata. To keep it fast, we use NATS as a cache, but not as permanent storage. Keycloak and Traefik have their own data stores, they are services around the core. Because there's no split brain, devices or programs can write files straight into the folders and OpenCloud shows them. Research computing centers use exactly that.

What about Keycloak's data? The answer from the team: by default, the Keycloak database and LDAP live in named Docker volumes. They belong in the backup, and their paths can also be set in `.env`.

Do users from Keycloak show up in OpenCloud automatically? Yes, the compose repository comes fully wired. Users are created in OpenCloud on their first login, and Entra ID can be connected through Keycloak.

And the family's phone photos? The iOS and Android apps sync in the background. If you only want to back up photos, I also recommended Immich.

How do people around 60 cope with the interface? I told the story of tests with teachers. The task was to open a document in the web office, the menu said “Open in Collabora”, and someone thinking aloud said: “I don't know Collabora, I'm not clicking that.” Since then we know a word like web office has to be there, not a brand name.

Are files stored encrypted? Not by default. On S3 we use encryption at rest. End-to-end encryption was announced for one of the next releases at the time of the talk, with the usual limits: no search, harder collaboration. Someone in the audience added that it's compatible with rclone crypt and shared a tip for dynamic DNS trouble: turn off Wi-Fi on your phone and test over mobile data. Podman isn't supported by the compose repository yet.

## Sources

- [Weg von Dropbox & Co.: Einstieg in OpenCloud Selfhosting (in German)](https://media.ccc.de/v/froscon2026-3605-weg_von_dropbox_co_einstieg_in_opencloud_selfhosting), media.ccc.de
- [Recording of the talk (in German)](https://www.youtube.com/watch?v=FA5cD0JGXTs), OpenCloud, YouTube
- [FrOSCon 2026 schedule](https://programm.froscon.org/2026/events/3605.html), FrOSCon
- [opencloud-compose](https://github.com/opencloud-eu/opencloud-compose), OpenCloud, GitHub
- [Documentation](https://docs.opencloud.eu), OpenCloud
- [Install Docker Engine](https://docs.docker.com/engine/install/), Docker
- [Staging Environment](https://letsencrypt.org/docs/staging-environment/), Let's Encrypt
- [Semantic Versioning 2.0.0](https://semver.org/), semver.org
