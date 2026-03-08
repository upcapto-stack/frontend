#!/usr/bin/env node
/**
 * Call backend GET /api/attendance directly (no frontend proxy) and print raw response.
 * Uses NEXT_PUBLIC_API_BASE_URL or API_BASE_URL from env; falls back to same base as fetch-today-attendance.
 *
 * Usage:
 *   node scripts/test-attendance-backend-direct.js
 *   BACKEND_URL=http://localhost:4000 node scripts/test-attendance-backend-direct.js
 *   # With existing token (no login):
 *   AUTH_TOKEN="Bearer <jwt>" node scripts/test-attendance-backend-direct.js
 *
 * Optional env: EMPLOYEE_ID, DATE_FROM, DATE_TO (default: EMP-2026-886706, 2026-03-01, 2026-03-31)
 */

const BASE =
  (process.env.BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || '').trim().replace(/\/+$/, '') ||
  'http://k8s-ingressn-ingressn-3df442ea60-74e6b4f94ffda83f.elb.ap-south-1.amazonaws.com'
const API_BASE = BASE.endsWith('/api') ? BASE : `${BASE}/api`

const EMPLOYEE_ID = process.env.EMPLOYEE_ID || 'EMP-2026-886706'
const DATE_FROM = process.env.DATE_FROM || '2026-03-01'
const DATE_TO = process.env.DATE_TO || '2026-03-31'
const AUTH_TOKEN = process.env.AUTH_TOKEN ? process.env.AUTH_TOKEN.replace(/^Bearer\s+/i, '') : null

async function login() {
  const email = process.env.LOGIN_EMAIL || 'rudi@gmail.com'
  const password = process.env.LOGIN_PASSWORD || 'Rudi@3006'
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const body = await res.json().catch(() => ({}))
  if (!res.ok) {
    console.error('Login failed:', res.status, body.message || body.error || body)
    process.exit(1)
  }
  const token = body.accessToken || body.data?.accessToken || body.token
  const user = body.user || body.data?.user || body.data
  const tenantId = user?.tenantId || user?.tenant_id || 'default'
  const employeeId = user?.employee_id || user?.employeeId || EMPLOYEE_ID
  return { token, tenantId, employeeId }
}

async function main() {
  console.log('Backend API base:', API_BASE)
  console.log('')

  let token = AUTH_TOKEN
  let tenantId = process.env.TENANT_ID || 'default'
  let employeeId = EMPLOYEE_ID

  if (!token) {
    console.log('No AUTH_TOKEN; logging in to get token...')
    const auth = await login()
    token = auth.token
    tenantId = auth.tenantId
    employeeId = auth.employeeId
    console.log('TenantId:', tenantId, 'EmployeeId:', employeeId)
    console.log('')
  }

  const params = new URLSearchParams({
    employeeId,
    employee_id: employeeId,
    dateFrom: DATE_FROM,
    dateTo: DATE_TO,
    startDate: DATE_FROM,
    endDate: DATE_TO,
    start_date: DATE_FROM,
    end_date: DATE_TO,
    tenantId,
    tenant_id: tenantId,
    page: '1',
    limit: '50',
  })
  const url = `${API_BASE}/attendance?${params.toString()}`
  console.log('GET', url)
  console.log('Headers: Authorization: Bearer <token>, X-Tenant-Id:', tenantId)
  console.log('')

  const res = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
      'X-Tenant-Id': tenantId,
    },
  })

  const raw = await res.text()
  let data
  try {
    data = JSON.parse(raw)
  } catch {
    data = raw
  }

  console.log('Status:', res.status, res.statusText)
  console.log('Response (raw from backend):')
  if (typeof data === 'object') {
    console.log(JSON.stringify(data, null, 2))
  } else {
    console.log(data)
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
