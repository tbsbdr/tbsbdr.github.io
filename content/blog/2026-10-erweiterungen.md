---
draft: true # temporär ausgeblendet
date: 2026-10-06
title: "Schlanker Kern, viele Apps: Erweiterungen in OpenCloud"
kicker: "OpenCloud Feature Drop · Erweiterungen"
description: "Seit OpenCloud 6.0.0 gibt es 2 kleine Erweiterungen: einen Rechner in der Suchleiste und ein Pastebin zum Teilen von Textschnipseln per Link. Beide sind nicht im Kern, sondern werden über den App Store heruntergeladen und vom Admin installiert. Bis 8.1.0 hat sich das Fundament dafür geändert: Erweiterungen laden jetzt als ES-Module, alte AMD-Builds laufen seit 6.2.0 nicht mehr und Admins sehen in den Einstellungen, welche Apps in welcher Version aktiv sind."
teaser: "Rechner in der Suchleiste, Pastebin per Link und ein App Store: Warum OpenCloud Funktionen als Erweiterungen ausliefert statt im Kern."
themen: [OpenCloud, Tech]
image: images/posts/erweiterungen.svg
slug: erweiterungen
aliases: [/2026/10/erweiterungen/, /2026/04/erweiterungen/]
---

Jede Organisation hat ihre Wünsche an eine Dateiablage. Die eine Abteilung möchte BPMN-Diagramme bearbeiten, die nächste GPX-Tracks auf einer Karte sehen, die IT will Logauszüge schnell an einen Dienstleister schicken. Jeder dieser Wünsche ist für sich vernünftig. Landet alles davon im Kern, muss jede Installation jede Funktion mittragen, jedes Update jede Funktion mittesten und die Oberfläche wächst mit Menüpunkten, die die meisten nie brauchen.

OpenCloud hat dafür eine Regel in seinem Produktumfang festgeschrieben: Wo es sinnvoll ist, andere Werkzeuge einzubinden, geschieht das über Erweiterungen, damit die Kernanwendung stabil und beherrschbar bleibt. Die offiziell gepflegten Erweiterungen liegen im Repository `opencloud-eu/web-extensions`, das sie selbst als Sammlung von Apps beschreibt, die „aus verschiedenen Gründen“ nicht im Haupt-Repository stehen. Jede hat ein eigenes Changelog und eine eigene Versionsnummer, alle stehen unter AGPL-3.0. 2 kleine Beispiele kamen mit OpenCloud 6.0.0 vom 31. März 2026 dazu.

## Calculator in der Suchleiste

Die Erweiterung „Calculator“ ist ein zusätzlicher Suchanbieter. Wer in der Suchleiste ein Gleichheitszeichen und dahinter einen Ausdruck eingibt, etwa `=1+2` oder `=(1200*0.19)`, sieht das Ergebnis sofort in der Vorschau unter dem Suchfeld. Ein Knopf daneben kopiert es in die Zwischenablage. Die Zahl wird im Format der eingestellten Sprache angezeigt, auf Deutsch also mit Komma.

{{< video src="/images/posts/erweiterungen/rechner.mp4" poster="/images/posts/erweiterungen/rechner-poster.png" >}}„=(1200*0.19)“ in die Suchleiste tippen, das Ergebnis 228 erscheint sofort. Ein Klick auf das Kopiersymbol legt es in die Zwischenablage (OpenCloud 6.0.0, Calculator 1.0.0, englische Oberfläche).{{< /video >}}

Ausgewertet wird mit der Bibliothek mathjs, und zwar in ihrer Variante nur für Zahlen. Grundrechenarten, Klammern, Potenzen und die gängigen mathematischen Funktionen gehen damit, Einheiten oder Matrizen sind nicht vorgesehen. Teilt man durch null, erscheint eine Fehlermeldung statt „Infinity“. Ein Ausdruck, den mathjs nicht versteht, liefert kein Ergebnis, die normale Dateisuche läuft daneben weiter. Gerechnet wird vollständig im Browser, es geht dafür nichts an den Server.

{{< figure src="/images/posts/erweiterungen/durch-null.png" width="260" alt="Suchleiste mit „=1/0“, darunter im Bereich „Calculator“ die Meldung „Cannot divide by zero“." caption="Bei einer Division durch null meldet der Rechner einen Fehler." >}}

Das ist wenig Code für eine kleine Bequemlichkeit, die man aus KRunner unter KDE oder aus der macOS-Suche kennt. Für den Kern wäre das zu wenig, als Erweiterung passt es: Wer sie nicht will, installiert sie nicht und der Kern bleibt davon unberührt.

## Pastebin

Das Pastebin löst ein Alltagsproblem: Ein Konfigurationsausschnitt, ein Logauszug oder ein Stück Code soll an jemanden gehen und Chat oder E-Mail zerlegen die Formatierung. Öffentliche Pastebin-Dienste sind dafür bequem, aber man gibt den Inhalt an einen fremden Anbieter.

Die Erweiterung legt im App-Menü den Eintrag „Pastebin“ an. Dort gibt man einen optionalen Titel und einen oder mehrere Textblöcke mit Dateinamen ein. Beim Speichern legt die App im eigenen persönlichen Bereich unter `.space/pastebin/` einen Ordner mit Zeitstempel, Titel und der Endung `.pastebin` an, schreibt die Texte als Dateien hinein und erzeugt einen öffentlichen Link. Der Link landet direkt in der Zwischenablage. Wer ihn öffnet, sieht die Dateien mit Syntaxhervorhebung, kann einzelne Dateien kopieren, herunterladen und per Anker direkt auf eine Datei verlinken. Eine Liste „Your Pastebins“ zeigt die eigenen Einträge, die man dort bearbeiten oder löschen kann.

{{< klickstrecke "Einen Logauszug teilen" >}}

{{< schritt src="/images/posts/erweiterungen/pastebin-1-umschalter.png" alt="Geöffneter App-Umschalter mit Files, Text Editor, Pastebin und Calendar, Pastebin rot eingerahmt." >}}Im App-Umschalter „Pastebin“ öffnen.{{< /schritt >}}

{{< schritt src="/images/posts/erweiterungen/pastebin-2-formular.png" alt="Formular „Your Pastebins / New“ mit Titel „nginx error“ und 2 Textblöcken nginx.conf und error.log, unten „Add file“ und der rot eingerahmte Knopf „Create Pastebin“." >}}Titel und Textblöcke mit Dateinamen eintragen, weitere Blöcke kommen über „Add file“ dazu.{{< /schritt >}}

{{< schritt src="/images/posts/erweiterungen/pastebin-3-erstellt.png" alt="Ansicht „nginx error“ mit error.log und nginx.conf in Syntaxhervorhebung, rechts unten die Meldung „Pastebin created and link copied to clipboard!“ mit dem Link." >}}Nach „Create Pastebin“ liegt der öffentliche Link schon in der Zwischenablage (OpenCloud 6.0.0, Pastebin 1.0.0).{{< /schritt >}}

{{< /klickstrecke >}}

Die App hält sich an die Regeln des Servers. Sie nimmt den dort eingestellten Standard-Linktyp. Verlangt der Server Passwörter für Links, fragt die App eins ab und prüft es gegen die Passwortrichtlinie; das Passwort wird dann zusammen mit dem Link kopiert. Ein Ablaufdatum setzt die App nicht selbst. Die Inhalte sind normale Dateien im persönlichen Bereich, sie zählen also zum eigenen Kontingent. Der Ordner `.space` beginnt mit einem Punkt und ist deshalb in der Dateiliste normalerweise ausgeblendet. Ein eigener Dienst oder eine Datenbank ist nicht nötig.

## App Store und Installation

Installiert werden Erweiterungen nicht mit einem Klick. Der App Store gehört zu den Apps, die OpenCloud standardmäßig ausliefert, und ist über den App-Umschalter erreichbar. Er liest einen Katalog aus dem Repository `opencloud-eu/awesome-apps`, in dem Calculator und Pastebin seit dem 24. März 2026 stehen. Der Store bietet die Apps aber nur zum Herunterladen an. Der Admin entpackt das Archiv in das Apps-Verzeichnis, standardmäßig `web/assets/apps` unterhalb von `OC_BASE_DATA_PATH`, abweichend einstellbar über `WEB_ASSET_APPS_PATH`, und startet OpenCloud neu. Im Setup mit opencloud-compose ist das der Ordner `config/opencloud/apps`. Einstellungen für einzelne Apps gehören in die Datei `apps.yaml`. Für Rechner und Pastebin gibt es nichts einzustellen.

{{< klickstrecke "Eine App im App Store finden" >}}

{{< schritt src="/images/posts/erweiterungen/appstore-1-umschalter.png" alt="App-Umschalter eines Admin-Kontos mit dem rot eingerahmten Eintrag „App Store“." >}}Admins finden den „App Store“ im App-Umschalter.{{< /schritt >}}

{{< schritt src="/images/posts/erweiterungen/appstore-2-katalog.png" alt="Katalog „App Store“ mit Kacheln für Arcade, Calculator, Development boilerplate, Draw.io, External Sites und JSON Viewer, jeweils mit Knopf „Download“." >}}Der Katalog kommt aus awesome-apps, hier im Stand vom 24. März 2026.{{< /schritt >}}

{{< schritt src="/images/posts/erweiterungen/appstore-3-download.png" alt="Abschnitt „Releases“ der Detailseite: App Version v1.0.0 „most recent“, OpenCloud Version v1.0.0, Knopf „Download“." >}}Auf der Detailseite gibt es pro Release nur „Download“, keinen Knopf zum Installieren (OpenCloud 6.0.0).{{< /schritt >}}

{{< /klickstrecke >}}

Unter der Oberfläche hat sich zwischen 6.0.0 und 8.1.0 einiges verschoben. Mit 6.0.0 kam die Unterstützung für Module Federation, Erweiterungen werden seitdem als ES-Module gebaut. Das alte AMD-Format galt ab da als veraltet und wurde mit 6.2.0 entfernt. Erweiterungen im alten Format laden ab 6.2.0 nicht mehr und müssen vor dem Update durch aktuelle Versionen ersetzt werden. Calculator, Pastebin und Draw.io bekamen am 7. April 2026 ihre ESM-Fassung 2.0.0, die nur mit OpenCloud ab 6 läuft. Beim Importer kam sie erst im August. Für Entwickler kommt hinzu, dass einige Datei- und Space-Aktionen nicht mehr direkt aus `web-pkg` importiert werden, sondern über ihre ID aus der Extension-Registry geholt werden.

Mit 7.4.0 haben Admins eine Übersicht in den Admin-Einstellungen bekommen. Sie listet alle installierten Apps mit Name, Version und einem Status, der zeigt, ob die App geladen wurde oder beim Start fehlgeschlagen ist. Die Version stammt aus der `manifest.json`, in die das `extension-sdk` sie beim Bauen aus der `package.json` schreibt. Bei Problemen sieht man damit zuerst dort nach, statt in der Browser-Konsole zu suchen. In 7.5.0 heißt der Bereich nicht mehr „Extensions“, sondern „Apps“.

{{< figure src="/images/posts/erweiterungen/admin-apps.png" width="600" alt="Admin-Einstellungen, Bereich „Apps“: Calculator mit Version 2.1.0 und Status „Active“, pastebin ohne Version mit Status „Failed“." caption="Admin-Einstellungen > Apps in 7.5.0: Calculator 2.1.0 läuft, das alte Pastebin 1.0.0 im AMD-Format lädt nicht mehr." >}}

## BPMN, Importer und mehr

Rechner und Pastebin sind nicht die einzigen neuen Erweiterungen dieses Jahres. Im Juli 2026 erschien ein BPMN-Editor auf Basis von bpmn-js, mit Eigenschaftsfenster, Minikarte und SVG-Export. Der Importer, der Dateien aus Google Drive, OneDrive und über öffentliche Links aus OpenCloud und Nextcloud übernimmt, steht seit August 2026 in Version 2.0.0 im App Store; er braucht einen eigenen Uppy-Companion-Server. Mit 8.1.0 kam Excalidraw als gemeinsames Whiteboard dazu, ebenfalls als Erweiterung. Es nutzt den Yjs-Dienst, den OpenCloud seit 8.0.0 für das gemeinsame Bearbeiten im Editor mitbringt; dazu gibt es einen eigenen Beitrag.

Im Katalog stehen inzwischen auch Apps, die nicht aus dem OpenCloud-Repository stammen, etwa ein RSS-Reader, eine Notiz-App und eine Fotozeitleiste, die im September 2026 aufgenommen wurden. Für diese gelten die Angaben der jeweiligen Autoren. Ob eine Organisation den Rechner, das Pastebin oder ein Whiteboard anbietet, entscheidet so der Admin für die eigene Installation und wer eine davon nicht braucht, hat sie auch nicht auf dem Server.

## Quellen

- [Product Scope: What OpenCloud Is and What It Isn't](https://github.com/opencloud-eu/.github/blob/12b89488c42cecfd4754c2a4c8c2ea144b4034c4/SCOPE.md), GitHub
- [Release OpenCloud 6.0.0](https://github.com/opencloud-eu/opencloud/releases/tag/v6.0.0), GitHub
- [Release OpenCloud 6.2.0](https://github.com/opencloud-eu/opencloud/releases/tag/v6.2.0), GitHub
- [Release OpenCloud 8.1.0](https://github.com/opencloud-eu/opencloud/releases/tag/v8.1.0), GitHub
- [opencloud-eu/web-extensions](https://github.com/opencloud-eu/web-extensions), GitHub
- [feat(calculator): add calculator search provider](https://github.com/opencloud-eu/web-extensions/pull/384), GitHub
- [feat(pastebin): add pastebin web app](https://github.com/opencloud-eu/web-extensions/pull/268), GitHub
- [feat: add module federation support for external apps](https://github.com/opencloud-eu/web/pull/2213), GitHub
- [feat!: remove amd app loading](https://github.com/opencloud-eu/web/pull/2405), GitHub
- [feat(admin-settings): extension overview](https://github.com/opencloud-eu/web/pull/2889), GitHub
- [Rename extensions to apps in admin and account settings](https://github.com/opencloud-eu/web/pull/3190), GitHub
- [awesome-apps: webApps/apps.json](https://github.com/opencloud-eu/awesome-apps/blob/main/webApps/apps.json), GitHub
- [Web Applications](https://docs.opencloud.eu/docs/admin/configuration/web-interface/web-applications), OpenCloud Docs
