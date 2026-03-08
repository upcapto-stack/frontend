#!/usr/bin/env node
/**
 * Login directly against the backend API (no shell proxy).
 * Uses NEXT_PUBLIC_API_BASE_URL or the default ELB URL.
 *
 * Usage: node scripts/login-backend.js
 *   Or:   NEXT_PUBLIC_API_BASE_URL=https://your-backend.com node scripts/login-backend.js
 */

const BACKEND_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  'http://k8s-ingressn-ingressn-3df442ea60-74e6b4f94ffda83f.elb.ap-south-1.amazonaws.com'

const EMAIL = 'admin@upcapto.com'
const PASSWORD = 'Upcapto@2026'

const loginUrl = BACKEND_BASE.endsWith('/api')
  ? `${BACKEND_BASE}/auth/login`
  : `${BACKEND_BASE.replace(/\/$/, '')}/api/auth/login`

async function login() {
  console.log('Backend URL:', BACKEND_BASE)
  console.log('Login endpoint:', loginUrl)
  console.log('Logging in as:', EMAIL)

  const res = await fetch(loginUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      email: EMAIL,
      emailOrEmployeeId: EMAIL,
      password: PASSWORD,
    }),
  })

  const text = await res.text()
  let data
  try {
    data = text ? JSON.parse(text) : {}
  } catch {
    console.error('Non-JSON response:', res.status, text.slice(0, 300))
    process.exit(1)
  }

  if (!res.ok) {
    console.error('Login failed:', res.status, data.message || data.error || JSON.stringify(data))
    process.exit(1)
  }

  const token = data.accessToken || data.data?.accessToken || data.token
  const user = data.user || data.data?.user
  const refreshToken = data.refreshToken || data.data?.refreshToken

  if (token) {
    console.log('Login OK')
    console.log('Access token:', token.slice(0, 30) + '...')
    if (user) console.log('User:', user.email || user.emailOrEmployeeId, user.name || user.employeeId)
    if (refreshToken) console.log('Refresh token: present')
    return { token, user, refreshToken }
  }

  console.log('Response (no token):', JSON.stringify(data, null, 2))
  return data
}

login().catch((err) => {
  console.error('Error:', err.message)
  if (err.cause) console.error('Cause:', err.cause.message || err.cause)
  process.exit(1)
})
