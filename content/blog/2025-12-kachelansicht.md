---
date: 2025-11-13
title: "Kacheln statt Tabelle"
kicker: "OpenCloud · Kachelansicht"
description: "Die Weboberfläche von OpenCloud zeigte Dateien je nach Seite mal als Kacheln, mal als Tabelle, und merkte sich die Wahl für jede Seite einzeln. Seit 3.5.0 ist die Kachelansicht Standard, seit 3.6.0 gilt die gewählte Ansicht auf allen Seiten der Dateiverwaltung, und Freigaben und Papierkorb haben Kacheln bekommen. Mit 3.7.0 kommen die Suchergebnisse dazu. Wer lieber mit Tabellen arbeitet, stellt das einmal um und behält es überall."
themen: [OpenCloud, UX]
image: images/posts/kachelansicht.svg
slug: kachelansicht
---

Wer Dateien sucht, erkennt sie oft am Aussehen schneller als am Namen: das Foto von der Baustelle, die Folie mit dem blauen Titelbild, das PDF mit dem Logo des Lieferanten. Eine Tabelle zeigt dafür Größe, Änderungsdatum und Freigabestatus, die man in diesem Moment nicht braucht. Die Kachelansicht gab es in OpenCloud schon länger, aber nur auf einigen Seiten und nicht als Standard. Wer von den eigenen Dateien zu „Mit mir geteilt“ wechselte, landete in einer Tabelle, und beim Blick in den Papierkorb ebenso. Das Issue zur Vereinheitlichung beschreibt es aus Sicht der Nutzer: Der Wechsel von Kacheln zu Tabelle unterbricht den Rhythmus und zwingt dazu, sich neu zu orientieren.

## Kacheln zuerst

Mit OpenCloud 3.5.0, das die Weboberfläche in Version 4.0.0 mitbringt, ist die Kachelansicht der Standard für die Dateiverwaltung. Die Ausgangsfrage im zugehörigen Issue war, dass man Dateien an ihren Vorschaubildern wiedererkennen und ohne zu viele Metadaten durchblättern will. Die Tabelle bleibt erhalten. Über die Schaltflächen oben rechts lässt sich jederzeit umschalten, auf dem Smartphone über ein eigenes Menü. In der Kachelansicht bieten die Ansichtsoptionen einen Regler für die Kachelgröße mit bis zu sechs Stufen, wobei der Bildschirm begrenzt, wie viele davon nutzbar sind.

Eine Kachel zeigt das Vorschaubild oder, wo es keins gibt, ein Symbol für den Dateityp, darunter den Namen, die Statussymbole etwa für Freigaben und ein Menü mit drei Punkten für die Aktionen. Ein Kontrollkästchen wählt die Datei aus, sodass sich auch in der Kachelansicht mehrere Dateien auf einmal verschieben oder löschen lassen.

Für Administratoren gibt es keine Einstellung, mit der sich der Standard auf einer Instanz zurück auf die Tabelle setzen ließe. Die Wahl liegt bei den Nutzern.

## Eine Einstellung für alle Seiten

Bis 3.5.0 merkte sich die Weboberfläche die gewählte Ansicht für jede Seite einzeln. Nach dem Umstellen auf Tabelle im persönlichen Bereich erschienen in den Projekt-Spaces trotzdem Kacheln, und dort war die Wahl erneut fällig. Seit OpenCloud 3.6.0 mit Web 4.1.0 gibt es nur noch eine Einstellung. Ein Wechsel auf einer Seite gilt sofort auch auf allen anderen. Die Übersicht der Projekt-Spaces bietet dabei zusätzlich die kompakte Tabelle an, die es bisher nur in Ordnern gab.

Damit eine gemeinsame Einstellung überhaupt trägt, braucht jede Seite alle Ansichten. In 3.6.0 haben deshalb die drei Freigabeseiten „Mit mir geteilt“, „Mit anderen geteilt“ und „Per Link geteilt“ eine Kachelansicht erhalten, ebenso der Papierkorb, sowohl in der Übersicht über alle Spaces als auch innerhalb eines einzelnen Spaces. Im Papierkorb eines Spaces zeigen die Kacheln zusätzlich, aus welchem Ordner eine Datei gelöscht wurde. Weil gelöschte Dateien sich nicht öffnen lassen, sind sie dort nicht anklickbar.

Gespeichert wird die Einstellung im Browser. Auf Laptop und Smartphone stellt man die Ansicht deshalb getrennt ein. Nach dem Löschen der Browserdaten gilt wieder die Kachelansicht. Hinzu kommt eine Folge der Umstellung: Die bisher pro Seite gespeicherte Wahl wird nicht übernommen. Wer vor 3.6.0 bewusst die Tabelle gewählt hatte, sieht nach dem Update zunächst Kacheln und stellt einmal um.

## Auch die Suche

Eine Lücke blieb in 3.6.0 noch: Die Ergebnisseite der Suche kannte nur die Tabelle. Seit OpenCloud 3.7.0 mit Web 4.2.0 folgt auch sie der gemeinsamen Einstellung und bietet Kacheln, Tabelle und kompakte Tabelle an. Angestoßen hat das ein Issue aus Sicht von Nutzern am Smartphone, die in einer breiten Tabelle seitlich scrollen mussten. Weil Suchergebnisse aus vielen Ordnern kommen, zeigen die Kacheln dort zusätzlich den übergeordneten Ordner. Ist die Volltextsuche eingerichtet, erscheint unter dem Namen der gefundene Textausschnitt mit hervorgehobenem Suchbegriff, aus Platzgründen auf eine Zeile gekürzt.

## Was bleibt

Die Kachelansicht ist für Bilder, Präsentationen und Dokumente mit Vorschau gedacht. Wer in Ordnern mit Hunderten ähnlich benannter Dateien nach Datum oder Größe sortiert, ist mit der Tabelle weiterhin besser bedient, und sie bleibt auf jeder Seite verfügbar. Neu ist, dass man sich die Ansicht nur noch einmal aussucht. Zwischen eigenen Dateien, Freigaben, Papierkorb und Suche sehen die Dateien überall gleich aus, und die Frage, wo welche Schaltfläche liegt, stellt sich nicht neu.

## Quellen

- [Make tiles view default across the web ui](https://github.com/opencloud-eu/web/issues/1160), GitHub, 2026-12-04
- [feat: set tiles view as default view option](https://github.com/opencloud-eu/web/pull/1159), GitHub, 2026-12-04
- [Add tiles view to Shares and Deleted files and make the view setting global](https://github.com/opencloud-eu/web/issues/1304), GitHub, 2026-12-04
- [feat: set view mode e.G tiles or table view globally, add condensed view to Spaces view](https://github.com/opencloud-eu/web/pull/1306), GitHub, 2026-12-04
- [feat: tiles view for trash](https://github.com/opencloud-eu/web/pull/1310), GitHub, 2026-12-04
- [feat: add tiles view for shared via link view](https://github.com/opencloud-eu/web/pull/1343), GitHub, 2026-12-04
- [feat: add tiles view for shared with others view](https://github.com/opencloud-eu/web/pull/1346), GitHub, 2026-12-04
- [feat: add tiles view for shared with me view](https://github.com/opencloud-eu/web/pull/1352), GitHub, 2026-12-04
- [Tiles view: Search result page](https://github.com/opencloud-eu/web/issues/1351), GitHub, 2026-12-04
- [feat: add tiles view to search result page](https://github.com/opencloud-eu/web/pull/1389), GitHub, 2026-12-04
- [OpenCloud 3.5.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.5.0), GitHub, 2026-12-04
- [OpenCloud 3.6.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.6.0), GitHub, 2026-12-04
- [OpenCloud 3.7.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.7.0), GitHub, 2026-12-04
