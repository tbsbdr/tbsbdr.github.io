---
draft: true # temporär ausgeblendet
date: 2025-11-18
title: "In-App-Hinweis für Updates"
kicker: "OpenCloud Feature Drop · Update-Check"
description: "Bei einem Cloud-Dienst zum Mieten kümmert sich der Anbieter um Updates, wer selbst betreibt, muss sie bemerken. Seit OpenCloud 3.6.0 fragt die Weboberfläche beim Laden ab, ob es eine neuere Version gibt, und zeigt das Ergebnis unauffällig unter der Versionsnummer an. Übertragen werden Versionsnummer, Release-Kanal und ein SHA-256-Hash der Server-URL. Der Check ist standardmäßig eingeschaltet und lässt sich mit `FRONTEND_CHECK_FOR_UPDATES=false` abschalten."
teaser: "Wer selbst betreibt, verpasst leicht ein Update. Seit 3.6.0 zeigt OpenCloud neue Versionen an. Was dabei übertragen wird und wie man es abschaltet."
themen: [OpenCloud, Tech]
image: images/posts/update-check.svg
slug: update-check
aliases: [/2025/11/update-check/]
---

Wer Dateien bei einem großen Anbieter ablegt, denkt über Updates nicht nach. Der Anbieter spielt sie ein und am nächsten Morgen sieht die Oberfläche etwas anders aus. Im Verein, in der Familie oder im kleinen Büro, wo die Cloud auf eigenen Servern läuft, liegt diese Arbeit bei den Betreibern. Updates vergisst man leicht, weil nichts kaputtgeht, wenn man sie liegen lässt. Ein Server, der seit Monaten nicht aktualisiert wurde, funktioniert weiter, nur fehlen ihm Fehlerbehebungen und Sicherheitskorrekturen. Ohne regelmäßigen Blick auf die Release-Seite bei GitHub oder einen abonnierten Feed bleibt das unbemerkt.

Damit Selbstbetrieb nicht mehr Aufwand macht als ein gemieteter Dienst, muss OpenCloud selbst Bescheid geben, wenn eine neue Version bereitsteht.

## 2 Kanäle: Rolling und Production

Seit Version 1.0.0 vom Februar 2025 erscheint OpenCloud als Rolling Release im Abstand von 3 Wochen. Die Release Notes zu 1.0.0 nennen diesen Rhythmus und weisen darauf hin, dass Rolling Releases nicht für den Produktivbetrieb gedacht sind. Für den Produktivbetrieb gibt es den Kanal Production, dessen erste Version 2.0.0 im März 2025 erschien und der laut Release-Lifecycle in der Dokumentation etwa alle 6 Monate eine neue Hauptversion bekommt, dazwischen Patch-Releases. Rolling bringt neue Funktionen früh und wird automatisiert getestet, Production durchläuft die volle Qualitätssicherung und wird professionell unterstützt.

Zwischen 1.0.0 und 3.7.0 sind so 14 Rolling Releases erschienen. Wer auf diesem Kanal bleiben will, sollte also ungefähr alle 3 Wochen aktualisieren. Dafür ist ein Hinweis in der Oberfläche nützlich.

## Anzeige in der Web UI

Mit OpenCloud 3.6.0 steht unten in der linken Seitenleiste unter der Versionsnummer, ob es etwas Neues gibt. Während der Abfrage erscheint „Checking for updates“, danach entweder „Up to date“ mit einem Häkchen oder „Version x.y.z available“. Ein Klick auf diesen Hinweis öffnet die Release Notes der neuen Version. Banner, Pop-ups oder Erinnerungen per E-Mail gibt es nicht, die Information steht dort, wo man auch die eigene Version abliest.

{{< klickstrecke "Die 3 Zustände in der Seitenleiste" >}}
{{< schritt src="/images/posts/update-check/seitenleiste-1-checking.png" alt="Unten in der Seitenleiste: „OpenCloud 3.7.0“, darunter „Checking for updates“ mit einem Ladekreis." >}}Während der Abfrage: „Checking for updates“.{{< /schritt >}}
{{< schritt src="/images/posts/update-check/seitenleiste-aktuell.png" alt="Unten in der Seitenleiste: „OpenCloud 3.7.0“, darunter „Up to date“ mit einem Häkchen." >}}Keine neuere Version: „Up to date“. So sah es am 18. November 2025 mit 3.7.0 aus (Antwort des Update-Servers nachgestellt).{{< /schritt >}}
{{< schritt src="/images/posts/update-check/seitenleiste-verfuegbar.png" alt="Unten in der Seitenleiste: „OpenCloud 3.7.0“, darunter „Version 4.0.0 available“ mit einem Aktualisieren-Symbol." >}}Gibt es eine neuere Version, steht sie als Link da, ein Klick öffnet die Release Notes. Simuliert: Die Antwort des Update-Servers ist für das Bild nachgestellt, mit 4.0.0 als der nächsten echten Version.{{< /schritt >}}
{{< /klickstrecke >}}

Auf schmalen Bildschirmen gibt es keine Seitenleiste, deshalb fand die Abfrage dort anfangs gar nicht statt (Issue web#1317). Noch in 3.6.0 wurde der Hinweis in die mobile Navigation übernommen (web#1323). OpenCloud 3.7.0 zeigt ihn zusätzlich in den Admin-Einstellungen auf der Seite „General“ unter der Serverversion (web#1455).

Die Abfrage läuft einmal beim Laden der Oberfläche, nicht in regelmäßigen Abständen. Welchen Kanal sie abfragt, bestimmt die Edition des Servers aus `OC_EDITION`; ist sie nicht gesetzt, vergleicht die Oberfläche mit dem Rolling-Kanal. Die Versionen vergleicht sie nach Semantic Versioning, Build-Angaben hinter einem `+` werden dabei ignoriert.

{{< figure src="/images/posts/update-check/admin-verfuegbar.png" width="350" alt="Admin-Einstellungen, Abschnitt „Info“: „Version 3.7.0“, darunter „Version 4.0.0 available“." caption="Derselbe Hinweis steht in den Admin-Einstellungen unter „General“ (Antwort des Update-Servers simuliert)." >}}

## Datenschutz: Version, Edition, Hash

Die Anfrage geht an `https://update.opencloud.eu/server.json` und enthält 3 Parameter:

- `version`: die Versionsnummer des Servers, etwa `3.7.0`
- `edition`: den Kanal, ohne eigene Einstellung `rolling`
- `server`: einen SHA-256-Hash der Server-URL, als Hex-Zeichenkette

Die Server-URL wurde zunächst im Klartext mitgeschickt. Noch vor dem Release von 3.6.0 wurde das geändert (web#1311, Issue web#1308), seitdem steht nur noch der Hash in der Anfrage. Damit lässt sich zählen, wie viele Instanzen eine Version betreiben, ohne die Adressen zu speichern. Ein Hash ist allerdings keine Anonymisierung: Wer eine bestimmte URL kennt, kann ihren Hash berechnen und mit den gespeicherten vergleichen.

Benutzernamen, Dateien oder Inhalte gehören nicht zur Anfrage. Sie geht aber vom Browser aus, nicht vom Server. Deshalb sieht der Update-Server, wie bei jeder Anfrage aus dem Browser, die IP-Adresse und die üblichen Header des Browsers. Weil die Anfrage an eine andere Domain geht, sendet der Browser im `Origin`-Header auch die Adresse der OpenCloud-Instanz mit. Ausgelöst wird die Abfrage bei jedem Laden der Oberfläche nach der Anmeldung und beim Öffnen eines öffentlichen Links, also nicht nur bei Admins, sondern bei allen, die OpenCloud im Browser nutzen.

## Abschalten und CSP

Der Check ist standardmäßig eingeschaltet. Abschalten lässt er sich für die ganze Instanz mit der Umgebungsvariable `FRONTEND_CHECK_FOR_UPDATES=false` am OpenCloud-Dienst, in der Konfigurationsdatei heißt die Einstellung `check_for_updates`. Der Server meldet den Wert über die Capability `check-for-updates` an die Weboberfläche. Steht sie auf `false`, stellt der Browser keine Anfrage an den Update-Server und blendet den Hinweis aus.

Damit der Browser den Update-Server erreichen darf, muss `https://update.opencloud.eu/` in der Content Security Policy unter `connect-src` stehen. Die CSP-Datei von opencloud-compose enthält den Eintrag seit Oktober 2025. Die eingebaute Standard-CSP von 3.6.0 und 3.7.0 enthält ihn nicht. Ohne eigene CSP-Datei erscheint in 3.6.0 deshalb „Version check failed“. Seit 3.7.0 blendet die Oberfläche den Hinweis aus, wenn die Abfrage scheitert, und zeigt nur noch die Versionsnummer (web#1455, Issue web#1454). Wer den Check nutzen will, ergänzt den Eintrag in einer eigenen CSP-Datei und bindet sie über `PROXY_CSP_CONFIG_FILE_LOCATION` ein.

{{< figure src="/images/posts/update-check/vorher-3.6-check-failed.png" width="360" alt="Unten in der Seitenleiste: „OpenCloud 3.6.0“, darunter „Version check failed“ mit einem durchgestrichenen Kreis." caption="Vorher: 3.6.0 mit eingebauter Standard-CSP meldet „Version check failed“." >}}

{{< figure src="/images/posts/update-check/nachher-3.7-ausgeblendet.png" width="360" alt="Unten in der Seitenleiste steht nur „OpenCloud 3.7.0“, ohne Hinweis darunter." caption="Nachher: 3.7.0 mit derselben Standard-CSP zeigt nur noch die Versionsnummer." >}}

Der Check meldet nur, dass es eine neue Version gibt. Er spielt sie nicht ein und unterscheidet nicht zwischen gewöhnlichen und sicherheitskritischen Updates. Das Update selbst bleibt ein Schritt des Betreibers, bei opencloud-compose meist ein neues Image und ein Neustart.

## Quellen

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
