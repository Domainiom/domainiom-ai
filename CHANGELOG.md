# Changelog

## Unreleased

- OpenAI plugin directory package: `openai/listing.json`, `scripts/package-openai.mjs`, logo and icon in
  `assets/`.
- `claude-directory` branch for the Claude plugin directory, built by `scripts/build-claude-directory.mjs`
  on every push to `main`.
- Skills and commands no longer carry web addresses, emails, example domains or `$ARGUMENTS`: examples
  use `<domain>` or a name plus its extensions, and commands read the text typed after them.

## 1.0.0 — 2026-12-14

- Domainiom MCP server setup for Claude, Claude Code, ChatGPT, Codex, Gemini CLI, Antigravity, Cursor,
  VS Code, Devin, Zed, Goose, Cline and LM Studio.
- Seven Agent Skills: `domainiom`, `domain-name-finder`, `domain-price-compare`, `domain-portfolio`,
  `domain-health-check`, `expired-domain-hunter`, `domain-watch-alerts`.
- Claude Code plugin with ten `/domainiom:*` commands and the `domain-researcher` subagent.
- Gemini CLI extension with seven commands; Agent Plugins manifest; MCP Registry entry.
