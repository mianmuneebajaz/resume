#!/usr/bin/env bash
# Rebuild cv/*.pdf from cv/*.md with pandoc and headless Chromium.
# Temporary HTML goes to a temp folder outside the repo.
set -euo pipefail

cd "$(dirname "$0")"
chrome="$(command -v chromium || command -v chromium-browser || command -v google-chrome)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

for name in applied-ai-engineer software-engineer; do
  pandoc "$name.md" --from markdown-smart --to html5 --standalone \
    --template template.html --metadata pagetitle="Muneeb Ajaz CV" \
    --variable css="$(cat cv.css)" \
    --output "$tmp/$name.html"
  "$chrome" --headless --no-sandbox --disable-gpu --no-pdf-header-footer \
    --user-data-dir="$tmp/profile" \
    --print-to-pdf="$PWD/$name.pdf" "file://$tmp/$name.html" 2>/dev/null
  echo "built cv/$name.pdf"
done
