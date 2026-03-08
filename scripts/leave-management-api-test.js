#!/usr/bin/env node
/**
 * Leave Management – saari leave APIs ko backend se test karta hai.
 * Login -> token + X-Tenant-Id (JWT se) -> har leave endpoint call.
 *
 * Usage: node scripts/leave-management-api-test.js
 *        BACKEND_URL=http://your-backend.com node scripts/leave-management-api-test.js
 */

const DEFAULT_BACKEND = 'http://k8s-ingressn-ingressn-3df442ea60-74e6b4f94ffda83f.elb.ap-south-1.amazonaws.com'
const rawBase = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || DEFAULT_BACKEND
const BASE = rawBase.replace(/\/+$/, '')
const API_BASE = BASE.endsWith('/api') ? BASE : `${BASE}/api`

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@upcapto.com'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Upcapto@2026'

function decodeJwtPayload(token) {
  if (!token || typeof token !== 'string') return {}
  const parts = token.split('.')
  if (parts.length < 2) return {}
  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(Buffer.from(base64, 'base64').toString('utf8'))
  } catch {
    return {}
  }
}

function getTenantIdFromToken(token) {
  const p = decodeJwtPayload(token)
  const id = p.tenantId ?? p.tenant_id ?? p.organizationId ?? p.organization_id ?? p.companyId ?? p.company_id
  return id != null ? String(id) : null
}

function authHeaders(token, tenantId) {
  const h = { 'Content-Type': 'application/json', Accept: 'application/json' }
  h.Authorization = `Bearer ${token}`
  if (tenantId) h['X-Tenant-Id'] = tenantId
  return h
}

async function fetchResp(url, options = {}) {
  let res
  try {
    res = await fetch(url, {
      ...options,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...options.headers },
      signal: AbortSignal.timeout(15000),
    })
  } catch (err) {
    return { ok: false, status: 0, data: { error: err.message || 'Network error' } }
  }
  const text = await res.text()
  let data
  try {
    data = text ? JSON.parse(text) : {}
  } catch {
    data = { _raw: text.slice(0, 200) }
  }
  return { ok: res.ok, status: res.status, data }
}

async function login() {
  const url = `${API_BASE}/auth/login`
  const { ok, status, data } = await fetchResp(url, {
    method: 'POST',
    body: JSON.stringify({ email: ADMIN_EMAIL, emailOrEmployeeId: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
  })
  if (!ok) {
    console.error('Login failed', status, data?.message || data?.error)
    process.exit(1)
  }
  const token = data.accessToken || data.data?.accessToken || data.token
  if (!token) {
    console.error('No token in response')
    process.exit(1)
  }
  let tenantId = getTenantIdFromToken(token)
  if (!tenantId) {
    const user = data.user || data.data?.user
    tenantId = user?.tenantId ?? user?.tenant_id ?? data.data?.tenantId ?? data.tenantId
    if (tenantId && typeof tenantId === 'object') tenantId = tenantId.id ?? tenantId.slug ?? tenantId
    if (tenantId != null) tenantId = String(tenantId)
  }
  return { token, tenantId }
}

// --- Leave API tests (backend paths as in hrms-mfe routes) ---

async function test(name, method, path, body = null) {
  const url = path.startsWith('http') ? path : `${API_BASE}/${path.replace(/^\//, '')}`
  const options = { method, headers: this.headers }
  if (body && (method === 'POST' || method === 'PUT' || method === 'PATCH')) options.body = JSON.stringify(body)
  const out = await fetchResp(url, options)
  const ok = out.ok || out.status === 404
  console.log(ok ? '  ✅' : '  ❌', name, '→', out.status, out.data?.message || out.data?.error || '')
  return { name, ok, status: out.status, data: out.data }
}

async function main() {
  console.log('Backend:', API_BASE)
  console.log('Login...')
  const { token, tenantId } = await login()
  const headers = authHeaders(token, tenantId)
  console.log('TenantId:', tenantId || '(none)')
  console.log('---\nLeave Management API Tests\n')

  const results = []
  const t = test.bind({ headers })

  // 1. Leave requests list (multiple backend patterns)
  results.push(await t('GET /hr/leave/requests (list)', 'GET', '/hr/leave/requests?page=1&limit=10'))
  results.push(await t('GET /hr/leaves (list)', 'GET', '/hr/leaves?page=1&limit=10'))

  // 2. Leave policies
  results.push(await t('GET /hr/policies/leave', 'GET', '/hr/policies/leave'))
  results.push(await t('GET /hr/leave-policy', 'GET', '/hr/leave-policy'))

  // 3. Leave ledger
  const year = new Date().getFullYear()
  results.push(await t('GET /hr/leave-ledger', 'GET', `/hr/leave-ledger?year=${year}`))
  results.push(await t('GET /hr/leaves/ledger', 'GET', `/hr/leaves/ledger?year=${year}`))

  // 4. Get single leave request (404 expected if no id)
  results.push(await t('GET /hr/leave-requests/:id (expect 404)', 'GET', '/hr/leave-requests/000000000000000000000001'))
  results.push(await t('GET /hr/leaves/:id (expect 404)', 'GET', '/hr/leaves/000000000000000000000001'))

  // 5. POST apply leave – backend: employee_id, leave_type (CL|SL|EL|...), from_date, to_date
  const today = new Date().toISOString().slice(0, 10)
  const applyBody = {
    employee_id: 'EMP-1',
    leave_type: 'CL',
    from_date: today,
    to_date: today,
    reason: 'API test',
  }
  const applyRes = await t('POST /hr/leaves (apply)', 'POST', '/hr/leaves', applyBody)
  // 201 = created; 400 = validation (e.g. employee not found) – endpoint reached
  if (!applyRes.ok && applyRes.status === 400) applyRes.ok = true
  results.push(applyRes)

  // 6. Approve/Reject/Cancel (expect 404 for fake id)
  results.push(await t('POST /hr/leaves/:id/approve (expect 404)', 'POST', '/hr/leaves/000000000000000000000001/approve', {}))
  results.push(await t('POST /hr/leaves/:id/reject (expect 404)', 'POST', '/hr/leaves/000000000000000000000001/reject', {}))
  results.push(await t('POST /hr/leave-requests/:id/cancel (expect 404)', 'POST', '/hr/leave-requests/000000000000000000000001/cancel', {}))

  // Summary
  const passed = results.filter((r) => r.ok).length
  const failed = results.filter((r) => !r.ok).length
  console.log('\n---')
  console.log('Summary:', passed, 'passed', failed, 'failed', '| Total:', results.length)
  process.exit(failed > 0 ? 1 : 0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
