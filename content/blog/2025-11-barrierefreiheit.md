---
date: 2025-11-25
title: "Barrierefreiheitstests automatisiert"
kicker: "OpenCloud · Barrierefreiheit"
description: "Barrieren stecken meist in Kleinigkeiten wie einem Knopf ohne Namen oder einem Dialog, der nur mit der Maus geht. Zwischen OpenCloud 2.3.0 und 3.6.0 sind Pflichtfelder einheitlich markiert, Bildausschnitte und das neue „Open“-Menü per Tastatur bedienbar, und Betreiber können einen Link zu ihrer Erklärung zur Barrierefreiheit ins Benutzermenü setzen. Seit 3.6.0 lässt die Testumgebung der Weboberfläche keine Änderung mehr durch, bei der das Prüfwerkzeug axe einen Verstoß gegen WCAG 2.1 A/AA findet."
themen: [OpenCloud, a11y]
image: images/posts/barrierefreiheit.svg
slug: barrierefreiheit
---

Wer mit Screenreader, Tastatur oder Vergrößerung arbeitet, merkt schnell, ob eine Software an ihn gedacht hat. Meist scheitert es an Kleinigkeiten. Ein Knopf, der nur aus einem Symbol besteht, wird als „Schaltfläche“ ohne Namen vorgelesen. Ein Formular verrät erst nach dem Absenden, welches Feld man hätte ausfüllen müssen. Ein Dialog zum Zuschneiden eines Bildes lässt sich nur mit der Maus bedienen. Für öffentliche Stellen kommt eine Pflicht hinzu: Nach der EU-Richtlinie 2016/2102 müssen ihre Websites und Anwendungen barrierefrei sein, und sie müssen eine Erklärung zur Barrierefreiheit veröffentlichen, die sagt, wie weit das gelingt und wo man Mängel melden kann.

OpenCloud hat sich vorgenommen, dass Barrierefreiheit zum Kern gehört und kein Nachtrag wird. In den Rolling Releases von 2.3.0 bis 3.6.0 zeigt sich das an drei Stellen: an Formularen und Bedienelementen, an einem Platz für die Erklärung und an Tests, die verhindern, dass neue Barrieren unbemerkt hineinkommen.

## Pflichtfelder und Tastatur

Bisher hing an manchen Feldbeschriftungen ein Sternchen, das fest in den Text geschrieben war, an anderen fehlte es. Ein Screenreader las es als Teil der Beschriftung mit. Seit 2.3.0 kennt das Texteingabefeld des Design-Systems eine eigene Option für die Pflichtfeld-Markierung (web#675), seit 3.1.0 nutzen sie alle Formulare, in denen ein Wert gesetzt werden muss (web#798), auch Auswahllisten. Das betrifft etwa das Anlegen von Benutzern und Gruppen in der Verwaltung, neue Spaces, Dateien und Ordner, das Umbenennen, das Passwort für einen Link und das Erstellen von App-Tokens. Das rote Sternchen steht jetzt überall an derselben Stelle neben der Beschriftung und ist für Screenreader ausgeblendet. Ein `aria-required` setzt die Komponente in diesem Stand nicht; als Pflichtfeld angekündigt wird das Feld vom Screenreader also nicht.

{{< figure src="/images/posts/barrierefreiheit/pflichtfelder-3.0.png" width="500" alt="Dialog „Create user“ in OpenCloud 3.0.0: Beschriftungen „User name*“, „First and last name*“, „Email*“ und „Password*“, das Sternchen schwarz direkt am Text." caption="Bis 3.0: Das Sternchen ist Teil der Beschriftung (OpenCloud 3.0.0)." >}}

{{< figure src="/images/posts/barrierefreiheit/pflichtfelder-3.1.png" width="500" alt="Derselbe Dialog in OpenCloud 3.1.0: hinter jeder Beschriftung ein rotes Sternchen mit etwas Abstand." caption="Seit 3.1.0: ein rotes Sternchen neben der Beschriftung, für Screenreader ausgeblendet (OpenCloud 3.1.0)." >}}

Seit 3.0.0 lassen sich Space-Bilder und Profilbilder zuschneiden. Kurz nach der Einführung meldete ein Issue, dass das nur mit der Maus ging, und verwies auf das Tastatur-Kriterium der WCAG 2.1 (web#804). Seit 3.0.0 funktioniert der Zuschnitt auch per Tastatur (web#805): Die Pfeiltasten verschieben das Bild um jeweils 10 Pixel, `+` und `-` zoomen in Schritten von 10 Prozent. Der Dialog nennt diese Tasten selbst, man muss sie nicht kennen.

{{< video src="/images/posts/profilbilder/zuschnitt-tastatur.mp4" poster="/images/posts/profilbilder/zuschnitt-tastatur-poster.png" >}}Zuschnitt eines Profilbilds nur mit der Tastatur: `+` und `-` zoomen, die Pfeiltasten verschieben das Bild. Die eingeblendeten Tasten sind für die Aufnahme ergänzt (OpenCloud 3.1.0).{{< /video >}}

Mit 3.1.0 hat das Kontextmenü für Dateien statt mehrerer Einträge „Open with...“ einen einzigen Eintrag „Open“, an dem ein Untermenü mit den passenden Apps hängt (web#820). In der Anforderung dazu stand ausdrücklich, dass das Untermenü per Tastatur und mit Screenreader bedienbar sein muss. Auf dem Desktop öffnet es sich deshalb nicht nur beim Überfahren mit der Maus, sondern auch, wenn der Eintrag den Tastaturfokus bekommt.

{{< video src="/images/posts/barrierefreiheit/kontextmenue-tastatur.mp4" poster="/images/posts/barrierefreiheit/kontextmenue-tastatur-poster.png" >}}Kontextmenü nur mit der Tastatur: Mit Tab auf das Drei-Punkte-Menü von „Readme.txt“, Enter öffnet es, und sobald „Open with...“ den Fokus bekommt, klappt das Untermenü mit „Text Editor“ und „CollaboraOnline“ auf. Die eingeblendeten Tasten sind für die Aufnahme ergänzt (OpenCloud 3.7.0).{{< /video >}}

## Ein Platz für die Erklärung zur Barrierefreiheit

Die Erklärung zur Barrierefreiheit muss dort auffindbar sein, wo die Anwendung genutzt wird. Seit 3.1.0 gibt es dafür im Theme von OpenCloud einen eigenen Eintrag `common.urls.accessibility` (opencloud#1108). Ist er gesetzt, erscheint unten im Benutzermenü neben „Imprint“ und „Privacy“ ein Link „Accessibility“ (web#861). Im mitgelieferten Theme ist der Eintrag leer, der Link erscheint also erst, wenn der Betreiber ihn einträgt.

{{< figure src="/images/posts/barrierefreiheit/benutzermenue-accessibility.png" width="474" alt="Geöffnetes Benutzermenü von Alan Turing mit „Preferences“ und „Log out“, unten die Links „Imprint“, „Privacy“ und hervorgehoben „Accessibility“." caption="Mit eingetragener Adresse steht „Accessibility“ unten im Benutzermenü neben „Imprint“ und „Privacy“ (OpenCloud 3.1.0, englische Oberfläche)." >}}

Eingetragen wird er in der Datei `theme.json`. Eigene Themes legt man im Verzeichnis ab, das `WEB_ASSET_THEMES_PATH` festlegt, standardmäßig `$OC_BASE_DATA_PATH/web/assets/themes`. Liegt dort `opencloud/theme.json`, ersetzt sie die mitgelieferte Datei. Am sichersten kopiert man deshalb die mitgelieferte `theme.json` und ergänzt nur die Adresse:

```json
"urls": {
  "imprint": "https://example.org/impressum",
  "privacy": "https://example.org/datenschutz",
  "accessibility": "https://example.org/barrierefreiheit"
}
```

Den Text der Erklärung liefert OpenCloud nicht mit. Er hängt vom eigenen Betrieb ab, von der eingesetzten Version, den aktivierten Apps und dem Kontakt für Rückmeldungen, und muss deshalb von der Stelle stammen, die OpenCloud betreibt.

## Tests, die neue Barrieren aufhalten

Einzelne Verbesserungen helfen wenig, wenn die nächste Änderung an anderer Stelle eine neue Barriere einbaut. Seit 3.1.0 prüfen deshalb automatische Tests die Weboberfläche mit axe, einem verbreiteten Prüfwerkzeug für Barrierefreiheit (web#819), seit 3.2.0 laufen sie bei jeder Änderung in der CI mit (web#886). Geprüft wird gegen die Regeln für WCAG 2.0 und 2.1 auf den Stufen A und AA sowie gegen die Best Practices von axe. Dazu gehören fehlende Namen von Knöpfen und Links, ungültige Attribute und zu geringe Farbkontraste.

Mit 3.5.0 wurden die Tests auf große Teile der Oberfläche ausgedehnt (web#1164): auf eigene Dateien und Spaces, geteilte Inhalte, Papierkorb, Suche, die rechte Seitenleiste mit Freigaben, Versionen und Aktivitäten, öffentliche Links, das Kontomenü und die Verwaltung von Benutzern, Gruppen und Spaces, dazu die Anmeldeseite. Der erste vollständige Durchlauf fand 13 kritische, 19 schwerwiegende und 6 geringe Verstöße. Am häufigsten waren Knöpfe ohne erkennbaren Namen, etwa das Stiftsymbol zum Umbenennen in der Dateiliste, Links ohne Text, leere Tabellenköpfe und fokussierbare Elemente, die für Screenreader ausgeblendet waren.

In OpenCloud 3.6.0 sind diese Funde behoben. Knöpfe und Tabellenköpfe in der Dateiliste und in der Verwaltung haben jetzt Namen, die Avatar-Gruppen bei Freigaben lesen die Namen der Personen vor, und ein Ladekreisel ohne Beschriftung ist für Screenreader ausgeblendet (web#1296). Auf der Anmeldeseite tragen Benutzername und Passwort jetzt gültige `autocomplete`-Werte (opencloud#1588). Das hilft auch Passwortmanagern und Browsern beim Ausfüllen. Danach wurde die Testumgebung umgestellt: Bisher meldeten die Tests Verstöße nur, jetzt schlägt die Prüfung bei jedem Verstoß fehl (web#1319). Wer eine neue, von axe erkennbare Barriere in eine der geprüften Ansichten einbaut, kommt damit nicht mehr durch.

Automatische Prüfungen finden allerdings nur einen Teil der Probleme. Ob eine Reihenfolge beim Vorlesen sinnvoll ist, ob ein Ablauf mit Tastatur zügig gelingt oder ob eine Meldung verständlich ist, lässt sich so nicht feststellen. Die Tests ersetzen keine Prüfung mit Screenreader und Tastatur durch Menschen. Sie decken außerdem nur die Weboberfläche ab. Eingebundene Editoren wie Collabora bringen ihre eigene Barrierefreiheit mit.

## Quellen

- [Richtlinie (EU) 2016/2102 über den barrierefreien Zugang zu den Websites und mobilen Anwendungen öffentlicher Stellen](https://eur-lex.europa.eu/eli/dir/2016/2102/oj), EUR-Lex, 2026-12-04
- [Web Content Accessibility Guidelines (WCAG) 2.1](https://www.w3.org/TR/WCAG21/), W3C, 2026-12-04
- [OpenCloud 3.0.0 Release Notes](https://github.com/opencloud-eu/opencloud/releases/tag/v3.0.0), GitHub, 2026-12-04
- [OpenCloud 3.1.0 Release Notes](https://github.com/opencloud-eu/opencloud/releases/tag/v3.1.0), GitHub, 2026-12-04
- [OpenCloud 3.6.0 Release Notes](https://github.com/opencloud-eu/opencloud/releases/tag/v3.6.0), GitHub, 2026-12-04
- [feat(design-system): add required mark to text input component](https://github.com/opencloud-eu/web/pull/675), GitHub, 2026-12-04
- [feat: add required mark to input fields that require a value to be set](https://github.com/opencloud-eu/web/pull/798), GitHub, 2026-12-04
- [cant crop image via keyboard](https://github.com/opencloud-eu/web/issues/804), GitHub, 2026-12-04
- [feat: add keyboard support for space image and user avatar cropping](https://github.com/opencloud-eu/web/pull/805), GitHub, 2026-12-04
- [Extend "open" option as context menu for files](https://github.com/opencloud-eu/web/issues/773), GitHub, 2026-12-04
- [feat: add open with context menu item](https://github.com/opencloud-eu/web/pull/820), GitHub, 2026-12-04
- [Add A11Y statement URL to user menu](https://github.com/opencloud-eu/web/issues/858), GitHub, 2026-12-04
- [feat: add accessibility url to theme.json files](https://github.com/opencloud-eu/opencloud/pull/1108), GitHub, 2026-12-04
- [feat: add accessibility config link to user menu footer section](https://github.com/opencloud-eu/web/pull/861), GitHub, 2026-12-04
- [Web service README: Loading Themes](https://github.com/opencloud-eu/opencloud/blob/v3.6.0/services/web/README.md#loading-themes), GitHub, 2026-12-04
- [A11y tests](https://github.com/opencloud-eu/web/pull/819), GitHub, 2026-12-04
- [enable a11y tests in CI](https://github.com/opencloud-eu/web/pull/886), GitHub, 2026-12-04
- [Expand accessibility testing coverage](https://github.com/opencloud-eu/web/pull/1164), GitHub, 2026-12-04
- [A11y list of issues](https://github.com/opencloud-eu/web/issues/889), GitHub, 2026-12-04
- [fix: resolve axe violations (button-name, empty-table-header, spinner)](https://github.com/opencloud-eu/web/pull/1296), GitHub, 2026-12-04
- [fix: use valid autocomplete values (axe autocomplete-valid)](https://github.com/opencloud-eu/opencloud/pull/1588), GitHub, 2026-12-04
- [fail accessibility tests on any violation](https://github.com/opencloud-eu/web/pull/1319), GitHub, 2026-12-04
