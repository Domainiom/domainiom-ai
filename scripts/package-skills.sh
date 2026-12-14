#!/usr/bin/env bash
# Zips each skill folder into dist/ for apps that take skill uploads (claude.ai, Claude Desktop).
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
rm -rf "$here/dist" && mkdir -p "$here/dist"
cd "$here/skills"
for skill in */; do
  name="${skill%/}"
  zip -qr "$here/dist/$name.zip" "$name" -x '*.DS_Store'
  echo "  dist/$name.zip"
done
