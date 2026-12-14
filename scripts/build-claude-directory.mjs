#!/usr/bin/env node
// Builds the Claude plugin directory copy of this repo into the folder given as the first argument
// (default dist/claude-directory). The directory accepts only Markdown, text, JSON, YAML and images
// from unverified organizations, and reads commands/ and agents/ as Claude Code's own, so this copy
// holds just the Claude Code plugin: its manifest, commands, subagent, skills and docs. The GitHub
// workflow publishes it to the claude-directory branch on every push to main.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = resolve(process.argv[2] ?? join(root, 'dist', 'claude-directory'))
const REPO = 'https://github.com/Domainiom/domainiom-ai'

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
const READMES = ['README.md', 'README.tr.md']
for (const file of ['LICENSE', 'CHANGELOG.md', ...READMES]) cpSync(join(root, file), join(out, file))

// Links to files this copy leaves out point at main on GitHub instead.
for (const file of READMES) {
  const text = readFileSync(join(root, file), 'utf8').replace(/\]\((?!https?:|mailto:|#)([^)#\s]+)(#[^)\s]*)?\)/g, (match, target, hash = '') => {
    if (existsSync(join(out, target))) return match
    const kind = existsSync(join(root, target)) && statSync(join(root, target)).isDirectory() ? 'tree' : 'blob'
    return `](${REPO}/${kind}/main/${target.replace(/^\.\//, '')}${hash})`
  })
  writeFileSync(join(out, file), text)
}

const ALLOWED = new Set(['.md', '.txt', '.json', '.yaml', '.yml', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', ''])
const walk = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name)
  return statSync(path).isDirectory() ? walk(path) : [path]
})
const files = walk(out)
const bad = files.filter((path) => !ALLOWED.has(extname(path).toLowerCase()) || (extname(path) === '' && !path.endsWith('LICENSE')))
const shebang = files.filter((path) => readFileSync(path).subarray(0, 2).toString() === '#!')
const textBytes = files.filter((path) => !/\.(png|jpe?g|gif|webp|ico)$/i.test(path)).reduce((sum, path) => sum + statSync(path).size, 0)
if (bad.length || shebang.length || textBytes > 500 * 1024) {
  for (const path of bad) console.error(`  not allowed: ${relative(out, path)}`)
  for (const path of shebang) console.error(`  starts with #!: ${relative(out, path)}`)
  if (textBytes > 500 * 1024) console.error(`  text files total ${Math.round(textBytes / 1024)} KiB (max 500)`)
  process.exit(1)
}
console.log(`  ${relative(root, out) || out}: ${files.length} files, ${Math.round(textBytes / 1024)} KiB of text`)
