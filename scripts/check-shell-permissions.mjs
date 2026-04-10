#!/usr/bin/env node
/**
 * Local RBAC probe: login → JWT permissions → GET /api/permission/user/:id
 *
 * Usage:
 *   node scripts/check-shell-permissions.mjs
 *   node scripts/check-shell-permissions.mjs --email you@corp.com --password 'secret'
 *
 * Env (optional):
 *   SHELL_URL=http://localhost:3000
 *   CHECK_EMAIL=...
 *   CHECK_PASSWORD=...
 */

const SHELL_URL = (process.env.SHELL_URL || 'http://localhost:3000').replace(/\/+$/, '')

const TENANT_ADMIN_AREA_CODES = [
  'route:/tenant-admin',
  'route:/admin',
  'view_admin_dashboard',
  'view_tenant_admin',
  'manage_permission_matrix',
  'admin_settings',
]
const PLATFORM_SUPER_CODES = [
  'platform:super_admin',
  'super_admin',
  'admin:platform',
  'route:/admin/super-admin',
  'route:/super-admin',
]

function parseArgs() {
  const out = { email: process.env.CHECK_EMAIL, password: process.env.CHECK_PASSWORD }
  const a = process.argv.slice(2)
  for (let i = 0; i < a.length; i++) {
    if (a[i] === '--email' && a[i + 1]) {
      out.email = a[++i]
    } else if (a[i] === '--password' && a[i + 1]) {
      out.password = a[++i]
    }
  }
  return out
}

function decodeJwtPayload(token) {
  try {
    const parts = String(token).split('.')
    if (parts.length !== 3) return null
    const json = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8')
    return JSON.parse(json)
  } catch {
    return null
  }
}

function unwrapData(raw) {
  if (raw && typeof raw === 'object' && 'data' in raw) return raw.data
  return raw
}

function parseEffectiveCodes(raw) {
  const body = unwrapData(raw)
  if (!body || typeof body !== 'object') return null
  const keys = [
    'effectivePermissions',
    'effective_permissions',
    'permissions',
    'grantedPermissions',
    'granted_permissions',
  ]
  for (const key of keys) {
    if (!Object.prototype.hasOwnProperty.call(body, key)) continue
    const c = body[key]
    if (Array.isArray(c)) return [...new Set(c.map(String).filter(Boolean))]
  }
  return null
}

function tenantFromPayload(p) {
  if (!p || typeof p !== 'object') return null
  return (
    p.tenantId ??
    p.tenant_id ??
    p.organizationId ??
    p.organization_id ??
    p.companyId ??
    null
  )
}

function hasWildcard(set) {
  return set.has('*') || set.has('**') || set.has('ALL')
}

function wouldAllowTenantAdminArea(codes, role) {
  const set = new Set((codes || []).map(String))
  if (hasWildcard(set)) return { ok: true, reason: 'wildcard in permissions' }
  for (const c of PLATFORM_SUPER_CODES) {
    if (set.has(c)) return { ok: true, reason: `platform code: ${c}` }
  }
  for (const c of TENANT_ADMIN_AREA_CODES) {
    if (set.has(c)) return { ok: true, reason: `tenant-area code: ${c}` }
  }
  const r = String(role ?? '')
    .toLowerCase()
    .replace(/_/g, '-')
    .trim()
  if (!r) return { ok: false, reason: 'no tenant codes and empty role' }
  if (r === 'tenant-admin' || r === 'tenantadmin') return { ok: true, reason: 'role tenant-admin' }
  if (r.includes('tenant') && r.includes('admin')) return { ok: true, reason: 'role contains tenant+admin' }
  if (r === 'admin' || r === 'administrator') return { ok: true, reason: 'role admin' }
  if (r.endsWith('-admin') || r.startsWith('admin-')) return { ok: true, reason: 'role *-admin / admin-*' }
  return { ok: false, reason: 'no matching tenant-area codes and role does not suggest tenant admin' }
}

async function main() {
  const { email, password } = parseArgs()
  if (!email || !password) {
    console.error(
      'Missing credentials. Set CHECK_EMAIL + CHECK_PASSWORD or pass --email / --password\n'
    )
    process.exit(1)
  }

  console.log('Shell:', SHELL_URL)
  console.log('---')

  const loginRes = await fetch(`${SHELL_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email, password, rememberMe: false }),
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
    console.error('Login failed HTTP', loginRes.status, loginJson)
    process.exit(1)
  }

  const accessToken = loginJson.accessToken || loginJson.data?.accessToken
  const user = loginJson.user || loginJson.data?.user
  const userId = user?.id || user?._id
  const role = user?.role

  console.log('Login: OK')
  console.log('  redirectPath:', loginJson.redirectPath ?? loginJson.data?.redirectPath ?? '(none)')
  console.log('  user.id:', userId)
  console.log('  user.role:', role)
  const loginPermCount = Array.isArray(user?.permissions) ? user.permissions.length : null
  console.log(
    '  user.permissions (login JSON):',
    loginPermCount != null ? `${loginPermCount} entries` : '(missing or not an array)'
  )
  console.log('---')

  if (!accessToken) {
    console.error('No accessToken in login response — cannot call permission API.')
    process.exit(1)
  }

  const jwtPayload = decodeJwtPayload(accessToken)
  const jwtCodes = parseEffectiveCodes(jwtPayload)
  const tenantId = tenantFromPayload(jwtPayload) || (user?.tenantId ? String(user.tenantId) : null)

  console.log('JWT (decoded payload, permission-related):')
  console.log('  tenantId (from JWT):', tenantFromPayload(jwtPayload))
  if (jwtPayload && typeof jwtPayload === 'object') {
    const keys = Object.keys(jwtPayload).filter((k) => /perm|role|tenant/i.test(k))
    console.log('  relevant keys:', keys.length ? keys.join(', ') : '(none)')
  }
  console.log('  effective codes from JWT list fields:', jwtCodes === null ? '(no array field)' : jwtCodes.length)
  if (jwtCodes && jwtCodes.length > 0 && jwtCodes.length <= 40) {
    console.log('  codes:', jwtCodes.join(', '))
  } else if (jwtCodes && jwtCodes.length > 40) {
    console.log('  codes (first 40):', jwtCodes.slice(0, 40).join(', '), '…')
  }
  console.log('---')

  const headers = {
    Accept: 'application/json',
    Authorization: `Bearer ${accessToken}`,
  }
  if (tenantId) headers['X-Tenant-Id'] = String(tenantId).trim().toLowerCase()

  if (!userId) {
    console.error('No user id — skipping GET /api/permission/user/:id')
    const fromJwtOnly = wouldAllowTenantAdminArea(jwtCodes || [], role)
    console.log('\nVerdict (JWT + role only):', fromJwtOnly.ok ? 'ALLOW tenant-admin' : 'DENY')
    console.log('Reason:', fromJwtOnly.reason)
    process.exit(fromJwtOnly.ok ? 0 : 2)
  }

  const permUrl = `${SHELL_URL}/api/permission/user/${encodeURIComponent(String(userId).trim())}`
  console.log('GET', permUrl)
  const permRes = await fetch(permUrl, { headers })
  const permText = await permRes.text()
  let permJson
  try {
    permJson = JSON.parse(permText)
  } catch {
    permJson = null
  }

  console.log('Permission API HTTP:', permRes.status)
  if (!permRes.ok) {
    console.log('Body (raw, first 800 chars):', permText.slice(0, 800))
  } else {
    const apiCodes = parseEffectiveCodes(permJson)
    console.log('  parsed effective codes:', apiCodes === null ? '(no known list key)' : apiCodes.length)
    if (apiCodes && apiCodes.length > 0 && apiCodes.length <= 40) {
      console.log('  codes:', apiCodes.join(', '))
    } else if (apiCodes && apiCodes.length > 40) {
      console.log('  codes (first 40):', apiCodes.slice(0, 40).join(', '), '…')
    }
  }
  console.log('---')

  let mergedCodes = []
  let mergeSource = 'none'
  if (permRes.ok && permJson) {
    const apiCodes = parseEffectiveCodes(permJson)
    if (apiCodes !== null) {
      mergedCodes = apiCodes
      mergeSource = 'permission API'
    }
  }
  if (mergeSource === 'none' && jwtCodes !== null) {
    mergedCodes = jwtCodes
    mergeSource = 'JWT only'
  }

  const set = new Set((mergedCodes || []).map(String))
  const matchedTenantCodes = TENANT_ADMIN_AREA_CODES.filter((c) => set.has(c))
  if (matchedTenantCodes.length) {
    console.log('Explicit tenant-area codes present:', matchedTenantCodes.join(', '))
  } else {
    console.log('Explicit tenant-area codes (route:/tenant-admin, view_tenant_admin, …): none in list')
  }

  const verdict = wouldAllowTenantAdminArea(mergedCodes, role)
  console.log('Verdict (codes from', mergeSource + '):', verdict.ok ? 'ALLOW tenant-admin' : 'DENY')
  console.log('Reason:', verdict.reason)

  if (!verdict.ok && jwtCodes && jwtCodes.length > 0 && permRes.ok && parseEffectiveCodes(permJson)?.length === 0) {
    console.log(
      '\nNote: JWT had codes but permission API returned an empty list — backend may be authoritative; fix backend or matrix.'
    )
  }
  if (!verdict.ok && (mergedCodes || []).length === 0) {
    console.log(
      '\nNote: Empty permission lists — ensure backend returns effectivePermissions/permissions for this user, or rely on admin role in JWT/user.'
    )
  }

  process.exit(verdict.ok ? 0 : 2)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
