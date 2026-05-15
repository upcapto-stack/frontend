#!/usr/bin/env node
/**
 * Smoke-test: login → GET /api/financial/reports/pl?month=YYYY-MM
 *
 * Usage (from repo root or this package):
 *   FINANCIAL_TEST_EMAIL=... FINANCIAL_TEST_PASSWORD=... node scripts/test-financial-pl-report.mjs
 *   FINANCIAL_TEST_EMAIL=... FINANCIAL_TEST_PASSWORD=... node scripts/test-financial-pl-report.mjs 2026-05
 *
 * API base: API_BASE_URL | NEXT_PUBLIC_API_BASE_URL | NEXT_PUBLIC_API_URL (same as Next proxy),
 * or load packages/financial-mfe/.env.local if present (optional).
 */
import { readFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))

function loadDotEnvLocal() {
  const p = resolve(__dirname, '../.env.local')
  if (!existsSync(p)) return
  const text = readFileSync(p, 'utf8')
  for (const line of text.split('\n')) {
    const t = line.trim()
    if (!t || t.startsWith('#')) continue
    const i = t.indexOf('=')
    if (i === -1) continue
    const key = t.slice(0, i).trim()
    let val = t.slice(i + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'")))
      val = val.slice(1, -1)
    if (process.env[key] === undefined) process.env[key] = val
  }
}

function apiBaseFromEnv() {
  loadDotEnvLocal()
  const raw =
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:8000'
  const b = String(raw).trim().replace(/\/+$/, '')
  return b.endsWith('/api') ? b : `${b}/api`
}

const month = process.argv[2] || '2026-05'
const email = process.env.FINANCIAL_TEST_EMAIL
const password = process.env.FINANCIAL_TEST_PASSWORD

if (!email || !password) {
  console.error('Set FINANCIAL_TEST_EMAIL and FINANCIAL_TEST_PASSWORD')
  process.exit(1)
}

const api = apiBaseFromEnv()
const loginUrl = `${api}/auth/login`
const plUrl = `${api}/financial/reports/pl?month=${encodeURIComponent(month)}`

console.log('API base:', api)
console.log('POST', loginUrl)

const loginRes = await fetch(loginUrl, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
})
const loginText = await loginRes.text()
let loginJson
try {
  loginJson = JSON.parse(loginText)
} catch {
  console.error('Login non-JSON', loginRes.status, loginText.slice(0, 400))
  process.exit(1)
}

if (!loginRes.ok || !loginJson?.success) {
  console.error('Login failed', loginRes.status, loginJson)
  process.exit(1)
}

const data = loginJson.data || {}
const token = data.accessToken || loginJson.accessToken
const tenantId = data.user?.tenantId || data.user?.tenant_id
if (!token) {
  console.error('No accessToken in login response keys:', Object.keys(data))
  process.exit(1)
}

console.log('Login OK, tenantId:', tenantId)
console.log('GET', plUrl)

const plRes = await fetch(plUrl, {
  headers: {
    Authorization: `Bearer ${token}`,
    ...(tenantId ? { 'X-Tenant-Id': String(tenantId) } : {}),
  },
})
const plText = await plRes.text()
console.log('P&L status:', plRes.status)
try {
  const j = JSON.parse(plText)
  console.log(JSON.stringify(j, null, 2).slice(0, 4000))
} catch {
  console.log(plText.slice(0, 2000))
}

process.exit(plRes.ok ? 0 : 1)
