#!/usr/bin/env node
/**
 * Lists app route `page.tsx` files by byte size (descending).
 * Run from package root: node scripts/list-route-sizes.cjs
 */
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..', 'app')

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name)
    const st = fs.statSync(p)
    if (st.isDirectory()) walk(p, acc)
    else if (name === 'page.tsx' || name === 'page.ts') acc.push(p)
  }
  return acc
}

const files = walk(root)
const rows = files.map((f) => ({
  file: path.relative(path.join(__dirname, '..'), f),
  bytes: fs.statSync(f).size,
}))
rows.sort((a, b) => b.bytes - a.bytes)

console.log('Top app routes by page module size (bytes):\n')
for (const r of rows.slice(0, 15)) {
  console.log(String(r.bytes).padStart(10), r.file)
}
console.log(`\nTotal page files: ${rows.length}`)
