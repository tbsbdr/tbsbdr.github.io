---
draft: true # temporär ausgeblendet
date: 2025-12-16
title: "Kacheln statt Tabelle"
kicker: "OpenCloud Feature Drop · Kachelansicht"
description: "Die Weboberfläche von OpenCloud zeigte Dateien je nach Seite mal als Kacheln, mal als Tabelle und merkte sich die Wahl für jede Seite einzeln. Seit 3.5.0 ist die Kachelansicht Standard, seit 3.6.0 gilt die gewählte Ansicht auf allen Seiten der Dateiverwaltung und Freigaben und Papierkorb haben Kacheln bekommen. Mit 3.7.0 kommen die Suchergebnisse dazu. Wer lieber mit Tabellen arbeitet, stellt das einmal um und behält es überall."
teaser: "Einmal Kacheln oder Tabelle wählen und überall dieselbe Ansicht haben. Seit OpenCloud 3.6.0 merkt sich die Weboberfläche deine Wahl auf allen Seiten."
themen: [OpenCloud, UX]
image: images/posts/kachelansicht.svg
slug: kachelansicht
aliases: [/2025/12/kachelansicht/, /2025/11/kachelansicht/]
---

Wer Dateien sucht, erkennt sie oft am Aussehen schneller als am Namen: das Foto von der Baustelle, die Folie mit dem blauen Titelbild, das PDF mit dem Logo des Lieferanten. Eine Tabelle zeigt dafür Größe, Änderungsdatum und Freigabestatus, die man in diesem Moment nicht braucht. Die Kachelansicht gab es in OpenCloud schon länger, aber nur auf einigen Seiten und nicht als Standard. Wer von den eigenen Dateien zu „Shared with me“ wechselte, landete in einer Tabelle und beim Blick in den Papierkorb ebenso. Das Issue zur Vereinheitlichung beschreibt es aus Sicht der Nutzer: Der Wechsel von Kacheln zu Tabelle unterbricht den Rhythmus und zwingt dazu, sich neu zu orientieren.

## Kacheln zuerst

Mit OpenCloud 3.5.0, das die Weboberfläche in Version 4.0.0 mitbringt, ist die Kachelansicht der Standard für die Dateiverwaltung. Die Ausgangsfrage im zugehörigen Issue war, dass man Dateien an ihren Vorschaubildern wiedererkennen und ohne zu viele Metadaten durchblättern will. Die Tabelle bleibt erhalten. Über die Schaltflächen oben rechts lässt sich jederzeit umschalten, auf dem Smartphone über ein eigenes Menü. In der Kachelansicht bieten die Ansichtsoptionen einen Regler für die Kachelgröße mit bis zu 6 Stufen, wobei der Bildschirm begrenzt, wie viele davon nutzbar sind.

{{< figure src="/images/posts/kachelansicht/tabelle-3.4.png" width="720" alt="Ordner „Construction June“ in OpenCloud 3.4.0 als Tabelle: Spalten Name, Status, Size, Tags, Modified und Actions, PDFs, Dokument und Präsentation mit Symbol, Fotos mit kleinem Vorschaubild." caption="Vorher: Bis 3.4 öffnet ein Ordner als Tabelle (OpenCloud 3.4.0)." >}}

{{< figure src="/images/posts/kachelansicht/kacheln-3.5.png" width="720" alt="Derselbe Ordner in OpenCloud 3.5.0 als Kacheln: oben 4 Kacheln mit Dateisymbolen, darunter große Vorschaubilder der Baustellenfotos; rechts oben ist die Kachelansicht in der Umschaltleiste aktiv." caption="Nachher: Seit 3.5 sind Kacheln der Standard (OpenCloud 3.5.0)." >}}

{{< video src="/images/posts/kachelansicht/kachelgroesse.mp4" poster="/images/posts/kachelansicht/kachelgroesse-poster.png" >}}In den Ansichtsoptionen den Regler für die Kachelgröße verschieben, die Kacheln wachsen mit (OpenCloud 3.7.0).{{< /video >}}

Eine Kachel zeigt das Vorschaubild oder, wo es keins gibt, ein Symbol für den Dateityp, darunter den Namen, die Statussymbole etwa für Freigaben und ein Menü mit 3 Punkten für die Aktionen. Ein Kontrollkästchen wählt die Datei aus, sodass sich auch in der Kachelansicht mehrere Dateien auf einmal verschieben oder löschen lassen.

{{< figure src="/images/posts/kachelansicht/kachel-einzeln.png" width="374" alt="Einzelne Kachel „site-photo-01.jpg“: oben links ein Kontrollkästchen auf dem Vorschaubild, darunter der Name, ein Personen-Symbol für die Freigabe und das Drei-Punkte-Menü." caption="Eine Kachel: Kontrollkästchen, Vorschau, Name, Freigabe-Symbol und Menü (OpenCloud 3.7.0)." >}}

{{< figure src="/images/posts/kachelansicht/auswahl-drei-kacheln.png" width="720" alt="Kachelansicht mit 3 markierten Fotos; über den Kacheln erscheinen neben „New“ und „Upload“ die Aktionen „Download“, „Cut“, „Copy“ und „Delete“." caption="3 markierte Kacheln, oben die Aktionen für die Auswahl (OpenCloud 3.7.0)." >}}

Für Administratoren gibt es keine Einstellung, mit der sich der Standard auf einer Instanz zurück auf die Tabelle setzen ließe. Die Wahl liegt bei den Nutzern.

## Eine Einstellung für alle Seiten

Bis 3.5.0 merkte sich die Weboberfläche die gewählte Ansicht für jede Seite einzeln. Nach dem Umstellen auf Tabelle im persönlichen Bereich erschienen in den Projekt-Spaces trotzdem Kacheln und dort war die Wahl erneut fällig. Seit OpenCloud 3.6.0 mit Web 4.1.0 gibt es nur noch eine Einstellung. Ein Wechsel auf einer Seite gilt sofort auch auf allen anderen. Die Übersicht der Projekt-Spaces bietet dabei zusätzlich die kompakte Tabelle an, die es bisher nur in Ordnern gab.

{{< video src="/images/posts/kachelansicht/ansicht-ueberall.mp4" poster="/images/posts/kachelansicht/ansicht-ueberall-poster.png" >}}Einmal auf Tabelle umgestellt, gilt sie in Spaces, „Marketing“, Freigaben und Papierkorb; zurück auf Kacheln ebenso überall (OpenCloud 3.7.0).{{< /video >}}

{{< figure src="/images/posts/kachelansicht/spaces-kompakt.png" width="720" alt="Übersicht der Projekt-Spaces als kompakte Tabelle mit eng gesetzten Zeilen." caption="Die Space-Übersicht in der kompakten Tabelle (OpenCloud 3.7.0)." >}}

Damit eine gemeinsame Einstellung überhaupt trägt, braucht jede Seite alle Ansichten. In 3.6.0 haben deshalb die 3 Freigabeseiten „Shared with me“, „Shared with others“ und „Shared via link“ eine Kachelansicht erhalten, ebenso der Papierkorb, sowohl in der Übersicht über alle Spaces als auch innerhalb eines einzelnen Spaces. Im Papierkorb eines Spaces zeigen die Kacheln zusätzlich, aus welchem Ordner eine Datei gelöscht wurde. Weil gelöschte Dateien sich nicht öffnen lassen, sind sie dort nicht anklickbar.

{{< figure src="/images/posts/kachelansicht/papierkorb-space-kacheln.png" width="720" alt="Papierkorb des Spaces „Marketing“ als Kacheln: „Archive“, „Flyer 2024.pdf“, „Offer.odt“ und „old-banner.jpg“, unter jedem Namen ein Ordnersymbol mit „Marketing“ oder „Archive“." caption="Papierkorb eines Spaces: Unter jedem Namen steht der Ordner, aus dem gelöscht wurde (OpenCloud 3.7.0)." >}}

Gespeichert wird die Einstellung im Browser. Auf Laptop und Smartphone stellt man die Ansicht deshalb getrennt ein. Nach dem Löschen der Browserdaten gilt wieder die Kachelansicht. Hinzu kommt eine Folge der Umstellung: Die bisher pro Seite gespeicherte Wahl wird nicht übernommen. Wer vor 3.6.0 bewusst die Tabelle gewählt hatte, sieht nach dem Update zunächst Kacheln und stellt einmal um.

## Suchergebnisse als Kacheln

Eine Lücke blieb in 3.6.0 noch: Die Ergebnisseite der Suche kannte nur die Tabelle. Seit OpenCloud 3.7.0 mit Web 4.2.0 folgt auch sie der gemeinsamen Einstellung und bietet Kacheln, Tabelle und kompakte Tabelle an. Angestoßen hat das ein Issue aus Sicht von Nutzern am Smartphone, die in einer breiten Tabelle seitlich scrollen mussten. Weil Suchergebnisse aus vielen Ordnern kommen, zeigen die Kacheln dort zusätzlich den übergeordneten Ordner. Ist die Volltextsuche eingerichtet, erscheint unter dem Namen der gefundene Textausschnitt mit hervorgehobenem Suchbegriff, aus Platzgründen auf eine Zeile gekürzt.

{{< figure src="/images/posts/kachelansicht/suche-handy-3.6.png" width="280" alt="Suchergebnisse für „Offer“ auf einem 375 Pixel breiten Bildschirm in OpenCloud 3.6.0: Tabelle mit den Spalten Name und Actions, unter jedem Namen der Ordner." caption="Vorher: Suchergebnisse am Handy als Tabelle (OpenCloud 3.6.0)." >}}

{{< figure src="/images/posts/kachelansicht/suche-handy-3.7.png" width="280" alt="Dieselbe Suche in OpenCloud 3.7.0: große Kachel „Offer crane rental.odt“ mit dem Ordner „Construction June“ darunter, oben rechts der Schalter für die Ansicht." caption="Nachher: Kacheln mit übergeordnetem Ordner (OpenCloud 3.7.0)." >}}

## Tabelle bleibt verfügbar

Die Kachelansicht ist für Bilder, Präsentationen und Dokumente mit Vorschau gedacht. Wer in Ordnern mit Hunderten ähnlich benannter Dateien nach Datum oder Größe sortiert, ist mit der Tabelle weiterhin besser bedient und sie bleibt auf jeder Seite verfügbar. Neu ist, dass man sich die Ansicht nur noch einmal aussucht. Zwischen eigenen Dateien, Freigaben, Papierkorb und Suche sehen die Dateien überall gleich aus und die Frage, wo welche Schaltfläche liegt, stellt sich nicht neu.

## Quellen

- [Make tiles view default across the web ui](https://github.com/opencloud-eu/web/issues/1160), GitHub
- [feat: set tiles view as default view option](https://github.com/opencloud-eu/web/pull/1159), GitHub
- [Add tiles view to Shares and Deleted files and make the view setting global](https://github.com/opencloud-eu/web/issues/1304), GitHub
- [feat: set view mode e.G tiles or table view globally, add condensed view to Spaces view](https://github.com/opencloud-eu/web/pull/1306), GitHub
- [feat: tiles view for trash](https://github.com/opencloud-eu/web/pull/1310), GitHub
- [feat: add tiles view for shared via link view](https://github.com/opencloud-eu/web/pull/1343), GitHub
- [feat: add tiles view for shared with others view](https://github.com/opencloud-eu/web/pull/1346), GitHub
- [feat: add tiles view for shared with me view](https://github.com/opencloud-eu/web/pull/1352), GitHub
- [Tiles view: Search result page](https://github.com/opencloud-eu/web/issues/1351), GitHub
- [feat: add tiles view to search result page](https://github.com/opencloud-eu/web/pull/1389), GitHub
- [OpenCloud 3.5.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.5.0), GitHub
- [OpenCloud 3.6.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.6.0), GitHub
- [OpenCloud 3.7.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.7.0), GitHub
