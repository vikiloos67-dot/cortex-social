#!/usr/bin/env bash
# Prépare le montage : dépendances Remotion et outils Python (images, détourage, contrôle).
set -e
cd "$(dirname "$0")"
[ -x node_modules/.bin/remotion ] || npm ci --silent &
if [ ! -x "$HOME/.outils-video/bin/python" ]; then
  python3 -m venv "$HOME/.outils-video"
  "$HOME/.outils-video/bin/pip" install -q "rembg[cpu]" numpy pillow scipy 2>&1 | grep -v notice || true
fi
wait
mkdir -p out
echo "Montage prêt. Python des outils : $HOME/.outils-video/bin/python"
