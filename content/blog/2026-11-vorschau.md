---
date: 2026-11-23
title: "Mehr Vorschauformate, inkl. Apples HEIC und Motion Photos"
kicker: "OpenCloud · Vorschau"
description: "OpenCloud will keine Fotoverwaltung sein, Fotos sollen sich aber ohne Umweg ansehen lassen. Seit 9.0.0 zeigt die Vorschau HEIC-, HEIF- und AVIF-Bilder an, wenn der Admin einen imagor-Container als Thumbnail-Generator einrichtet; standardmäßig ist das aus. Apple Live Photos spielen wie Motion Photos ab, mit der Standardkonfiguration ab 9.1.0. In 9.1.0 kamen außerdem ein überarbeiteter EPUB-Reader und eine SVG-Vorschau, in der eingebetteter Code nicht mehr ausgeführt wird."
themen: [OpenCloud, UX]
image: images/posts/vorschau.svg
slug: vorschau
---

Ein iPhone speichert Fotos standardmäßig als HEIC. Wer so ein Foto in einen Projektordner legt, etwa das Bild einer Whiteboard-Skizze oder eines Schadens auf der Baustelle, erwartet, dass die Kollegen es mit einem Klick sehen. Bis OpenCloud 9.0.0 blieb für solche Dateien nur der Download. Das Issue dazu stammt vom April 2025 und lautet knapp: HEIC-Bilder haben kein Vorschaubild, lassen sich nicht anzeigen, man kann sie nur herunterladen. Und manches E-Book öffnete sich gar nicht: Begann es mit einer Bildseite, drehte sich im Reader endlos die Ladeanzeige.

## Wo die Grenze zur Fotoverwaltung liegt

Das Scope-Dokument von OpenCloud ist bei Fotos eindeutig. Im Fokus stehen Office-Dokumente, PDFs und Textformate. Mediendateien, also Audio, Video und Fotos, stehen ausdrücklich nicht im Fokus: Man kann sie ablegen, aber OpenCloud will ihre Verwaltung nicht optimieren. Für Fotos verweist das Dokument auf Immich, für Videos auf Jellyfin. Daran ändern die Releases 9.0.0 bis 9.2.0 nichts. Alben, Gesichtserkennung oder eine Zeitleiste kommen nicht dazu.

Die Grenze verläuft beim Öffnen. Ein Foto, ein Video oder ein Buch, das jemand in einen Ordner legt, gehört dort zu einem Vorgang, und wer den Vorgang bearbeitet, will die Datei ansehen. Dafür soll man weder etwas herunterladen noch vorher ein Format umwandeln müssen.

## HEIC, HEIF und AVIF: mit einem zusätzlichen Container

Seit 9.0.0 öffnet die Vorschau-App HEIC-, HEIF- und AVIF-Dateien, einschließlich der Bildfolgen-Varianten von HEIC und HEIF. Dateilisten und Seitenleiste zeigen Vorschaubilder. Die Datei selbst bleibt unverändert, der Browser bekommt ein vom Server berechnetes Vorschaubild. Auch die Endung `.hif`, die Kameras von Canon und Sony für HEIF verwenden, wird erkannt.

Standardmäßig ist das aus. Das OpenCloud-Image enthält bewusst keinen HEIC-Decoder; im Issue wurde als Grund die Lizenzlage des Formats genannt. Der eingebaute Generator liest JPEG, PNG, GIF, BMP, TIFF und WebP. Möglich wurde die Erweiterung durch eine neue Thumbnail-Architektur in 9.0.0: Der webdav-Dienst schickt das Bild an einen Generator und bekommt das verkleinerte Bild zurück. Dieser Generator kann der eingebaute Dienst sein oder ein [imagor](https://github.com/cshum/imagor), der dieselbe Schnittstelle spricht.

In einer Installation mit opencloud-compose genügt es, `thumbnails/imagor.yml` an die Variable `COMPOSE_FILE` in der `.env` anzuhängen und `docker compose up -d` auszuführen. Das Modul startet imagor in einem internen Netz ohne Internetzugang und setzt zwei Werte: `WEBDAV_THUMBNAILS_GENERATOR_URL` zeigt auf imagor, `OC_THUMBNAILS_ADDITIONAL_SOURCE_TYPES` nennt die zusätzlichen Formate. Wer OpenCloud anders betreibt, setzt diese beiden Variablen selbst. Vorschaubilder entstehen beim ersten Aufruf, also auch für HEIC-Dateien, die schon vorher hochgeladen wurden.

{{< figure src="/images/posts/vorschau/heic-ohne-imagor.png" width="680" alt="Kachelansicht des Ordners „Site North“ mit vier Dateien IMG_4711.HEIC bis IMG_4714.HEIC. Statt Vorschaubildern zeigt jede Kachel nur ein allgemeines Bildsymbol." caption="Ohne imagor (Standard): HEIC-Dateien erscheinen nur mit Symbol (9.1.0)." >}}

{{< figure src="/images/posts/vorschau/heic-mit-imagor.png" width="680" alt="Derselbe Ordner mit imagor als Generator: Die vier HEIC-Kacheln zeigen Vorschaubilder von Whiteboard-Skizzen, etwa einen Grundriss und eine Zeitleiste." caption="Mit thumbnails/imagor.yml: dieselben Dateien mit Vorschaubildern (9.1.0, Testbilder)." >}}

Die Grenzen: Bilder über 7680 × 7680 Pixel verarbeitet der Generator nicht, Animationen mit mehr als 100 Bildern ebenfalls nicht. Beim eingebauten Generator sind das die Standardwerte von `THUMBNAILS_MAX_INPUT_WIDTH` und `THUMBNAILS_MAX_INPUT_HEIGHT`, im compose-Modul sind sie für imagor fest eingetragen. Hat der Server keinen Generator, der ein Format lesen kann, bietet OpenCloud die Datei wie bisher zum Download an, statt einen leeren Viewer zu öffnen. In Tresoren mit Ende-zu-Ende-Verschlüsselung hat der Server nur verschlüsselte Daten, dort dekodiert der Browser das Bild. HEIC zeigt in diesem Fall nur Safari an, andere Browser melden, dass sie die Datei nicht darstellen können.

{{< figure src="/images/posts/vorschau/heic-download-dialog.png" width="520" alt="Dialog „No preview available for »IMG_4711.HEIC«“ mit dem Text „There is no preview available for this file. Do you want to download it instead?“ und der Schaltfläche „Download“." caption="Ohne passenden Generator bietet OpenCloud die HEIC-Datei zum Download an (9.1.0)." >}}

## Live Photos, Bücher und kleinere Verbesserungen im Viewer

Motion Photos von Android-Geräten spielt OpenCloud seit 8.0.0 ab. Mit 9.0.0 kamen Apple Live Photos dazu. Ein Live Photo besteht aus zwei Dateien, einem Standbild und einem `.mov`-Video, die über eine gemeinsame Kennung in den Metadaten zusammengehören. Ausgelesen wird diese Kennung bei der Indexierung durch Apache Tika ab Version 4. Das Standbild bekommt in der Dateiliste ein Abspielsymbol und spielt in der Kachelansicht, der Seitenleiste und der Vorschau ab. Das Video bleibt eine eigene Datei: Wer das Foto verschiebt, verschiebt das Video nicht mit. Die Standard-Sicherheitsrichtlinie des Proxys hat die Wiedergabe in 9.0.0 noch blockiert, erst seit 9.1.0 funktioniert sie ohne Anpassung.

Der EPUB-Reader hatte Vollbild, Suche und eine eigene Mobilansicht schon vor 9.0.0. In 9.1.0 wurde er überarbeitet. Auf dem Smartphone blättert man jetzt per Wischgeste, die Kapitelliste lässt sich ein- und ausblenden und zeigt verschachtelte Kapitel eingerückt. Bücher, die er nicht darstellen kann, zeigen eine Fehlermeldung statt der endlosen Ladeanzeige; beginnt ein Buch mit einer Bildseite, setzt der Reader bei der ersten darstellbaren Seite ein. Behoben wurden unter anderem falsch markierte Kapitel, eine Leseposition, die eine Seite zu früh wieder einsetzte, und Seitenumbrüche, die sich beim Öffnen der Seitenleiste verschoben.

{{< video src="/images/posts/vorschau/epub-mobil.mp4" poster="/images/posts/vorschau/epub-mobil-poster.png" >}}EPUB-Reader in Smartphone-Breite: Wischen blättert vor und zurück, die Kapitelliste zeigt Unterkapitel wie „1.1 The north building“ und springt zu „2.1 Floor plans“ (9.1.0, Testbuch).{{< /video >}}

{{< figure src="/images/posts/vorschau/epub-fehler-9.1.png" width="680" alt="Geöffnete Datei „Broken_Manual.epub“; statt einer Ladeanzeige steht in der Mitte „The book could not be opened.“" caption="Ein defektes Buch zeigt eine Meldung statt einer endlosen Ladeanzeige (9.1.0)." >}}

SVG-Dateien zeigt die Vorschau seit 9.1.0 als Bild an, nicht mehr eingebettet in die Seite. Vorher konnte eine präparierte SVG-Datei Code in der Weboberfläche ausführen oder deren Aussehen verändern. Als Bild führt der Browser darin keine Skripte aus und lädt nichts von außen.

{{< figure src="/images/posts/vorschau/svg-vorschau-9.1.png" width="680" alt="Vorschau der Datei „Floor_Plan.svg“: ein einfacher Grundriss mit den Räumen „Reception“, „Meeting“, „Stairs“ und „Open office“, unten die Werkzeugleiste des Viewers mit „1 of 1“." caption="Eine SVG-Datei in der Vorschau, angezeigt als Bild (9.1.0)." >}}

Dazu kamen in 9.0.0 einige kleinere Änderungen. Bilder lassen sich mit Strg oder Cmd und dem Mausrad zoomen, auf dem Trackpad auch per Zweifingergeste. Der Viewer lädt das nächste und das vorherige Bild vorab, was beim Durchblättern eines Ordners mit den Pfeiltasten auffällt; den Beitrag hat Erik Tews aus der Community geschrieben. MKV-Videos öffnen in der Vorschau, soweit der Browser sie abspielen kann. Seit 9.1.0 zeigen Video- und Audiodateien, die sich nicht abspielen lassen, eine Fehlermeldung statt eines Players, der bei 0:00 stehen bleibt.

{{< video src="/images/posts/vorschau/zoom-blaettern.mp4" poster="/images/posts/vorschau/zoom-blaettern-poster.png" >}}Mit Strg und Mausrad in eine Skizze zoomen, dann mit der Pfeiltaste weiterblättern: Die nächsten Bilder sind schon vorab geladen (9.1.0, HEIC-Testbilder mit imagor).{{< /video >}}

{{< figure src="/images/posts/vorschau/video-fehler-9.1.png" width="600" alt="Vorschau mit einem roten Symbol für eine beschädigte Datei und der Meldung „Failed to load“ mit dem Dateinamen „Site_Tour.mkv“." caption="Ein Video, das der Browser nicht abspielen kann, zeigt eine Meldung statt eines Players bei 0:00 (9.1.0, Chromium, MKV mit H.265)." >}}

## Quellen

- [Product Scope: What OpenCloud Is and What It Isn't](https://github.com/opencloud-eu/.github/blob/12b89488c42cecfd4754c2a4c8c2ea144b4034c4/SCOPE.md), GitHub, 2026-12-04
- [OpenCloud 9.0.0 Release Notes](https://github.com/opencloud-eu/opencloud/releases/tag/v9.0.0), GitHub, 2026-12-04
- [OpenCloud 9.1.0 Release Notes](https://github.com/opencloud-eu/opencloud/releases/tag/v9.1.0), GitHub, 2026-12-04
- [[FR] Thumbnailer for HEIC](https://github.com/opencloud-eu/opencloud/issues/630), GitHub, 2026-12-04
- [Push based thumbnailer architecture](https://github.com/opencloud-eu/opencloud/pull/3397), GitHub, 2026-12-04
- [feat(preview): open heic, heif and avif images](https://github.com/opencloud-eu/web/pull/4009), GitHub, 2026-12-04
- [Use imagor as Thumbnail Generator](https://docs.opencloud.eu/docs/admin/configuration/integrations/thumbnailer), docs.opencloud.eu, 2026-12-04
- [Photos and Videos](https://docs.opencloud.eu/docs/user/files-and-folders/view-and-edit/photos-and-videos), docs.opencloud.eu, 2026-12-04
- [feat: support Apple Live Photos](https://github.com/opencloud-eu/web/pull/3548), GitHub, 2026-12-04
- [fix(proxy): allow blob: in media-src for motion and live photo playback](https://github.com/opencloud-eu/opencloud/pull/3896), GitHub, 2026-12-04
- [Rework the EPUB reader](https://github.com/opencloud-eu/web/pull/3924), GitHub, 2026-12-04
- [fix: render svg previews as images instead of inlining them](https://github.com/opencloud-eu/web/pull/4298), GitHub, 2026-12-04
- [Zoom images in the preview app with ctrl/cmd + mouse wheel](https://github.com/opencloud-eu/web/pull/3996), GitHub, 2026-12-04
- [feat(preview): preload next and previous image](https://github.com/opencloud-eu/web/pull/3529), GitHub, 2026-12-04
- [feat(preview): add support for mkv video files](https://github.com/opencloud-eu/web/pull/3564), GitHub, 2026-12-04
