---
date: 2025-12-17
title: "Löschen ohne Risiko"
kicker: "OpenCloud · Papierkorb"
description: "Wer aufräumt, löscht zügig und erwischt dabei manchmal die falsche Datei. Seit OpenCloud 3.7.0 hat die Meldung nach dem Löschen eine Schaltfläche „Rückgängig“, und für einige Sekunden holt auch Strg+Z (am Mac ⌘+Z) die Dateien zurück. Seit 3.0.0 lässt sich direkt in der Bildvorschau und im Editor löschen, seit 3.2.0 zeigt die Übersicht der Papierkörbe, wo überhaupt etwas liegt, und leert sie auf Wunsch einzeln. Endgültig weg ist etwas erst, wenn man den Papierkorb leert und das noch einmal bestätigt."
themen: [OpenCloud, UX]
image: images/posts/papierkorb.svg
slug: papierkorb
---

Wer Urlaubsfotos sortiert, klickt sich durch Hunderte Bilder und behält die besten. Wer einen Projektordner aufräumt, wirft alte Entwürfe weg. In beiden Fällen ist man schnell, und gerade dann passiert es, dass das falsche Bild verschwindet oder der Ordner, den die Kollegin noch braucht. Dateien landen in OpenCloud zwar im Papierkorb und lassen sich von dort wiederherstellen, aber erst nach einem Umweg: In der Seitenleiste „Gelöschte Dateien“ öffnen, den richtigen Space wählen, die Datei suchen, wiederherstellen und zurück zum Ordner. Wer das ein paarmal gemacht hat, löscht vorsichtiger. Er klickt langsamer, fragt lieber nach oder lässt die alten Dateien liegen.

Seit 3.0.0 haben mehrere Rolling Releases die Bedingungen fürs Löschen verbessert. Wer einen Fehler macht, soll ihn sofort und ohne Umweg zurücknehmen können, damit man gar nicht erst zögert.

## Löschen, wo man gerade ist

Bis Version 3.0.0 musste man zum Löschen eine geöffnete Datei schließen, sie in der Dateiliste wiederfinden und dort löschen. Wer Fotos sortiert, verliert dabei den Vergleich mit dem vorigen Bild, und in einer langen Liste erwischt man leicht die Nachbardatei. Der Vorschlag, direkt in der Vorschau zu löschen, kam aus der Community. Seit 3.0.0 gibt es „Löschen“ im Kontextmenü der oberen Leiste jeder App, in den Aktionen der rechten Seitenleiste und in der Bildvorschau als Schaltfläche in der Steuerleiste. Dort reicht auch die Tastatur: Entf, Strg+Rücktaste oder am Mac ⌘+Rücktaste schieben das angezeigte Bild in den Papierkorb, und die Vorschau zeigt das nächste Bild. Man darf die Datei dafür allerdings löschen. Fehlt dieses Recht, erscheint die Schaltfläche nicht.

Eine Ausnahme gilt für Dokumente, die gerade in Collabora geöffnet sind. Sie sind gesperrt, und der Versuch, sie zu löschen, schlug bisher mit einer Fehlermeldung fehl. Seit 3.7.0 ist „Löschen“ bei einer einzelnen gesperrten Datei ausgegraut, und ein Tooltip sagt warum: „Datei kann nicht gelöscht werden, da sie momentan gesperrt ist.“ Ein Nutzer hatte das gemeldet, nachdem er aus dem Tab-Menü von Collabora heraus löschen wollte.

## Rückgängig, ohne den Papierkorb zu öffnen

Nach dem Löschen meldet OpenCloud, dass etwa „Urlaub-017.jpg“ in den Papierkorb verschoben wurde. In dieser Meldung steht seit 3.7.0 die Schaltfläche „Rückgängig“. Ein Klick stellt die Dateien an ihrem alten Ort wieder her, und im geöffneten Ordner erscheinen sie ohne Neuladen. Solange die Meldung sichtbar ist, also sieben Sekunden lang, funktioniert auch Strg+Z oder ⌘+Z. Das gilt auch, wenn man mehrere Dateien auf einmal gelöscht hat. Damit verhält sich OpenCloud wie der Dateimanager des eigenen Rechners. Der Wunsch kam aus dem Alltag: Wer Fotos durchsieht und dabei eines zu viel löscht, will nicht erst in den Papierkorb navigieren. In 4.1.0 kamen zwei Korrekturen dazu. Seitdem lässt sich dieselbe Löschung nicht mehr zweimal zurücknehmen, und auch in Projekt-Spaces erscheint die zurückgeholte Datei sofort wieder in der Liste.

Die Funktion hat Grenzen. Sie steht im persönlichen Bereich und in Projekt-Spaces zur Verfügung, aber nicht in Ordnern, die andere mit einem geteilt haben. Auf Servern ohne Papierkorb fehlt sie ebenfalls. Ist die Meldung verschwunden, liegen die Dateien weiter im Papierkorb ihres Spaces und lassen sich über „Gelöschte Dateien“ und „Wiederherstellen“ zurückholen.

## Ein Papierkorb, der zeigt, was drin ist

Unter „Gelöschte Dateien“ hat jeder Space seinen eigenen Papierkorb. Wer in vielen Spaces mitarbeitet, sah dort bis 3.2.0 eine lange Liste und musste jeden Eintrag öffnen, um herauszufinden, ob überhaupt etwas darin lag. Mit 3.2.0 meldet der Server für jeden Space, ob sein Papierkorb gelöschte Elemente enthält, und die Übersicht zeigt das an. Oberhalb der Liste steht, wie viele Papierkörbe es insgesamt gibt und wie viele davon leer sind. In den Ansichtsoptionen lässt sich „Leere Papierkörbe anzeigen“ abschalten, sodass nur noch die übrig bleiben, die etwas enthalten. Standardmäßig ist die Option eingeschaltet. In 4.1.0 bekam ein leerer Papierkorb zusätzlich ein eigenes Symbol, weil der bisherige kleine Farbunterschied kaum auffiel.

Aufräumen geht ebenfalls seit 3.2.0 direkt aus der Übersicht: Das Kontextmenü eines Spaces bietet „Papierkorb leeren“, ohne dass man den Papierkorb erst öffnen muss. Bei einem leeren Papierkorb ist der Eintrag ausgegraut. Ab 3.6.0 lässt sich der Papierkorb außerdem als Kacheln mit Vorschaubildern anzeigen, was bei gelöschten Fotos das Wiederfinden erleichtert.

Endgültig ist nur das Löschen im Papierkorb selbst, also einzelne Elemente dort zu entfernen oder einen Papierkorb zu leeren. Beides fragt vorher nach, etwa mit „Datei »Urlaub-017.jpg« endgültig löschen“ und dem Hinweis, dass sich das nicht rückgängig machen lässt. Alles davor lässt sich zurückholen. Wie lange gelöschte Dateien im Papierkorb bleiben, legt der Betreiber fest. Von selbst leert OpenCloud ihn nicht. Erst wenn ein Administrator den Befehl `opencloud storage-users trash-bin purge-expired` ausführt, etwa regelmäßig per Cronjob, entfernt OpenCloud alles, was länger als 30 Tage im Papierkorb liegt. Die Frist lässt sich mit `STORAGE_USERS_PURGE_TRASH_BIN_PERSONAL_DELETE_BEFORE` und `STORAGE_USERS_PURGE_TRASH_BIN_PROJECT_DELETE_BEFORE` getrennt für persönliche Bereiche und Projekt-Spaces ändern.

## Quellen

- [Release v3.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.0.0), GitHub, 2026-12-04
- [Release v3.2.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.2.0), GitHub, 2026-12-04
- [Release v3.7.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.7.0), GitHub, 2026-12-04
- [Release v4.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v4.1.0), GitHub, 2026-12-04
- [feat: allow delete file within app](https://github.com/opencloud-eu/web/pull/610), GitHub, 2026-12-04
- [feat: delete file from within preview app](https://github.com/opencloud-eu/web/pull/616), GitHub, 2026-12-04
- [feat: add context actions to trash](https://github.com/opencloud-eu/web/pull/887), GitHub, 2026-12-04
- [Improve Trashbin](https://github.com/opencloud-eu/web/pull/905), GitHub, 2026-12-04
- [Add `HasTrashedItems` property to /me/drives endpoint](https://github.com/opencloud-eu/opencloud/pull/1163), GitHub, 2026-12-04
- [feat: undo delete action](https://github.com/opencloud-eu/web/pull/1381), GitHub, 2026-12-04
- ["Undo" action in notification](https://github.com/opencloud-eu/web/issues/1357), GitHub, 2026-12-04
- [feat: show disabled delete button for locked files](https://github.com/opencloud-eu/web/pull/1366), GitHub, 2026-12-04
- [feat: show empty trash bin icon at quick action if trash is empty](https://github.com/opencloud-eu/web/pull/1647), GitHub, 2026-12-04
- [Storage-Users: Trash-Bin-Befehle (v4.1.0)](https://github.com/opencloud-eu/opencloud/blob/v4.1.0/services/storage-users/README.md), GitHub, 2026-12-04
- [Delete - Restore (Doku, Stand Dezember 2025)](https://github.com/opencloud-eu/docs/blob/7fface9c09b4aef612d5acc65fa89cd89a2c3751/docs/user/files-and-folders/delete-restore.md), GitHub, 2026-12-04
