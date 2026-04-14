#!/usr/bin/env node
/**
 * Smoke-test shell-proxied permission routes (same-origin /api/permission/*).
 *
 * Usage:
 *   PERMISSION_TEST_TOKEN="jwt" PERMISSION_TEST_USER_ID="mongoId" node scripts/test-permission-apis.mjs
 *   # or login:
 *   PERMISSION_TEST_EMAIL=a@b.com PERMISSION_TEST_PASSWORD=secret PERMISSION_TEST_TENANT=lenstrack node scripts/test-permission-apis.mjs
 *
 * Optional: TEST_SHELL_URL=http://localhost:3000
 */

const BASE = (process.env.TEST_SHELL_URL || 'http://localhost:3000').replace(/\/+$/, '')

async function login() {
  const email = process.env.PERMISSION_TEST_EMAIL
  const password = process.env.PERMISSION_TEST_PASSWORD
  const tenantId = process.env.PERMISSION_TEST_TENANT || 'lenstrack'
  if (!email || !password) {
    console.error('Need PERMISSION_TEST_TOKEN + PERMISSION_TEST_USER_ID, or PERMISSION_TEST_EMAIL + PERMISSION_TEST_PASSWORD')
    process.exit(1)
  }
  const r = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, tenantId }),
  })
  const t = await r.text()
  let j = {}
  try {
    j = JSON.parse(t)
  } catch {
    /* ignore */
  }
  if (!r.ok) {
    console.error('Login failed', r.status, t.slice(0, 400))
    process.exit(1)
  }
  const token = j.accessToken || j.data?.accessToken
  const userId = j.user?.id || j.data?.user?.id
  if (!token || !userId) {
    console.error('Login response missing token or user id')
    process.exit(1)
  }
  return { token, userId, tenantId }
}

function summarize(j) {
  if (j == null) return 'null'
  if (typeof j !== 'object') return String(j).slice(0, 120)
  if (Array.isArray(j.data)) return `data[${j.data.length}] success=${j.success}`
  const d = j.data
  if (d && typeof d === 'object') {
    const parts = []
    if (Array.isArray(d.groups)) parts.push(`groups=${d.groups.length}`)
    if (Array.isArray(d.flat)) parts.push(`flat=${d.flat.length}`)
    if (d.state || d.custom_permissions) parts.push('hasUserState')
    if (typeof d.allowed === 'boolean') parts.push(`allowed=${d.allowed}`)
    if (j.message) parts.push(`msg=${String(j.message).slice(0, 40)}`)
    return parts.join(' ') || JSON.stringify(Object.keys(d)).slice(0, 80)
  }
  if (j.message) return `message=${String(j.message).slice(0, 80)}`
  return JSON.stringify(Object.keys(j)).slice(0, 80)
}

async function main() {
  let token = process.env.PERMISSION_TEST_TOKEN
  let userId = process.env.PERMISSION_TEST_USER_ID
  let tenantId = process.env.PERMISSION_TEST_TENANT || 'lenstrack'

  if (!token || !userId) {
    const s = await login()
    token = s.token
    userId = s.userId
    tenantId = s.tenantId
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    'X-Tenant-Id': tenantId,
  }

  const uid = encodeURIComponent(userId)
  const rows = []
  const skipUsers = process.env.PERMISSION_SKIP_USERS === '1' || process.env.PERMISSION_SKIP_USERS === 'true'

  async function get(path, timeoutMs) {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), timeoutMs)
    try {
      const r = await fetch(`${BASE}${path}`, { headers, signal: ctrl.signal })
      const txt = await r.text()
      let j = null
      try {
        j = txt ? JSON.parse(txt) : null
      } catch {
        j = { _parseError: true, _snippet: txt.slice(0, 120) }
      }
      rows.push({ method: 'GET', path, status: r.status, ok: r.ok, detail: summarize(j) })
    } catch (e) {
      rows.push({ method: 'GET', path, status: 0, ok: false, detail: e.name === 'AbortError' ? 'timeout' : String(e.message) })
    } finally {
      clearTimeout(timer)
    }
  }

  /** One GET /permission/user/:id — returns If-Match from ETag or permissionsRevision */
  async function getUserPermissionState(timeoutMs, rowNote = '') {
    const path = `/api/permission/user/${uid}`
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), timeoutMs)
    try {
      const r = await fetch(`${BASE}${path}`, { headers, signal: ctrl.signal })
      const txt = await r.text()
      let j = null
      try {
        j = txt ? JSON.parse(txt) : null
      } catch {
        j = { _parseError: true, _snippet: txt.slice(0, 120) }
      }
      rows.push({
        method: 'GET',
        path: rowNote ? `${path} ${rowNote}` : path,
        status: r.status,
        ok: r.ok,
        detail: summarize(j),
      })
      const etag = r.headers.get('etag')
      const root = j?.data ?? j
      const rev =
        typeof root?.permissionsRevision === 'number'
          ? root.permissionsRevision
          : typeof root?.permRev === 'number'
            ? root.permRev
            : typeof root?.state?.permissionsRevision === 'number'
              ? root.state.permissionsRevision
              : undefined
      let ifMatch = 'W/"permrev-0"'
      if (typeof rev === 'number' && Number.isFinite(rev)) {
        ifMatch = `W/"permrev-${rev}"`
      } else if (etag?.trim()) {
        ifMatch = etag.trim()
      }
      return { ifMatch, ok: r.ok }
    } catch (e) {
      rows.push({
        method: 'GET',
        path,
        status: 0,
        ok: false,
        detail: e.name === 'AbortError' ? 'timeout' : String(e.message),
      })
      return { ifMatch: 'W/"permrev-0"', ok: false }
    } finally {
      clearTimeout(timer)
    }
  }

  async function req(method, path, body, extraHeaders = {}) {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 60000)
    try {
      const r = await fetch(`${BASE}${path}`, {
        method,
        headers: { 'Content-Type': 'application/json', ...headers, ...extraHeaders },
        body: body != null ? JSON.stringify(body) : undefined,
        signal: ctrl.signal,
      })
      const txt = await r.text()
      let j = null
      try {
        j = txt ? JSON.parse(txt) : null
      } catch {
        j = { _snippet: txt.slice(0, 120) }
      }
      rows.push({ method, path, status: r.status, ok: r.ok, detail: summarize(j) })
    } catch (e) {
      rows.push({ method, path, status: 0, ok: false, detail: e.name === 'AbortError' ? 'timeout' : String(e.message) })
    } finally {
      clearTimeout(timer)
    }
  }

  await get('/api/permission/catalog', 20000)
  if (!skipUsers) {
    await get('/api/permission/users?page=1&limit=20', 15000)
  } else {
    rows.push({
      method: 'GET',
      path: '/api/permission/users?page=1&limit=20',
      status: 0,
      ok: false,
      detail: 'skipped (PERMISSION_SKIP_USERS)',
    })
  }

  const { ifMatch } = await getUserPermissionState(20000)

  await req('POST', `/api/permission/user/${uid}/escalation-preview`, {
    custom_permissions: [],
    permission_denials: [],
  })

  await req('PATCH', `/api/permission/user/${uid}/overrides`, { custom_permissions: [], permission_denials: [] }, { 'If-Match': ifMatch })

  /** PATCH bumps revision — re-read before reset or backend returns 412 */
  const { ifMatch: ifMatchAfterPatch } = await getUserPermissionState(20000, '[re-read rev for reset]')

  await req('POST', `/api/permission/user/${uid}/reset`, {}, { 'If-Match': ifMatchAfterPatch })

  console.log(`Base: ${BASE}\n`)
  console.table(rows.map((r) => ({ method: r.method, path: r.path, status: r.status, ok: r.ok, detail: r.detail })))
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
