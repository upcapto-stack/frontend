#!/usr/bin/env node
/**
 * Fetch today's attendance for Rudi and print raw response (to debug button state).
 * Uses same backend as app. Run: node scripts/fetch-today-attendance.js
 */

const API_BASE = 'http://k8s-ingressn-ingressn-3df442ea60-74e6b4f94ffda83f.elb.ap-south-1.amazonaws.com/api'
const EMAIL = 'rudi@gmail.com'
const PASSWORD = 'Rudi@3006'

async function main() {
  console.log('Login...')
  const loginRes = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  })
  const loginBody = await loginRes.json().catch(() => ({}))
  if (!loginRes.ok) {
    console.error('Login failed:', loginBody.message || loginBody.error)
    process.exit(1)
  }
  const token = loginBody.accessToken || loginBody.data?.accessToken
  const user = loginBody.user || loginBody.data?.user || loginBody.data
  const tenantId = user?.tenantId || user?.tenant_id || 'lenstrack'
  const employeeId = user?.employee_id || user?.employeeId
  if (!token || !employeeId) {
    console.error('No token or employeeId')
    process.exit(1)
  }
  console.log('EmployeeId:', employeeId, 'TenantId:', tenantId)
  console.log('')

  const url = `${API_BASE}/attendance/today?employeeId=${employeeId}&date=${new Date().toISOString().split('T')[0]}`
  console.log('GET', url)
  const res = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'X-Tenant-Id': tenantId,
    },
  })
  const data = await res.json().catch(() => ({}))
  console.log('Status:', res.status)
  console.log('Response (raw):')
  console.log(JSON.stringify(data, null, 2))
  console.log('')

  const record = data.data ?? data
  const checkIn = record?.clockIn ?? record?.checkIn ?? record?.check_in ?? record?.check_in_time
  const checkOut = record?.clockOut ?? record?.checkOut ?? record?.check_out ?? record?.check_out_time
  console.log('Extracted: checkIn =', checkIn, 'checkOut =', checkOut, 'isClockedIn =', record?.isClockedIn)
  if (checkIn && typeof checkIn === 'object') {
    console.log('  checkIn.time =', checkIn.time, 'checkIn.timestamp =', checkIn.timestamp)
  }
  if (checkOut && typeof checkOut === 'object') {
    console.log('  checkOut.time =', checkOut.time)
  }

  // Also fetch list for same day to see if there's an open session
  const dateStr = new Date().toISOString().split('T')[0]
  const listUrl = `${API_BASE}/attendance?employeeId=${employeeId}&date=${dateStr}`
  console.log('\nGET list', listUrl)
  const listRes = await fetch(listUrl, {
    headers: { 'Authorization': `Bearer ${token}`, 'X-Tenant-Id': tenantId },
  })
  const listData = await listRes.json().catch(() => ({}))
  const list = listData.data ?? listData.records ?? listData
  const arr = Array.isArray(list) ? list : (list?.data ?? list?.records ?? [])
  console.log('List length:', arr.length)
  arr.forEach((r, i) => {
    const cin = r.clockIn ?? r.checkIn ?? r.check_in ?? r.check_in_time
    const cout = r.clockOut ?? r.checkOut ?? r.check_out ?? r.check_out_time
    const hasIn = cin != null && (typeof cin !== 'object' || cin?.time != null)
    const hasOut = cout != null && (typeof cout !== 'object' || cout?.time != null)
    console.log(`  [${i}] id=${r.id} hasCheckIn=${hasIn} hasCheckOut=${hasOut} isClockedIn=${hasIn && !hasOut}`)
  })
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
