#!/usr/bin/env node
/**
 * Recovers segment bodies from `docs/generated/FULL_SYSTEM_DOCUMENTATION_COMPLETE.md`
 * (split on `<!-- source: filename -->` markers) into `docs/generated/<filename>`.
 *
 * Usage: node tools/split-full-system-documentation-complete.mjs
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const GEN = path.join(ROOT, 'docs', 'generated')
const COMPLETE = path.join(GEN, 'FULL_SYSTEM_DOCUMENTATION_COMPLETE.md')

function main() {
  if (!fs.existsSync(COMPLETE)) {
    console.error('Missing:', COMPLETE)
    process.exit(1)
  }
  const text = fs.readFileSync(COMPLETE, 'utf8')
  const markerRe = /\n<!-- source: ([^>]+) -->\n\n/g
  /** @type {{ name: string, contentStart: number }[]} */
  const hits = []
  let m
  while ((m = markerRe.exec(text)) !== null) {
    hits.push({ name: m[1], contentStart: m.index + m[0].length })
  }
  if (!hits.length) {
    console.error('No <!-- source: ... --> markers found')
    process.exit(1)
  }

  for (let i = 0; i < hits.length; i++) {
    const { name, contentStart } = hits[i]
    const sep = i + 1 < hits.length ? text.indexOf('\n\n---\n\n<!-- source:', contentStart) : -1
    const rawEnd = sep === -1 ? text.length : sep
    let body = text.slice(contentStart, rawEnd).trimEnd()
    if (sep === -1) body = body.replace(/\n\n---\s*$/, '').trimEnd()

    const outPath = path.join(GEN, name)
    fs.writeFileSync(outPath, body + '\n', 'utf8')
    console.log('Wrote', outPath)
  }
}

main()
