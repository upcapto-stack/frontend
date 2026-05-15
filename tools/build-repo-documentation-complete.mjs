#!/usr/bin/env node
/**
 * Builds docs/REPO_DOCUMENTATION_COMPLETE.md — one file combining:
 * 1) Full generated system documentation (master + all PART_*.md via merge script)
 * 2) Every narrative `*.md` at `docs/` root (except this output file), sorted
 * 3) `docs/generated/FLOW_LEVEL_SYSTEM_BEHAVIOR_CODE_TRUTH.md` when present
 *
 * Large machine lists (SOURCE_FILE_MANIFEST.txt, MANIFEST_*.txt) are not inlined;
 * they remain under docs/generated/ and are referenced from the embedded system doc.
 *
 * Run: pnpm run docs:repo-complete (runs merge first)
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DOCS = path.join(ROOT, 'docs')
const GEN = path.join(DOCS, 'generated')
const MERGED = path.join(GEN, 'FULL_SYSTEM_DOCUMENTATION_COMPLETE.md')
const OUT = path.join(DOCS, 'REPO_DOCUMENTATION_COMPLETE.md')
const FLOW_NARRATIVE = path.join(GEN, 'FLOW_LEVEL_SYSTEM_BEHAVIOR_CODE_TRUTH.md')

const OUT_BASENAME = path.basename(OUT)

/**
 * @param {string} dir
 * @returns {string[]}
 */
function listMarkdownAtDocsRoot(dir) {
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile() && e.name.endsWith('.md') && e.name !== OUT_BASENAME)
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b))
}

function readJson(p) {
  return JSON.parse(fs.readFileSync(p, 'utf8'))
}

function main() {
  if (!fs.existsSync(MERGED)) {
    console.error('Missing merged file:', MERGED, '— run: node tools/merge-full-system-documentation.mjs')
    process.exit(1)
  }

  const pkg = readJson(path.join(ROOT, 'package.json'))
  const chunks = []

  chunks.push('# Repository documentation — single file')
  chunks.push('')
  chunks.push(
    'This file is **machine-assembled**. It combines the full **generated system documentation** (architecture, manifests index, every `PART_*.md` chunk including supplements) with **every** narrative `*.md` at the `docs/` root (sorted by filename), then the **flow-level** narrative under `docs/generated/` when present.',
  )
  chunks.push('')
  chunks.push('**Not inlined (too large):** raw `SOURCE_FILE_MANIFEST.txt` and per-package `MANIFEST_*.txt` line lists under `docs/generated/` — clone the repo and open those files, or run `pnpm run docs:manifests` to refresh them.')
  chunks.push('')
  chunks.push(`**Repository (package.json):** \`${pkg.name}\` · v${pkg.version ?? '0.0.0'}`)
  if (Array.isArray(pkg.workspaces)) {
    chunks.push(`**Workspaces:** ${pkg.workspaces.map((w) => `\`${w}\``).join(', ')}`)
  }
  chunks.push('')
  chunks.push(`**Built at:** ${new Date().toISOString()}`)
  chunks.push('')
  chunks.push('---')
  chunks.push('')
  chunks.push('## Part A — Generated system documentation (full merge)')
  chunks.push('')
  chunks.push(fs.readFileSync(MERGED, 'utf8').trim())
  chunks.push('')
  chunks.push('---')
  chunks.push('')
  chunks.push('## Part B — Narrative documentation (`docs/*.md`, alphabetical)')
  chunks.push('')

  const narrativeNames = listMarkdownAtDocsRoot(DOCS)
  if (!narrativeNames.length) {
    chunks.push('_No narrative markdown files found at `docs/` root._')
    chunks.push('')
  }
  for (const name of narrativeNames) {
    const fp = path.join(DOCS, name)
    chunks.push(`### B — ${name}`)
    chunks.push('')
    chunks.push(fs.readFileSync(fp, 'utf8').trim())
    chunks.push('')
    chunks.push('---')
    chunks.push('')
  }

  if (fs.existsSync(FLOW_NARRATIVE)) {
    chunks.push('## Part C — Flow-level behavior narrative (`docs/generated/`)')
    chunks.push('')
    chunks.push(
      'The following file lives under `docs/generated/` but is **not** part of the `PART_00`–`PART_12` merge; it is appended here so one export contains flow-traced behavior notes.',
    )
    chunks.push('')
    chunks.push('### C — FLOW_LEVEL_SYSTEM_BEHAVIOR_CODE_TRUTH.md')
    chunks.push('')
    chunks.push(fs.readFileSync(FLOW_NARRATIVE, 'utf8').trim())
    chunks.push('')
    chunks.push('---')
    chunks.push('')
  }

  const text = chunks.join('\n').replace(/\n---(\n)*$/, '\n')
  fs.writeFileSync(OUT, text, 'utf8')
  console.log('Wrote', OUT)
  console.log('Narrative files merged:', narrativeNames.length)
  const lines = text.split('\n').length
  console.log('Approx lines:', lines)
}

main()
