#!/bin/sh
# Render render.html to entry.png (1024x1024) with the local headless Chromium.
# Usage: sh render.sh [output-dir]   (default: this script's directory)
set -e
DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
OUT=${1:-$DIR}
CHROME=${CHROME:-"$HOME/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell"}
mkdir -p "$OUT"
"$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1024,1024 \
  --screenshot="$OUT/entry.png" "file://$DIR/render.html"
echo "wrote $OUT/entry.png"
