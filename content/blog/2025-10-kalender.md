---
date: 2025-10-30
title: "Kalender und Kontakte in OpenCloud mit CalDAV und CardDAV"
kicker: "OpenCloud Feature Drop · Kalender"
description: "Wer seine Dateien aus der Hand großer Anbieter holt, hat Termine und Adressen oft noch dort liegen. Seit 2.3.0 kann OpenCloud den freien CalDAV- und CardDAV-Server Radicale hinter seiner eigenen Anmeldung betreiben, sodass jeder Benutzer einen persönlichen Kalender und ein Adressbuch bekommt. Seit 3.0.0 zeigt die Kontoseite die Zugangsdaten für Thunderbird, Apple Kalender und andere Programme, seit 3.6.0 führt ein eigener Eintrag im App-Switcher dorthin. Eine Kalenderansicht im Browser bringt OpenCloud nicht mit und Radicale muss der Betreiber ausdrücklich einschalten."
teaser: "Termine und Adressen gehören zu den Dateien. So betreibt OpenCloud CalDAV und CardDAV mit Radicale und so verbindest du Thunderbird oder Apple Kalender."
themen: [OpenCloud, Souveränität, Tech]
image: images/posts/kalender.svg
slug: kalender
aliases: [/2025/10/kalender/]
---

Wer eine eigene Cloud betreibt, um unabhängig zu sein, merkt schnell, dass Dateien nur ein Teil davon sind. Der Zahnarzttermin, die Elternabende und die Telefonnummern der Kollegen liegen bei vielen weiter in einem Konto bei Google, Apple oder Microsoft. Der Wunsch, auch das auf den eigenen Server zu holen, kam früh. Die User Story [opencloud#206](https://github.com/opencloud-eu/opencloud/issues/206) formuliert ihn so: Als Benutzer will ich OpenCloud als Backend für Kalender und Kontakte nutzen, um von Big Tech unabhängig zu sein. 13 Daumen nach oben hat sie auf GitHub gesammelt.

## Radicale statt Eigenbau

Für Kalender und Adressbücher gibt es seit Langem offene Standards: CalDAV und CardDAV. Thunderbird, Apple Kalender und Kontakte auf Mac und iPhone, unter Android etwa DAVx⁵ und viele andere Programme sprechen sie. Einen eigenen Kalenderserver zu schreiben, hätte bedeutet, eine bewährte Lösung nachzubauen. Das Team hat sich deshalb für [Radicale](https://radicale.org) entschieden, einen kleinen quelloffenen CalDAV- und CardDAV-Server in Python. In der Diskussion zu opencloud#206 stand auch Baïkal zur Wahl. Den Ausschlag gab, dass sich Radicale bei Anmeldung und Erweiterungen flexibler einbinden lässt.

Radicale speichert Termine, Aufgaben und Kontakte, OpenCloud kümmert sich um die Anmeldung und reicht Anfragen weiter. Dafür kann der Proxy von OpenCloud seit 2.3.0 an einzelne Routen zusätzliche Header anhängen ([opencloud#756](https://github.com/opencloud-eu/opencloud/pull/756)). Im mitgelieferten Beispiel leitet er die Pfade `/caldav/` und `/carddav/` sowie `/.well-known/caldav` und `/.well-known/carddav` an den Radicale-Container weiter und setzt dabei den Header `X-Remote-User` mit der ID des angemeldeten Benutzers. Radicale ist auf `type = http_x_remote_user` eingestellt und vertraut dieser Angabe. Eine zweite Benutzerverwaltung entsteht dadurch nicht: Wer sich bei OpenCloud anmelden darf, hat auch einen Kalender und wer gesperrt wird, kommt auch an seine Termine nicht mehr heran.

Beim ersten Zugriff legt Radicale für jeden Benutzer einen „Personal Calendar“ für Termine, Notizen und Aufgaben (`VEVENT`, `VJOURNAL`, `VTODO`) und ein „Personal Address Book“ an. Die meisten Programme finden beides daher ohne weitere Einrichtung.

## Einrichtung mit Thunderbird & Co.

Radicale läuft nicht von selbst mit. Mit 2.3.0 kam es als Baustein in das Deployment-Beispiel `opencloud_full` ([opencloud#773](https://github.com/opencloud-eu/opencloud/pull/773)), mit 3.6.0 liegt es im Beispiel [`opencloud-compose`](https://github.com/opencloud-eu/opencloud-compose). Dort ergänzt man in der `.env` die Variable `COMPOSE_FILE` um `radicale/radicale.yml`, zum Beispiel:

```bash
COMPOSE_FILE=docker-compose.yml:traefik/opencloud.yml:radicale/radicale.yml
```

Nach `docker compose up -d` startet ein zusätzlicher Container mit dem Image `opencloudeu/radicale` und OpenCloud übernimmt die Routen. Seine Daten legt Radicale standardmäßig in einem Docker-Volume ab, mit `RADICALE_DATA_DIR` lässt sich stattdessen ein lokales Verzeichnis angeben. Die [Anleitung in der Doku](https://github.com/opencloud-eu/docs/blob/be5f0bc3313e40c0b54c03e4fe6bc925361ce236/docs/admin/configuration/radicale-integration.md) beschreibt die Schritte und nennt 2.3.0 als Mindestversion.

Auf der Seite der Nutzer reicht ein App-Token. Nur wenige Kalenderprogramme beherrschen eine Anmeldung über OpenID Connect, deshalb melden sie sich mit Benutzername und einem App-Token als Passwort an. App-Tokens erzeugt man in den Kontoeinstellungen, der Proxy akzeptiert sie in der Grundeinstellung (`PROXY_ENABLE_APP_AUTH` ist standardmäßig `true`). Als Server-Adresse genügt die Adresse der OpenCloud selbst, etwa `https://cloud.example.com`. Über die `.well-known`-Pfade finden Thunderbird oder Apple Kalender Kalender und Adressbuch dann von allein.

{{< klickstrecke "App-Token für das Kalenderprogramm anlegen" >}}

{{< schritt src="/images/posts/kalender/app-tokens-seite.png" alt="Kontoeinstellungen in OpenCloud 3.6.0 mit der Navigation links und der Seite „App Tokens“: Schaltfläche „New“, darunter „No app tokens available.“" >}}In den Kontoeinstellungen öffnet man „App Tokens“ und klickt auf „New“.{{< /schritt >}}

{{< schritt src="/images/posts/kalender/app-token-neu.png" alt="Dialog „Create a new app token“ mit der Notiz „Thunderbird Laptop“ und einem Ablaufdatum." >}}Eine Notiz sagt später, wofür das Token gedacht ist; das Ablaufdatum ist freiwillig.{{< /schritt >}}

{{< schritt src="/images/posts/kalender/app-token-angezeigt.png" alt="Dialog mit dem Hinweis, dass das Token nur dieses eine Mal angezeigt wird; das Token selbst ist für die Aufnahme unkenntlich gemacht, darunter das Ablaufdatum und „Close“." >}}Das Token erscheint genau einmal. Es kommt als Passwort ins Kalenderprogramm (hier für die Aufnahme unkenntlich gemacht).{{< /schritt >}}

{{< /klickstrecke >}}

## Kalender im App-Switcher

Damit Nutzer ihre Zugangsdaten nicht in der Doku suchen müssen, hat die Kontoseite seit 3.0.0 ein Feld „Calendar“ ([web#693](https://github.com/opencloud-eu/web/pull/693)). Es zeigt die Server-Adresse und den Benutzernamen, beide mit einem Knopf zum Kopieren, und den Hinweis, dass als Passwort ein App-Token dient. Ob Radicale eingerichtet ist, prüft die Oberfläche selbst: Sie ruft `/.well-known/caldav` auf und blendet das Feld nur ein, wenn die Anfrage bei `/caldav` ankommt.

Gereicht hat das nicht. Auf der FrOSCon 2025 gehörte „Habt ihr einen Kalender?“ zu den häufigsten Fragen am Stand und selbst ein Redakteur, der OpenCloud kannte, wusste nichts von der Funktion ([web#1119](https://github.com/opencloud-eu/web/issues/1119)). Das Feld stand ganz unten auf einer langen Kontoseite und auf der öffentlichen Demo war Radicale nicht eingeschaltet.

{{< figure src="/images/posts/kalender/kontoseite-3.5.png" width="640" alt="Die lange Kontoseite „My Account“ in OpenCloud 3.5.0: Profil, Einstellungen, Erweiterungen, GDPR und App-Tokens, ganz unten der markierte Bereich „Calendar“ mit CalDAV-URL und Benutzername." caption="Bis 3.5: Das Feld „Calendar“ steht ganz unten auf der Kontoseite (OpenCloud 3.5.0, Markierung für den Post ergänzt)." >}}

Mit 3.6.0 ist die Kontoseite in eigene Unterseiten mit einer Navigation links aufgeteilt ([web#1200](https://github.com/opencloud-eu/web/pull/1200)). Der Kalender hat dort eine eigene Seite und der App-Switcher oben links bekommt einen Eintrag „Calendar“, der direkt dorthin führt. Ist Radicale nicht eingerichtet, sagt die Seite das und verlinkt die Anleitung zum Einschalten. So erfahren auch Nutzer einer Instanz ohne Kalender, dass es die Funktion gibt, und können ihren Admin darauf ansprechen.

{{< klickstrecke "Seit 3.6.0: vom App-Switcher zu den Zugangsdaten" >}}

{{< schritt src="/images/posts/kalender/app-switcher-calendar.png" alt="Geöffneter App-Switcher oben links mit den Einträgen „Files“, „Text Editor“ und hervorgehoben „Calendar“." >}}Im App-Switcher oben links steht jetzt „Calendar“.{{< /schritt >}}

{{< schritt src="/images/posts/kalender/kalenderseite-3.6.png" alt="Kontoeinstellungen in OpenCloud 3.6.0 mit der Navigation links (Profile, Preferences, Extensions, Calendar, GDPR, App Tokens) und der Seite „Calendar“ mit CalDAV-URL, Benutzername und dem Hinweis auf das App-Token." >}}Der Eintrag führt auf die eigene Seite „Calendar“ in den Kontoeinstellungen.{{< /schritt >}}

{{< schritt src="/images/posts/kalender/kopieren-haken.png" alt="Zeilen „CalDAV URL“ und „Username“; neben „Copy CalDAV URL“ steht nach dem Klick ein Haken statt des Kopiersymbols." >}}Nach dem Kopieren zeigt der Knopf kurz einen Haken, eine eigene Meldung gibt es nicht.{{< /schritt >}}

{{< /klickstrecke >}}

{{< figure src="/images/posts/kalender/kalenderseite-ohne-radicale.png" width="690" alt="Seite „Calendar“ in OpenCloud 3.6.0 ohne Radicale: Hinweis „The calendar is not yet configured on your system, in order to learn how to enable click“, darunter trotzdem CalDAV-URL und Benutzername." caption="Ohne Radicale meldet die Seite, dass der Kalender nicht eingerichtet ist. In 3.6.0 endet der Satz allerdings mit „click“, ohne Link, und die Zugangsdaten stehen trotzdem darunter." >}}

## Grenzen

Termine sieht und bearbeitet man in Thunderbird, Apple Kalender oder einer Android-App. Eine Kalender- oder Adressbuchansicht im Browser bringt OpenCloud nicht mit, die Seite im App-Switcher zeigt nur die Zugangsdaten. Die Weboberfläche von Radicale ist im Beispiel abgeschaltet. Wer sie etwa zum Import einer bestehenden Kalenderdatei braucht, findet in der Proxy-Konfiguration eine auskommentierte Route und muss in der Radicale-Konfiguration `type` unter `[web]` auf `internal` setzen.

Kalender und Adressbücher gehören jeweils einem Benutzer und lassen sich nicht mit anderen teilen. Gemeinsame Team- oder Raumkalender sind damit nicht möglich. Im Beispiel `opencloud-compose` ist die Funktion ausgeschaltet, der Betreiber muss sie selbst einschalten.

Für Organisationen gilt eine weitere Einschränkung. Laut Doku ist die Kalender- und Kontaktfunktion bis auf Weiteres für Nicht-Kunden gedacht. Sie ist nicht Teil der Business-Lizenz, es gibt keinen professionellen Support, gepflegt wird sie nach bestem Bemühen und ohne Gewähr.

Wer zu Hause, im Verein oder im kleinen Büro eine eigene Cloud betreibt, braucht dafür einen zusätzlichen Container, eine Zeile in der `.env` und pro Gerät ein App-Token. Danach liegen Termine und Kontakte auf demselben Server wie die Dateien.

## Quellen

- [Calendar and Contacts Backend Integration (opencloud#206)](https://github.com/opencloud-eu/opencloud/issues/206), GitHub
- [deployment: Adapt opencloud_full to include radicale (opencloud#773)](https://github.com/opencloud-eu/opencloud/pull/773), GitHub
- [proxy(router): Allow to set some outgoing headers (opencloud#756)](https://github.com/opencloud-eu/opencloud/pull/756), GitHub
- [feat: Added CalDAV URL to the Accountpage (web#693)](https://github.com/opencloud-eu/web/pull/693), GitHub
- [Make Calendar feature easier to find in the interface (web#1119)](https://github.com/opencloud-eu/web/issues/1119), GitHub
- [enhancement: redesign account page (web#1200)](https://github.com/opencloud-eu/web/pull/1200), GitHub
- [Calendar and Contacts Integration with Radicale](https://github.com/opencloud-eu/docs/blob/be5f0bc3313e40c0b54c03e4fe6bc925361ce236/docs/admin/configuration/radicale-integration.md), OpenCloud Docs
- [opencloud-compose README](https://github.com/opencloud-eu/opencloud-compose/blob/f5df55fedc4d6b02ecd3b7dd9b87a0f8eba3702a/README.md), GitHub
- [Releasenotes OpenCloud 2.3.0](https://github.com/opencloud-eu/opencloud/releases/tag/v2.3.0), GitHub
- [Releasenotes OpenCloud 3.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.0.0), GitHub
- [Releasenotes OpenCloud 3.6.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.6.0), GitHub
