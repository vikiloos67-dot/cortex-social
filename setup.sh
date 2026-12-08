#!/usr/bin/env bash
# Recrée l'environnement de travail attendu par le moteur (chemins /home/claude/...).
set -e
REPO="$(cd "$(dirname "$0")" && pwd)"
mkdir -p /home/claude/cortex-posts/project /home/claude/render/out /home/claude/assets /home/claude/ph
ln -sfn "$REPO/engine" /home/claude/gen
cp -n "$REPO"/assets/gen/* /home/claude/assets/ 2>/dev/null || true
ln -sfn "$REPO/assets/pd" /home/claude/assets/pd
cp "$REPO"/render/*.py /home/claude/render/
(cd /home/claude/render && [ -d node_modules/@fontsource/dm-sans ] || npm i --silent @fontsource/dm-sans playwright)
(cd /home/claude/ph && [ -d node_modules/@phosphor-icons/core ] || npm i --silent @phosphor-icons/core)
pip install -q --break-system-packages playwright openpyxl pillow numpy >/dev/null 2>&1 || true
command -v google-chrome >/dev/null || echo "ATTENTION : google-chrome absent, installer chromium via 'npx playwright install chromium' et adapter executable_path"
command -v ffmpeg >/dev/null || echo "ATTENTION : ffmpeg absent"
echo "Environnement prêt."
