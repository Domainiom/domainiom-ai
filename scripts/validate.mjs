#!/usr/bin/env node
// Checks the repo without dependencies: Agent Skills frontmatter (agentskills.io), links between skill
// files, JSON manifests, and that every manifest carries the same version and server URL.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const fail = (where, message) => errors.push(`${where}: ${message}`)
const read = (path) => readFileSync(join(root, path), 'utf8')
const json = (path) => {
  try { return JSON.parse(read(path)) } catch (error) { fail(path, `invalid JSON (${error.message})`); return {} }
}

const SERVER = 'https://api.domainiom.com/mcp'
const ALLOWED = new Set(['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools'])

// Skills
for (const dir of readdirSync(join(root, 'skills'))) {
  const path = `skills/${dir}/SKILL.md`
  if (!statSync(join(root, 'skills', dir)).isDirectory()) continue
  if (!existsSync(join(root, path))) { fail(path, 'missing'); continue }
  const text = read(path)
  const match = text.match(/^---\n([\s\S]*?)\n---\n/)
  if (!match) { fail(path, 'no frontmatter'); continue }
  const fields = {}
  let current = null
  for (const line of match[1].split('\n')) {
    const top = line.match(/^([a-z-]+):\s*(.*)$/)
    if (top) { current = top[1]; fields[current] = top[2] } else if (current && line.startsWith('  ')) fields[current] += `\n${line}`
  }
  for (const key of Object.keys(fields)) if (!ALLOWED.has(key)) fail(path, `frontmatter key "${key}" is not portable`)
  const name = fields.name ?? ''
  if (name !== dir) fail(path, `name "${name}" must match the folder "${dir}"`)
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) fail(path, 'name must be lowercase letters, digits and single hyphens, ≤64')
  const description = (fields.description ?? '').trim()
  if (!description) fail(path, 'description missing')
  if (description.length > 1024) fail(path, `description is ${description.length} characters (max 1024)`)
  const lines = text.split('\n').length
  if (lines > 500) fail(path, `${lines} lines (keep under 500; move detail to references/)`)
  for (const [, target] of text.matchAll(/\]\(((?!https?:)[^)#]+\.md)\)/g)) {
    if (!existsSync(join(root, 'skills', dir, target))) fail(path, `broken link ${target}`)
  }
}

// Manifests
const versions = {
  'plugin.json': json('plugin.json').version,
  '.claude-plugin/plugin.json': json('.claude-plugin/plugin.json').version,
  'gemini-extension.json': json('gemini-extension.json').version,
  'server.json': json('server.json').version,
}
if (new Set(Object.values(versions)).size !== 1) fail('manifests', `versions differ: ${JSON.stringify(versions)}`)
json('.claude-plugin/marketplace.json')

const urls = {
  'mcp.json': json('mcp.json').mcpServers?.domainiom?.url,
  '.claude-plugin/plugin.json': json('.claude-plugin/plugin.json').mcpServers?.domainiom?.url,
  'gemini-extension.json': json('gemini-extension.json').mcpServers?.domainiom?.httpUrl,
  'server.json': json('server.json').remotes?.[0]?.url,
}
for (const [path, url] of Object.entries(urls)) if (url !== SERVER) fail(path, `server URL is ${url}, expected ${SERVER}`)
for (const file of readdirSync(join(root, 'configs'))) {
  if (file.endsWith('.json')) json(`configs/${file}`)
  if (!read(`configs/${file}`).includes(SERVER)) fail(`configs/${file}`, 'does not point at the Domainiom server')
}

if (errors.length) {
  console.error(`✘ ${errors.length} problem(s):\n${errors.map((error) => `  - ${error}`).join('\n')}`)
  process.exit(1)
}
console.log('✔ skills, manifests and configs are valid')
