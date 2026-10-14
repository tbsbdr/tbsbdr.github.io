// Importiert die freigegebenen Artikel aus dem Product-Blog-Archiv nach content/blog.
// Aufruf: node scripts/import.mjs [pfad/zum/archiv]
// content/blog wird dabei komplett neu geschrieben – dort nichts von Hand ändern.

import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const archiv = path.resolve(process.argv[2] ?? path.join(os.homedir(), "Git/Product-Blog/archiv"));
const ziel = path.resolve(import.meta.dirname, "../content/blog");

// Feldnamen im Archiv → Hugo-Frontmatter. Nicht gelistete Felder (anker, tendenz, monat, status) bleiben intern.
const felder = {
  titel: "title",
  dachzeile: "kicker",
  beschreibung: "description",
  datum: "date",
  bereich: "themen",
};

fs.rmSync(ziel, { recursive: true, force: true });
fs.mkdirSync(ziel, { recursive: true });
fs.writeFileSync(path.join(ziel, "_index.md"), "---\ntitle: Alle Posts\ndescription: Alle Posts von Tobias Baader seit 2010, nach Jahren sortiert.\n---\n");

let anzahl = 0;
for (const jahr of fs.readdirSync(archiv).filter((d) => /^\d{4}$/.test(d)).sort()) {
  for (const datei of fs.readdirSync(path.join(archiv, jahr)).filter((f) => f.endsWith(".md"))) {
    const text = fs.readFileSync(path.join(archiv, jahr, datei), "utf8");
    const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!m) throw new Error(`Kein Frontmatter: ${jahr}/${datei}`);
    const [, kopf, rumpf] = m;

    if (!/^status:\s*freigegeben\b/m.test(kopf)) continue;

    // Nur einzeilige Felder übernehmen; mehrzeilige Listen (anker) sind nicht in der Mapping-Tabelle.
    const neu = [];
    for (const zeile of kopf.split("\n")) {
      const f = zeile.match(/^([a-z_]+):\s*(.*)$/);
      if (f && felder[f[1]]) neu.push(`${felder[f[1]]}: ${f[2]}`);
    }

    // Die H1 im Text doppelt den Titel, das Theme setzt ihn selbst.
    const inhalt = rumpf.replace(/^\s*# .*\n+/, "");
    // Datumspräfix aus dem Dateinamen entfernen, Jahr/Monat stehen schon in der URL.
    const slug = datei.replace(/^\d{4}-\d{2}-/, "").replace(/\.md$/, "");

    neu.push(`slug: ${slug}`);
    fs.writeFileSync(path.join(ziel, datei), `---\n${neu.join("\n")}\n---\n\n${inhalt}`);
    anzahl++;
  }
}

console.log(`${anzahl} Artikel nach ${path.relative(process.cwd(), ziel)} importiert.`);
