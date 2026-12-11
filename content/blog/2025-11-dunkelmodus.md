---
draft: true # temporär ausgeblendet
date: 2025-11-11
title: "Darkmode"
kicker: "OpenCloud Feature Drop · Dunkelmodus"
description: "Seit OpenCloud 3.2.0 bringt das Standard-Theme eine dunkle Variante mit, die sich nach der Einstellung des Betriebssystems richtet oder im Konto fest gewählt wird. In 3.6.0 wird auch die Datumsauswahl dunkel und mit 3.7.0 öffnet Collabora Dokumente im selben Modus wie OpenCloud. Wer dunkel arbeitet, wird beim Öffnen einer Tabelle oder beim Setzen eines Ablaufdatums nicht mehr von einer weißen Fläche geblendet."
teaser: "Beim Öffnen einer Tabelle blendet keine weiße Fläche mehr. OpenCloud wird dunkel, samt Datumsauswahl und Collabora."
themen: [OpenCloud, UX, a11y]
image: images/posts/dunkelmodus.svg
slug: dunkelmodus
aliases: [/2025/11/dunkelmodus/]
---

Viele Menschen haben ihr Betriebssystem auf dunkel gestellt. Die einen arbeiten abends oder in schwach beleuchteten Räumen und empfinden helle Flächen als anstrengend. Für andere ist es keine Geschmacksfrage: Bei Lichtempfindlichkeit, Migräne oder manchen Sehbeeinträchtigungen ist ein großes weißes Fenster unangenehm oder macht längeres Arbeiten schwer. Aus anderen Programmen kennen diese Menschen eine dunkle Oberfläche und sie erwarten sie auch in jedem neuen.

Ein dunkles Design hilft allerdings nur, wenn es durchgehalten wird. Eine dunkle Dateiliste, die beim Klick auf ein Kalenderfeld oder beim Öffnen eines Dokuments auf Weiß springt, kann für empfindliche Augen unangenehmer sein als eine durchgehend helle Oberfläche, weil das Auge sich bei jedem Wechsel neu einstellen muss. OpenCloud hat den Dunkelmodus deshalb in 3 Schritten eingeführt, vom Rahmen der Anwendung bis in den Office-Editor.

## Light, Dark oder System

Mit OpenCloud 3.2.0 enthält das mitgelieferte Theme neben dem hellen ein dunkles Design (opencloud#1188). Unter Konto und dem Punkt „Theme“ stehen 3 Optionen zur Wahl: „Auto (same as system)“, „Light Theme“ und „Dark Theme“. Voreingestellt ist die automatische Variante. Sie liest beim Laden der Seite aus, ob Betriebssystem oder Browser einen dunklen Modus bevorzugen, und wählt danach das passende Design. Wer nichts einstellt, bekommt also die Darstellung, die er von seinem Gerät gewohnt ist. Eine feste Wahl wird im Browser gespeichert und gilt damit für dieses Gerät, nicht für das Konto auf allen Geräten.

{{< klickstrecke "Theme wählen" >}}

{{< schritt src="/images/posts/dunkelmodus/theme-auswahl.png" alt="Zeile „Theme“ in den Einstellungen mit dem Text „Select your favorite theme“ und der Auswahl „Auto (same as system)“." >}}In den Kontoeinstellungen unter „Preferences“ steht die Zeile „Theme“, voreingestellt ist „Auto (same as system)“.{{< /schritt >}}

{{< schritt src="/images/posts/dunkelmodus/theme-optionen.png" alt="Aufgeklappte Auswahl mit „Auto (same as system)“, „Light Theme“ und „Dark Theme“." >}}Die Auswahl bietet „Auto (same as system)“, „Light Theme“ und „Dark Theme“.{{< /schritt >}}

{{< schritt src="/images/posts/dunkelmodus/konto-dunkel.png" alt="Die Seite „Preferences“ im dunklen Theme mit der Auswahl „Dark Theme“; das Logo oben links ist weiß." >}}Nach „Dark Theme“ wechselt die Oberfläche sofort, auch das Logo.{{< /schritt >}}

{{< /klickstrecke >}}

Die Farben entstehen nicht von Hand. Seit 2.0.0 baut OpenCloud seine Palette aus Farbrollen nach Material Design, die sich aus einer Grundfarbe ableiten lassen. Im selben Zug wie der Dunkelmodus wurden in der Oberfläche Farbkorrekturen entfernt, die vom generierten Schema abwichen (web#912), und die Farben des hellen Themes an das generierte Schema angepasst. Beide Varianten folgen damit denselben Regeln. Im dunklen Theme steht Text in `#e1e3e4` auf `#191c1d`, ein Kontrastverhältnis von etwa 13:1. Die Akzentfarbe `#5cd5fb` erreicht auf diesem Hintergrund etwa 10:1, schwächer gesetzter Text in `#bfc8cc` ebenfalls etwa 10:1. WCAG verlangt für normalen Text mindestens 4,5:1. Auch das Logo wechselt: Im dunklen Theme zeigt OpenCloud eine weiße Fassung.

{{< figure src="/images/posts/dunkelmodus/marketing-hell.png" width="720" alt="Space „Marketing“ in OpenCloud 3.7.0 im hellen Theme: Kacheln mit Ordner, PDF, Dokument, Präsentation und Fotos, Kopfleiste petrol mit hellviolettem Logo." caption="Der Space „Marketing“ im hellen Theme (OpenCloud 3.7.0)." >}}

{{< figure src="/images/posts/dunkelmodus/marketing-dunkel.png" width="720" alt="Derselbe Space im dunklen Theme: dunkle Flächen, helle Schrift, das Logo oben links in Weiß." caption="Derselbe Space im dunklen Theme, mit weißem Logo (OpenCloud 3.7.0)." >}}

Für Betreiber mit eigenem Branding ist eine Einschränkung wichtig. Die Auswahl im Konto zeigt die Themes, die in der `theme.json` stehen. Ein dunkles Design gibt es nur, wenn die Datei einen Eintrag mit `"isDark": true` enthält. Wer vor 3.2.0 ein eigenes Theme auf Basis der alten Datei angelegt hat, bekommt ohne Ergänzung weiterhin nur die helle Variante, auch bei dunkel eingestelltem System. Das mitgelieferte Theme kann als Vorlage dienen.

## Darkmode im Kalender

Wie konsequent ein Dunkelmodus ist, zeigt sich in den Ecken. Bald nach 3.2.0 kam die Meldung, dass der Kalender zur Auswahl eines Datums im dunklen Modus hell blieb (web#1224). Der Kalender erscheint an mehreren Stellen: beim Ablaufdatum eines Links, beim Filter nach Änderungsdatum in der Suche, beim Ablaufdatum einer Freigabe und beim Anlegen eines App-Tokens. Mit 3.6.0 folgt er dem gewählten Theme (web#1235).

Eine Grenze gibt es dabei. Das Kalenderfenster ist ein Element des Browsers, das OpenCloud nur über die CSS-Eigenschaft `color-scheme` umstellen kann. Chromium-basierte Browser und Safari setzen das um, Firefox zeigt den Kalender weiterhin hell. So steht es auch in der Dokumentation der Komponente.

## Darkmode in Collabora

Der größte Bruch lag beim Office. Wer in OpenCloud dunkel arbeitete und ein Dokument öffnete, sah Collabora bisher im hellen Modus und musste dort selbst umschalten. Der Wunsch dazu stand seit Mai 2025 als Issue im Projekt (web#705): Collabora soll sich nach der Einstellung in OpenCloud richten, der eigene Schalter für den Dunkelmodus soll verschwinden.

{{< figure src="/images/posts/dunkelmodus/collabora-hell-3.6.png" width="720" alt="OpenCloud 3.6.0 im dunklen Theme mit geöffnetem Dokument „Offer.odt“: Die Kopfleiste von OpenCloud ist dunkel, Collabora darunter mit blauer Menüleiste, heller Symbolleiste und weißem Dokument." caption="Bis 3.6: Dunkle Oberfläche, aber Collabora öffnet hell (OpenCloud 3.6.0)." >}}

Mit 3.7.0 ist das umgesetzt (web#1376). Beim Öffnen eines Dokuments übergibt OpenCloud Collabora den aktuellen Modus als Voreinstellung, `UITheme=dark` oder `UITheme=light`. Der Schalter für den Dunkelmodus in der Collabora-Oberfläche wird ausgeblendet, damit es nur noch einen Ort gibt, an dem man das Design wählt. Die Farbe der Kopfleiste reichte OpenCloud bereits vorher an Collabora weiter, sodass Editor und Rahmen zusammenpassen.

{{< video src="/images/posts/dunkelmodus/collabora-dunkel.mp4" poster="/images/posts/dunkelmodus/collabora-dunkel-poster.png" >}}Seit 3.7.0: Klick auf „Offer.odt“ in der dunklen Dateiliste, Collabora öffnet direkt dunkel. Die Markierung der Datei ist für die Aufnahme ergänzt; das Willkommensfenster von Collabora erscheint nur beim ersten Öffnen (OpenCloud 3.7.0).{{< /video >}}

{{< figure src="/images/posts/dunkelmodus/ansicht-3.6.png" width="720" alt="Registerkarte „View“ in Collabora unter OpenCloud 3.6.0 mit hervorgehobener Schaltfläche „Dark Mode“." caption="Bis 3.6: Collabora bringt unter „View“ einen eigenen Schalter „Dark Mode“ mit (OpenCloud 3.6.0)." >}}

{{< figure src="/images/posts/dunkelmodus/ansicht-3.7.png" width="720" alt="Registerkarte „View“ in Collabora unter OpenCloud 3.7.0 im dunklen Theme: Der Schalter „Dark Mode“ fehlt, an seiner Stelle steht „Invert Background“." caption="Seit 3.7.0: Der Schalter ist ausgeblendet, das Design kommt aus OpenCloud (OpenCloud 3.7.0)." >}}

Weil der Modus beim Öffnen übergeben wird, wirkt ein Wechsel des Themes in Collabora erst beim nächsten geöffneten Dokument. Die Übergabe ist für Collabora gebaut, andere Editoren erhalten den Modus nicht.

## Eine Einstellung für alle Apps

Mit 3.7.0 stellt man einmal ein, ob man hell oder dunkel arbeiten will, oder überlässt es dem Betriebssystem. Die Wahl gilt dann in der Dateiliste, in den Dialogen und im Office-Dokument. Einschalten muss dafür niemand etwas: Betreiber, die das mitgelieferte Theme verwenden, bekommen den Dunkelmodus mit dem Update. Wer ein eigenes Theme pflegt, ergänzt einen dunklen Eintrag in der `theme.json`.

2 Lücken bleiben. Der Kalender in Firefox ist weiterhin hell und die feste Auswahl eines Themes gilt nur für den Browser, in dem sie getroffen wurde.

## Quellen

- [Releasenotes OpenCloud 3.2.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.2.0), GitHub
- [Releasenotes OpenCloud 3.6.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.6.0), GitHub
- [Releasenotes OpenCloud 3.7.0](https://github.com/opencloud-eu/opencloud/releases/tag/v3.7.0), GitHub
- [feat(web): add dark mode and adjust light theme colors](https://github.com/opencloud-eu/opencloud/pull/1188), GitHub
- [feat: revert material design color hacks](https://github.com/opencloud-eu/web/pull/912), GitHub
- [Datepicker does not follow dark mode styling](https://github.com/opencloud-eu/web/issues/1224), GitHub
- [feat: add dark mode for OcDatePicker](https://github.com/opencloud-eu/web/pull/1235), GitHub
- [Collabora: Use dark/light mode automatically based on user preference](https://github.com/opencloud-eu/web/issues/705), GitHub
- [feat(external): respect light/dark theme in Collabora](https://github.com/opencloud-eu/web/pull/1376), GitHub
- [Theme-Store der Weboberfläche (web v3.2.0)](https://github.com/opencloud-eu/web/blob/v3.2.0/packages/web-pkg/src/composables/piniaStores/theme.ts), GitHub
- [Kontoeinstellungen](https://docs.opencloud.eu/docs/user/general/account-settings), OpenCloud-Dokumentation
