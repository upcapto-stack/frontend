#!/usr/bin/env node
/**
 * Test: Login as Rudi@gmail.com / Rudi@3006 then POST apply leave via HRMS proxy.
 * Usage (from repo root):
 *   node packages/hrms-mfe/scripts/test-login-and-apply-leave.mjs
 * Or from hrms-mfe:
 *   node scripts/test-login-and-apply-leave.mjs
 *
 * Requires: HRMS dev server running on http://localhost:3002 (for leave proxy).
 * Backend API from NEXT_PUBLIC_API_BASE_URL (hrms-mfe/.env.local or .env.local).
 */
import { readFileSync, existsSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

const EMAIL = 'Rudi@gmail.com'
const PASSWORD = 'Rudi@3006'
const TENANT_ID = 'default'
const HRMS_ORIGIN = 'http://localhost:3002'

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

function getBackendAuthUrl(env) {
  const base = (env.NEXT_PUBLIC_API_BASE_URL || env.API_BASE_URL || '').replace(/\/+$/, '')
  if (!base) return null
  if (base.endsWith('/api')) return `${base}/auth/login`
  return `${base}/api/auth/login`
}

async function main() {
  const env = loadEnv()
  const authUrl = getBackendAuthUrl(env)
  const base = env.NEXT_PUBLIC_API_BASE_URL || env.API_BASE_URL

  console.log('Backend base:', base || '(not set)')
  console.log('Login URL:', authUrl || '(not set)')
  console.log('HRMS origin:', HRMS_ORIGIN)
  console.log('')

  if (!authUrl || !authUrl.startsWith('http')) {
    console.error('❌ Set NEXT_PUBLIC_API_BASE_URL in .env.local (e.g. hrms-mfe/.env.local)')
    process.exit(1)
  }

  // 1) Login
  console.log('1) Logging in as', EMAIL, '...')
  let loginRes
  try {
    loginRes = await fetch(authUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        email: EMAIL,
        password: PASSWORD,
        tenantId: TENANT_ID,
      }),
      signal: AbortSignal.timeout(15000),
    })
  } catch (err) {
    console.error('❌ Login request failed:', err.message)
    process.exit(1)
  }

  const loginBody = await loginRes.json().catch(() => ({}))
  const token = loginBody.access_token ?? loginBody.accessToken ?? loginBody.data?.access_token ?? loginBody.data?.accessToken

  if (!loginRes.ok || !token) {
    console.error('❌ Login failed:', loginRes.status, loginBody)
    process.exit(1)
  }
  console.log('✅ Login OK, got token (length', token.length, ')')

  const fromDate = new Date().toISOString().slice(0, 10)
  const toDate = new Date(Date.now() + 86400000).toISOString().slice(0, 10)
  const leavePayload = {
    leaveType: 'CL',
    fromDate,
    toDate,
    reason: 'E2E test script – please ignore',
  }
  const backendBody = {
    leave_type: 'CL',
    from_date: fromDate,
    to_date: toDate,
    reason: leavePayload.reason,
    half_day: false,
  }

  const baseUrl = (env.NEXT_PUBLIC_API_BASE_URL || env.API_BASE_URL || '').replace(/\/+$/, '')
  const withApi = baseUrl.endsWith('/api') ? baseUrl : `${baseUrl}/api`
  const directUrls = [
    `${withApi}/hr/leave-requests`,
    `${withApi}/hr/leave/requests`,
    `${withApi}/hr/leaves`,
  ]

  // 2a) Direct backend POST (to see what backend returns)
  console.log('2a) Direct POST to backend leave endpoint (with token) ...')
  for (const url of directUrls) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          'X-Tenant-Id': TENANT_ID,
        },
        body: JSON.stringify(backendBody),
        signal: AbortSignal.timeout(10000),
      })
      const text = await res.text()
      const data = text ? (() => { try { return JSON.parse(text) } catch { return text } })() : null
      console.log('   ', url, '=>', res.status, typeof data === 'object' ? JSON.stringify(data).slice(0, 200) : String(data).slice(0, 200))
      if (res.ok) {
        console.log('✅ Backend accepted leave directly')
        break
      }
    } catch (e) {
      console.log('   ', url, '=> ERR', e.message)
    }
  }

  // 2b) Apply leave via HRMS proxy
  console.log('2b) Applying leave via HRMS proxy', HRMS_ORIGIN + '/api/attendance/leave', leavePayload, '...')
  let leaveRes
  try {
    leaveRes = await fetch(HRMS_ORIGIN + '/api/attendance/leave', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
        'X-Tenant-Id': TENANT_ID,
      },
      body: JSON.stringify(leavePayload),
      signal: AbortSignal.timeout(15000),
    })
  } catch (err) {
    console.error('❌ Leave apply request failed:', err.message)
    console.error('   Is HRMS running on', HRMS_ORIGIN, '?')
    process.exit(1)
  }

  const leaveBody = await leaveRes.json().catch(() => ({}))
  console.log('   Status:', leaveRes.status)
  console.log('   Body:', JSON.stringify(leaveBody, null, 2))

  if (leaveRes.ok) {
    console.log('✅ Leave apply OK')
    process.exit(0)
  }

  if (leaveRes.status === 400 && (leaveBody?.message || '').includes('balance')) {
    console.log('✅ API is working. Backend returned 400 (e.g. Insufficient leave balance) – expected when balance is 0.')
    process.exit(0)
  }

  if (leaveRes.status === 401) {
    console.error('❌ 401 Unauthorized – token invalid or expired')
  } else if (leaveRes.status === 403) {
    console.error('❌ 403 Forbidden – user may not have permission to apply leave')
  } else if (leaveRes.status === 503) {
    console.error('❌ 503 – Backend leave API unreachable from HRMS proxy. Check backend is up and NEXT_PUBLIC_API_BASE_URL is correct.')
  } else if (leaveRes.status === 400) {
    console.error('❌ 400 Bad Request –', leaveBody?.message || leaveBody?.error || leaveBody)
  } else {
    console.error('❌ Leave apply failed:', leaveRes.status, leaveBody)
  }
  process.exit(1)
}

main()
