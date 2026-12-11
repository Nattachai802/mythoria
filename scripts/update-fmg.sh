#!/usr/bin/env bash
# Build Azgaar's Fantasy Map Generator (MIT) at a pinned tag into public/fmg/,
# served same-origin so the map page can read FMG's IndexedDB saves.
# Usage: scripts/update-fmg.sh [tag]   (default below)
set -euo pipefail

TAG="${1:-v1.160.0}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

git clone --depth 1 --branch "$TAG" -q https://github.com/Azgaar/Fantasy-Map-Generator.git "$WORK/src"
cd "$WORK/src"
npm ci --ignore-scripts --no-audit --no-fund
npx tsc
npx vite build --base /fmg/
node scripts/pwa-precache.mjs
cp LICENSE dist/LICENSE
echo "$TAG" > dist/VERSION

# ponytail: replace the folder wholesale; it holds only build output from this script
rm -rf "$ROOT/public/fmg"
cp -R dist "$ROOT/public/fmg"
# real-world heightmaps of our own (scripts/make-heightmaps.mjs) live outside public/fmg so a rebuild keeps them
cp "$ROOT"/scripts/fmg-heightmaps/*.png "$ROOT/public/fmg/heightmaps/"
echo "public/fmg <- Azgaar $TAG ($(du -sh "$ROOT/public/fmg" | cut -f1))"
