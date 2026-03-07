#!/usr/bin/env node
/**
 * Test leave API: backend URLs that proxy tries, then frontend proxy.
 * Run from repo root: node packages/hrms-mfe/scripts/test-leave-api.mjs
 * Or from hrms-mfe: node scripts/test-leave-api.mjs
 */
import { readFileSync, existsSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

function loadEnv() {
  const paths = [
    resolve(__dirname, '../.env.local'),
    resolve(__dirname, '../../.env.local'),
    resolve(__dirname, '../../../.env.local'),
  ]
  for (const p of paths) {
    if (!existsSync(p)) continue
    const content = readFileSync(p, 'utf8')
    const env = {}
    content.split('\n').forEach((line) => {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/)
      if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '').trim()
    })
    return env
  }
  return {}
}

const env = loadEnv()
const BASE = env.NEXT_PUBLIC_API_BASE_URL || 'http://k8s-ingressn-ingressn-3df442ea60-74e6b4f94ffda83f.elb.ap-south-1.amazonaws.com'
const baseClean = BASE.replace(/\/+$/, '')
const withApi = baseClean.endsWith('/api') ? baseClean : `${baseClean}/api`
const withoutApi = baseClean.replace(/\/api\/?$/, '')

const urls = [
  `${withApi}/hr/leave-requests?page=1&limit=5`,
  `${withApi}/hr/leave/requests?page=1&limit=5`,
  `${withApi}/hr/leaves?page=1&limit=5`,
  `${withoutApi}/hr/leave-requests?page=1&limit=5`,
  `${withoutApi}/hr/leaves?page=1&limit=5`,
]

console.log('Backend base:', BASE)
console.log('Testing backend leave endpoints (no auth):\n')

for (const url of urls) {
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(10000),
    })
    const status = res.status
    const ok = status >= 200 && status < 300
    let body = ''
    try {
      body = await res.text()
      if (body.length > 120) body = body.slice(0, 120) + '...'
    } catch (_) {}
    console.log(`${ok ? '✅' : '❌'} ${status}  ${url}`)
    if (body && !ok) console.log(`   Body: ${body}`)
  } catch (err) {
    console.log(`❌ ERR   ${url}`)
    console.log(`   ${err.message}`)
  }
}

console.log('\n--- Testing frontend proxy (GET /api/attendance/leave) ---')
console.log('If hrms-mfe is running on port 3002, run:')
console.log('  curl -s -o /dev/null -w "%{http_code}\\n" "http://localhost:3002/api/attendance/leave?page=1&limit=5"')
console.log('Or open in browser: http://localhost:3002/leaves')
process.exit(0)
