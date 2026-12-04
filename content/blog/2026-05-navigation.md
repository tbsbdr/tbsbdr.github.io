---
date: 2026-05-12
title: "Schneller ans Ziel: Aufgeräumte Wege durch die OpenCloud Web UI"
kicker: "OpenCloud · Navigation"
description: "Zwischen 5.2.0 und 6.2.0 hat OpenCloud die Wege durch die Weboberfläche aufgeräumt. Alles, was man neu anlegt oder hochlädt, sitzt jetzt hinter einem einzigen Button an immer derselben Stelle. Häufig gebrauchte Dateien und Ordner lassen sich als Favoriten markieren, die der Server speichert. Die Brotkrumen führen auch in tiefen Ordnern einen Schritt zurück, und die Suche erreicht man mit `s` oder `/`, ohne zur Maus zu greifen."
themen: [OpenCloud, UX]
image: images/posts/navigation.svg
slug: navigation
aliases: [/2026/04/navigation/]
---

Ein großer Teil der Arbeit mit einer Dateiablage hat mit Inhalt wenig zu tun. Man sucht den Knopf zum Hochladen, klickt sich zum dritten Mal am Tag durch fünf Ordnerebenen zum selben Projektordner und bleibt in einem tiefen Pfad hängen, weil der Weg eine Ebene höher hinter drei Punkten verschwunden ist. Einzeln sind das Sekunden. Für Menschen, die nicht jeden Tag mit der Oberfläche arbeiten, sind es die Stellen, an denen sie nachfragen. OpenCloud hat sich vorgenommen, ohne Handbuch benutzbar zu sein, und die Releases 5.2.0 bis 6.2.0 haben an genau diesen Stellen gearbeitet.

## Ein Ort für alles, was neu entsteht

Bis 5.1 gab es über der Dateiliste zwei Buttons, „New“ und „Upload“. Wer eine Datei ablegen wollte, musste zuerst entscheiden, welcher von beiden zuständig ist. Seit 5.2.0 gibt es nur noch einen Button „New“. Dahinter liegen das Anlegen von Ordnern und Dateien, der Upload von Dateien und ganzen Ordnern sowie Einträge, die Erweiterungen dort ergänzen.

{{< figure src="/images/posts/navigation/vorher-5.1.png" width="330" alt="OpenCloud 5.1.0: über der Dateiliste stehen nebeneinander die Buttons „New“ und „Upload“." caption="Bis 5.1: zwei Buttons, „New“ und „Upload“, über der Dateiliste." >}}

{{< figure src="/images/posts/navigation/nachher-6.2-menue.png" width="480" alt="OpenCloud 6.2.0: geöffnetes Menü des Buttons „New“ oben in der Seitenleiste mit Folder, Files Upload, Folder Upload, Plain text file, Markdown file und Shortcut." caption="Ab 5.2.0: ein Button „New“ oben in der Seitenleiste, dahinter Anlegen und Hochladen (hier 6.2.0)." >}}

Der Button ist außerdem umgezogen. Er steht als sogenannter Floating Action Button oben in der linken Seitenleiste und nimmt dort die volle Breite ein. Auf dem Smartphone schwebt er unten rechts über der Liste und öffnet sein Menü als Schublade vom unteren Rand. Seit 6.2.0 gilt das auch für Tablets im Hochformat.

{{< video src="/images/posts/navigation/fab-mobil.mp4" poster="/images/posts/navigation/fab-mobil-poster.png" >}}Auf dem Smartphone (375 px breit) schwebt der Button unten rechts. Ein Tippen öffnet das Menü „New“ als Schublade vom unteren Rand (OpenCloud 6.2.0).{{< /video >}}

{{< figure src="/images/posts/navigation/tablet-hochformat.png" width="410" alt="OpenCloud 6.2.0 auf einem Tablet im Hochformat (820 × 1180): Dateiliste des Spaces Marketing, Seitenleiste eingeklappt hinter dem Menüsymbol, unten rechts der runde Button mit Pluszeichen." caption="Seit 6.2.0 auch auf Tablets im Hochformat: der Button schwebt unten rechts." >}}

Auf dem Desktop bleibt der Button auch dort stehen, wo man nichts anlegen darf, etwa im Papierkorb, in den Suchergebnissen oder auf den Seiten für Freigaben. Er ist dann ausgegraut, und das Layout springt nicht. Auf dem Smartphone wird er an solchen Orten ausgeblendet. Dasselbe Prinzip gilt in anderen Bereichen: In der Übersicht der Spaces öffnet derselbe Button direkt den Dialog für einen neuen Space, sofern man Spaces anlegen darf, und in den Admin-Einstellungen legt er Benutzer, Gruppen und Spaces an. Wer etwas Neues anlegen will, schaut also immer an dieselbe Stelle.

{{< figure src="/images/posts/navigation/fab-ausgegraut-papierkorb.png" width="420" alt="Seite „Deleted files“: Der Button „New“ oben in der Seitenleiste ist ausgegraut, steht aber an derselben Stelle." caption="Im Papierkorb ist „New“ ausgegraut, bleibt aber stehen (OpenCloud 6.2.0)." >}}

{{< klickstrecke "Derselbe Button in drei Bereichen" >}}

{{< schritt src="/images/posts/navigation/fab-1-dateien.png" alt="Space Marketing in der Dateiansicht, oben in der Seitenleiste der Button „New“." >}}In den Dateien legt „New“ Ordner und Dateien an oder lädt hoch.{{< /schritt >}}

{{< schritt src="/images/posts/navigation/fab-2-spaces.png" alt="Übersicht „Spaces“ mit geöffnetem Dialog „Create a new space“ und dem Feld „Space name“." >}}In der Übersicht der Spaces öffnet derselbe Button direkt den Dialog „Create a new space“.{{< /schritt >}}

{{< schritt src="/images/posts/navigation/fab-3-admin.png" alt="Admin-Einstellungen, Seite „Users“, oben in der Seitenleiste der Button „New“ an derselben Stelle." >}}In den Admin-Einstellungen legt er Benutzer, Gruppen und Spaces an (OpenCloud 6.2.0).{{< /schritt >}}

{{< /klickstrecke >}}

Im selben Release fiel der eingeklappte Zustand der linken Seitenleiste weg. Ob sie gerade ein- oder ausgeklappt war, ließ sich schlecht erkennen, und beim Umschalten sprang das Layout. Jetzt ist sie auf dem Desktop immer offen.

## Favoriten, die der Server sich merkt

In der Weboberfläche gab es Favoriten schon länger, nur waren sie standardmäßig abgeschaltet, weil das Backend sie nicht dauerhaft speichern konnte. Mit 6.0.0 hat OpenCloud das neu gebaut: Gesetzt werden Favoriten über die Graph-API, gelistet über den Suchdienst. Der Schalter `FRONTEND_ENABLE_FAVORITES` ist entfallen, Favoriten sind damit für alle eingeschaltet, ohne dass ein Admin etwas tun muss.

Im Alltag sieht das so aus: Über das Kontextmenü oder die Stapelaktionen markiert man Dateien und Ordner als Favoriten, in persönlichen Bereichen genauso wie in Projekt-Spaces und deren Unterordnern. Ein Stern zeigt den Status in Dateilisten und Suchergebnissen an. Seit 6.1.0 steht er direkt hinter dem Dateinamen statt in der Statusspalte, und auch aus der Vorschau-App heraus lässt sich eine Datei zum Favoriten machen. Alle Favoriten sammelt eine eigene Seite in der linken Seitenleiste, als Liste oder als Kacheln. Weil der Status auf dem Server liegt, sieht man dieselben Favoriten in jedem Browser, in dem man sich anmeldet.

{{< klickstrecke "Favoriten setzen und wiederfinden" >}}

{{< schritt src="/images/posts/navigation/favoriten-1-kontextmenue.png" alt="Kontextmenü der Datei Campaign-Q3.pptx im Space Marketing mit dem Eintrag „Add to favorites“." >}}Im Kontextmenü einer Datei steht „Add to favorites“.{{< /schritt >}}

{{< schritt src="/images/posts/navigation/favoriten-2-stern.png" alt="Dateiliste: hinter dem Namen Campaign-Q3.pptx steht ein ausgefüllter Stern." >}}Der Stern steht direkt hinter dem Dateinamen.{{< /schritt >}}

{{< schritt src="/images/posts/navigation/favoriten-3-seite.png" alt="Seite „Favorites“ in der linken Seitenleiste mit dem Ordner Brand-Assets und der Datei Campaign-Q3.pptx, jeweils mit dem Space Marketing darunter." >}}Die Seite „Favorites“ in der Seitenleiste sammelt alle Favoriten, mit dem Space, in dem sie liegen (OpenCloud 6.2.0).{{< /schritt >}}

{{< /klickstrecke >}}

Zwei Grenzen gehören dazu. Spaces und geteilte Ordner ließen sich in 6.0.0 noch nicht als Favoriten markieren. Und die Favoriten kamen zuerst in der Weboberfläche an. In der Diskussion zum Feature heißt es ausdrücklich, dass weitere Schritte nötig sind, bis sie in allen Clients angekommen sind.

## Zurückfinden und schneller suchen

In tiefen Ordnerstrukturen kürzt OpenCloud die Brotkrumen. Der Anfang des Pfads bleibt stehen, in einem Space also der Name des Spaces, der Rest verschwindet hinter drei Punkten. In einem Issue auf GitHub wurde beschrieben, was daran stört: Ab einer bestimmten Tiefe kam man über die Brotkrumen nicht mehr einen einzigen Schritt zurück. Seit 6.1.0 sind die drei Punkte klickbar und öffnen ein Menü mit den ausgeblendeten Ordnern dazwischen. Jede Ebene des Pfads ist damit wieder mit einem Klick erreichbar.

{{< video src="/images/posts/navigation/brotkrumen-menue.mp4" poster="/images/posts/navigation/brotkrumen-menue-poster.png" >}}Ein Klick auf die drei Punkte zeigt die ausgeblendeten Ordner „2026“, „Campaigns“ und „Autumn“, ein weiterer springt direkt dorthin (OpenCloud 6.2.0).{{< /video >}}

Ebenfalls seit 6.1.0 lässt sich die globale Suche per Tastatur erreichen. Ein Druck auf `s` oder `/` setzt den Cursor ins Suchfeld, das sich dabei sichtbar hervorhebt. Die Kürzel greifen nur, wenn man nicht gerade in einem Eingabefeld oder Editor tippt, ein `s` im Text bleibt also ein `s`. Seit 6.2.0 leert `Esc` das Suchfeld, so wie man es aus GitHub oder OneDrive kennt. Wer mehrere Suchbegriffe nacheinander ausprobiert, muss den alten nicht mehr markieren und löschen.

Kleiner, aber in dieselbe Richtung: Seit 6.1.0 zeigt die linke Seitenleiste eindeutig an, in welchem Bereich man sich befindet. Vorher blieb etwa das Symbol für „Personal“ hervorgehoben, auch wenn man den Bereich längst verlassen hatte.

## Für Admins: Dateien im neuen Tab öffnen

Wer von anderen Ablagen kommt, ist oft gewohnt, dass sich eine Datei in einem neuen Browser-Tab öffnet und die Ordneransicht stehen bleibt. Seit 6.0.0 lässt sich das für eine ganze Instanz einstellen. Die Option ist standardmäßig aus. Eingeschaltet wird sie mit der Umgebungsvariable `WEB_OPTION_OPEN_FILES_IN_NEW_TAB=true` oder mit `openFilesInNewTab` in der Web-Konfiguration. Das Verhalten gab es vorher nur zusammen mit anderen Sonderfunktionen hinter dem Schalter `cernFeatures`. Wer sich die eigenständige Option im Issue gewünscht hatte, hat die Änderung auch selbst beigesteuert.

## Quellen

- [Product Scope: What OpenCloud Is and What It Isn't](https://github.com/opencloud-eu/.github/blob/main/SCOPE.md), GitHub, 2026-12-04
- [Release Notes OpenCloud 5.2.0](https://github.com/opencloud-eu/opencloud/releases/tag/v5.2.0), GitHub, 2026-12-04
- [Release Notes OpenCloud 6.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v6.0.0), GitHub, 2026-12-04
- [Release Notes OpenCloud 6.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v6.1.0), GitHub, 2026-12-04
- [Release Notes OpenCloud 6.2.0](https://github.com/opencloud-eu/opencloud/releases/tag/v6.2.0), GitHub, 2026-12-04
- [Unify New+Upload Button](https://github.com/opencloud-eu/web/issues/1906), GitHub, 2026-12-04
- [feat: unifiy create and upload button](https://github.com/opencloud-eu/web/pull/1989), GitHub, 2026-12-04
- [Make "Create or Upload" the FAB of the files app](https://github.com/opencloud-eu/web/issues/1960), GitHub, 2026-12-04
- [feat: create or upload floating action button](https://github.com/opencloud-eu/web/pull/1997), GitHub, 2026-12-04
- [Context sensitive behaviour of the "+ New" FAB in files app](https://github.com/opencloud-eu/web/issues/2008), GitHub, 2026-12-04
- [feat: add fab to admin settings and spaces overview](https://github.com/opencloud-eu/web/pull/2025), GitHub, 2026-12-04
- [feat: show mobile sidebar and FAB on tablets in portrait mode](https://github.com/opencloud-eu/web/pull/2433), GitHub, 2026-12-04
- [Kill the collapsed state of the left sidebar](https://github.com/opencloud-eu/web/issues/1964), GitHub, 2026-12-04
- [Implement favorites](https://github.com/opencloud-eu/opencloud/pull/2454), GitHub, 2026-12-04
- [Always enable favorites, remove FRONTEND_ENABLE_FAVORITES flag](https://github.com/opencloud-eu/opencloud/pull/2494), GitHub, 2026-12-04
- [Quickly Way to Access Frequently Needed files](https://github.com/opencloud-eu/web/issues/920), GitHub, 2026-12-04
- [Use favorites from graph api](https://github.com/opencloud-eu/web/pull/2171), GitHub, 2026-12-04
- [feat: add to favorites in preview app](https://github.com/opencloud-eu/web/pull/2251), GitHub, 2026-12-04
- [feat: move favorite resource indicator to resource name](https://github.com/opencloud-eu/web/pull/2261), GitHub, 2026-12-04
- [Favorites (Benutzerdoku)](https://github.com/opencloud-eu/docs/blob/main/versioned_docs/version-7.2/user/files-and-folders/favorites.md), GitHub, 2026-12-04
- [Change in breadcrumb navigation](https://github.com/opencloud-eu/web/issues/2038), GitHub, 2026-12-04
- [feat: add drop with truncated items to oc-breadcrumb](https://github.com/opencloud-eu/web/pull/2309), GitHub, 2026-12-04
- [feat: focus global search bar via keyboard shortcut](https://github.com/opencloud-eu/web/pull/2274), GitHub, 2026-12-04
- [feat(search): clear on esc keypress + misc fixes](https://github.com/opencloud-eu/web/pull/2423), GitHub, 2026-12-04
- [feat: active state for navigation in sidebar](https://github.com/opencloud-eu/web/pull/2374), GitHub, 2026-12-04
- [feat: add openFilesInNewTab config option](https://github.com/opencloud-eu/web/pull/2218), GitHub, 2026-12-04
- [feat: add openFilesInNewTab web config option](https://github.com/opencloud-eu/opencloud/pull/2522), GitHub, 2026-12-04
