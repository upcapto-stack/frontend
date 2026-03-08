#!/usr/bin/env node
/**
 * Check which roster API endpoints respond on the backend URL.
 * Logs in with provided credentials, then checks roster APIs with the token.
 * Uses NEXT_PUBLIC_API_BASE_URL from packages/hrms-mfe/.env.local or env.
 *
 * Run from repo root:
 *   node scripts/check-roster-backend-apis.js
 *   node scripts/check-roster-backend-apis.js --email admin@upcapto.com --password 'Upcapto@2026'
 */

const fs = require('fs')
const path = require('path')

const DEFAULT_EMAIL = 'admin@upcapto.com'
const DEFAULT_PASSWORD = 'Upcapto@2026'

function loadEnv() {
  const envPaths = [
    path.join(__dirname, '../packages/hrms-mfe/.env.local'),
    path.join(__dirname, '../packages/hrms-mfe/.env'),
    path.join(__dirname, '../.env.local'),
    path.join(__dirname, '../.env'),
  ]
  for (const p of envPaths) {
    if (fs.existsSync(p)) {
      const content = fs.readFileSync(p, 'utf8')
      for (const line of content.split('\n')) {
        const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/)
        if (m && !m[1].startsWith('#')) {
          const val = m[2].replace(/^["']|["']$/g, '').trim()
          if (!process.env[m[1]]) process.env[m[1]] = val
        }
      }
      console.log('Loaded env from:', p)
      break
    }
  }
}

function getBackendBase() {
  const base = (process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || '').trim()
  if (!base) return null
  const normalized = base.replace(/\/+$/, '')
  if (normalized.endsWith('/api')) return normalized
  return `${normalized}/api`
}

function parseArgs() {
  const args = process.argv.slice(2)
  let email = DEFAULT_EMAIL
  let password = DEFAULT_PASSWORD
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--email' && args[i + 1]) { email = args[i + 1]; i++; continue }
    if (args[i] === '--password' && args[i + 1]) { password = args[i + 1]; i++; continue }
  }
  return { email, password }
}

async function login(base, email, password) {
  const url = `${base}/auth/login`
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email, password }),
      signal: controller.signal,
    })
    clearTimeout(timeout)
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      throw new Error(data.message || data.error || `Login ${res.status}`)
    }
    const token = data.accessToken || data.data?.accessToken
    if (!token) throw new Error('No accessToken in login response')
    return token
  } catch (e) {
    clearTimeout(timeout)
    throw e
  }
}

async function checkUrl(method, url, body = null, token = null) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10000)
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`
  try {
    const res = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    })
    clearTimeout(timeout)
    return { status: res.status, ok: res.ok }
  } catch (e) {
    clearTimeout(timeout)
    return { error: e.message || 'Network error' }
  }
}

async function main() {
  const { email, password } = parseArgs()
  loadEnv()
  const base = getBackendBase()
  if (!base) {
    console.error('NEXT_PUBLIC_API_BASE_URL / API_BASE_URL not set. Set in packages/hrms-mfe/.env.local')
    process.exit(1)
  }

  console.log('\nBackend base:', base)
  console.log('Logging in as:', email)
  let token
  try {
    token = await login(base, email, password)
    console.log('Login OK, token received.\n')
  } catch (e) {
    console.error('Login failed:', e.message)
    process.exit(1)
  }

  const hrBase = `${base}/hr`
  const today = new Date().toISOString().split('T')[0]

  const endpoints = [
    { name: 'GET /api/hr/roster', method: 'GET', url: `${hrBase}/roster?page=1&limit=10` },
    { name: 'GET /api/hr/roster (with date)', method: 'GET', url: `${hrBase}/roster?startDate=${today}&endDate=${today}&page=1&limit=10` },
    { name: 'POST /api/hr/roster', method: 'POST', url: `${hrBase}/roster`, body: { employeeId: 'TEST', storeId: 'STORE1', date: today, shift: 'MORNING' } },
    { name: 'PUT /api/hr/roster/:id', method: 'PUT', url: `${hrBase}/roster/dummy-id`, body: { id: 'dummy-id', employeeId: 'TEST', storeId: 'STORE1', date: today, shift: 'EVENING' } },
    { name: 'DELETE /api/hr/roster/:id', method: 'DELETE', url: `${hrBase}/roster/dummy-id` },
    { name: 'GET /api/hr/roster/settings', method: 'GET', url: `${hrBase}/roster/settings` },
    { name: 'POST /api/hr/roster/settings', method: 'POST', url: `${hrBase}/roster/settings`, body: { storeId: 'STORE1', minimumRequired: 3, maximumAllowed: 10 } },
    { name: 'PUT /api/hr/roster/settings/:storeId', method: 'PUT', url: `${hrBase}/roster/settings/STORE1`, body: { storeId: 'STORE1', minimumRequired: 3, maximumAllowed: 10 } },
    { name: 'POST /api/hr/roster/bulk', method: 'POST', url: `${hrBase}/roster/bulk`, body: { entries: [] } },
  ]

  console.log('Checking', endpoints.length, 'roster endpoints (with auth)...\n')

  const results = []
  for (const ep of endpoints) {
    const result = await checkUrl(ep.method, ep.url, ep.body, token)
    results.push({ ...ep, ...result })
  }

  let working = 0
  console.log('Endpoint                          | Status  | Result')
  console.log('----------------------------------|---------|--------')
  for (const r of results) {
    let status = '-'
    let note = ''
    if (r.error) {
      note = r.error
    } else if (r.ok) {
      working++
      status = String(r.status)
      note = 'OK'
    } else {
      status = String(r.status)
      if (r.status === 401) note = 'Auth required'
      else if (r.status === 404) note = 'Not found'
      else if (r.status === 400) note = 'Bad request (expected for dummy data)'
      else if (r.status >= 500) note = 'Server error'
      else note = 'Fail'
    }
    const name = (r.name + ' ').slice(0, 33)
    console.log(`${name} | ${status.padStart(4)}    | ${note}`)
  }

  console.log('\n--- Summary ---')
  console.log('Working (2xx):', working, '/', endpoints.length)
  console.log('Backend URL:', base)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
