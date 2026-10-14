# tbaader.de Styleguide

Ergebnis der Design-Session vom 14. Oktober 2026. Referenz-Canvas: „tbaader.de Blog-Design“, Reihe „H3 Dunkel“.

## Grundsätze

- **Immer Darkmode.** Es gibt keinen hellen Modus und keinen Umschalter.
- **Lesbarkeit zuerst.** Die Schrift ist auf Unterscheidbarkeit gebaut (I/l/1, O/0). Fließtext ist groß (21 px) und kontrastreich.
- **Reduziert.** Keine Aufmacherbilder, keine Karten-Raster, keine Schatten. Den einzigen Verlauf gibt es als Linie unter dem Header.
- **Leicht rund.** Buttons, Navigation und Links haben 4 px Radius, Karten, Zitat, Footer, Foto und CTA-Kasten 6 px. Nichts ist vollrund.

## Schrift

- **Atkinson Hyperlegible Next** über Google Fonts. Fallback ist Atkinson Hyperlegible, danach system-ui.
- Gewichte: 400 für Hashtags und Claim, 500 als Grundgewicht im Fließtext, 800 für Überschriften, Titel, Navigation und Buttons.
- Überschriften haben -0.01em Laufweite, Fließtext 0.
- Der Fließtext im Artikel ist 21 px groß und hat Zeilenhöhe 1.65. Die Lesebreite liegt bei 38rem.

## Farben

| Token | Wert | Einsatz |
|---|---|---|
| `--color-bg` | #07090f | Seitenhintergrund |
| `--color-surface` | #0e121b | Zitat, Footer, CTA-Kasten |
| `--color-text` | #e6eaf0 | Text, Überschriften |
| `--color-text-soft` | #c9cfd8 | Anreißer, Rolle |
| `--color-text-muted` | #9aa3b2 | Datum, Hashtags, Meta |
| `--color-accent` | #5fd0bc | Türkis: Dachzeile, Links im Text, Fokus, Haupt-CTA |
| `--color-border` | #232a38 | Trennlinien, Rahmen |
| `--color-border-strong` | #3a4252 | inaktive Nav- und Sekundärbuttons |
| `--gradient-rule` | #355ba8 → #3f9384 | Linie unter dem Header |

Der Verlauf stammt von der alten Seite: #4a86f4 → #5fd0bc auf #111827. Er ist bewusst gedämpft und kommt nur an dieser einen Stelle vor.

## Komponenten

- **Header:** Links steht der Name mit der Unterzeile „Produkt, Open Source, Organisation und Chaos“. Rechts sind drei Nav-Buttons (Blog, Themen, Über mich). Die aktive Seite ist hell gefüllt, die anderen haben einen dunklen Rahmen. Die Mindesthöhe beträgt 48 px. Darunter liegt die Verlaufslinie (3 px), es gibt keinen umlaufenden Rahmen.
- **Startseite:** Alle Posts sehen gleich aus, ohne hervorgehobenen Aufmacher und ohne Bilder. Jeder Eintrag zeigt Dachzeile (türkis), Titel, Anreißer, Datum und Hashtags. Statt einer Paginierung gibt es nur den Button „Alle 204 Posts →“, die Zahl ist dynamisch.
- **Hashtags:** Dezent, als `#Tag` geschrieben, in normalem Gewicht und Grau, ohne Rahmen oder Pille.
- **Artikel:** Oben steht die Meta-Zeile (Datum, Lesezeit, Hashtags). Es folgen Dachzeile, H1, Anreißer und Fließtext. Das Zitat steht in einem Kasten auf `surface`, fett, mit Quelle in Grau. Am Ende folgt die Karte zum vorherigen Artikel.
- **Themenseite:** Unter H1 „Themen“ liegt eine Sprungleiste mit allen Hashtags und der Anzahl der Posts. Pro Thema folgt ein Abschnitt mit allen Posts als Titel-Liste, ohne Datum und ohne „Alle Posts“-Link.
- **Über mich:** Foto (192 px, 6 px Radius), Name als H1, darunter „Produktmanager“, der Claim „Creating **valuable** products.“ mit „valuable“ in Türkis, und die Fakten mit Icons (Nürnberg; Deutsch, Englisch). Darunter steht der CTA-Kasten „Let's connect“. Der Haupt-Button „E-Mail schreiben →“ ist türkis gefüllt, LinkedIn, GitHub und Mastodon sind Sekundär-Buttons.
- **Footer:** Kasten auf `surface` mit den Links GitHub, LinkedIn, Mastodon, Kontakt und Datenschutz. Darunter steht „2010–2026“. Es gibt kein ©, kein RSS und kein Impressum.

## Interaktion und Barrierefreiheit

- Feedback kommt beim Drücken (`:active`), nicht erst beim Loslassen. Elemente ohne Füllung bekommen einen dunkelblauen Hover und einen türkisen Active-Zustand.
- Der Fokus ist ein 3 px starker türkiser Rahmen (`:focus-visible`).
- `prefers-reduced-motion` schaltet die Übergänge ab.
- Die aktive Navigation trägt `aria-current="page"`. Icons tragen `aria-hidden`.
- Fließtext und Grau sind gut lesbar. Die Kontraste sollten trotzdem einmal mit einem Kontrast-Checker geprüft werden.

## Noch offen

- E-Mail-Adresse, LinkedIn-URL und Mastodon-URL fehlen. Im HTML stehen dafür Platzhalter in eckigen Klammern.
- Die Zahl der Posts pro Thema ergibt sich im Build aus den Taxonomien.
- Ob das Impressum entfallen darf, sollte rechtlich geklärt werden.
