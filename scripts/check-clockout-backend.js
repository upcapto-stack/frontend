#!/usr/bin/env node
/**
 * Check clock-out against the backend directly (no shell proxy).
 * Logs in, then tries backend clock-out endpoints with backend-typical payload.
 * Uses NEXT_PUBLIC_API_BASE_URL from .env.local or env.
 *
 * Usage (repo root):
 *   node scripts/check-clockout-backend.js
 *   node scripts/check-clockout-backend.js --email admin@upcapto.com --password 'Upcapto@2026'
 *   node scripts/check-clockout-backend.js --clockout --email Aditya@gmail.com --password 'yrv0s48mA1!'
 *
 * --clockout : login → clock-in → clock-out (backend POST /api/attendance/clock-in then clock-out).
 * Optional: BACKEND_URL=https://your-backend.com node scripts/check-clockout-backend.js
 */

const fs = require('fs')
const path = require('path')

const DEFAULT_EMAIL = 'admin@upcapto.com'
const DEFAULT_PASSWORD = 'Upcapto@2026'

function loadEnv() {
  const envPaths = [
    path.join(__dirname, '../packages/shell/.env.local'),
    path.join(__dirname, '../packages/hrms-mfe/.env.local'),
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

function getBackendApiBase() {
  const raw =
    process.env.BACKEND_URL ||
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    ''
  const base = raw.trim().replace(/\/+$/, '')
  if (!base) return null
  return base.endsWith('/api') ? base : `${base}/api`
}

function parseArgs() {
  const args = process.argv.slice(2)
  let email = DEFAULT_EMAIL
  let password = DEFAULT_PASSWORD
  let clockoutOnly = false
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--clockout') {
      clockoutOnly = true
      continue
    }
    if (args[i] === '--email' && args[i + 1]) {
      email = args[i + 1]
      i++
      continue
    }
    if (args[i] === '--password' && args[i + 1]) {
      password = args[i + 1]
      i++
      continue
    }
  }
  return { email, password, clockoutOnly }
}

async function login(base, email, password) {
  const url = `${base}/auth/login`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      email,
      emailOrEmployeeId: email,
      password,
    }),
    signal: AbortSignal.timeout(15000),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.message || data.error || `Login ${res.status}`)
  }
  const token = data.accessToken || data.data?.accessToken || data.token
  const user = data.user || data.data?.user || {}
  const employeeId = user.employeeId || user.employee_id || user.id
  if (!token) throw new Error('No accessToken in login response')
  return { token, user, employeeId }
}

/** POST to URL with body and auth; return { status, ok, body } */
async function postWithAuth(url, body, token, tenantId) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)
  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
  if (tenantId) headers['X-Tenant-Id'] = tenantId
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      signal: controller.signal,
    })
    clearTimeout(timeout)
    const resBody = await res.json().catch(() => ({}))
    return { status: res.status, ok: res.ok, body: resBody }
  } catch (e) {
    clearTimeout(timeout)
    return { status: 0, ok: false, body: {}, error: e.message }
  }
}

async function tryClockOut(url, body, token, tenantId) {
  return postWithAuth(url, body, token, tenantId)
}

async function main() {
  const { email, password, clockoutOnly } = parseArgs()
  loadEnv()
  const base = getBackendApiBase()
  if (!base) {
    console.error(
      'NEXT_PUBLIC_API_BASE_URL / API_BASE_URL / BACKEND_URL not set. Set in packages/shell/.env.local or .env.local'
    )
    process.exit(1)
  }

  console.log('\n--- Clock-out backend ---')
  console.log('Backend API base:', base)
  console.log('Logging in as:', email)

  let token, employeeId, tenantId
  try {
    const loginResult = await login(base, email, password)
    token = loginResult.token
    employeeId = loginResult.employeeId
    const user = loginResult.user
    tenantId = user.tenantId || user.tenant_id
    console.log('Login OK.')
    console.log('employeeId:', employeeId || '(none in user)')
    if (tenantId) console.log('tenantId:', tenantId)
  } catch (e) {
    console.error('Login failed:', e.message)
    process.exit(1)
  }

  const empId = process.env.EMPLOYEE_ID || employeeId
  if (!empId && clockoutOnly) {
    console.error('Cannot clock out: no employeeId from login. Set EMPLOYEE_ID=xxx if needed.')
    process.exit(1)
  }
  const eid = empId || 'test-employee'
  const now = new Date().toISOString()

  if (clockoutOnly) {
    const clockInUrl = `${base}/attendance/clock-in`
    const clockInBody = {
      latitude: 12.9716,
      longitude: 77.5946,
      notes: 'Clock in from script',
      timestamp: Date.now(),
    }
    console.log('\n1. Clock-in at', clockInUrl)
    const inResult = await postWithAuth(clockInUrl, clockInBody, token, tenantId)
    if (!inResult.ok) {
      console.error('Clock-in failed:', inResult.status, inResult.body?.message || inResult.body?.error || inResult.error)
      if (inResult.body) console.error('Response:', JSON.stringify(inResult.body, null, 2))
      process.exit(1)
    }
    console.log('Clock-in OK:', inResult.body?.message || inResult.body?.data || 'OK')

    await new Promise((r) => setTimeout(r, 1500))

    const clockOutUrl = `${base}/attendance/clock-out`
    const clockOutBody = {
      employee_id: eid,
      employeeId: eid,
      latitude: 12.9716,
      longitude: 77.5946,
      notes: 'Clock out from office',
      timestamp: now,
    }
    console.log('\n2. Clock-out at', clockOutUrl)
    const outResult = await tryClockOut(clockOutUrl, clockOutBody, token, tenantId)
    if (outResult.ok) {
      console.log('Clock-out OK:', outResult.body?.message || outResult.body)
      process.exit(0)
    }
    console.error('Clock-out failed:', outResult.status, outResult.body?.message || outResult.body?.error || outResult.error)
    if (outResult.body) console.error('Response:', JSON.stringify(outResult.body, null, 2))
    process.exit(1)
  }

  const endpoints = [
    `${base}/attendance/clock-out`,
    `${base}/attendance/check-out`,
    `${base}/hr/attendance/clock-out`,
    `${base}/hr/attendance/check-out`,
  ]

  const payloads = [
    {
      name: 'employee_id + lat/long + notes (snake-friendly)',
      body: {
        employee_id: eid,
        employeeId: eid,
        latitude: 12.9716,
        longitude: 77.5946,
        notes: 'Clock out from office',
        timestamp: now,
      },
    },
    {
      name: 'employeeId only (camelCase)',
      body: {
        employeeId: eid,
        timestamp: now,
        notes: 'Clock out from office',
      },
    },
    {
      name: 'employee_id + latitude + longitude',
      body: {
        employee_id: eid,
        latitude: 12.9716,
        longitude: 77.5946,
        notes: 'Clock out from office',
      },
    },
  ]

  console.log('\nTrying POST clock-out on backend (direct). Endpoints and payloads:\n')
  let anyOk = false
  for (const url of endpoints) {
    for (const pl of payloads) {
      const result = await tryClockOut(url, pl.body, token, tenantId)
      const statusStr = result.status || (result.error ? 'ERR' : '-')
      const msg = result.body?.message || result.body?.error || result.error || (result.ok ? 'OK' : 'Fail')
      console.log('URL:', url)
      console.log('  Payload:', pl.name)
      console.log('  Status:', statusStr, '|', msg)
      if (result.ok) {
        anyOk = true
        console.log('  Response:', JSON.stringify(result.body).slice(0, 200))
      } else if (result.body && Object.keys(result.body).length) {
        console.log('  Response:', JSON.stringify(result.body).slice(0, 300))
      }
      console.log('')
    }
  }

  console.log('--- Summary ---')
  if (anyOk) {
    console.log('At least one backend clock-out endpoint accepted the request.')
  } else {
    console.log('No backend endpoint returned 2xx. Check URL, auth, and backend expected path/body.')
    console.log('Common backend paths: POST /api/attendance/clock-out or /api/hr/attendance/check-out')
    console.log('Common body: employee_id (or employeeId), latitude, longitude, notes')
  }
  console.log('Backend API base:', base)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
