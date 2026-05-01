#!/usr/bin/env node
/**
 * Login to shell BFF, then call HRMS attendance today with Bearer token.
 *
 * Usage (never commit passwords; use inline env for one-off runs only):
 *   export LOGIN_EMAIL='you@example.com'
 *   export LOGIN_PASSWORD='********'
 *   # optional: export TENANT_ID='your-tenant'
 *   # optional: export SHELL_BASE_URL='https://app.etelios.com'
 *   # optional: export ATTENDANCE_TODAY_URL='https://app.etelios.com/hrms/api/attendance/today?employeeId=EMP-xxx'
 *   node packages/shell/scripts/login-then-hrms-attendance-today.mjs
 */

const SHELL_BASE = (process.env.SHELL_BASE_URL || 'https://app.etelios.com').replace(/\/$/, '')
const email = process.env.LOGIN_EMAIL || process.env.EMAIL
const password = process.env.LOGIN_PASSWORD || process.env.PASSWORD
const tenantId = (process.env.TENANT_ID || process.env.tenantId || '').trim() || undefined

const employeeId = process.env.EMPLOYEE_ID || 'EMP-2026-206082'
const attendanceUrl =
  process.env.ATTENDANCE_TODAY_URL ||
  `${SHELL_BASE}/hrms/api/attendance/today?employeeId=${encodeURIComponent(employeeId)}`

function extractAccessToken(json) {
  if (!json || typeof json !== 'object') return ''
  if (json.accessToken && typeof json.accessToken === 'string') return json.accessToken
  if (json.data && typeof json.data === 'object') {
    const d = json.data
    if (typeof d.accessToken === 'string') return d.accessToken
    if (typeof d.token === 'string') return d.token
  }
  if (typeof json.token === 'string') return json.token
  return ''
}

async function main() {
  if (!email || !password) {
    console.error(
      'Set LOGIN_EMAIL and LOGIN_PASSWORD in the environment (e.g. export before running this script).'
    )
    process.exit(1)
  }

  const body = { email, password, ...(tenantId ? { tenantId } : {}) }

  const loginRes = await fetch(`${SHELL_BASE}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  })

  const loginText = await loginRes.text()
  let loginJson
  try {
    loginJson = JSON.parse(loginText)
  } catch {
    console.error('Login: non-JSON response', loginRes.status, loginText.slice(0, 500))
    process.exit(1)
  }

  if (!loginRes.ok) {
    console.error('Login failed:', loginRes.status, JSON.stringify(loginJson, null, 2))
    process.exit(1)
  }

  const token = extractAccessToken(loginJson)
  if (!token) {
    console.error('Login response had no accessToken. Keys:', Object.keys(loginJson).join(', '))
    process.exit(1)
  }

  const attRes = await fetch(attendanceUrl, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  const attText = await attRes.text()
  let attJson
  try {
    attJson = JSON.parse(attText)
  } catch {
    console.log('HTTP', attRes.status, '(non-JSON body)', attText.slice(0, 2000))
    process.exit(attRes.ok ? 0 : 1)
  }

  console.log(JSON.stringify({ status: attRes.status, body: attJson }, null, 2))
  process.exit(attRes.ok ? 0 : 1)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
