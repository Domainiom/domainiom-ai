#!/usr/bin/env node
// Builds dist/openai/domainiom.zip for the OpenAI plugin directory (platform.openai.com/plugins).
// The repo's own plugin.json and mcp.json stay schema-clean for every app; the OpenAI listing, review
// cases and sign-in details from openai/listing.json are merged into copies inside the ZIP only.
// Pass --check to validate without writing the ZIP.
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (path) => JSON.parse(readFileSync(join(root, path), 'utf8'))
const plugin = read('plugin.json')
const mcp = read('mcp.json')
const listing = read('openai/listing.json')
const API = 'https://api.domainiom.com'

const errors = []
const fail = (message) => errors.push(message)
const text = (key, max, required = true) => {
  const value = listing.interface[key]
  if (value === undefined) { if (required) fail(`interface.${key} is required`); return }
  if (typeof value !== 'string' || !value.trim()) fail(`interface.${key} must be text`)
  else if (value.length > max) fail(`interface.${key} is ${value.length} characters (max ${max})`)
}

const ui = listing.interface ?? {}
text('displayName', 30)
text('shortDescription', 30)
text('longDescription', 4000)
text('developerName', 80)
text('category', 80)
for (const key of ['websiteURL', 'supportURL', 'privacyPolicyURL', 'termsOfServiceURL']) {
  text(key, 1024)
  if (ui[key] && !ui[key].startsWith('https://')) fail(`interface.${key} must be an HTTPS address`)
}
const prompts = [].concat(ui.defaultPrompt ?? [])
if (prompts.length > 3) fail('interface.defaultPrompt takes at most three prompts')
if (new Set(prompts).size !== prompts.length) fail('interface.defaultPrompt must not repeat')
for (const prompt of prompts) if (prompt.length > 128) fail(`defaultPrompt "${prompt.slice(0, 30)}…" is over 128 characters`)
const capabilities = ui.capabilities ?? []
if (capabilities.length > 20) fail('interface.capabilities takes at most 20 items')
for (const item of capabilities) if (item.length > 120) fail(`capability "${item.slice(0, 30)}…" is over 120 characters`)
for (const key of ['brandColor', 'brandColorDark']) if (ui[key] && !/^#[0-9A-Fa-f]{6}$/.test(ui[key])) fail(`interface.${key} must be #RRGGBB`)
const icons = ['logo', 'composerIcon', 'logoDark', 'composerIconDark'].filter((key) => ui[key])
if (!ui.logo) fail('interface.logo is required')
if (!ui.composerIcon) fail('interface.composerIcon is required')
for (const key of icons) {
  const path = ui[key]
  if (!path.startsWith('./')) fail(`interface.${key} must start with ./`)
  else if (!/\.(png|jpe?g|webp|svg)$/i.test(path)) fail(`interface.${key} must be PNG, JPEG, WebP or SVG`)
  else if (!existsSync(join(root, path))) fail(`interface.${key} points to a missing file ${path}`)
  else if (statSync(join(root, path)).size > 5 * 1024 * 1024) fail(`interface.${key} is over 5 MiB`)
}

const cases = listing.review?.test_cases ?? {}
if ((cases.positive ?? []).length < 5) fail('review needs five positive test cases')
if ((cases.negative ?? []).length < 3) fail('review needs three negative test cases')
for (const [kind, list] of Object.entries(cases)) {
  for (const [index, item] of list.entries()) {
    const where = `review.test_cases.${kind}[${index}]`
    if (!item.description || !item.prompt) fail(`${where} needs a description and a prompt`)
    if (kind === 'positive' && (!item.tools_triggered?.length || !item.expected_behavior)) fail(`${where} needs tools_triggered and expected_behavior`)
  }
}
for (const key of ['test_credentials', 'reviewer_instructions']) if (listing.review?.[key] !== undefined) fail(`review.${key} is rejected in the ZIP; enter it in the dashboard`)

if (errors.length) {
  console.error(`OpenAI package: ${errors.length} problem(s)\n${errors.map((error) => `  - ${error}`).join('\n')}`)
  process.exit(1)
}
if (!listing.review?.demo_recording_url) console.warn('  note: review.demo_recording_url is empty; add the demo video link before you submit')
if (process.argv.includes('--check')) { console.log('OpenAI package: OK'); process.exit(0) }

const out = join(root, 'dist', 'openai')
const stage = join(out, 'domainiom')
rmSync(out, { recursive: true, force: true })
mkdirSync(stage, { recursive: true })

const server = mcp.mcpServers.domainiom
writeFileSync(join(stage, 'plugin.json'), `${JSON.stringify({ ...plugin, extensions: { 'com.openai': listing } }, null, 2)}\n`)
writeFileSync(join(stage, 'mcp.json'), `${JSON.stringify({
  ...mcp,
  mcpServers: {
    domainiom: {
      ...server,
      extensions: {
        'com.openai': {
          auth: { type: 'oauth', authorizationUrl: `${API}/authorize`, tokenUrl: `${API}/token`, registrationUrl: `${API}/register`, client: { mode: 'dcr' } },
        },
      },
    },
  },
}, null, 2)}\n`)
for (const path of ['skills', 'assets', 'LICENSE', 'README.md']) cpSync(join(root, path), join(stage, path), { recursive: true })

execFileSync('zip', ['-qr', '../domainiom.zip', '.', '-x', '*.DS_Store'], { cwd: stage })
rmSync(stage, { recursive: true, force: true })
console.log('  dist/openai/domainiom.zip')
