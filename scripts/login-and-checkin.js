#!/usr/bin/env node
/**
 * Login via shell + clock-in. Use to verify auth and check-in flow.
 * Usage: node scripts/login-and-checkin.js
 *   Or:   LOGIN_EMAIL=rudi@gmail.com LOGIN_PASSWORD=Rudi@3006 node scripts/login-and-checkin.js
 *
 * Clock-in directly to backend (bypass shell):
 *   BACKEND_URL=https://your-api.com LOGIN_EMAIL=... LOGIN_PASSWORD=... node scripts/login-and-checkin.js
 * (Login still via SHELL_URL to get token; then POST check-in to BACKEND_URL.)
 */
const BASE_SHELL = process.env.SHELL_URL || 'http://localhost:3000'
const BACKEND_URL = (process.env.BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || '').trim().replace(/\/+$/, '')
const EMAIL = process.env.LOGIN_EMAIL || 'demo.employee@upcapto.com'
const PASSWORD = process.env.LOGIN_PASSWORD || 'Employee@2026'

async function fetchJson(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  })
  const text = await res.text()
  let data
  try {
    data = text ? JSON.parse(text) : {}
  } catch {
    throw new Error(`Non-JSON ${res.status}: ${text.slice(0, 200)}`)
  }
  return { ok: res.ok, status: res.status, data }
}

async function main() {
  console.log('Shell:', BASE_SHELL)
  if (BACKEND_URL) console.log('Backend (clock-in target):', BACKEND_URL)
  console.log('Login:', EMAIL)
  console.log('---')

  // 1) Login — via shell or, if BACKEND_URL set and shell fails, via backend
  let token, user, employeeId, tenantId
  console.log('1) Login ...')
  try {
    const loginRes = await fetchJson(`${BASE_SHELL}/api/auth/login`, {
      method: 'POST',
      body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
    })
    if (!loginRes.ok) {
      throw new Error(loginRes.data?.message || loginRes.data?.error || `HTTP ${loginRes.status}`)
    }
    token = loginRes.data.accessToken || loginRes.data.data?.accessToken
    user = loginRes.data.user || loginRes.data.data?.user || loginRes.data.data?.data?.user
    if (!token) throw new Error('No token in response')
    employeeId = user?.employeeId ?? user?.employee_id ?? user?.id ?? user?._id
    tenantId = user?.tenantId ?? user?.tenant_id
    console.log('   Login via shell OK. employeeId:', employeeId || '(none)', 'tenantId:', tenantId || '(none)')
  } catch (shellErr) {
    if (!BACKEND_URL) {
      console.error('Login failed:', shellErr.message)
      process.exit(1)
    }
    console.log('   Shell login failed:', shellErr.message, '- trying backend login')
    const loginUrl = BACKEND_URL.endsWith('/api')
      ? `${BACKEND_URL}/auth/login`
      : `${BACKEND_URL.replace(/\/$/, '')}/api/auth/login`
    const backendLoginRes = await fetchJson(loginUrl, {
      method: 'POST',
      body: JSON.stringify({ email: EMAIL, password: PASSWORD, emailOrEmployeeId: EMAIL }),
    })
    if (!backendLoginRes.ok) {
      console.error('Backend login failed:', backendLoginRes.status, backendLoginRes.data)
      process.exit(1)
    }
    token = backendLoginRes.data.accessToken || backendLoginRes.data.data?.accessToken || backendLoginRes.data.token
    user = backendLoginRes.data.user || backendLoginRes.data.data?.user
    if (!token) {
      console.error('No token in backend response:', JSON.stringify(backendLoginRes.data, null, 2))
      process.exit(1)
    }
    employeeId = user?.employeeId ?? user?.employee_id ?? user?.id ?? user?._id
    tenantId = user?.tenantId ?? user?.tenant_id
    console.log('   Login via backend OK. employeeId:', employeeId || '(none)', 'tenantId:', tenantId || '(none)')
  }
  console.log('---')

  // Decode JWT payload to check claims (frontend auth store needs tenantId in token)
  try {
    const payloadB64 = token.split('.')[1]
    if (payloadB64) {
      const payload = JSON.parse(Buffer.from(payloadB64.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString())
      const hasTenant = !!(payload.tenantId ?? payload.tenant_id ?? payload.organizationId ?? payload.organization_id)
      console.log('JWT claims: tenantId/tenant_id in token?', hasTenant, '| role:', payload.role, '| sub:', payload.sub)
      if (!hasTenant && payload.role !== 'super-admin' && payload.role !== 'superadmin') {
        console.warn('WARNING: Token has no tenantId — frontend setAuth() will reject and login will not complete in browser.')
      }
    }
  } catch (e) {
    console.warn('Could not decode token:', e.message)
  }
  console.log('---')

  // 2) Check-in — if BACKEND_URL set, hit backend directly; else shell
  const checkInBody = {
    latitude: 21.25,
    longitude: 81.66,
    notes: 'Script check-in',
    employeeId: employeeId || undefined,
  }
  const headers = { Authorization: `Bearer ${token}` }
  if (tenantId) headers['X-Tenant-Id'] = tenantId

  let checkInRes
  if (BACKEND_URL) {
    const apiBase = BACKEND_URL.endsWith('/api') ? BACKEND_URL : `${BACKEND_URL}/api`
    const baseNoApi = BACKEND_URL.replace(/\/api$/, '')
    const paths = [
      '/attendance/check-in',
      '/attendance/clock-in',
      '/attendance/punch-in',
      '/hr/attendance/check-in',
      '/hr/attendance/clock-in',
      '/v1/attendance/check-in',
      '/v1/attendance/clock-in',
      '/v1/attendance/punch-in',
    ]
    const bases = [apiBase, baseNoApi].filter(Boolean)
    const urls = bases.flatMap((b) => paths.map((p) => `${b}${p}`))
    console.log('2) Clock-in at BACKEND_URL (trying', urls.length, 'paths) ...')
    checkInRes = { ok: false, status: 0, data: null }
    for (const url of urls) {
      try {
        const r = await fetch(url, {
          method: 'POST',
          headers: { ...headers, 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(checkInBody),
        })
        const text = await r.text()
        let data
        try {
          data = text ? JSON.parse(text) : {}
        } catch {
          data = { _raw: text?.slice(0, 200) }
        }
        if (r.ok || r.status === 201) {
          console.log('   OK at:', url)
          checkInRes = { ok: true, status: r.status, data }
          break
        }
      } catch (e) {
        // continue
      }
    }
    if (!checkInRes.ok) {
      console.log('   All backend URLs failed; last attempted:', urls[urls.length - 1])
    }
  } else {
    console.log('2) POST', BASE_SHELL + '/api/attendance/check-in ...')
    checkInRes = await fetchJson(`${BASE_SHELL}/api/attendance/check-in`, {
      method: 'POST',
      headers,
      body: JSON.stringify(checkInBody),
    })
  }
  console.log('Check-in status:', checkInRes.status, checkInRes.ok ? 'OK' : 'FAIL')
  console.log('Check-in response:', JSON.stringify(checkInRes.data, null, 2))
  console.log('---')

  // 3) Today attendance (shell or backend)
  const todayDate = new Date().toISOString().split('T')[0]
  const todayQuery = `employeeId=${encodeURIComponent(employeeId || '')}&date=${todayDate}`
  if (BACKEND_URL) {
    console.log('3) GET backend /attendance/today (to verify punch) ...')
    const apiBase = BACKEND_URL.endsWith('/api') ? BACKEND_URL : `${BACKEND_URL}/api`
    try {
      const todayRes = await fetchJson(`${apiBase}/attendance/today?${todayQuery}`, { headers })
      console.log('Today status:', todayRes.status)
      console.log('Today response:', JSON.stringify(todayRes.data, null, 2))
    } catch (e) {
      console.log('Today fetch failed:', e.message)
    }
  } else {
    console.log('3) GET', BASE_SHELL + '/api/attendance/today ...')
    try {
      const todayRes = await fetchJson(`${BASE_SHELL}/api/attendance/today?${todayQuery}`, { headers })
      console.log('Today status:', todayRes.status)
      console.log('Today response:', JSON.stringify(todayRes.data, null, 2))
    } catch (e) {
      console.log('Today fetch failed:', e.message)
    }
  }
  console.log('---')
  console.log('Done. Backend clock-in works at: ' + (BACKEND_URL ? BACKEND_URL + '/api/attendance/check-in' : 'shell') + '. Use same URL in shell/HRMS env.')
}

main().catch((err) => {
  console.error('Error:', err.message)
  process.exit(1)
})
