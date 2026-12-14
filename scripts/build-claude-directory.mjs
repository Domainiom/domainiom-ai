#!/usr/bin/env node
// Builds the Claude plugin directory copy of this repo into the folder given as the first argument
// (default dist/claude-directory). The directory accepts only Markdown, text, JSON, YAML and images
// from unverified organizations, and reads commands/ and agents/ as Claude Code's own, so this copy
// holds just the Claude Code plugin: its manifest, commands, subagent, skills and docs. The GitHub
// workflow publishes it to the claude-directory branch on every push to main.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = resolve(process.argv[2] ?? join(root, 'dist', 'claude-directory'))

rmSync(out, { recursive: true, force: true })
mkdirSync(join(out, '.claude-plugin'), { recursive: true })

// The directory reads icon and privacyPolicyUrl, which Claude Code's own manifest check doesn't know
// yet, so they live in this copy only. The icon is fixed on first submission: 512–2048 px square PNG.
const { commands, agents, ...manifest } = JSON.parse(readFileSync(join(root, '.claude-plugin/plugin.json'), 'utf8'))
const listing = { ...manifest, privacyPolicyUrl: 'https://domainiom.com/legal/privacy', icon: './.claude-plugin/icon.png' }
writeFileSync(join(out, '.claude-plugin/plugin.json'), `${JSON.stringify(listing, null, 2)}\n`)
cpSync(join(root, 'assets/logo.png'), join(out, '.claude-plugin/icon.png'))
cpSync(join(root, 'claude/commands'), join(out, 'commands'), { recursive: true })
cpSync(join(root, 'claude/agents'), join(out, 'agents'), { recursive: true })
cpSync(join(root, 'skills'), join(out, 'skills'), { recursive: true })
// The directory's policy check refuses install steps, shell and package commands, variables, settings
// and credentials file names, web addresses and emails anywhere but the top-level README, changelog and
// license, and flags README text about settings, credentials, hooks or agents. So this copy gets its own
// short README (directory/README.md) and leaves out README.tr.md and CHANGELOG.md.
cpSync(join(root, 'directory/README.md'), join(out, 'README.md'))
cpSync(join(root, 'LICENSE'), join(out, 'LICENSE'))

const ALLOWED = new Set(['.md', '.txt', '.json', '.yaml', '.yml', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', ''])
const walk = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name)
  return statSync(path).isDirectory() ? walk(path) : [path]
})
const files = walk(out)
const bad = files.filter((path) => !ALLOWED.has(extname(path).toLowerCase()) || (extname(path) === '' && !path.endsWith('LICENSE')))
const shebang = files.filter((path) => readFileSync(path).subarray(0, 2).toString() === '#!')
const textBytes = files.filter((path) => !/\.(png|jpe?g|gif|webp|ico)$/i.test(path)).reduce((sum, path) => sum + statSync(path).size, 0)
// The words and patterns the policy check is known to flag, outside the README and license.
const FLAGGED = [
  [/https?:\/\/|\bwww\.|mailto:|[\w.+-]+@[\w-]+\.[a-z]{2,}/i, 'web address or email'],
  [/\$\{?[A-Z][A-Z0-9_]{2,}\}?|\$\{[^}]*\}|&#\d+;/, 'variable or character code'],
  [/\b(npm|npx|pnpm|yarn|pip|brew|curl|wget|git clone|install(s|ed|ing)?|download(s|ed|ing)?|requirements)\b/i, 'install, download or package word'],
  [/\b[a-z0-9-]+(\.[a-z0-9-]+)*\.(com|net|org|io|co|app|dev|ai|tr|de|uk|ly|me|xyz|info|biz|shop|store|online|site|tech|us|eu|nl|fr|es|it)\b/i, 'domain name'],
  [/\.mcp\.json|settings(\.local)?\.json|\.toml\b|CLAUDE(\.local)?\.md|AGENTS\.md|--allowedTools|SessionStart|\bhooks?\b/i, 'settings file, agent file or hook'],
]
const flagged = files
  .filter((path) => /\.(md|txt|json|ya?ml)$/i.test(path) && !['README.md', '.claude-plugin/plugin.json'].includes(relative(out, path)))
  .flatMap((path) => readFileSync(path, 'utf8').split('\n').flatMap((line, index) =>
    FLAGGED.filter(([pattern]) => pattern.test(line)).map(([, what]) => `${relative(out, path)}:${index + 1} ${what}: ${line.trim().slice(0, 100)}`)))
if (bad.length || shebang.length || flagged.length || textBytes > 500 * 1024) {
  for (const path of bad) console.error(`  not allowed: ${relative(out, path)}`)
  for (const line of flagged) console.error(`  flagged: ${line}`)
  for (const path of shebang) console.error(`  starts with #!: ${relative(out, path)}`)
  if (textBytes > 500 * 1024) console.error(`  text files total ${Math.round(textBytes / 1024)} KiB (max 500)`)
  process.exit(1)
}
console.log(`  ${relative(root, out) || out}: ${files.length} files, ${Math.round(textBytes / 1024)} KiB of text`)
