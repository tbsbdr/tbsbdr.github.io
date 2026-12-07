---
date: 2026-12-07
title: "Integrate OpenCloud into any app"
kicker: "OpenCloud · File picker"
description: "When you connect OpenCloud to another application, the identity provider comes first, so people can log in at all. Next comes the question of how files get into that application and back out. That is what the file picker is for: OpenCloud Web in an iframe, with spaces, search, upload and share links, which it hands back to the application via postMessage. Collabora uses it today, integrations for Element, EuroOffice and OpenProject follow the same pattern, and a messenger needs one button, one iframe and two server settings."
themen: [OpenCloud, Tech]
image: images/posts/filepicker.en.svg
slug: filepicker
teaser: "After login, the integration that matters most: the file picker brings spaces, shares and links into chat, office and tickets. With a messenger how-to."
---

Every OpenCloud integration starts with identity management. Until Keycloak, Active Directory or another identity provider is connected, nobody can log in, and everything else is theory. Once login works, every project asks the same question: how does a file get from OpenCloud into the chat, the document or the ticket, and how does whatever gets created there end up back in OpenCloud?

The usual route is an API integration. The application speaks WebDAV or Microsoft Graph, builds its own file browser, shows folders and spaces, and handles permissions, shares and links. That's a lot of work, the result looks different in every application, and it usually covers a fraction of what the OpenCloud web UI can do. With every web UI release, that second file browser falls a little further behind.

## The web UI as a picker

The file picker turns this around. Instead of rebuilding OpenCloud inside the application, the application opens OpenCloud Web in an iframe, for example in a dialog behind an "Attach from OpenCloud" button. A parameter in the URL switches the web UI into a slimmed-down mode: no app menu, notifications or trash bin, but with "Cancel", "Share link(s)" and "Attach as copy" buttons at the bottom. Whatever the user picks there, OpenCloud sends back to the application via `postMessage`, either as a list of files or as a list of links.

{{< video src="/images/posts/filepicker/messenger.en.mp4" poster="/images/posts/filepicker/messenger-poster.en.jpg" >}}A chat app with the file picker: the same file once as a copy and once as a password-protected link. After a change in OpenCloud, the copy shows the old version and the link the current one (demo app and demo data).{{< /video >}}

The two buttons behave differently once the file changes. "Attach as copy" puts a copy into the application, frozen at the moment it was attached. If someone changes the file in OpenCloud afterwards, the chat keeps working with the old version and nobody notices. "Share link(s)" points to the file itself. Whoever opens the link always sees the current version, and the file keeps its version history and its OpenCloud permissions. For anything still in progress, the link is the better choice. The copy is for things that are done, like a signed final version.

Almost everything the web UI can do works in the picker:

- Spaces and shares: Personal, "Shares" and every project space the user belongs to, with the usual navigation and search.
- Links with password and expiration date: "Share link(s)" opens the regular link dialog. The application gets the finished URL and, if the user chooses, the password.
- Upload and new folders: If the file isn't in the cloud yet, upload it in the picker and then select it.
- Sidebar: Details, versions and who has access stay visible. Before sharing, you can see who already has access.

OpenCloud keeps managing permissions. The application only sees what the logged-in user is allowed to see, and a link only gets created if that user is allowed to create links. Files in a vault are locked in the picker, so encrypted content can't quietly end up in someone else's application. Because the picker is the web UI itself, every web UI improvement shows up in the integration automatically, in the link dialog as well as in search and accessibility.

Besides picking files, there are two more modes. The folder picker (`embed-target=location`) lets the user choose a folder and optionally enter a file name. That's the way to save files into OpenCloud. The single-file picker (`embed-target=file`) reports a file as soon as it's clicked and can be limited to certain file types, for example `embed-file-types=png,jpg,image/svg+xml`.

## Collabora, Element, OpenProject

OpenCloud uses the file picker itself. "Copy to", "Move to" and "Save as" in the web UI open the folder picker, and inserting images in the text editor and the PDF viewer opens the single-file picker. Collabora Online asks OpenCloud via `postMessage` too, whenever someone in a document picks "Save as", inserts an image or a file, links to another file or embeds a presentation. OpenCloud opens the matching picker, and Collabora gets the answer without having to know anything about folders or permissions. EuroOffice works the same way.

Outside OpenCloud, more integrations follow this pattern:

- Element and Matrix: Instead of downloading a file and uploading it to the chat again, you pick it in OpenCloud and post a link to the room. The file stays where it is, with its versions and permissions, and everyone in the room works on the same copy.
- OpenProject (in development): Work packages point to files in OpenCloud, chosen in the picker, instead of keeping attachments as copies in the project management tool.

The same goes for business applications in government and companies: an application portal, a ticketing system or an intranet gets by with one button and one dialog.

## How-to for a messenger

The following example adds an "Attach from OpenCloud" button to a web-based messenger. OpenCloud runs at `https://cloud.example.com`, the messenger at `https://chat.example.com`. The docs call the parameters "Embed Mode" because technically the picker is an embedded web UI.

### Allow embedding

By default, OpenCloud doesn't allow other sites to embed it: the Content Security Policy is set to `frame-ancestors 'self'`. A separate file adds the messenger:

```yaml
# /etc/opencloud/csp.yaml
directives:
  frame-ancestors:
    - '''self'''
    - 'https://chat.example.com'
```

The proxy merges this file into the default CSP when you point `PROXY_CSP_CONFIG_FILE_LOCATION=/etc/opencloud/csp.yaml` at it.

### Set the message recipient

OpenCloud only sends selections and links to a known recipient. Without one, messages only go to pages of the same origin, and a messenger on another domain receives nothing. So:

```bash
WEB_OPTION_EMBED_MESSAGES_ORIGIN=https://chat.example.com
```

Don't set `WEB_OPTION_EMBED_ENABLED`, though. Otherwise either the whole web UI runs as a picker permanently, or the `embed=true` parameter in the URL is ignored.

### Dialog and button

In the messenger, a button opens a dialog containing the iframe:

```html
<button id="attach">Attach from OpenCloud</button>

<dialog id="picker">
  <iframe id="opencloud" title="OpenCloud"></iframe>
</dialog>
```

### Receive the answers

The script opens the picker and listens for three messages. Each has the shape `{ name, data }`.

```js
const OPENCLOUD = 'https://cloud.example.com'
const dialog = document.getElementById('picker')
const frame = document.getElementById('opencloud')

document.getElementById('attach').addEventListener('click', () => {
  frame.src = `${OPENCLOUD}/?embed=true`
  dialog.showModal()
})

window.addEventListener('message', (event) => {
  // only accept messages from our own iframe
  if (event.origin !== OPENCLOUD || event.source !== frame.contentWindow) return

  const { name, data } = event.data ?? {}

  if (name === 'opencloud-embed:share-links') {
    // [{ url, password? }]: post the links to the chat
    data.forEach((link) => postToRoom(link.url, link.password))
  }

  if (name === 'opencloud-embed:select') {
    // list of selected files: attach as copies
    attachCopies(data)
  }

  if (['opencloud-embed:share-links', 'opencloud-embed:select', 'opencloud-embed:cancel'].includes(name)) {
    dialog.close()
  }
})
```

`postToRoom` and `attachCopies` are the messenger's own functions. With "Share link(s)", the link is created in OpenCloud, with an expiration date and password if the user sets them. The password is only included if the user picks "Share link(s) and password(s)" from the button's menu. With "Attach as copy", the messenger gets the files with name, size, type and WebDAV path and downloads them with the user's token.

### Single sign-on

If the user is already logged in to the messenger through the same identity provider, they don't need to log in to the picker again. With `embed-delegate-authentication=true`, OpenCloud asks the messenger for the token:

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

Send the token without "Bearer". In this mode, OpenCloud doesn't renew the token itself, so the messenger sends `opencloud-embed:update-token` with the new token after every renewal. This is where the first integration pays off: without a shared identity provider, there would be no token both sides accept.

### Save to OpenCloud

The other direction, saving a file from the chat to OpenCloud, uses the folder picker:

```js
frame.src = `${OPENCLOUD}/?embed=true&embed-target=location` +
  `&embed-choose-file-name=true&embed-choose-file-name-suggestion=${encodeURIComponent(file.name)}`
```

`opencloud-embed:select` then returns `{ resources, fileName }`: the chosen folder and the file name. The messenger uploads the file there via WebDAV.

## Limits

- `WEB_OPTION_EMBED_MESSAGES_ORIGIN` accepts only one origin. If you connect several applications, you need `*` (not recommended) or a separate web instance per application.
- Without delegated authentication, the user logs in inside the iframe. Some identity providers don't allow their login page in third-party frames, and then `embed-delegate-authentication` is the only way.
- For "Attach as copy" and saving, the messenger needs its own WebDAV access. For links, the picker alone is enough.

## Sources

- [Embed Mode](https://docs.opencloud.eu/docs/dev/web/embed-mode/), OpenCloud docs
- [opencloud-eu/web](https://github.com/opencloud-eu/web), GitHub
- [Proxy Content Security Policy](https://github.com/opencloud-eu/opencloud/blob/main/services/proxy/pkg/config/csp.yaml), GitHub
