#!/usr/bin/env node
/**
 * E2E setup: Login as admin → Create department → Create employee → Create store →
 * Assign employee to store (roster) → Login as employee → Clock in → Clock out.
 *
 * Saves employee credentials to scripts/e2e-employee-credentials.json
 *
 * Usage: node scripts/e2e-setup-login-and-punch.js
 * Prereqs: Shell on http://localhost:3000, HRMS on http://localhost:3002, backend reachable.
 */

const BASE_SHELL = process.env.SHELL_URL || 'http://localhost:3000'
const BASE_HRMS = process.env.HRMS_URL || 'http://localhost:3002'

const ADMIN_EMAIL = 'admin@upcapto.com'
const ADMIN_PASSWORD = 'Upcapto@2026'

const DEPARTMENT_NAME = 'etelios frontend'
const DEPARTMENT_CODE = 'ETFRONT'

const EMPLOYEE_FIRST_NAME = 'Etelios'
const EMPLOYEE_LAST_NAME = 'Demo User'
const EMPLOYEE_EMAIL = 'demo.employee@upcapto.com'
const EMPLOYEE_ID = 'ETEMP001'
const EMPLOYEE_PASSWORD = 'Employee@2026'

const STORE_NAME = 'Etelios Frontend Store'
const STORE_CODE = 'ETFS01'

const fs = require('fs')
const path = require('path')

function log(msg, data = null) {
  const line = data ? `${msg} ${JSON.stringify(data)}` : msg
  console.log(line)
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

async function fetchJson(url, options = {}, retries = 2) {
  let lastErr
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt > 0) {
      log('Retry after 5s...', { attempt })
      await sleep(5000)
    }
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    })
    const text = await res.text()
    let data
    try {
      data = text ? JSON.parse(text) : {}
    } catch {
      lastErr = new Error(`Non-JSON response ${res.status}: ${text.slice(0, 200)}`)
      lastErr.status = res.status
      if (res.status === 429 && attempt < retries) continue
      throw lastErr
    }
    if (!res.ok) {
      lastErr = new Error(data.message || data.error || `HTTP ${res.status}`)
      lastErr.status = res.status
      lastErr.data = data
      if (res.status === 429 && attempt < retries) continue
      throw lastErr
    }
    return data
  }
  throw lastErr
}

async function login(baseUrl, email, password) {
  log('Logging in...', { email, baseUrl })
  const data = await fetchJson(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  const token = data.accessToken || data.data?.accessToken
  const user = data.user || data.data?.user
  if (!token) throw new Error('No access token in login response')
  const tenantId = user?.tenantId || user?.tenant_id || data.data?.user?.tenantId
  log('Login OK', { tenantId: tenantId || '(none)' })
  return { token, user, tenantId }
}

function authHeaders(token, tenantId) {
  const h = { Authorization: `Bearer ${token}` }
  if (tenantId) h['X-Tenant-Id'] = tenantId
  return h
}

async function createDepartment(baseUrl, token, tenantId) {
  log('Creating department...', { name: DEPARTMENT_NAME })
  const body = {
    name: DEPARTMENT_NAME,
    code: DEPARTMENT_CODE,
    status: 'active',
    location: 'Head Office',
  }
  const data = await fetchJson(`${baseUrl}/api/hr/departments`, {
    method: 'POST',
    headers: authHeaders(token, tenantId),
    body: JSON.stringify(body),
  })
  const dept = data.data || data
  const id = dept.id || dept._id
  log('Department created', { id, name: dept.name })
  return id || dept
}

async function createEmployee(baseUrl, token, tenantId, departmentId) {
  log('Creating employee...', { email: EMPLOYEE_EMAIL })
  const body = {
    employeeId: EMPLOYEE_ID,
    firstName: EMPLOYEE_FIRST_NAME,
    lastName: EMPLOYEE_LAST_NAME,
    email: EMPLOYEE_EMAIL,
    password: EMPLOYEE_PASSWORD,
    phone: '+91 9876543210',
    position: 'Developer',
    department: departmentId || DEPARTMENT_NAME,
    location: 'Head Office',
    status: 'active',
    joinDate: new Date().toISOString().split('T')[0],
  }
  const data = await fetchJson(`${baseUrl}/api/hr/employees`, {
    method: 'POST',
    headers: authHeaders(token, tenantId),
    body: JSON.stringify(body),
  })
  const emp = data.data || data
  const id = emp.id || emp._id || emp.employeeId || EMPLOYEE_ID
  log('Employee created', { id, email: emp.email })
  return { id, email: emp.email || EMPLOYEE_EMAIL, password: EMPLOYEE_PASSWORD }
}

async function createStore(baseUrl, token, tenantId) {
  await sleep(2000)
  log('Creating store...', { name: STORE_NAME })
  const body = {
    name: STORE_NAME,
    code: STORE_CODE,
    status: 'active',
    address: {
      street: '123 Main Road',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400001',
    },
  }
  try {
    const data = await fetchJson(`${baseUrl}/api/hr/stores`, {
      method: 'POST',
      headers: authHeaders(token, tenantId),
      body: JSON.stringify(body),
    })
    const store = data.data || data
    const id = store.id || store._id
    log('Store created', { id, name: store.name })
    return id
  } catch (err) {
    if (err.message && err.message.includes('already exists')) {
      log('Store exists, fetching list...')
      const list = await fetchJson(`${baseUrl}/api/hr/stores?limit=100`, {
        headers: authHeaders(token, tenantId),
      })
      const arr = Array.isArray(list) ? list : list.data || list.stores || []
      const existing = arr.find((s) => (s.code || s.storeCode) === STORE_CODE || s.name === STORE_NAME)
      if (existing) {
        const id = existing.id || existing._id
        log('Using existing store', { id, name: existing.name })
        return id
      }
    }
    throw err
  }
}

async function createRosterEntry(baseUrl, token, tenantId, employeeId, storeId) {
  log('Creating roster entry (assign employee to store)...')
  const today = new Date().toISOString().split('T')[0]
  const body = {
    employeeId,
    storeId,
    date: today,
    shift: 'MORNING',
  }
  const data = await fetchJson(`${baseUrl}/api/roster`, {
    method: 'POST',
    headers: authHeaders(token, tenantId),
    body: JSON.stringify(body),
  })
  log('Roster entry created', data.data || data)
}

async function clockIn(baseUrl, token) {
  log('Clock in...')
  const body = {
    latitude: 19.076,
    longitude: 72.8777,
    notes: 'E2E script punch in',
  }
  const data = await fetchJson(`${baseUrl}/api/attendance/clock-in`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  })
  log('Clock in OK', data.message || data)
}

async function clockOut(baseUrl, token, employeeId) {
  log('Clock out...')
  const body = {
    employeeId,
    timestamp: new Date().toISOString(),
  }
  const data = await fetchJson(`${baseUrl}/api/attendance/check-out`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  })
  log('Clock out OK', data.message || data)
}

async function main() {
  const credentialsPath = path.join(__dirname, 'e2e-employee-credentials.json')
  log('Using Shell:', BASE_SHELL, 'HRMS:', BASE_HRMS)
  await sleep(3000)
  log('Starting (delay to avoid rate limit)...')

  const { token: adminToken, tenantId } = await login(BASE_SHELL, ADMIN_EMAIL, ADMIN_PASSWORD)
  if (!tenantId) {
    console.warn('No tenantId from login – some APIs may require X-Tenant-Id. Proceeding.')
  }

  const departmentId = await createDepartment(BASE_SHELL, adminToken, tenantId)
  const employee = await createEmployee(BASE_SHELL, adminToken, tenantId, departmentId)
  const storeId = await createStore(BASE_SHELL, adminToken, tenantId)

  try {
    await createRosterEntry(BASE_HRMS, adminToken, tenantId, employee.id, storeId)
  } catch (err) {
    log('Roster create failed (continuing):', err.message)
  }

  fs.writeFileSync(
    credentialsPath,
    JSON.stringify(
      {
        email: employee.email,
        password: employee.password,
        employeeId: employee.id,
        storeId,
        departmentId,
        createdAt: new Date().toISOString(),
      },
      null,
      2
    )
  )
  log('Saved employee credentials to', credentialsPath)

  try {
    const { token: employeeToken } = await login(BASE_SHELL, employee.email, employee.password)
    await clockIn(BASE_SHELL, employeeToken)
    await sleep(1500)
    await clockOut(BASE_SHELL, employeeToken, employee.id)
    console.log('\nDone. Clock in/out completed.')
  } catch (err) {
    console.warn('\nEmployee login or clock in/out failed:', err.message)
    console.log('Credentials were saved. You can login from the UI with the credentials below.')
  }
  console.log('\nEmployee login: email =', employee.email, ', password =', employee.password)
  console.log('Credentials file:', credentialsPath)
}

main().catch((err) => {
  console.error('Error:', err.message)
  if (err.data) console.error('Response:', err.data)
  process.exit(1)
})
