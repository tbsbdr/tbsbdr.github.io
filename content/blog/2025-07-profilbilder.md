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

Seit OpenCloud 3.0.0 gibt es auf der Kontoseite unter „Profilbild“ eine Schaltfläche zum Hochladen. Erlaubt sind JPG und PNG bis 10 MB. Nach der Auswahl öffnet sich ein Dialog, in dem man einen runden Ausschnitt festlegt; die Oberfläche speichert ihn als quadratisches PNG mit 256 × 256 Pixeln. Wer das Bild nicht mehr möchte, entfernt es über „Entfernen“ und bestätigt die Rückfrage. Eine Einstellung zum Einschalten gibt es nicht, die Funktion steht allen Nutzern sofort zur Verfügung.

Zu sehen ist das Bild danach überall, wo bisher nur Initialen standen:

- im Benutzermenü oben rechts und bei den Benachrichtigungen,
- beim Teilen, sowohl in den Vorschlägen beim Tippen eines Namens als auch in der Liste der Personen, die schon Zugriff haben,
- in der Liste der geteilten Dateien und in den Aktivitäten einer Datei,
- in der Benutzerverwaltung für Admins, bei den Mitgliedern von Gruppen und Spaces.

Ohne hochgeladenes Bild erscheint eine Person weiter mit ihren Initialen auf farbigem Grund, und solange ein Bild noch lädt, stehen ebenfalls die Initialen da. Damit eine lange Liste von Mitgliedern den Server nicht mit Anfragen überschüttet, lädt die Oberfläche höchstens vier Bilder gleichzeitig und fragt für jede Person nur einmal nach, auch wenn sie keins hat.

Auf dem Server liegt das Bild über die Graph-API unter `/me/photo/$value`. Angelehnt ist sie an die Profilfoto-Schnittstelle von Microsoft Graph. Jede Person kann nur ihr eigenes Bild setzen oder löschen; lesen lassen sich die Bilder anderer über `/users/{id}/photo/$value`. Gespeichert wird es im internen Metadatenspeicher, nicht im persönlichen Space der Person.

## Space-Bilder mit dem richtigen Ausschnitt

Ein Space ist der gemeinsame Ort eines Teams oder Projekts, und sein Bild ist das Erste, was man in der Übersicht sieht. Bisher übernahm OpenCloud ein hochgeladenes Bild so, wie es war, und die Kacheln zeigten davon, was gerade hineinpasste. Seit 3.0.0 öffnet sich beim Hochladen ein Dialog, in dem Space-Manager den sichtbaren Bereich wählen. Der Rahmen hat das feste Seitenverhältnis 16:9, das auch die Übersicht und die Details des Spaces verwenden. Was man im Dialog sieht, erscheint später auch in der Kachel.

Den Dialog gibt es auf zwei Wegen. Über das Kontextmenü des Spaces lädt man ein Bild vom eigenen Rechner hoch, JPG oder PNG. Liegt das gewünschte Bild schon im Space, wählt man in dessen Kontextmenü „Als Space-Bild festlegen“, und derselbe Zuschnitt-Dialog öffnet sich. Gespeichert wird der Ausschnitt als PNG im versteckten Ordner des Spaces, in dem OpenCloud auch Bild und Beschreibung ablegt.

Mit OpenCloud 3.1.0 sind die Aktionen rund um das Bild im Kontextmenü unter „Bild bearbeiten“ zusammengefasst: Bild setzen, Symbol setzen und, neu, Bild löschen. Nach einer Rückfrage zeigt der Space wieder das Standardbild. Dieses Standardbild erscheint jetzt überall dort, wo ein Space kein eigenes Bild hat, und es ist seit 3.1.0 in der Markenfarbe von OpenCloud gehalten. Auch das Vorlagenbild, das der Server für neue Spaces mitbringt, wurde daran angepasst.

## Zuschneiden ohne Maus

Ein Zuschnitt-Dialog, den man nur mit der Maus bedienen kann, schließt Menschen aus, die mit Tastatur oder Hilfstechnik arbeiten. Die WCAG verlangen in Kriterium 2.1.1, dass sich jede Funktion auch per Tastatur bedienen lässt. In den ersten Testversionen fehlte die Tastatursteuerung noch; bis zum Release 3.0.0 wurde sie nachgerüstet. Beide Dialoge, für das Profilbild wie für das Space-Bild, reagieren auf diese Tasten:

- Die Pfeiltasten verschieben den Ausschnitt in Schritten von 10 Pixeln.
- `+` und `-` zoomen in Schritten von 10 Prozent hinein und hinaus.

Unter dem Bild steht ein kurzer Hinweis auf diese Tasten, damit niemand sie in der Doku suchen muss.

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
