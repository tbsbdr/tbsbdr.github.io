#!/usr/bin/env python3
"""Prüft die Farbkontraste aus static/css/tokens.css und den Code-Farben in site.css.

Regeln (WCAG 2.2):
  * jede Textfarbe auf --bg, --surface und --surface-hover mindestens 7:1 (AAA)
  * Ränder von Bedienelementen und Fokus (--border-strong, --accent) auf --bg und --surface mindestens 3:1
  * Skip-Link: --on-accent auf --accent mindestens 7:1
Beide Farbmodi. Exit-Code 1 bei Verstößen.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEXT = ["text", "text-strong", "text-prose", "text-soft", "text-muted", "accent", "accent-hover",
        "code-keyword", "code-string", "code-number"]
BACKGROUNDS = ["bg", "surface", "surface-hover"]
UI = ["border-strong", "accent"]


def tokens(css: str) -> tuple[dict, dict]:
    var = re.compile(r"--([\w-]+):\s*(#[0-9a-fA-F]{6})")
    light, dark = {}, {}
    parts = re.split(r"@media \(prefers-color-scheme: dark\)", css)
    light.update(var.findall(parts[0]))
    for p in parts[1:]:
        # nur der erste Block nach dem @media gehört zu Dark
        depth, end = 0, len(p)
        for i, ch in enumerate(p):
            depth += ch == "{"
            depth -= ch == "}"
            if depth == 0 and ch == "}":
                end = i
                break
        light.update(var.findall(p[end:]))
        dark.update(var.findall(p[:end]))
    return light, {**light, **dark}


def lum(h: str) -> float:
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def ratio(a: str, b: str) -> float:
    la, lb = sorted([lum(a), lum(b)], reverse=True)
    return (la + 0.05) / (lb + 0.05)


def main() -> int:
    css = (ROOT / "static/css/tokens.css").read_text() + (ROOT / "static/css/site.css").read_text()
    light, dark = tokens(css)
    fails = 0
    for mode, t in (("light", light), ("dark", dark)):
        checks = [(fg, bg, 7.0) for fg in TEXT for bg in BACKGROUNDS]
        checks += [(fg, bg, 3.0) for fg in UI for bg in ["bg", "surface"]]
        checks += [("on-accent", "accent", 7.0)]
        worst = min(ratio(t[f], t[b]) for f, b, _ in checks if f in TEXT)
        for fg, bg, need in checks:
            r = ratio(t[fg], t[bg])
            if r < need:
                fails += 1
                print(f"FAIL {mode:5} --{fg} {t[fg]} auf --{bg} {t[bg]}: {r:.2f}:1 (mind. {need}:1)")
        print(f"{mode:5}: {len(checks)} Paare geprüft, schwächster Text {worst:.2f}:1")
    print("OK" if not fails else f"{fails} Verstöße")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
