#!/usr/bin/env node
/**
 * Writes docs/generated/PART_06b_shell_pages_redirect_vs_native.md by scanning
 * packages/shell/app/.../page.tsx (code heuristics; re-run after large edits).
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SHELL = path.join(ROOT, 'packages', 'shell')
const OUT = path.join(ROOT, 'docs', 'generated', 'PART_06b_shell_pages_redirect_vs_native.md')

const SKIP_DIR_NAMES = new Set(['node_modules', '.git', '.next', 'dist', '.turbo', 'coverage'])

/**
 * @param {string} rootDir
 * @param {string} dir
 * @param {(rel: string) => void} onFile
 */
function walk(rootDir, dir, onFile) {
  let entries
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true })
  } catch {
    return
  }
  for (const e of entries) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (SKIP_DIR_NAMES.has(e.name)) continue
      walk(rootDir, full, onFile)
    } else if (e.isFile()) {
      const rel = path.relative(rootDir, full).split(path.sep).join('/')
      onFile(rel)
    }
  }
}

/**
 * @param {string} src
 * @param {string} relPath app/.../page.tsx
 */
function classify(src, relPath) {
  if (/\bHRMSRedirect\b|@\/lib\/hrms-redirect|hrms-redirect/.test(src)) {
    return {
      bucket: 'hrms_redirect',
      note: 'Uses `HRMSRedirect` (client handoff to HRMS MFE).',
    }
  }
  const hardNav =
    /\bwindow\.location\.(?:href\s*=|assign\s*\(|replace\s*\()/.test(src) ||
    /\blocation\.(?:href\s*=|assign\s*\(|replace\s*\()/.test(src)
  const micro =
    /\bappendShellAuthToCrossOriginUrl\b/.test(src) ||
    /\bbuildMicroserviceUrl\b/.test(src) ||
    /\bbuildMicroserviceUrlWithToken\b/.test(src)
  if (hardNav && micro) {
    return {
      bucket: 'cross_origin_microservice_nav',
      note: 'Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append.',
    }
  }
  if (hardNav && /getHRMSUrl|getFinancialUrl|getInventoryUrl|getSalesUrl|getCrmUrl|getShellUrl/.test(src)) {
    return {
      bucket: 'cross_origin_microservice_nav',
      note: 'Hard navigation with `get*Url` helpers from `microservice-urls` (typical MFE handoff).',
    }
  }
  if (/\[\.\.\.path\]|\[\[\.\.\.path\]\]/.test(relPath)) {
    return {
      bucket: 'likely_catch_all_bridge',
      note: 'Catch-all route segment; if not matched above, treat as bridge-like and verify file.',
    }
  }
  return {
    bucket: 'native_shell_ui',
    note: 'No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`).',
  }
}

function main() {
  /** @type {string[]} */
  const pages = []
  walk(SHELL, SHELL, (rel) => {
    if (!rel.endsWith('/page.tsx') || !rel.startsWith('app/')) return
    pages.push(rel)
  })
  pages.sort((a, b) => a.localeCompare(b))

  /** @type {Record<string, { rel: string; note: string }[]>} */
  const byBucket = {}
  for (const rel of pages) {
    const full = path.join(SHELL, rel)
    const src = fs.readFileSync(full, 'utf8')
    const { bucket, note } = classify(src, rel)
    if (!byBucket[bucket]) byBucket[bucket] = []
    byBucket[bucket].push({ rel, note })
  }

  const order = [
    'hrms_redirect',
    'cross_origin_microservice_nav',
    'likely_catch_all_bridge',
    'native_shell_ui',
  ]

  const lines = []
  lines.push('# Part 06b — Shell `page.tsx`: redirect vs native (heuristic)')
  lines.push('')
  lines.push('**Method:** Node scan of `packages/shell/app/**/page.tsx` via `tools/generate-shell-page-classification.mjs`.')
  lines.push('**Epistemic mark:** heuristics only — open the file when behavior must be legally exact (same-origin `router.push` vs hard navigation).')
  lines.push('')
  lines.push(`**Generated at:** ${new Date().toISOString()}`)
  lines.push(`**Total pages:** ${pages.length}`)
  lines.push('')
  lines.push('## Histogram')
  lines.push('')
  lines.push('| Bucket | Count |')
  lines.push('|--------|------:|')
  for (const b of order) {
    const n = byBucket[b]?.length ?? 0
    lines.push(`| \`${b}\` | ${n} |`)
  }
  lines.push('')
  lines.push('## Tables by bucket')
  lines.push('')
  for (const b of order) {
    const rows = byBucket[b]
    if (!rows?.length) continue
    lines.push(`### ${b}`)
    lines.push('')
    lines.push('| App-relative path | Note |')
    lines.push('|-------------------|------|')
    for (const { rel, note } of rows) {
      lines.push(`| \`${rel}\` | ${note.replace(/\|/g, '\\|')} |`)
    }
    lines.push('')
  }

  fs.writeFileSync(OUT, lines.join('\n'), 'utf8')
  console.log('Wrote', OUT)
}

main()
