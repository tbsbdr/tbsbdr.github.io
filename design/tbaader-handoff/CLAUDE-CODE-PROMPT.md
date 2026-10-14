# Prompt für Claude Code

Kopiere den Ordner `tbaader-handoff/` ins Repo von tbaader.de, zum Beispiel nach `design/`. Starte Claude Code dann im Repo mit diesem Prompt:

---

Setze das neue Design für tbaader.de um. Die Vorgaben liegen in `design/tbaader-handoff/`:

- `STYLEGUIDE.md`: alle Designentscheidungen. Das ist die verbindliche Quelle.
- `css/tokens.css`: Design-Tokens als CSS-Variablen.
- `css/site.css`: Komponenten-Styles.
- `pages/*.html`: statische Referenzseiten für Startseite, Artikel, Themen und Über mich. Öffne sie im Browser, um das Zielbild zu sehen.
- `assets/portrait.jpg`: Porträt für „Über mich“.

Vorgehen:

1. Analysiere zuerst den Aufbau des Repos: Hugo-Version, Theme (vermutlich Hugoplate), Layout-Overrides, SCSS/Tailwind-Pipeline, Taxonomien und Menükonfiguration. Fasse kurz zusammen, was du gefunden hast, bevor du etwas änderst.
2. Schlage vor, wie du das Design umsetzt. Bevorzugt ist ein eigenes, schlankes Layout (`layouts/`) mit den Tokens und Komponenten aus `site.css`, statt Hugoplate an vielen Stellen zu überschreiben. Nenne, was vom alten Theme wegfällt.
3. Setze diese vier Templates um:
   - Startseite (`index.html` bzw. `list.html`): alle Posts gleich gestaltet, ohne Bilder, mit Dachzeile aus einem Front-Matter-Feld (z. B. `kicker`) und Button „Alle N Posts →“ mit dynamischer Anzahl.
   - Einzelartikel (`single.html`): Meta-Zeile mit Datum, Lesezeit (`.ReadingTime`) und Tags als `#Tag`, dazu Dachzeile, H1, Anreißer (`description`), Inhalt und Link zum vorherigen Artikel.
   - Themenseite: Tags-Taxonomie mit allen Posts pro Tag, Sprungleiste mit Anzahl.
   - Über mich: wie `pages/ueber-mich.html`.
4. Header und Footer als Partials, Navigation über die Hugo-Menükonfiguration mit `aria-current="page"`.
5. Immer Darkmode: entferne Theme-Umschalter und Light-Styles. Setze `<meta name="theme-color" content="#07090f">`.
6. Fonts per Google Fonts laden oder selbst hosten (bevorzugt selbst hosten, DSGVO). Frag mich, was ich will.
7. Teste lokal mit `hugo server` und prüfe die Seiten auch bei 375 px Breite.

Regeln:

- Halte dich exakt an Tokens und Styleguide. Erfinde keine neuen Farben, Radien oder Schriftgrößen.
- Keine Bilder in Teasern, keine Schatten, keine vollrunden Elemente.
- Platzhalter in eckigen Klammern (E-Mail, LinkedIn, Mastodon) nicht raten, sondern als TODO in der Config ablegen.
- Arbeite in einem eigenen Branch und committe in sinnvollen Schritten.
