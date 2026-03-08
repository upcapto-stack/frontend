#!/usr/bin/env node
/**
 * Test POST /api/hr/roster with doc-spec request body.
 * Login first, then POST and print full response.
 * Run: node scripts/test-roster-post.js
 */

const fs = require('fs')
const path = require('path')

function loadEnv() {
  const envPaths = [
    path.join(__dirname, '../packages/hrms-mfe/.env.local'),
    path.join(__dirname, '../.env.local'),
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
      break
    }
  }
}

function getBackendBase() {
  const base = (process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || '').trim()
  if (!base) return null
  const normalized = base.replace(/\/+$/, '')
  return normalized.endsWith('/api') ? normalized : `${normalized}/api`
}

async function login(base, email, password) {
  const res = await fetch(`${base}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || data.error || `Login ${res.status}`)
  const token = data.accessToken || data.data?.accessToken
  if (!token) throw new Error('No accessToken in login response')
  return token
}

async function main() {
  loadEnv()
  const base = getBackendBase()
  if (!base) {
    console.error('NEXT_PUBLIC_API_BASE_URL not set')
    process.exit(1)
  }

  const email = 'admin@upcapto.com'
  const password = 'Upcapto@2026'

  console.log('Backend:', base)
  console.log('Logging in as', email, '...')
  const token = await login(base, email, password)
  console.log('Login OK\n')

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Authorization: `Bearer ${token}`,
  }

  // Fetch stores to get valid storeId
  let storeId = 'store_id'
  let employeeId = 'EMP-2026-969954'
  const storesRes = await fetch(`${base}/hr/stores?limit=5`, { headers })
  if (storesRes.ok) {
    const storesData = await storesRes.json()
    const list = storesData.data ?? storesData
    const stores = Array.isArray(list) ? list : []
    if (stores.length > 0) {
      storeId = stores[0].id ?? stores[0]._id ?? stores[0].code ?? storeId
      console.log('Using storeId from API:', storeId, stores[0].name ? `(${stores[0].name})` : '')
    }
  }

  // Optionally get an employee from roster
  const rosterRes = await fetch(`${base}/hr/roster?page=1&limit=5`, { headers })
  if (rosterRes.ok) {
    const rosterData = await rosterRes.json()
    const list = rosterData.data ?? rosterData.roster ?? rosterData
    const roster = Array.isArray(list) ? list : []
    if (roster.length > 0) {
      employeeId = roster[0].employeeId ?? roster[0].employee_id ?? employeeId
      console.log('Using employeeId from roster:', employeeId)
    }
  }
  console.log('')

  const url = `${base}/hr/roster`
  const body = {
    employeeId,
    storeId,
    date: '2026-02-24',
    shift: 'MORNING',
    shiftStart: '09:00',
    shiftEnd: '18:00',
  }

  console.log('POST', url)
  console.log('Request body:', JSON.stringify(body, null, 2))
  console.log('')

  const res = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  })

  const text = await res.text()
  let data
  try {
    data = text ? JSON.parse(text) : {}
  } catch {
    data = { _raw: text.slice(0, 500) }
  }

  console.log('Status:', res.status, res.statusText)
  console.log('Response:', JSON.stringify(data, null, 2))
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
