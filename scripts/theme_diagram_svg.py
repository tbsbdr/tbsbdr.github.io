#!/usr/bin/env python3
"""Macht die dunklen Diagramm-SVGs in Posts (Ablauf Gastzugang, MCP-Animation) theme-fähig.

Anders als die Header-Bilder haben Diagramme Text, Kartenflächen, Verläufe und
CSS-Animationen. Das Skript
  * setzt in Attributen (fill, stroke, stop-color) und im <style> die Light-Farben,
  * hängt für Dark per @media (prefers-color-scheme: dark) die Originalfarben an:
    Attribut-Selektoren für die Attribute und den ursprünglichen <style>-Inhalt
    (Keyframes eingeschlossen) unverändert.

Eingabe sind die dunklen Originale aus den Generatoren. Aufruf:
  python3 theme_diagram_svg.py DATEI.svg [...]   (in place)
"""
import re
import sys
from pathlib import Path

# Original (dunkel) -> Light. Light-Werte müssen eindeutig sein, sonst greifen die Dark-Regeln falsch.
COLOR_MAP = {
    "#0e121b": "#f6f7f9",  # Diagrammfläche, kleine Kacheln
    "#151b27": "#ffffff",  # Karte, Verlauf oben
    "#10151f": "#fbfcfd",  # Karte, Verlauf unten
    "#2a3242": "#d5dae2",  # Kartenrahmen
    "#3a4252": "#9aa3b2",  # inaktive Linien
    "#9aa3b2": "#4c5566",  # graue Beschriftung
    "#e6eaf0": "#1f2733",  # Text
    "#5fd0bc": "#05584a",  # Türkis
    "#5b8def": "#1f4fb5",  # Blau
    "#f2b56b": "#8a4f00",  # Orange
    "#f08a8a": "#a32626",  # Rot
    "#7fd67f": "#2b6e2b",  # Grün
    "#9b8cff": "#5a42c8",  # Violett
}
TEXT_COLORS = ["#4c5566", "#1f2733", "#05584a", "#1f4fb5", "#8a4f00", "#a32626", "#2b6e2b", "#5a42c8"]
HEX = re.compile(r"#[0-9a-fA-F]{6}\b")
ATTR = re.compile(r'\b(fill|stroke|stop-color)="(#[0-9a-fA-F]{6})"')


def lum(h: str) -> float:
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def contrast(a: str, b: str) -> float:
    la, lb = sorted([lum(a), lum(b)], reverse=True)
    return (la + 0.05) / (lb + 0.05)


assert len(set(COLOR_MAP.values())) == len(COLOR_MAP), "Light-Farben nicht eindeutig"
for t in TEXT_COLORS:  # Beschriftungen auf Karte und Fläche mindestens 4,5:1
    assert min(contrast(t, "#ffffff"), contrast(t, "#f6f7f9")) >= 4.5, t


def convert(svg: str) -> tuple[str, set[str]]:
    if "prefers-color-scheme" in svg:
        raise ValueError("schon umgewandelt")
    unknown: set[str] = set()

    def light(m: re.Match) -> str:
        col = m.group(0).lower()
        if col not in COLOR_MAP:
            unknown.add(col)
            return m.group(0)
        return COLOR_MAP[col]

    dark_rules: dict[tuple[str, str], str] = {}

    def attr(m: re.Match) -> str:
        a, col = m.group(1), m.group(2).lower()
        if col in COLOR_MAP:
            dark_rules[(a, COLOR_MAP[col])] = col
        return f'{a}="{light(re.match(HEX, col))}"'

    style = re.search(r"<style>(.*?)</style>", svg, re.S)
    original_css = style.group(1) if style else ""
    svg = ATTR.sub(attr, svg)
    rules = "".join(f'[{a}="{l}"]{{{a}:{d}}}' for (a, l), d in sorted(dark_rules.items()))
    dark = f"@media (prefers-color-scheme: dark){{{rules}{original_css}}}"
    if style:
        light_css = HEX.sub(light, original_css)
        svg = svg.replace(f"<style>{original_css}</style>", f"<style>{light_css}{dark}</style>", 1)
    else:
        svg = re.sub(r"(<svg\b[^>]*>)", lambda m: m.group(1) + f"<style>{dark}</style>", svg, count=1)
    return svg, unknown


def main(argv: list[str]) -> int:
    if not argv:
        print(__doc__)
        return 1
    for name in argv:
        f = Path(name)
        out, unknown = convert(f.read_text(encoding="utf-8"))
        f.write_text(out, encoding="utf-8")
        print(f"OK   {f}" + (f"  unbekannte Farben: {sorted(unknown)}" if unknown else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
