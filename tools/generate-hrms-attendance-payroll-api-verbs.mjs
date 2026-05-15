#!/usr/bin/env node
/**
 * Writes docs/generated/PART_07b_hrms_attendance_payroll_api_verbs.md — exported HTTP verbs
 * per Next Route Handler under `src/app/api/attendance/**` and `src/app/api/payroll/**`.
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const HRMS = path.join(ROOT, 'packages', 'hrms-mfe')
const API_ROOT = path.join(HRMS, 'src', 'app', 'api')
const OUT = path.join(ROOT, 'docs', 'generated', 'PART_07b_hrms_attendance_payroll_api_verbs.md')

const SKIP_DIR_NAMES = new Set(['node_modules', '.git', '.next', 'dist', '.turbo', 'coverage'])

function walk(dir, onFile) {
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
      walk(full, onFile)
    } else if (e.isFile() && e.name === 'route.ts') {
      onFile(full)
    }
  }
}

/** @param {string} text */
function extractVerbs(text) {
  const verbs = new Set()
  const re = /export\s+async\s+function\s+(GET|POST|PUT|PATCH|DELETE)\s*\(/g
  let m
  while ((m = re.exec(text)) !== null) {
    verbs.add(m[1])
  }
  const re2 = /export\s+function\s+(GET|POST|PUT|PATCH|DELETE)\s*\(/g
  while ((m = re2.exec(text)) !== null) {
    verbs.add(m[1])
  }
  return [...verbs].sort()
}

function main() {
  if (!fs.existsSync(API_ROOT)) {
    console.error('Missing', API_ROOT)
    process.exit(1)
  }

  /** @type {{ segment: string; apiTail: string; verbs: string[] }[]} */
  const rows = []

  for (const segment of ['attendance', 'payroll']) {
    const base = path.join(API_ROOT, segment)
    if (!fs.existsSync(base)) continue
    walk(base, (full) => {
      const rel = path.relative(API_ROOT, full).split(path.sep).join('/')
      const text = fs.readFileSync(full, 'utf8')
      const verbs = extractVerbs(text)
      const apiTail = rel.replace(/\/route\.ts$/, '')
      rows.push({ segment, apiTail, verbs })
    })
  }

  rows.sort((a, b) => a.apiTail.localeCompare(b.apiTail))

  const lines = []
  lines.push('# Part 07b — HRMS attendance + payroll API verbs')
  lines.push('')
  lines.push('**Method:** `tools/generate-hrms-attendance-payroll-api-verbs.mjs` scans `packages/hrms-mfe/src/app/api/{attendance,payroll}/**/route.ts` and lists exported `GET` / `POST` / `PUT` / `PATCH` / `DELETE` handlers (regex on source).')
  lines.push('**Gap:** dynamic re-exports, barrel files, or non-standard handler shapes are not modeled.')
  lines.push('')
  lines.push(`**Generated at:** ${new Date().toISOString()}`)
  lines.push(`**Routes scanned:** ${rows.length}`)
  lines.push('')
  lines.push('## Verb map')
  lines.push('')
  lines.push('| Area | API tail (`src/app/api/…`) | Verbs |')
  lines.push('|------|------------------------------|-------|')
  for (const { segment, apiTail, verbs } of rows) {
    const v = verbs.length ? verbs.join(', ') : '*(none detected)*'
    lines.push(`| \`${segment}\` | \`${apiTail}\` | ${v} |`)
  }
  lines.push('')

  fs.writeFileSync(OUT, lines.join('\n'), 'utf8')
  console.log('Wrote', OUT)
}

main()
