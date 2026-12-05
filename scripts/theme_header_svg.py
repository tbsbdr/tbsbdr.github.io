#!/usr/bin/env python3
"""Macht die dunklen Header-SVGs von tbaader.de theme-fähig.

Eingabe: die bisherigen SVGs (3:1, viewBox 0 0 1200 400) mit fester dunkler
Hintergrundfläche (#0e121b) und Strichzeichnung.

Ausgabe: eine SVG-Datei pro Bild, die in beiden Modi funktioniert:
  * keine Hintergrundfläche mehr, stattdessen ein Punktraster
  * Light-Farben als Attribute (Standard)
  * Dark-Farben per <style> und @media (prefers-color-scheme: dark)
  * die graue Linienfarbe ist in beiden Modi kräftiger als vorher

Aufruf:
  python3 theme_header_svg.py EINGABE.svg [AUSGABE.svg]
  python3 theme_header_svg.py --dir static/images/posts   (alle *.svg in place, legt *.bak an)

Unbekannte Farben werden gemeldet und nicht verändert. Dann COLOR_MAP ergänzen.
"""
import re
import sys
from pathlib import Path

BG = "#0e121b"

# Originalfarbe (dunkles Design) -> (Light-Wert, Dark-Wert)
COLOR_MAP = {
    "#3a4252": ("#8a93a3", "#4f586a"),  # neutrale Linien
    "#5fd0bc": ("#0a8a76", "#5fd0bc"),  # Akzent Türkis / Petrol
    "#9b8cff": ("#6a55e0", "#9b8cff"),  # Violett
    "#5b8def": ("#2f63d0", "#5b8def"),  # Blau
    "#f2b56b": ("#c27510", "#f2b56b"),  # Orange
    "#e6eaf0": ("#1f2733", "#e6eaf0"),  # helle Linie (z. B. Mauszeiger)
    "#7fd67f": ("#2e8a2e", "#7fd67f"),  # Grün
    "#f08a8a": ("#c43c3c", "#f08a8a"),  # Rot
    "#9aa3b2": ("#5a6476", "#9aa3b2"),  # graue Beschriftung
    "#355ba8": ("#355ba8", "#355ba8"),  # Verlaufsanfang (Markenfarbe, beide Modi)
    "#232a38": ("#d5dae2", "#232a38"),  # dezente Fläche/Linie
    BG: ("#ffffff", "#0d1117"),          # BG-Farbe als Füllung einzelner Formen
}
DOTS = ("#c3cad4", "#343d50")  # Punktraster Light / Dark

PATTERN = (
    '<defs><pattern id="tb-dots" width="24" height="24" patternUnits="userSpaceOnUse">'
    '<circle class="tb-dot" cx="2" cy="2" r="1.6"/></pattern></defs>'
    '<rect width="100%" height="100%" fill="url(#tb-dots)"/>'
)

BG_RECT = re.compile(r'<rect\s+(?:x="-?\d+"\s+)?(?:y="-?\d+"\s+)?width="1200"\s+height="400"\s+fill="%s"\s*(?:/>|></rect>)' % BG, re.I)
COLOR_ATTR = re.compile(r'\b(fill|stroke|stop-color)="(#[0-9a-fA-F]{6})"')


def convert(svg: str) -> tuple[str, set[str]]:
    svg, n = BG_RECT.subn("", svg, count=1)
    if n != 1:
        raise ValueError("Hintergrund-Rect (#0e121b, 1200x400) nicht gefunden")

    unknown: set[str] = set()
    dark_rules: dict[tuple[str, str], str] = {}

    def repl(m: re.Match) -> str:
        attr, col = m.group(1), m.group(2).lower()
        if col not in COLOR_MAP:
            unknown.add(col)
            return m.group(0)
        light, dark = COLOR_MAP[col]
        if light != dark:
            dark_rules[(attr, light)] = dark
        return f'{attr}="{light}"'

    svg = COLOR_ATTR.sub(repl, svg)

    rules = "".join(f'[{a}="{l}"]{{{a}:{d}}}' for (a, l), d in sorted(dark_rules.items()))
    style = (
        f"<style>.tb-dot{{fill:{DOTS[0]}}}"
        f"@media (prefers-color-scheme: dark){{.tb-dot{{fill:{DOTS[1]}}}{rules}}}</style>"
    )
    # direkt nach dem öffnenden <svg ...>
    vb = re.search(r'viewBox="(-?[\d.]+) (-?[\d.]+)', svg)
    pattern = PATTERN.replace('<rect width="100%"', f'<rect x="{vb.group(1)}" y="{vb.group(2)}" width="100%"') if vb else PATTERN
    svg = re.sub(r"(<svg\b[^>]*>)", lambda m: m.group(1) + style + pattern, svg, count=1)
    return svg, unknown


def main(argv: list[str]) -> int:
    if len(argv) >= 2 and argv[0] == "--dir":
        files = sorted(Path(argv[1]).glob("*.svg"))
        for f in files:
            src = f.read_text(encoding="utf-8")
            try:
                out, unknown = convert(src)
            except ValueError as e:
                print(f"SKIP {f}: {e}")
                continue
            f.with_suffix(".svg.bak").write_text(src, encoding="utf-8")
            f.write_text(out, encoding="utf-8")
            print(f"OK   {f}" + (f"  unbekannte Farben: {sorted(unknown)}" if unknown else ""))
        return 0
    if not argv:
        print(__doc__)
        return 1
    src = Path(argv[0]).read_text(encoding="utf-8")
    out, unknown = convert(src)
    Path(argv[1] if len(argv) > 1 else argv[0]).write_text(out, encoding="utf-8")
    if unknown:
        print("Unbekannte Farben:", sorted(unknown))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
