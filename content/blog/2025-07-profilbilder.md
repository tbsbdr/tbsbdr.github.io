---
date: 2025-07-02
title: "Gesichter statt Avatare und Bilder zuschneiden"
kicker: "OpenCloud · Profilbilder"
description: "In einer Dateiablage sieht man oft nur Namen, Kürzel und graue Kreise. Seit OpenCloud 3.0.0 kann jede Person ein Profilbild hochladen, das danach überall erscheint, wo die Oberfläche Menschen zeigt: in der Kopfleiste, beim Teilen, in den Aktivitäten, in der Benutzerverwaltung. Space-Manager wählen beim Hochladen eines Space-Bildes den sichtbaren Ausschnitt im Format 16:9, mit Maus oder Tastatur. Mit 3.1.0 lässt sich ein Space-Bild auch wieder entfernen."
themen: [OpenCloud, UX]
image: images/posts/profilbilder.svg
slug: profilbilder
---

Wer einen Ordner mit einer Kollegin teilen will, tippt ihren Namen ins Suchfeld und bekommt eine Liste. Heißen drei Leute im Haus Müller, beginnt das Rätseln: welche E-Mail-Adresse, welche Abteilung? In der Übersicht der Spaces sieht es ähnlich aus. Zwanzig Projekte mit ähnlichen Namen sind nur dann schnell zu unterscheiden, wenn jedes ein Bild hat, das man wiedererkennt. Ein Bild, das beim Hochladen ungünstig beschnitten wird, zeigt dann eine halbe Stirn oder den Himmel über dem Firmengebäude.

Ein Gesicht erkennt man schneller als einen Namen, ein vertrautes Bild schneller als einen Projekttitel. OpenCloud will ohne Handbuch benutzbar sein, und dazu gehört, dass man auf einen Blick sieht, mit wem man es zu tun hat und wo man gerade ist.

## Ein Profilbild, das überall erscheint

Seit OpenCloud 3.0.0 gibt es auf der Kontoseite unter „Profile picture“ eine Schaltfläche zum Hochladen. Erlaubt sind JPG und PNG bis 10 MB. Nach der Auswahl öffnet sich ein Dialog, in dem man einen runden Ausschnitt festlegt; die Oberfläche speichert ihn als quadratisches PNG mit 256 × 256 Pixeln. Wer das Bild nicht mehr möchte, entfernt es über „Delete image“ und bestätigt die Rückfrage. Eine Einstellung zum Einschalten gibt es nicht, die Funktion steht allen Nutzern sofort zur Verfügung.

{{< klickstrecke "Profilbild hochladen und zuschneiden" >}}

{{< schritt src="/images/posts/profilbilder/konto-profilbild.png" alt="Kontoseite „My Account“ in OpenCloud 3.1.0: Zeile „Profile picture“ mit dem Hinweis „Max. 10MB, JPG, PNG“, darunter ein Kreis mit den Initialen AM und die Schaltfläche „Upload“." >}}Auf der Kontoseite steht unter „Profile picture“ die Schaltfläche „Upload“. Solange es kein Bild gibt, zeigt der Kreis die Initialen.{{< /schritt >}}

{{< schritt src="/images/posts/profilbilder/zuschnitt-rund.png" alt="Dialog „Crop your new profile picture“: Porträtfoto mit rundem Zuschnitt-Rahmen und Hilfslinien, darunter der Hinweis „Zoom via +-, pan via ↑↓←→“ und die Schaltflächen „Cancel“ und „Set“." >}}Nach der Dateiauswahl legt man im Dialog den runden Ausschnitt fest und bestätigt mit „Set“.{{< /schritt >}}

{{< schritt src="/images/posts/profilbilder/kopfleiste-avatar.png" alt="Rechter Teil der Kopfleiste mit Glocke, Seitenleisten-Symbol und dem runden Profilbild statt der Initialen." >}}Danach erscheint das Bild sofort oben rechts im Benutzermenü.{{< /schritt >}}

{{< /klickstrecke >}}

Zu sehen ist das Bild danach überall, wo bisher nur Initialen standen:

- im Benutzermenü oben rechts und bei den Benachrichtigungen,
- beim Teilen, sowohl in den Vorschlägen beim Tippen eines Namens als auch in der Liste der Personen, die schon Zugriff haben,
- in der Liste der geteilten Dateien und in den Aktivitäten einer Datei,
- in der Benutzerverwaltung für Admins, bei den Mitgliedern von Gruppen und Spaces.

{{< figure src="/images/posts/profilbilder/teilen-vorschlaege-initialen.png" width="624" alt="Teilen-Dialog in OpenCloud 3.1.0, Suchfeld mit „Müll“: drei Vorschläge Anna, Lena und Max Müller, alle nur mit Initialen auf farbigem Kreis." caption="Vorher: Drei „Müller“ beim Teilen, nur an den Initialen zu unterscheiden." >}}

{{< figure src="/images/posts/profilbilder/teilen-vorschlaege-fotos.png" width="624" alt="Derselbe Teilen-Dialog, nachdem Anna und Max Müller ein Profilbild hochgeladen haben: Anna und Max mit Foto, Lena weiter mit den Initialen LM." caption="Nachher: Wer ein Profilbild hat, erscheint mit Foto in den Vorschlägen, die anderen weiter mit Initialen (OpenCloud 3.1.0)." >}}

Ohne hochgeladenes Bild erscheint eine Person weiter mit ihren Initialen auf farbigem Grund, und solange ein Bild noch lädt, stehen ebenfalls die Initialen da. Damit eine lange Liste von Mitgliedern den Server nicht mit Anfragen überschüttet, lädt die Oberfläche höchstens vier Bilder gleichzeitig und fragt für jede Person nur einmal nach, auch wenn sie keins hat.

Auf dem Server liegt das Bild über die Graph-API unter `/me/photo/$value`. Angelehnt ist sie an die Profilfoto-Schnittstelle von Microsoft Graph. Jede Person kann nur ihr eigenes Bild setzen oder löschen; lesen lassen sich die Bilder anderer über `/users/{id}/photo/$value`. Gespeichert wird es im internen Metadatenspeicher, nicht im persönlichen Space der Person.

## Space-Bilder mit dem richtigen Ausschnitt

Ein Space ist der gemeinsame Ort eines Teams oder Projekts, und sein Bild ist das Erste, was man in der Übersicht sieht. Bisher übernahm OpenCloud ein hochgeladenes Bild so, wie es war, und die Kacheln zeigten davon, was gerade hineinpasste. Seit 3.0.0 öffnet sich beim Hochladen ein Dialog, in dem Space-Manager den sichtbaren Bereich wählen. Der Rahmen hat das feste Seitenverhältnis 16:9, das auch die Übersicht und die Details des Spaces verwenden. Was man im Dialog sieht, erscheint später auch in der Kachel.

{{< figure src="/images/posts/profilbilder/hochformat-2.3.png" width="360" alt="Kachel des Spaces „Events“ in OpenCloud 2.3.0 mit einem hochformatigen Teamfoto: Die Kachel zeigt die Bildmitte, die Köpfe stoßen an den oberen Rand." caption="Bis 2.x: Die Kachel zeigt vom Hochformat-Foto, was in der Mitte liegt (OpenCloud 2.3.0)." >}}

{{< figure src="/images/posts/profilbilder/hochformat-3.1.png" width="360" alt="Kachel des Spaces „Events“ in OpenCloud 3.1.0 mit demselben Foto: Der gewählte Ausschnitt zeigt die Gesichter mit etwas Raum darüber." caption="Seit 3.0.0: Der Ausschnitt ist im Dialog gewählt und landet genau so in der Kachel (OpenCloud 3.1.0)." >}}

Den Dialog gibt es auf zwei Wegen. Über das Kontextmenü des Spaces lädt man ein Bild vom eigenen Rechner hoch, JPG oder PNG. Liegt das gewünschte Bild schon im Space, wählt man in dessen Kontextmenü „Set as space image“, und derselbe Zuschnitt-Dialog öffnet sich. Gespeichert wird der Ausschnitt als PNG im versteckten Ordner des Spaces, in dem OpenCloud auch Bild und Beschreibung ablegt.

{{< klickstrecke "Space-Bild hochladen und zuschneiden" >}}

{{< schritt src="/images/posts/profilbilder/space-menue-bild.png" alt="Kontextmenü des Spaces „Marketing“ in der Space-Übersicht, Untermenü „Edit image“ mit „Set image“ und „Set icon“ geöffnet." >}}Im Kontextmenü des Spaces führt „Edit image“ zu „Set image“. Danach wählt man ein Bild vom eigenen Rechner aus.{{< /schritt >}}

{{< schritt src="/images/posts/profilbilder/space-zuschnitt-16-9.png" alt="Dialog „Crop your Space image“ mit einem breiten Teamfoto und dem festen 16:9-Rahmen, darunter der Hinweis „Zoom via +-, pan via ↑↓←→“ und die Schaltflächen „Cancel“ und „Confirm“." >}}Im Dialog „Crop your Space image“ legt man den Ausschnitt im festen 16:9-Rahmen fest und bestätigt mit „Confirm“.{{< /schritt >}}

{{< schritt src="/images/posts/profilbilder/space-kachel-bild.png" alt="Kachel des Spaces „Marketing“ in der Übersicht mit dem gewählten Ausschnitt des Teamfotos." >}}Die Kachel in der Übersicht zeigt genau diesen Ausschnitt.{{< /schritt >}}

{{< /klickstrecke >}}

{{< figure src="/images/posts/profilbilder/datei-als-space-bild.png" width="600" alt="Kontextmenü der Datei „team-photo.jpg“ in einem Space mit dem hervorgehobenen Eintrag „Set as space image“." caption="Liegt das Bild schon im Space, führt „Set as space image“ zum selben Zuschnitt-Dialog (OpenCloud 3.1.0)." >}}

Mit OpenCloud 3.1.0 sind die Aktionen rund um das Bild im Kontextmenü unter „Edit image“ zusammengefasst: Bild setzen, Symbol setzen und, neu, Bild löschen. Nach einer Rückfrage zeigt der Space wieder das Standardbild. Dieses Standardbild erscheint jetzt überall dort, wo ein Space kein eigenes Bild hat, und es ist seit 3.1.0 in der Markenfarbe von OpenCloud gehalten. Auch das Vorlagenbild, das der Server für neue Spaces mitbringt, wurde daran angepasst.

{{< figure src="/images/posts/profilbilder/space-bild-loeschen.png" width="474" alt="Kontextmenü eines Spaces in OpenCloud 3.1.0 mit aufgeklapptem Untermenü „Edit image“: „Set image“, „Set icon“ und hervorgehoben „Delete image“." caption="Seit 3.1.0 unter „Edit image“: „Set image“, „Set icon“ und neu „Delete image“." >}}

{{< figure src="/images/posts/profilbilder/standardbild-3.0.png" width="360" alt="Kachel eines Spaces ohne eigenes Bild in OpenCloud 3.0.0: Kachelsymbol in Graublau." caption="Standardbild in 3.0.0: graublau." >}}

{{< figure src="/images/posts/profilbilder/standardbild-3.1.png" width="360" alt="Dieselbe Kachel in OpenCloud 3.1.0: Kachelsymbol im dunklen Petrol der Marke OpenCloud." caption="Standardbild seit 3.1.0: in der Markenfarbe." >}}

## Zuschneiden ohne Maus

Ein Zuschnitt-Dialog, den man nur mit der Maus bedienen kann, schließt Menschen aus, die mit Tastatur oder Hilfstechnik arbeiten. Die WCAG verlangen in Kriterium 2.1.1, dass sich jede Funktion auch per Tastatur bedienen lässt. In den ersten Testversionen fehlte die Tastatursteuerung noch; bis zum Release 3.0.0 wurde sie nachgerüstet. Beide Dialoge, für das Profilbild wie für das Space-Bild, reagieren auf diese Tasten:

- Die Pfeiltasten verschieben den Ausschnitt in Schritten von 10 Pixeln.
- `+` und `-` zoomen in Schritten von 10 Prozent hinein und hinaus.

Unter dem Bild steht ein kurzer Hinweis auf diese Tasten, damit niemand sie in der Doku suchen muss.

{{< video src="/images/posts/profilbilder/zuschnitt-tastatur.mp4" poster="/images/posts/profilbilder/zuschnitt-tastatur-poster.png" >}}Zuschnitt nur mit der Tastatur: `+` und `-` zoomen, die Pfeiltasten verschieben den Ausschnitt. Die eingeblendeten Tasten sind für die Aufnahme ergänzt (OpenCloud 3.1.0).{{< /video >}}

## Was noch fehlt

Das Profilbild kommt nur auf einem Weg in OpenCloud: Man lädt es selbst in der Weboberfläche hoch. Wer sich über einen externen Identity Provider per OpenID Connect anmeldet und dort schon ein Bild hinterlegt hat, muss es in OpenCloud ein zweites Mal hochladen; OpenCloud übernimmt es nicht aus dem Login. Ebenso wenig liest es Bilder aus einem LDAP-Verzeichnis. Admins können Profilbilder anderer Personen nicht setzen oder entfernen, und es gibt keine Einstellung, mit der sich die Funktion abschalten ließe.

Die Grenze von 10 MB und die Formate JPG und PNG prüft die Weboberfläche. Der Server selbst verlangt nur, dass die hochgeladenen Daten ein Bild sind, rechnet sie aber nicht um. Wer die API direkt anspricht, kann also auch größere Bilder ablegen. Über die Weboberfläche ist das ausgeschlossen, weil sie immer den zugeschnittenen Ausschnitt mit 256 × 256 Pixeln sendet.

Eine Subscription ist für keine der Funktionen nötig. Alles steckt in den Rolling Releases 3.0.0 vom 10. Juni und 3.1.0 vom 30. Juni 2025.

## Quellen

- [Release v3.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.0.0), GitHub, 2026-12-04
- [Release v3.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.1.0), GitHub, 2026-12-04
- [Add profile photo (opencloud#864)](https://github.com/opencloud-eu/opencloud/pull/864), GitHub, 2026-12-04
- [[Server] persist user profile pictures (opencloud#732)](https://github.com/opencloud-eu/opencloud/issues/732), GitHub, 2026-12-04
- [feat: add profile pictures (web#626)](https://github.com/opencloud-eu/web/pull/626), GitHub, 2026-12-04
- [feat: show avatars across the webui (web#757)](https://github.com/opencloud-eu/web/pull/757), GitHub, 2026-12-04
- [feat: show avatars in shares view (web#767)](https://github.com/opencloud-eu/web/pull/767), GitHub, 2026-12-04
- [feat: add cropping to space images (web#722)](https://github.com/opencloud-eu/web/pull/722), GitHub, 2026-12-04
- [feat: add keyboard support for space image and user avatar cropping (web#805)](https://github.com/opencloud-eu/web/pull/805), GitHub, 2026-12-04
- [cant crop image via keyboard (web#804)](https://github.com/opencloud-eu/web/issues/804), GitHub, 2026-12-04
- [feat: add context menu action to remove space image (web#829)](https://github.com/opencloud-eu/web/pull/829), GitHub, 2026-12-04
- [feat: brand color default space image (web#849)](https://github.com/opencloud-eu/web/pull/849), GitHub, 2026-12-04
- [feat: adjust space template image to match brand color (opencloud#1098)](https://github.com/opencloud-eu/opencloud/pull/1098), GitHub, 2026-12-04
- [WCAG 2.1, 2.1.1 Keyboard](https://www.w3.org/TR/WCAG21/#keyboard), W3C, 2026-12-04
