#!/usr/bin/env bash
# Copies the Domainiom skills into an AI app's skills folder, for apps that read Agent Skills
# (SKILL.md) but are not installing this repo as a plugin or extension.
#
#   ./scripts/install-skills.sh                 # ~/.agents/skills (Codex, Cursor/Grok Build, Gemini CLI,
#                                               #   Antigravity, Zed, Devin and others)
#   ./scripts/install-skills.sh claude          # ~/.claude/skills
#   ./scripts/install-skills.sh copilot         # ~/.copilot/skills (GitHub Copilot in VS Code)
#   ./scripts/install-skills.sh cline           # ~/.cline/skills
#   ./scripts/install-skills.sh --project [app] # the same folders inside the current project
#
# Re-run to update; it replaces only the Domainiom skills.
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
base="$HOME"
if [[ "${1:-}" == "--project" ]]; then base="$PWD"; shift; fi

case "${1:-agents}" in
  agents) target="$base/.agents/skills" ;;
  claude) target="$base/.claude/skills" ;;
  copilot) target="$base/.copilot/skills"; [[ "$base" == "$PWD" ]] && target="$base/.github/skills" ;;
  cline) target="$base/.cline/skills" ;;
  *) echo "Unknown app: $1 (use agents, claude, copilot or cline)" >&2; exit 1 ;;
esac

mkdir -p "$target"
for skill in "$here"/skills/*/; do
  name="$(basename "$skill")"
  rm -rf "${target:?}/$name"
  cp -R "$skill" "$target/$name"
  echo "  $name"
done
echo "Installed into $target"
echo "Connect the server too: https://api.domainiom.com/mcp (see README)."
