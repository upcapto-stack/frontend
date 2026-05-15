#!/usr/bin/env node
/**
 * Regenerates the auto-generated block inside docs/HRMS_MFE_STRUCTURE_FLOW_ACCESS_GUIDE.md
 * between <!-- HRMS_GUIDE_AUTOGEN_START --> and <!-- HRMS_GUIDE_AUTOGEN_END -->.
 *
 * Run: node tools/generate-hrms-mfe-structure-guide.mjs
 * Or:  pnpm run docs:hrms-structure
 */

import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = join(import.meta.dirname, '..')
const HRMS = join(ROOT, 'packages/hrms-mfe')
const DOC = join(ROOT, 'docs/HRMS_MFE_STRUCTURE_FLOW_ACCESS_GUIDE.md')
const MARK_START = '<!-- HRMS_GUIDE_AUTOGEN_START -->'
const MARK_END = '<!-- HRMS_GUIDE_AUTOGEN_END -->'

function walkPages(dir, base = dir, out = []) {
  if (!existsSync(dir)) return out
  for (const name of readdirSync(dir)) {
    if (name === 'api' && dir === join(HRMS, 'src/app')) continue
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) walkPages(p, base, out)
    else if (name === 'page.tsx') out.push(p)
  }
  return out
}

function walkApiRoutes(dir, out = []) {
  if (!existsSync(dir)) return out
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) walkApiRoutes(p, out)
    else if (name === 'route.ts') out.push(p)
  }
  return out
}

function walkCoreApi(dir, out = []) {
  if (!existsSync(dir)) return out
  for (const name of readdirSync(dir)) {
    if (name === '__tests__') continue
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) walkCoreApi(p, out)
    else if (name.endsWith('.ts') && !name.endsWith('.d.ts')) out.push(p)
  }
  return out
}

/** Next.js route groups (segment) do not appear in URL */
function filePathToUrl(relFromApp) {
  const withoutPage = relFromApp.replace(/\/?page\.tsx$/, '')
  const parts = withoutPage.split('/').filter(Boolean)
  const urlParts = parts.filter((seg) => !(seg.startsWith('(') && seg.endsWith(')')))
  if (urlParts.length === 0) return '/'
  return '/' + urlParts.join('/')
}

function moduleKey(url) {
  if (url === '/') return '_home'
  return url.split('/').filter(Boolean)[0]
}

function analyzePage(content) {
  const lines = content.split('\n').length
  let exportName = '—'
  const m1 = content.match(/export\s+default\s+function\s+(\w+)/)
  const m2 = content.match(/export\s+default\s+function\s*\(/)
  if (m1) exportName = m1[1]
  else if (m2) exportName = '(anonymous)'
  const titleM =
    content.match(/title:\s*['"]([^'"]+)['"]/) ||
    content.match(/title:\s*`([^`]+)`/) ||
    content.match(/<h1[^>]*>([^<]{1,120})<\/h1>/i)
  const title = titleM ? titleM[1].replace(/\s+/g, ' ').trim().slice(0, 100) : '—'
  const todo = (content.match(/\bTODO\b/gi) || []).length
  const hasAlert = /\balert\s*\(/.test(content)
  const hasRQ = /useQuery|useMutation|useInfiniteQuery/.test(content)
  const hasFetch = /fetch\s*\(|fetchWithBrowserAuth|axios\./.test(content)
  const useClient = /^['"]use client['"]/m.test(content)
  const signals = []
  if (useClient) signals.push('use client')
  if (hasRQ) signals.push('React Query')
  if (hasFetch) signals.push('fetch/API')
  if (hasAlert) signals.push('alert()')
  if (todo) signals.push(`TODO×${todo}`)
  if (lines < 45 && !hasFetch && !hasRQ && todo === 0) signals.push('minimal UI')
  return { lines, exportName, title, signals: signals.length ? signals.join('; ') : '—' }
}

function analyzeApiRoute(content) {
  const lines = content.split('\n').length
  const verbs = new Set()
  const re = /export\s+async\s+function\s+(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\b/g
  let m
  while ((m = re.exec(content))) verbs.add(m[1])
  const v = [...verbs].sort()
  return { lines, verbs: v.length ? v.join(', ') : '—' }
}

function escCell(s) {
  return String(s).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ')
}

function buildAutogen() {
  const appDir = join(HRMS, 'src/app')
  const pageFiles = walkPages(appDir).sort()
  const rows = []
  for (const abs of pageFiles) {
    const rel = relative(join(HRMS, 'src/app'), abs).replace(/\\/g, '/')
    const content = readFileSync(abs, 'utf8')
    const url = filePathToUrl(rel)
    const mod = moduleKey(url)
    const a = analyzePage(content)
    rows.push({ rel, url, mod, ...a })
  }

  const byMod = new Map()
  for (const r of rows) {
    if (!byMod.has(r.mod)) byMod.set(r.mod, [])
    byMod.get(r.mod).push(r)
  }
  for (const [, list] of byMod) list.sort((a, b) => a.url.localeCompare(b.url))

  const apiDir = join(HRMS, 'src/app/api')
  const apiFiles = walkApiRoutes(apiDir).sort()
  const apiRows = []
  for (const abs of apiFiles) {
    const rel = relative(apiDir, abs).replace(/\\/g, '/')
    const content = readFileSync(abs, 'utf8')
    const seg = rel.split('/')[0] || '—'
    const a = analyzeApiRoute(content)
    apiRows.push({ rel: `api/${rel}`, seg, ...a })
  }
  const bySeg = new Map()
  for (const r of apiRows) {
    if (!bySeg.has(r.seg)) bySeg.set(r.seg, [])
    bySeg.get(r.seg).push(r)
  }
  for (const [, list] of bySeg) list.sort((a, b) => a.rel.localeCompare(b.rel))

  const coreDir = join(HRMS, 'src/core/api')
  const coreFiles = walkCoreApi(coreDir).sort()
  const coreRows = coreFiles.map((abs) => {
    const rel = relative(HRMS, abs).replace(/\\/g, '/')
    const content = readFileSync(abs, 'utf8')
    const lines = content.split('\n').length
    return { rel, lines }
  })

  const iso = new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC'
  const totalLines = rows.reduce((s, r) => s + r.lines, 0)

  const chunks = []
  chunks.push(`## 5) Auto-generated UI page catalogue`)
  chunks.push('')
  chunks.push(`**Generated:** \`${iso}\` · **Command:** \`pnpm run docs:hrms-structure\``)
  chunks.push('')
  chunks.push('This section is the **single source of truth** for how many pages exist, which file backs each URL, and quick **implementation signals** (client component, data fetching, TODOs). Regenerate after adding or changing routes.')
  chunks.push('')
  chunks.push('### 5.0 Totals')
  chunks.push('')
  chunks.push('| Metric | Value |')
  chunks.push('|--------|-------|')
  chunks.push(`| \`page.tsx\` count (excl. \`api/\`) | **${rows.length}** |`)
  chunks.push(`| Sum of line counts (all those files) | **${totalLines}** |`)
  chunks.push(`| \`app/api/**/route.ts\` count | **${apiRows.length}** |`)
  chunks.push(`| \`src/core/api/**/*.ts\` (excl. \`__tests__\`) | **${coreRows.length}** |`)
  chunks.push('')

  chunks.push('### 5.0.1 Summary by module (first URL segment)')
  chunks.push('')
  chunks.push('| Module | Pages | Total lines |')
  chunks.push('|--------|------:|------------:|')
  const modKeys = [...byMod.keys()].sort((a, b) => {
    if (a === '_home') return -1
    if (b === '_home') return 1
    return a.localeCompare(b)
  })
  for (const k of modKeys) {
    const list = byMod.get(k)
    const sumL = list.reduce((s, r) => s + r.lines, 0)
    const label = k === '_home' ? '`/` (home)' : `\`${k}\``
    chunks.push(`| ${label} | ${list.length} | ${sumL} |`)
  }
  chunks.push('')

  for (const k of modKeys) {
    const list = byMod.get(k)
    const slug = k === '_home' ? 'home' : k.replace(/[^a-z0-9_-]/gi, '-')
    const title = k === '_home' ? 'Root URL / (dashboard home)' : `Module: ${k}`
    chunks.push(`### 5.${slug}: ${title} (${list.length} pages)`)
    chunks.push('')
    chunks.push('| URL | File | Lines | `export default` | Title / hint | Signals |')
    chunks.push('|-----|------|------:|--------------------|----------------|---------|')
    for (const r of list) {
      chunks.push(
        `| \`${escCell(r.url)}\` | \`${escCell('src/app/' + r.rel)}\` | ${r.lines} | \`${escCell(r.exportName)}\` | ${escCell(r.title)} | ${escCell(r.signals)} |`
      )
    }
    chunks.push('')
  }

  chunks.push(`---`)
  chunks.push('')
  chunks.push(`## 6) Auto-generated BFF / API route catalogue (\`src/app/api\`)`)
  chunks.push('')
  chunks.push('Each row is one `route.ts`. **HTTP verbs** are parsed from `export async function GET` / `POST` / etc.')
  chunks.push('')

  chunks.push('### 6.0 API totals by first segment')
  chunks.push('')
  chunks.push('| Segment | `route.ts` files | Total lines |')
  chunks.push('|---------|-----------------:|------------:|')
  const segKeys = [...bySeg.keys()].sort()
  for (const s of segKeys) {
    const list = bySeg.get(s)
    const sumL = list.reduce((acc, r) => acc + r.lines, 0)
    chunks.push(`| \`${escCell(s)}\` | ${list.length} | ${sumL} |`)
  }
  chunks.push('')

  for (const s of segKeys) {
    const list = bySeg.get(s)
    chunks.push(`### 6.${s.replace(/[^a-z0-9_-]/gi, '-')}: \`${s}\` (${list.length} handlers)`)
    chunks.push('')
    chunks.push('| Relative path | Lines | Exported verbs |')
    chunks.push('|-----------------|------:|----------------|')
    for (const r of list) {
      chunks.push(`| \`${escCell(r.rel)}\` | ${r.lines} | ${escCell(r.verbs)} |`)
    }
    chunks.push('')
  }

  chunks.push(`---`)
  chunks.push('')
  chunks.push(`## 7) Auto-generated client API files (\`src/core/api\`)`)
  chunks.push('')
  chunks.push('| File | Lines |')
  chunks.push('|------|------:|')
  for (const r of coreRows) {
    chunks.push(`| \`${escCell(r.rel)}\` | ${r.lines} |`)
  }
  chunks.push('')

  return chunks.join('\n')
}

function main() {
  const autogen = buildAutogen()
  let doc = readFileSync(DOC, 'utf8')
  if (!doc.includes(MARK_START) || !doc.includes(MARK_END)) {
    console.error('Doc missing markers:', MARK_START, '/', MARK_END)
    console.error('Append markers to docs/HRMS_MFE_STRUCTURE_FLOW_ACCESS_GUIDE.md around the auto block.')
    process.exit(1)
  }
  const before = doc.slice(0, doc.indexOf(MARK_START) + MARK_START.length)
  const after = doc.slice(doc.indexOf(MARK_END))
  const next = `${before}\n\n${autogen}\n\n${after}`
  writeFileSync(DOC, next, 'utf8')
  console.log('Updated', DOC)
}

main()
