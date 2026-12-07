---
date: 2026-12-07
title: "OpenCloud in jede App integrieren"
kicker: "OpenCloud · Filepicker"
description: "Wer OpenCloud mit einer anderen Anwendung verbindet, schließt zuerst das IDM an, damit sich alle anmelden können. Danach geht es um Dateien, die in die Anwendung hinein und aus ihr heraus sollen. Dafür gibt es den Filepicker: OpenCloud Web im iFrame, mit Spaces, Suche, Upload und Freigabe-Links, die per postMessage an die Anwendung zurückgehen. Collabora nutzt ihn heute, für Element, EuroOffice und OpenProject entstehen Integrationen nach demselben Muster, und ein Messenger braucht dafür einen Button, ein iFrame und zwei Servereinstellungen."
themen: [OpenCloud, Tech]
image: images/posts/filepicker.svg
slug: filepicker
teaser: "Nach dem IDM die wichtigste Integration: Der Filepicker bringt Spaces, Freigaben und Links in Chat, Office und Tickets. Mit Anleitung für Messenger."
---

Jede Integration mit OpenCloud beginnt beim Identity Management. Solange Keycloak, das Active Directory oder ein anderer Identity Provider nicht angebunden ist, meldet sich niemand an, und alles Weitere ist Theorie. Steht die Anmeldung, kommt in jedem Projekt dieselbe Frage: Wie kommt die Datei aus OpenCloud in den Chat, ins Dokument oder ins Ticket, und wie landet das, was dort entsteht, wieder in OpenCloud?

Der übliche Weg ist eine API-Integration. Die Fachanwendung spricht WebDAV oder Microsoft Graph, baut einen eigenen Dateibrowser, zeigt Ordner und Spaces an, kennt Berechtigungen, Freigaben und Links. Das ist viel Arbeit, und das Ergebnis sieht in jeder Anwendung anders aus und kann meist nur einen Bruchteil dessen, was die Web UI von OpenCloud kann. Mit jedem Release der Web UI veraltet dieser zweite Dateibrowser ein Stück mehr.

## Die Web UI als Auswahldialog

Der Filepicker geht den umgekehrten Weg. Statt OpenCloud in der Fachanwendung nachzubauen, öffnet die Anwendung OpenCloud Web in einem iFrame, etwa in einem Dialog hinter dem Button „Attach from OpenCloud“. Ein Parameter in der Adresse schaltet die Web UI in eine schlanke Fassung: ohne App-Menü, Benachrichtigungen und Papierkorb, dafür unten mit den Buttons „Cancel“, „Share link(s)“ und „Attach as copy“. Was die Person dort auswählt, schickt OpenCloud per `postMessage` an die Anwendung zurück, als Liste von Dateien oder als Liste von Links.

{{< video src="/images/posts/filepicker/messenger.mp4" poster="/images/posts/filepicker/messenger-poster.jpg" >}}Eine Chat-App mit Filepicker: dieselbe Datei einmal als Kopie und einmal als Link mit Passwort. Nach einer Änderung in OpenCloud zeigt die Kopie den alten Stand, der Link die aktuelle Version (Demo-App und Demo-Daten).{{< /video >}}

Die beiden Buttons verhalten sich verschieden, sobald sich die Datei ändert. „Attach as copy“ legt eine Kopie in die Anwendung, und die bleibt auf dem Stand vom Moment des Anhängens. Ändert jemand die Datei danach in OpenCloud, arbeitet der Chat mit der alten Fassung weiter, ohne dass es jemand merkt. „Share link(s)“ verweist auf die Datei selbst. Wer den Link öffnet, sieht immer die aktuelle Version, und die Datei behält ihren Versionsverlauf und die Rechte aus OpenCloud. Für alles, woran noch gearbeitet wird, ist der Link deshalb die bessere Wahl, die Kopie für Dinge, die abgeschlossen sind, etwa eine unterschriebene Fassung.

Im Picker funktioniert fast alles, was die Web UI kann:

- Spaces und Freigaben: Personal, „Shares“ und alle Project Spaces, in denen die Person Mitglied ist, mit der gewohnten Navigation und Suche.
- Links mit Passwort und Ablaufdatum: „Share link(s)“ öffnet den normalen Dialog für Links. Die Anwendung bekommt die fertige URL und auf Wunsch das Passwort.
- Upload und neue Ordner: Wer die Datei erst noch braucht, lädt sie im Picker hoch und wählt sie danach aus.
- Seitenleiste: Details, Versionen und Personen mit Zugriff bleiben sichtbar. Vor dem Teilen sieht man, wer bereits Zugriff hat.

Die Rechte verwaltet weiterhin OpenCloud. Die Anwendung sieht nur, was die angemeldete Person sehen darf, und ein Link entsteht nur, wenn diese Person Links anlegen darf. Dateien aus einem Vault sind im Picker gesperrt, damit verschlüsselte Inhalte nicht unbemerkt in einer fremden Anwendung landen. Weil der Picker die Web UI selbst ist, landet jede Verbesserung der Web UI automatisch in der Integration, beim Link-Dialog ebenso wie bei Suche und Barrierefreiheit.

Neben der Auswahl von Dateien gibt es zwei weitere Modi. Der Ordner-Picker (`embed-target=location`) lässt die Person einen Ordner wählen und auf Wunsch einen Dateinamen eingeben, das ist der Weg für Dateien, die in OpenCloud gespeichert werden sollen. Der Einzeldatei-Picker (`embed-target=file`) meldet eine Datei, sobald sie angeklickt wird, und lässt sich auf Dateitypen beschränken, etwa `embed-file-types=png,jpg,image/svg+xml`.

## Collabora, Element, OpenProject

OpenCloud nutzt den Filepicker selbst. „Copy to“, „Move to“ und „Save as“ in der Web UI öffnen den Ordner-Picker, das Einfügen von Bildern im Texteditor und im PDF-Viewer den Einzeldatei-Picker. Auch Collabora Online fragt OpenCloud per `postMessage`, wenn jemand in einem Dokument „Save as“ wählt, ein Bild oder eine Datei einfügt, einen Link auf eine andere Datei setzt oder eine Präsentation einbindet. OpenCloud öffnet dann den passenden Picker, und Collabora bekommt die Antwort, ohne selbst Ordner oder Rechte kennen zu müssen. Für EuroOffice ist der Weg derselbe.

Außerhalb von OpenCloud folgen weitere Integrationen diesem Muster:

- Element und Matrix: Statt eine Datei herunterzuladen und im Chat wieder hochzuladen, wählt man sie in OpenCloud aus und schickt einen Link in den Raum. Die Datei bleibt, wo sie ist, mit Versionen und Rechten, und alle im Raum arbeiten an derselben Fassung.
- OpenProject (in Entwicklung): Arbeitspakete verweisen auf Dateien in OpenCloud, ausgewählt im Picker, statt dass Anhänge als Kopie im Projektmanagement liegen.

Für Fachanwendungen in Verwaltung und Unternehmen gilt dasselbe: Ein Antragssystem, ein Ticketsystem oder ein Intranet kommt mit einem Button und einem Dialog aus.

## Anleitung für einen Messenger

Das folgende Beispiel baut einen Button „Attach from OpenCloud“ in einen webbasierten Messenger ein. OpenCloud läuft unter `https://cloud.example.com`, der Messenger unter `https://chat.example.com`. Die Parameter heißen in der Doku „Embed Mode“, weil der Picker technisch eine eingebettete Web UI ist.

### Einbetten erlauben

Standardmäßig lässt sich OpenCloud nicht in fremde Seiten einbetten, die Content Security Policy steht auf `frame-ancestors 'self'`. Eine eigene Datei ergänzt den Messenger:

```yaml
# /etc/opencloud/csp.yaml
directives:
  frame-ancestors:
    - '''self'''
    - 'https://chat.example.com'
```

Der Proxy mischt diese Datei in die Standard-CSP, wenn sie per `PROXY_CSP_CONFIG_FILE_LOCATION=/etc/opencloud/csp.yaml` angegeben ist.

### Empfänger der Nachrichten festlegen

OpenCloud schickt Auswahl und Links nur an einen bekannten Empfänger. Ohne Angabe gehen die Nachrichten nur an Seiten derselben Herkunft, ein Messenger auf einer anderen Domain bekäme nichts. Deshalb:

```bash
WEB_OPTION_EMBED_MESSAGES_ORIGIN=https://chat.example.com
```

`WEB_OPTION_EMBED_ENABLED` dagegen nicht setzen. Sonst läuft entweder die ganze Web UI dauerhaft als Picker, oder der Parameter `embed=true` in der Adresse wird ignoriert.

### Dialog und Button

Im Messenger öffnet ein Button einen Dialog mit dem iFrame:

```html
<button id="attach">Attach from OpenCloud</button>

<dialog id="picker">
  <iframe id="opencloud" title="OpenCloud"></iframe>
</dialog>
```

### Antworten empfangen

Das Skript öffnet den Picker und hört auf drei Nachrichten. Jede hat die Form `{ name, data }`.

```js
const OPENCLOUD = 'https://cloud.example.com'
const dialog = document.getElementById('picker')
const frame = document.getElementById('opencloud')

document.getElementById('attach').addEventListener('click', () => {
  frame.src = `${OPENCLOUD}/?embed=true`
  dialog.showModal()
})

window.addEventListener('message', (event) => {
  // nur Nachrichten aus dem eigenen iFrame annehmen
  if (event.origin !== OPENCLOUD || event.source !== frame.contentWindow) return

  const { name, data } = event.data ?? {}

  if (name === 'opencloud-embed:share-links') {
    // [{ url, password? }]: Links in den Chat schreiben
    data.forEach((link) => postToRoom(link.url, link.password))
  }

  if (name === 'opencloud-embed:select') {
    // Liste der ausgewählten Dateien: als Kopie anhängen
    attachCopies(data)
  }

  if (['opencloud-embed:share-links', 'opencloud-embed:select', 'opencloud-embed:cancel'].includes(name)) {
    dialog.close()
  }
})
```

`postToRoom` und `attachCopies` sind die Funktionen des Messengers. Bei „Share link(s)“ entsteht der Link in OpenCloud, mit Ablaufdatum und Passwort, wenn die Person das so einstellt. Das Passwort kommt nur mit, wenn sie im Menü am Button „Share link(s) and password(s)“ wählt. Bei „Attach as copy“ bekommt der Messenger die Dateien mit Name, Größe, Typ und WebDAV-Pfad und lädt sie mit dem Token der Person herunter.

### Anmeldung ohne zweiten Login

Ist die Person im Messenger bereits über dasselbe IDM angemeldet, muss sie sich im Picker nicht noch einmal anmelden. Mit `embed-delegate-authentication=true` fragt OpenCloud den Messenger nach dem Token:

```js
frame.src = `${OPENCLOUD}/?embed=true` +
  `&embed-delegate-authentication=true` +
  `&embed-delegate-authentication-origin=${encodeURIComponent(location.origin)}`

window.addEventListener('message', (event) => {
  if (event.origin !== OPENCLOUD) return
  if (event.data?.name === 'opencloud-embed:request-token') {
    frame.contentWindow.postMessage(
      { name: 'opencloud-embed:update-token', data: { access_token: currentAccessToken() } },
      OPENCLOUD
    )
  }
})
```

Das Token ohne „Bearer“ schicken. OpenCloud erneuert es in diesem Modus nicht selbst, der Messenger schickt nach jeder Erneuerung `opencloud-embed:update-token` mit dem neuen Token. Hier zahlt sich die erste Integration aus. Ohne gemeinsames IDM gäbe es kein Token, das beide Seiten akzeptieren.

### In OpenCloud speichern

Der umgekehrte Weg, eine Datei aus dem Chat in OpenCloud ablegen, nutzt den Ordner-Picker:

```js
frame.src = `${OPENCLOUD}/?embed=true&embed-target=location` +
  `&embed-choose-file-name=true&embed-choose-file-name-suggestion=${encodeURIComponent(file.name)}`
```

`opencloud-embed:select` liefert dann `{ resources, fileName }`: den gewählten Ordner und den Dateinamen. Der Messenger lädt die Datei per WebDAV dorthin hoch.

## Grenzen

- `WEB_OPTION_EMBED_MESSAGES_ORIGIN` kennt nur eine Herkunft. Wer mehrere Anwendungen anbindet, braucht `*` (nicht empfohlen) oder je Anwendung eine eigene Web-Instanz.
- Ohne delegierte Anmeldung meldet sich die Person im iFrame selbst an. Manche Identity Provider verbieten ihre Login-Seite in fremden Frames, dann führt kein Weg an `embed-delegate-authentication` vorbei.
- Für „Attach as copy“ und das Speichern braucht der Messenger selbst Zugriff per WebDAV. Für Links reicht der Picker allein.

## Quellen

- [Embed Mode](https://docs.opencloud.eu/docs/dev/web/embed-mode/), OpenCloud Doku
- [opencloud-eu/web](https://github.com/opencloud-eu/web), GitHub
- [Content Security Policy des Proxys](https://github.com/opencloud-eu/opencloud/blob/main/services/proxy/pkg/config/csp.yaml), GitHub
