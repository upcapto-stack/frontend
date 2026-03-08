#!/usr/bin/env node
/**
 * Complete onboarding – backend API spec ke hisaab (frontend Step 5 flow).
 * Calls backend directly (default: k8s ELB). Use BACKEND_URL to override.
 *
 * Backend spec:
 *   Login: POST /api/auth/login { email, password } or { emailOrEmployeeId, password }
 *   Register: POST /api/auth/register – employee_id (uppercase, max 20), name, email (lowercase),
 *     phone, password (8–100), role (lowercase: superadmin|admin|hr|manager|employee),
 *     department, designation, joining_date (YYYY-MM-DD). Headers: Authorization, X-Tenant-Id.
 *   Create: POST /api/hr/employees – employeeId, code, firstName, lastName, email, department,
 *     jobTitle, doj (ISO), status ('active'), password, roleName. Optional: tenantId in body.
 *
 * Usage: node scripts/onboarding-backend-complete.js
 *        BACKEND_URL=http://your-backend.com node ...
 *        HRMS_APP_URL=http://localhost:3002 node ...  → register via HRMS frontend (same as UI)
 *        AUTH_API_URL=https://auth-service/api node ...  → register to separate auth service
 *        REGISTER_PATH=auth/register-user node ...  → if backend uses different path
 *        REGISTER_NO_AUTH=1 node ...  → send register without Bearer (for public register backends)
 *        DEBUG=1 node ...  → log JWT role/tenantId (to debug 401)
 *
 * Register 401: Backend may require admin/hr role in JWT. Try: HRMS_APP_URL (same as UI), AUTH_API_URL,
 * or REGISTER_NO_AUTH=1 if backend has public register. Use DEBUG=1 to see JWT role/tenantId.
 */

const DEFAULT_BACKEND = 'http://k8s-ingressn-ingressn-3df442ea60-74e6b4f94ffda83f.elb.ap-south-1.amazonaws.com'
const rawBase = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || DEFAULT_BACKEND
const BASE = rawBase.replace(/\/+$/, '')
const API_BASE = BASE.endsWith('/api') ? BASE : `${BASE}/api`

// When set, register goes to HRMS frontend /api/auth/register (same as UI). Login still to BACKEND.
const HRMS_APP_URL = process.env.HRMS_APP_URL ? process.env.HRMS_APP_URL.replace(/\/+$/, '') : null
// When set, register is sent to this auth service base (e.g. separate auth service that accepts Bearer for register).
const AUTH_API_BASE = process.env.AUTH_API_URL || process.env.NEXT_PUBLIC_AUTH_API_URL
  ? (process.env.AUTH_API_URL || process.env.NEXT_PUBLIC_AUTH_API_URL || '').replace(/\/+$/, '')
  : null
// Optional: backend register path override (e.g. REGISTER_PATH=auth/register-user).
const REGISTER_PATH = (process.env.REGISTER_PATH || 'auth/register').replace(/^\//, '')
const REGISTER_URL = HRMS_APP_URL
  ? `${HRMS_APP_URL}/api/auth/register`
  : AUTH_API_BASE
    ? `${AUTH_API_BASE}/${REGISTER_PATH}`
    : `${API_BASE.replace(/\/+$/, '')}/${REGISTER_PATH}`

const ADMIN_EMAIL = 'admin@upcapto.com'
const ADMIN_PASSWORD = 'Upcapto@2026'

// employee_id max 20 chars (backend validation)
const EMPLOYEE_ID = ('EMP-' + String(Date.now()).slice(-10)).slice(0, 20)
const EMPLOYEE_NAME = 'Backend Onboard User'
const EMPLOYEE_EMAIL = 'backend.onboard.' + Date.now() + '@upcapto.com'
const EMPLOYEE_PHONE = '+919876543210'
const EMPLOYEE_PASSWORD = 'TempPassword123!'
const DEPARTMENT = 'Engineering'
const DESIGNATION = 'Developer'
const JOINING_DATE = new Date().toISOString().slice(0, 10)
const ROLE = 'employee'

function log(step, msg, data = null) {
  console.log(data ? `[${step}] ${msg} ${JSON.stringify(data)}` : `[${step}] ${msg}`)
}

/** Decode JWT payload (no verify; backend already validated). Extract tenantId so X-Tenant-Id matches JWT. */
function decodeJwtPayload(token) {
  if (!token || typeof token !== 'string') return {}
  const parts = token.split('.')
  if (parts.length < 2) return {}
  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const json = Buffer.from(base64, 'base64').toString('utf8')
    return JSON.parse(json)
  } catch {
    return {}
  }
}

/** Get tenantId from JWT payload (same claim names as backend). Use this for X-Tenant-Id to avoid 403 TENANT_MISMATCH. */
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
      signal: AbortSignal.timeout(30000),
    })
  } catch (err) {
    if (err.cause?.code === 'ECONNREFUSED' || err.name === 'TypeError') {
      console.error('Connection failed. Ensure BACKEND_URL is correct and the backend is reachable.')
      console.error('Example: BACKEND_URL=http://k8s-...elb.amazonaws.com node scripts/onboarding-backend-complete.js')
      process.exit(1)
    }
    if (err.name === 'AbortError') {
      console.error('Request timeout (30s). Check backend availability.')
      process.exit(1)
    }
    throw err
  }
  const text = await res.text()
  let data
  try {
    data = text ? JSON.parse(text) : {}
  } catch {
    data = { _raw: text.slice(0, 300) }
  }
  return { ok: res.ok, status: res.status, data }
}

async function login() {
  const url = `${API_BASE}/auth/login`
  log('LOGIN', 'POST', { url })
  const { ok, status, data } = await fetchResp(url, {
    method: 'POST',
    body: JSON.stringify({
      email: ADMIN_EMAIL,
      emailOrEmployeeId: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
    }),
  })
  if (!ok) {
    console.error('Login failed', status, data?.message || data?.error || JSON.stringify(data))
    process.exit(1)
  }
  const token = data.accessToken || data.data?.accessToken || data.token
  if (!token) {
    console.error('No token in response', data?.message || JSON.stringify(data))
    process.exit(1)
  }
  // Use tenantId from JWT so X-Tenant-Id matches what backend expects (avoids 403 TENANT_MISMATCH)
  let tenantId = getTenantIdFromToken(token)
  if (!tenantId) {
    const user = data.user || data.data?.user
    tenantId = user?.tenantId ?? user?.tenant_id ?? data.data?.tenantId ?? data.tenantId
    if (tenantId && typeof tenantId === 'object') tenantId = tenantId.id ?? tenantId.slug ?? tenantId
    if (tenantId != null) tenantId = String(tenantId)
  }
  if (process.env.DEBUG || process.env.LOG_JWT) {
    const p = decodeJwtPayload(token)
    log('LOGIN', 'JWT', { role: p.role ?? p.roles ?? p.userRole, tenantId: p.tenantId ?? p.tenant_id, sub: p.sub ? '***' : undefined })
  }
  log('LOGIN', 'OK', { tenantId: tenantId || '(none)' })
  return { token, tenantId }
}

async function register(token, tenantId) {
  const body = {
    employee_id: EMPLOYEE_ID.toUpperCase().slice(0, 20),
    name: EMPLOYEE_NAME,
    email: EMPLOYEE_EMAIL.toLowerCase(),
    phone: EMPLOYEE_PHONE,
    password: EMPLOYEE_PASSWORD,
    role: ROLE.toLowerCase(),
    department: DEPARTMENT,
    designation: DESIGNATION,
    joining_date: JOINING_DATE,
    ...(tenantId && { tenantId }),
  }
  const useAuth = !process.env.REGISTER_NO_AUTH
  const headers = useAuth ? authHeaders(token, tenantId) : { 'Content-Type': 'application/json', Accept: 'application/json' }
  if (useAuth && !HRMS_APP_URL) {
    headers['Host'] = process.env.REGISTER_HOST || 'api.etelios.com'
  }
  log('REGISTER', 'POST', { url: REGISTER_URL, hasAuth: useAuth && !!token, hasTenant: !!tenantId, viaFrontend: !!HRMS_APP_URL })
  const out = await fetchResp(REGISTER_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  })
  if (!out.ok) {
    log('REGISTER', 'FAIL', { status: out.status, error: out.data?.error, message: out.data?.message })
    if (out.data?.message) console.error('Backend:', out.data.message)
    if (out.data?.missingFields) console.error('Missing:', out.data.missingFields)
  } else {
    log('REGISTER', 'OK', { status: out.status })
  }
  return out
}

async function createEmployee(token, tenantId) {
  const url = `${API_BASE}/hr/employees`
  const parts = EMPLOYEE_NAME.split(' ')
  const firstName = parts[0] || EMPLOYEE_NAME
  const lastName = parts.slice(1).join(' ') || ''
  const body = {
    employeeId: EMPLOYEE_ID,
    code: EMPLOYEE_ID,
    firstName,
    lastName,
    fullName: EMPLOYEE_NAME,
    email: EMPLOYEE_EMAIL.toLowerCase(),
    phone: EMPLOYEE_PHONE,
    department: DEPARTMENT,
    jobTitle: DESIGNATION,
    designation: DESIGNATION,
    roleFamily: 'Engineering',
    doj: new Date(JOINING_DATE + 'T00:00:00.000Z').toISOString(),
    status: 'active',
    password: EMPLOYEE_PASSWORD,
    roleName: ROLE.toLowerCase(),
    ...(tenantId && { tenantId }),
  }
  log('CREATE_EMPLOYEE', 'POST')
  const out = await fetchResp(url, {
    method: 'POST',
    headers: authHeaders(token, tenantId),
    body: JSON.stringify(body),
  })
  if (!out.ok) {
    log('CREATE_EMPLOYEE', 'FAIL', { status: out.status, error: out.data?.error, message: out.data?.message })
    if (out.data?.message) console.error('Backend:', out.data.message)
  } else {
    log('CREATE_EMPLOYEE', 'OK', { status: out.status })
  }
  return out
}

async function resolveEmployeeId(token, tenantId) {
  const url = `${API_BASE}/hr/employees?employee_id=${encodeURIComponent(EMPLOYEE_ID)}&limit=10`
  log('RESOLVE', 'GET')
  const { ok, status, data } = await fetchResp(url, { method: 'GET', headers: authHeaders(token, tenantId) })
  if (!ok) {
    log('RESOLVE', 'FAIL', { status, message: data?.message })
    return EMPLOYEE_ID
  }
  const list = data.data || data.employees || data.list || data
  const arr = Array.isArray(list) ? list : list?.data || []
  const first = arr.find((e) => (e.employee_id || e.employeeId) === EMPLOYEE_ID) || arr[0]
  const id = first ? (first.id || first._id || first.employeeId || first.employee_id) : null
  if (id) log('RESOLVE', 'OK', { backendId: id })
  return id ? String(id) : EMPLOYEE_ID
}

async function updateStatutory(token, tenantId, employeeId) {
  const url = `${API_BASE}/hr/employees/${employeeId}`
  log('STATUTORY', 'PUT')
  const out = await fetchResp(url, {
    method: 'PUT',
    headers: authHeaders(token, tenantId),
    body: JSON.stringify({ panNumber: null, bankAccount: null, uan: null }),
  })
  log('STATUTORY', out.ok ? 'OK' : 'FAIL', { status: out.status })
  return out.ok
}

async function assignRole(token, tenantId, employeeId) {
  const url = `${API_BASE}/hr/employees/${employeeId}/assign-role`
  const parts = EMPLOYEE_NAME.split(' ')
  const firstName = parts[0] || EMPLOYEE_NAME
  const lastName = parts.slice(1).join(' ') || ''
  const role = ROLE.toLowerCase()
  // Backend validation requires firstName, employeeId (send both camelCase and snake_case)
  const body = {
    firstName,
    lastName,
    first_name: firstName,
    last_name: lastName,
    employeeId: employeeId,
    employee_id: EMPLOYEE_ID,
    roleName: role,
    role,
    role_name: role,
  }
  if (process.env.DEBUG) log('ASSIGN_ROLE', 'body', body)
  log('ASSIGN_ROLE', 'POST')
  const out = await fetchResp(url, {
    method: 'POST',
    headers: authHeaders(token, tenantId),
    body: JSON.stringify(body),
  })
  if (!out.ok && out.status === 400) {
    log('ASSIGN_ROLE', 'Backend 400', out.data)
    console.error('Tip: Backend may validate User from DB (not body). If employee was created with firstName/employeeId, this may be a backend bug.')
  }
  log('ASSIGN_ROLE', out.ok ? 'OK' : 'FAIL', { status: out.status })
  return out.ok
}

async function updateStatus(token, tenantId, employeeId) {
  const url = `${API_BASE}/hr/employees/${employeeId}/status`
  const parts = EMPLOYEE_NAME.split(' ')
  const firstName = parts[0] || EMPLOYEE_NAME
  const lastName = parts.slice(1).join(' ') || ''
  // Backend validation requires firstName, employeeId; do NOT send role (backend expects ObjectId)
  const body = {
    status: 'active',
    employmentStatus: 'active',
    firstName,
    lastName,
    first_name: firstName,
    last_name: lastName,
    employeeId: employeeId,
    employee_id: EMPLOYEE_ID,
  }
  if (process.env.DEBUG) log('STATUS', 'body', body)
  log('STATUS', 'PATCH')
  const out = await fetchResp(url, {
    method: 'PATCH',
    headers: authHeaders(token, tenantId),
    body: JSON.stringify(body),
  })
  if (!out.ok && out.status === 400) {
    log('STATUS', 'Backend 400', out.data)
    console.error('Tip: Backend expects role as ObjectId; status may validate full User. Try SKIP_STATUS=1 to still pass script.')
  }
  log('STATUS', out.ok ? 'OK' : 'FAIL', { status: out.status })
  return out.ok
}

function getBackendId(fromData) {
  if (!fromData) return null
  const d = fromData.data ?? fromData
  return d.id ?? d._id ?? d.employeeId ?? d.employee_id ?? null
}

async function main() {
  console.log('Backend API base:', API_BASE)
  if (!process.env.BACKEND_URL && !process.env.NEXT_PUBLIC_API_BASE_URL && !process.env.API_BASE_URL) {
    console.log('(Using default backend. Set BACKEND_URL to override.)')
  }
  console.log('Employee:', EMPLOYEE_EMAIL, '| ID:', EMPLOYEE_ID)
  console.log('---')

  const { token, tenantId } = await login()

  let backendId = null
  const reg = await register(token, tenantId)
  if (reg.ok) backendId = getBackendId(reg.data)

  let createOk = false
  if (!backendId) {
    const create = await createEmployee(token, tenantId)
    createOk = create.ok
    if (create.ok) backendId = getBackendId(create.data)
  }

  if (!backendId) backendId = await resolveEmployeeId(token, tenantId)

  if (!backendId) {
    console.error('---\nCould not get backend employee id (register + create failed).')
    console.error('Check: BACKEND_URL, login credentials, and backend logs for 4xx/5xx.')
    process.exit(1)
  }

  const statOk = await updateStatutory(token, tenantId, backendId)
  const skipRole = process.env.SKIP_ASSIGN_ROLE === '1'
  const skipStatus = process.env.SKIP_STATUS === '1'
  const roleOk = skipRole || (await assignRole(token, tenantId, backendId))
  const statusOk = skipStatus || (await updateStatus(token, tenantId, backendId))

  console.log('---')
  console.log('Done. Employee:', EMPLOYEE_EMAIL, '| Backend ID:', backendId)
  const fullOk = reg.ok && statOk && (skipRole || roleOk) && (skipStatus || statusOk) && !!backendId
  console.log('Summary: Login OK | Register', reg.ok ? 'OK' : 'FAIL', '| Create', createOk ? 'OK' : 'FAIL', '| Statutory', statOk ? 'OK' : 'FAIL', '| Role', skipRole ? 'SKIP' : (roleOk ? 'OK' : 'FAIL'), '| Status', skipStatus ? 'SKIP' : (statusOk ? 'OK' : 'FAIL'))
  if (!reg.ok) console.log('Tip: Set HRMS_APP_URL=http://localhost:3002 (with hrms-mfe running) to run register via frontend.')
  if (!roleOk && !skipRole) console.log('Tip: SKIP_ASSIGN_ROLE=1 to ignore assign-role and still exit 0 if rest OK.')
  if (!statusOk && !skipStatus) console.log('Tip: SKIP_STATUS=1 to ignore status update and still exit 0 if rest OK.')
  process.exit(fullOk ? 0 : 1)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
