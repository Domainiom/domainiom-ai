# Domainiom for AI apps

Use [Domainiom](https://domainiom.com) from Claude, ChatGPT, Codex, Gemini, Cursor, VS Code and other
AI apps. Check whether a name is free, compare prices from 140+ registrars, audit DNS, SSL and email, and
manage your domains, certificates, hosting renewals, watchlist and price alerts by asking in plain words.

This repo has the connection details for every supported app, a plugin for apps that take plugins, and
**seven skills** that teach the AI how to do domain work well (naming, pricing, portfolio, health checks,
expired domains, alerts).

**[Türkçe →](README.tr.md)**

```text
Server   https://api.domainiom.com/mcp      (MCP, streamable HTTP)
Sign-in  OAuth in your browser. No API key.  Works on every plan, Free included.
```

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/install-mcp?name=domainiom&config=eyJ1cmwiOiJodHRwczovL2FwaS5kb21haW5pb20uY29tL21jcCJ9)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-Install_Domainiom-0098FF?logo=visualstudiocode&logoColor=white)](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522domainiom%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fapi.domainiom.com%252Fmcp%2522%257D)

## What you can ask

- "Find me a name for an invoicing app for freelancers, under $20 a year."
- "Where is .io cheapest if I keep it for 3 years? Any coupons?"
- "What renews in the next 90 days and what will it cost?"
- "Why do my emails from example.com land in spam?"
- "Short .com names about coffee that dropped this week."
- "Tell me when roastly.com becomes available."
- "Kahve dükkanım için .com.tr isim bul."

Your AI acts as you, inside your plan's limits and only with the permissions you tick when you connect.
Deleting needs its own permission, which is never ticked by default. Billing, password, two-factor,
account deletion and Telegram linking stay in the dashboard.

## Set up

Pick your app. After adding the server, the app opens Domainiom in your browser once to sign in and
choose permissions. You can disconnect any app under **Settings → AI apps** in the
[dashboard](https://app.domainiom.com/settings?tab=apps).

### Claude (claude.ai, Claude Desktop)

Open [Domainiom in Claude's directory](https://claude.ai/plugins/id/plugin_01XCF6rjMtvvh4752VhTtszM) and click **Add**, then connect and sign in. Or: Settings →
**Connectors** → **Add custom connector** → URL `https://api.domainiom.com/mcp` → Connect.
On Team and Enterprise plans an owner adds it under Organization settings → Connectors.

To add the skills, zip each folder in [`skills/`](skills) and upload it in Claude's Skills settings
(custom skills need a plan with skills enabled).

### Claude Code

Install the plugin (server, skills, slash commands and a research subagent) from
[Claude's plugin directory](https://claude.ai/customize/plugins/id/896d0ff7-7fae-4392-9fde-1a93010f3c5f%40anthropic-plugin-directory), or with:

```text
/plugin marketplace add Domainiom/domainiom-ai
/plugin install domainiom@domainiom
```

Then run `/mcp`, pick `plugin:domainiom:domainiom`, choose **Authenticate**, and sign in. Check it with
`/domainiom:setup`.

Server only: `claude mcp add --transport http domainiom https://api.domainiom.com/mcp`

| Command | Does |
|---|---|
| `/domainiom:check <name>` | Availability across extensions with prices |
| `/domainiom:ideas <what it does>` | Ranked shortlist of available names |
| `/domainiom:prices <ext or domain>` | Cheapest registrars, 3-year cost, coupons |
| `/domainiom:audit <domain>` | WHOIS, DNS, SSL and email health check |
| `/domainiom:renewals [days]` | Renewal calendar and cost forecast |
| `/domainiom:import <list or file>` | Add domains to your portfolio |
| `/domainiom:watch <domain>` | Watch a taken domain |
| `/domainiom:drops <wish>` | Expired and expiring domains |
| `/domainiom:inbox` | Briefing of new notifications |
| `/domainiom:setup` | Connection, plan and permissions check |

### ChatGPT

[chatgpt.com/plugins](https://chatgpt.com/plugins) → **+** → **Add custom MCP server** → name
`Domainiom`, URL `https://api.domainiom.com/mcp`, authentication OAuth → create and install. Then type
`@Domainiom` in a chat. Custom servers depend on your ChatGPT plan and workspace settings.

### OpenAI Codex (CLI, IDE extension, ChatGPT desktop)

As a plugin (server and skills):

```bash
codex plugin marketplace add Domainiom/domainiom-ai
```

then open `/plugins` in Codex and install **domainiom**.

Server only:

```bash
codex mcp add domainiom --url https://api.domainiom.com/mcp
codex mcp login domainiom
```

Skills only: `./scripts/install-skills.sh` (copies them to `~/.agents/skills`).

### Gemini CLI

```bash
gemini extensions install https://github.com/Domainiom/domainiom-ai
```

The extension brings the server, the skills, context and `/domainiom:*` commands. Sign in when asked, or
run `/mcp auth domainiom`.

### Antigravity

```bash
agy plugin install https://github.com/Domainiom/domainiom-ai
```

Server only: `agy mcp add --type http domainiom https://api.domainiom.com/mcp`, or
[`configs/antigravity.mcp_config.json`](configs/antigravity.mcp_config.json) in
`~/.gemini/config/mcp_config.json`.

### Cursor (Grok Build)

Click **Add to Cursor** above, or put [`configs/cursor.mcp.json`](configs/cursor.mcp.json) in
`~/.cursor/mcp.json` (or `.cursor/mcp.json` in a project). Skills: `./scripts/install-skills.sh`.

### VS Code (GitHub Copilot)

Click **Install in VS Code** above, or:

```bash
code --add-mcp '{"name":"domainiom","type":"http","url":"https://api.domainiom.com/mcp"}'
```

or put [`configs/vscode.mcp.json`](configs/vscode.mcp.json) in `.vscode/mcp.json`. Skills:
`./scripts/install-skills.sh copilot`.

### Other apps

| App | Config | Skills |
|---|---|---|
| Devin Desktop / Devin CLI (formerly Windsurf) | `devin mcp add domainiom https://api.domainiom.com/mcp`, then `devin mcp login domainiom`; or [`configs/devin.mcp_config.json`](configs/devin.mcp_config.json) | `install-skills.sh` |
| Zed | [`configs/zed.settings.json`](configs/zed.settings.json) in your settings | `install-skills.sh` |
| Goose | [`configs/goose.config.yaml`](configs/goose.config.yaml) in `~/.config/goose/config.yaml` | `install-skills.sh` |
| Cline | [`configs/cline.mcp.json`](configs/cline.mcp.json); if sign-in does not open, use [`configs/mcp-remote.json`](configs/mcp-remote.json) | `install-skills.sh cline` |
| LM Studio and apps without OAuth | [`configs/mcp-remote.json`](configs/mcp-remote.json) (bridges sign-in through [`mcp-remote`](https://www.npmjs.com/package/mcp-remote); needs Node.js) | — |

Any other MCP client: add a remote (streamable HTTP) server with the URL above.

## Skills

| Skill | Teaches the AI to |
|---|---|
| [`domainiom`](skills/domainiom) | Use the 46 tools safely: permissions, plan limits, ids, errors, registrar links. The others build on it. |
| [`domain-name-finder`](skills/domain-name-finder) | Brief, generate, check and rank names; naming techniques; Turkish names |
| [`domain-price-compare`](skills/domain-price-compare) | Cheapest place to register, renew or transfer; 3-year cost; coupons; renewal audit |
| [`domain-portfolio`](skills/domain-portfolio) | Import, renewal calendar and cost forecast, tags and reminders, cleanup |
| [`domain-health-check`](skills/domain-health-check) | WHOIS, DNS, propagation, SSL and SPF/DKIM/DMARC audit with fixes |
| [`expired-domain-hunter`](skills/expired-domain-hunter) | Filters, judging candidates, saved searches, watching drops |
| [`domain-watch-alerts`](skills/domain-watch-alerts) | Watchlist, price alerts and a notification briefing |

They follow the open [Agent Skills](https://agentskills.io/specification) format, so the same folders
work in every app that reads `SKILL.md`. Tool reference:
[`skills/domainiom/references/tools.md`](skills/domainiom/references/tools.md).

## Permissions

| Permission | Lets the app |
|---|---|
| *(always)* | Search, bulk check, prices, coupons, registrars, WHOIS, DNS, SSL, email and punycode tools |
| Read your account | See your plan, domains, certificates, hosting, watchlist, alerts and notifications |
| Manage your portfolio | Add and change domains, certificates and hosting |
| Manage tracking | Watchlist, price alerts, saved searches, marking notifications read |
| Use AI generation | AI name ideas and AI filters (uses your daily AI runs) |
| Delete | Remove items. Never ticked by default. |

Limits are your plan's, the same as in the dashboard; each connected app can make up to 60 calls a
minute.

## Registrar links

When the AI points you to a registrar it uses Domainiom links (`domainiom.com/go/…`) returned by the
tools. Domainiom may earn a referral fee from the registrar; the price you pay is the same.

## Repository layout

```text
.claude-plugin/          Claude Code plugin and marketplace
claude/                  Claude Code slash commands and subagent
plugin.json, mcp.json    Agent Plugins manifest (Codex, Cursor, Antigravity, VS Code)
gemini-extension.json    Gemini CLI extension (+ GEMINI.md, commands/)
server.json              MCP Registry entry
skills/                  Agent Skills, shared by every app
configs/                 Ready-made config for each app
openai/listing.json      OpenAI plugin directory listing and review cases
directory/README.md      README of the Claude plugin directory copy
assets/                  Logo and icon
scripts/                 install-skills.sh, validate.mjs, package-skills.sh, package-openai.mjs,
                         build-claude-directory.mjs
```

## Develop

```bash
node scripts/validate.mjs          # skills, manifests, configs
claude plugin validate . --strict  # Claude Code plugin and marketplace
claude --plugin-dir .              # try the plugin without installing
./scripts/package-skills.sh        # one zip per skill in dist/, for skill uploads
node scripts/package-openai.mjs    # dist/openai/domainiom.zip for the OpenAI plugin directory
node scripts/build-claude-directory.mjs  # Claude plugin directory copy in dist/claude-directory
```

The Claude plugin directory takes only Markdown, JSON, YAML, text and images, and reads `commands/` as
Claude Code commands, so it tracks the `claude-directory` branch: a GitHub workflow rebuilds it from
`main` on every push. That copy has its own README (`directory/README.md`), and the build fails if a
skill or command gains a web address, email, variable, install step or settings file name, which the
directory's policy check refuses.

The OpenAI package merges `openai/listing.json` into copies of `plugin.json` (as
`extensions["com.openai"]`) and `mcp.json` (OAuth with dynamic client registration), so the files in
the repo stay valid for every other app. `--check` validates the listing without writing the ZIP.

Issues and ideas: [GitHub issues](https://github.com/Domainiom/domainiom-ai/issues) or
info@domainiom.com. Privacy: [domainiom.com/legal/privacy](https://domainiom.com/legal/privacy).

MIT licensed.
