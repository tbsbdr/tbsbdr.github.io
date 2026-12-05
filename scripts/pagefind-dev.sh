#!/bin/sh
# Suchindex für "hugo server": baut die Seite in ein Temp-Verzeichnis, indexiert sie und legt
# den Index nach static/pagefind (gitignored). Nach neuen oder geänderten Posts erneut ausführen.
# In CI entsteht der Index direkt in public/ (.github/workflows/hugo.yaml).
set -e
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
hugo --quiet --destination "$tmp"
npx --yes pagefind@1.6.0 --site "$tmp" --output-path static/pagefind
