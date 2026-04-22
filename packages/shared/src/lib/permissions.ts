/**
 * Backend-driven effective permissions only. No role→permission matrix.
 * Codes come from JWT claims and/or GET /api/permission/user/:id (authoritative replace, not role matrix).
 */

function unwrapData<T>(raw: unknown): T {
  if (raw && typeof raw === 'object' && 'data' in (raw as object)) {
    return (raw as { data: T }).data
  }
  return raw as T
}

/** Ordered keys: first property present on the payload as an array wins (including `[]`). */
const EFFECTIVE_PERMISSION_KEYS = [
  'effectivePermissions',
  'effective_permissions',
  'permissions',
  'grantedPermissions',
  'granted_permissions',
  'permissionCodes',
  'permission_codes',
  'customPermissions',
  'custom_permissions',
] as const

/**
 * Passthrough of backend/JWT effective codes. Returns `null` when no known list property exists.
 * Empty array is valid (explicit “no permissions”).
 */
export function parseEffectiveCodesFromPermissionPayload(raw: unknown): string[] | null {
  const body = unwrapData<Record<string, unknown>>(raw)
  for (const key of EFFECTIVE_PERMISSION_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(body, key)) continue
    const c = body[key]
    if (Array.isArray(c)) {
      return [...new Set(c.map(String).filter(Boolean))]
    }
  }
  const scopeVal = body.scopes ?? body.scope
  if (typeof scopeVal === 'string' && scopeVal.trim()) {
    return [...new Set(scopeVal.split(/[\s,]+/).map((s) => s.trim()).filter(Boolean))]
  }
  return null
}

/** Parse permRev / permissionsRevision from GET /api/permission/user/:id (or JWT-shaped body). */
export function parsePermRevFromPermissionPayload(raw: unknown): number | undefined {
  const body = unwrapData<Record<string, unknown>>(raw)
  const rev =
    body.permRev ??
    body.permissionsRevision ??
    body.permissions_revision ??
    body.permission_revision
  if (typeof rev === 'number' && Number.isFinite(rev)) return rev
  if (rev != null && String(rev).trim() !== '') {
    const n = Number(rev)
    return Number.isFinite(n) ? n : undefined
  }
  return undefined
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const json = atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'))
    return JSON.parse(json) as Record<string, unknown>
  } catch {
    return null
  }
}

/** Convenience: JWT string → same rules as API payload. */
export function parseEffectiveCodesFromJwtToken(accessToken: string | null | undefined): string[] | null {
  if (!accessToken) return null
  const payload = decodeJwtPayload(accessToken)
  if (!payload) return null
  return parseEffectiveCodesFromPermissionPayload(payload)
}

/**
 * Apply JWT permission claims when present: **replaces** `user.permissions` with the JWT list
 * (including `[]`). If the JWT has no explicit list property, leaves `permissions` unchanged.
 */
export function mergePermissionsFromJwtPayload<T extends { permissions?: string[] }>(
  user: T,
  accessToken: string | null | undefined
): T {
  if (!accessToken) return user
  const payload = decodeJwtPayload(accessToken)
  if (!payload) return user
  const fromJwt = parseEffectiveCodesFromPermissionPayload(payload)
  const permRev = parsePermRevFromPermissionPayload(payload)
  if (fromJwt === null) {
    if (permRev == null) return user
    return { ...user, permRev }
  }
  /** JWT often includes `permissions: []` while login / profile already merged codes — do not wipe. */
  if (
    fromJwt.length === 0 &&
    Array.isArray(user.permissions) &&
    user.permissions.length > 0
  ) {
    return {
      ...user,
      ...(permRev != null ? { permRev } : {}),
    }
  }
  return {
    ...user,
    permissions: fromJwt,
    ...(permRev != null ? { permRev } : {}),
  }
}

export function effectivePermissionSet(user: { permissions?: string[] | null } | null | undefined): Set<string> {
  const list = user?.permissions
  if (!Array.isArray(list)) return new Set()
  return new Set(list.map(String).filter(Boolean))
}

export function hasWildcard(set: Set<string>): boolean {
  return set.has('*') || set.has('**') || set.has('ALL')
}

/** True if the effective set includes this exact code (or wildcard). */
export function hasPermission(
  user: { permissions?: string[] | null } | null | undefined,
  code: string
): boolean {
  const set = effectivePermissionSet(user)
  if (hasWildcard(set)) return true
  return set.has(code)
}

export function hasAnyPermission(
  user: { permissions?: string[] | null } | null | undefined,
  codes: readonly string[]
): boolean {
  if (!codes.length) return false
  const set = effectivePermissionSet(user)
  if (hasWildcard(set)) return true
  return codes.some((c) => set.has(c))
}

/**
 * Aliases for legacy UI gates (resource + action → strings the backend may emit).
 * Does not infer effective permissions — only matches alternate encodings of the same capability.
 */
export function legacyResourceActionPermissionAliases(resource: string, action: string): string[] {
  const r = String(resource)
  const a = String(action)
  const seg = r.replace(/-/g, '_')
  return [...new Set([`${a}_${seg}`, `${r}:${a}`, `${r}/${a}`, `${a}:${r}`])]
}

/** Gate UI that used canAccess(role, resource, action) — now checks effective codes on user. */
export function userCanAccessResourceAction(
  user: { permissions?: string[] | null; role?: string | null } | null | undefined,
  resource: string,
  action: string
): boolean {
  if (!user) return false
  const aliases = legacyResourceActionPermissionAliases(resource, action)
  return hasAnyPermission(user, aliases)
}

/** Flatten JWT/API permission strings and structured { module, resource, actions } rows into code strings. */
export function coalesceEffectivePermissionStrings(
  user: { permissions?: unknown } | null | undefined
): string[] {
  if (!user?.permissions || !Array.isArray(user.permissions)) return []
  const out: string[] = []
  for (const p of user.permissions) {
    if (typeof p === 'string' && p.trim()) {
      out.push(p.trim())
      continue
    }
    if (!p || typeof p !== 'object') continue
    const o = p as Record<string, unknown>
    if (typeof o.id === 'string' && o.id.trim() && typeof o.module !== 'string') {
      out.push(o.id.trim())
      continue
    }
    const module = o.module
    const resource = o.resource
    if (typeof module !== 'string' || typeof resource !== 'string') continue
    const actions = o.actions
    if (Array.isArray(actions)) {
      for (const a of actions) {
        if (typeof a === 'string') {
          out.push(...moduleResourceActionPermissionAliases(module, resource, a))
        }
      }
    } else if (typeof o.action === 'string') {
      out.push(...moduleResourceActionPermissionAliases(module, resource, o.action))
    }
  }
  return [...new Set(out)]
}

/** Aliases for shell module/resource/action checks (backend may emit any of these). */
export function moduleResourceActionPermissionAliases(
  module: string,
  resource: string,
  action: string
): string[] {
  const m = String(module).replace(/-/g, '_')
  const r = String(resource).replace(/-/g, '_')
  const a = String(action)
  return [
    ...new Set([
      `${a}_${m}_${r}`,
      `${module}:${resource}:${a}`,
      `${module}/${resource}/${a}`,
      `${a}:${m}:${r}`,
    ]),
  ]
}

/** Normalize path like shell routeAccess (prefix strip, query/hash). */
export function normalizeRoutePathForRbac(path: string): string {
  let routePath = path
  if (path.startsWith('http://') || path.startsWith('https://')) {
    try {
      routePath = new URL(path).pathname
    } catch {
      routePath = path
    }
  }
  try {
    routePath = routePath.split('?')[0].split('#')[0]
    const modulePrefixes = ['/hrms', '/crm', '/sales', '/inventory', '/financial']
    for (const prefix of modulePrefixes) {
      if (routePath === prefix) {
        routePath = '/'
        break
      }
      if (routePath.startsWith(prefix + '/')) {
        routePath = routePath.slice(prefix.length) || '/'
        break
      }
    }
  } catch {
    /* keep */
  }
  return routePath || '/'
}

/** Permission codes that unlock a route (backend should include these or `*`). */
export function routePermissionAliasesForPath(normalizedPath: string): string[] {
  const path = normalizedPath || '/'
  const aliases = new Set<string>()
  aliases.add(`route:${path}`)
  if (path !== '/') {
    const parts = path.split('/').filter(Boolean)
    let acc = ''
    for (const segment of parts) {
      acc += '/' + segment
      aliases.add(`route:${acc}`)
    }
  }
  return [...aliases]
}

export function userCanAccessRouteByPermissions(
  user: { permissions?: string[] | null } | null | undefined,
  path: string
): boolean {
  const norm = normalizeRoutePathForRbac(path)
  return hasAnyPermission(user, routePermissionAliasesForPath(norm))
}

/**
 * Route gate: wildcard or `route:*` / `route:/path` codes from the backend only (no role map).
 * @deprecated Third parameter ignored; kept for call-site compatibility.
 */
export function canAccessRouteWithUserPermissions(
  user: { role?: string | null; permissions?: unknown } | null | undefined,
  path: string,
  _canAccessRouteByRole?: (role: string | null | undefined, path: string) => boolean
): boolean {
  void _canAccessRouteByRole
  if (!user) return false
  const strings = coalesceEffectivePermissionStrings(user)
  const synth = { permissions: strings }
  if (hasWildcard(effectivePermissionSet(synth))) return true
  return userCanAccessRouteByPermissions(synth, path)
}

/** Permission hints for tenant-admin / admin dashboard (backend may emit any of these). */
export const TENANT_ADMIN_AREA_PERMISSION_CODES = [
  'route:/tenant-admin',
  'route:/admin',
  'view_admin_dashboard',
  'view_tenant_admin',
  'manage_permission_matrix',
  'admin_settings',
] as const

/** Platform / cross-tenant super-admin MFE (backend must grant one of these). */
export const PLATFORM_SUPER_ADMIN_PERMISSION_CODES = [
  'platform:super_admin',
  'super_admin',
  'admin:platform',
  'route:/admin/super-admin',
  'route:/super-admin',
] as const

/**
 * Etelios **platform operator** identity only — not `route:*` strings.
 * Tenants often receive `route:/admin/super-admin` for shell navigation; that must NOT
 * trigger Admin MFE redirect, “all tenants” navbar, or platform-only shell routes.
 */
export const PLATFORM_SUPER_ADMIN_IDENTITY_CODES = [
  'platform:super_admin',
  'admin:platform',
] as const

/**
 * Normalized role for shell landing (lowercase, underscores → hyphens).
 */
function normalizeRoleForShellPath(role: unknown): string {
  return String(role ?? '')
    .toLowerCase()
    .replace(/_/g, '-')
    .trim()
}

/**
 * Validates auth-service `defaultLandingPath`: path only, app-root-relative.
 */
export function parseDefaultLandingPath(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  const s = raw.trim()
  if (!s.startsWith('/') || s.startsWith('//')) return null
  if (s.length > 512) return null
  return s
}

/**
 * Canonical first path from backend `user.role` when it matches a known product role.
 * Aligns with HR `getRedirectUrlForRole` intent — **before** wildcard / permission fallbacks.
 * Returns `null` to continue with {@link resolvePostLoginShellPath} permission logic.
 */
export function explicitShellPathFromRole(role: unknown): string | null {
  const r = normalizeRoleForShellPath(role)
  if (!r) return null

  if (r === 'super-admin' || r === 'superadmin') {
    return '/admin/super-admin'
  }
  if (r === 'admin' || r === 'administrator') {
    return '/tenant-admin'
  }
  if (r === 'tenant-admin' || r === 'tenantadmin') {
    return '/tenant-admin'
  }
  if (r === 'hr' || r === 'hr-head') {
    return '/dashboard/hr-head'
  }
  if (r === 'manager') {
    return '/dashboard'
  }
  if (r === 'employee') {
    return '/employee-dashboard'
  }
  if (r === 'accountant' || r === 'accounts') {
    return '/dashboard'
  }
  if (r === 'finance' || r === 'store-manager' || r === 'sales' || r === 'optometrist') {
    return '/dashboard'
  }
  return null
}

/** Tenant-company admin role strings → /tenant-admin when capability codes omit route:* (see resolvePostLoginShellPath). */
function roleSuggestsTenantAdminDashboard(role: unknown): boolean {
  const r = String(role ?? '')
    .toLowerCase()
    .replace(/_/g, '-')
    .trim()
  if (!r) return false
  if (r === 'tenant-admin' || r === 'tenantadmin') return true
  if (r.includes('tenant') && r.includes('admin')) return true
  if (r === 'admin' || r === 'administrator') return true
  // Backends often send org_admin, company_admin, department_admin → org-admin, etc. (not plain "admin")
  if (r.endsWith('-admin')) return true
  if (r.startsWith('admin-')) return true
  return false
}

/**
 * Tenant-admin shell area — matches {@link resolvePostLoginShellPath}: permissions first, then admin role fallback.
 */
export function canAccessTenantAdminArea(
  user: { role?: string | null; permissions?: string[] | null } | null | undefined
): boolean {
  if (!user) return false
  if (hasWildcard(effectivePermissionSet(user))) return true
  if (hasAnyPermission(user, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])) return true
  if (hasAnyPermission(user, [...TENANT_ADMIN_AREA_PERMISSION_CODES])) return true
  if (roleSuggestsTenantAdminDashboard(user.role)) return true
  return false
}

/**
 * Default shell path after login. Auth-service often omits `redirectUrl` — this is the FE contract.
 * Order: **explicit role map** (superadmin → `/admin/super-admin`, admin → `/tenant-admin`, …) →
 * wildcard / platform identity / tenant-area permissions → role heuristics → `/dashboard`.
 * External Admin MFE URL for platform identity is applied in shell `LoginForm` / `/api/auth/login`, not always here.
 */
export function resolvePostLoginShellPath(
  user: { role?: string | null; permissions?: string[] | null } | null | undefined
): string {
  if (!user) return '/dashboard'

  const fromRole = explicitShellPathFromRole(user.role)
  if (fromRole) return fromRole

  if (hasWildcard(effectivePermissionSet(user))) return '/tenant-admin'
  if (hasAnyPermission(user, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])) return '/tenant-admin'
  if (hasAnyPermission(user, [...TENANT_ADMIN_AREA_PERMISSION_CODES])) return '/tenant-admin'
  // JWT often lists capability codes but not route:/tenant-admin — company admin role still lands here.
  if (roleSuggestsTenantAdminDashboard(user.role)) {
    return '/tenant-admin'
  }
  return '/dashboard'
}

/** Shell store dashboard — backend may emit route or capability hints. */
export const STORE_DASHBOARD_ROUTE_PERMISSION_CODES = [
  'route:/store-dashboard',
  'view_store_dashboard',
  'manage_store',
  'store_manager',
  'store_staff',
] as const

/**
 * Store dashboard page: store-facing roles **or** admins with wildcard / tenant / platform access.
 */
export function canAccessStoreDashboard(
  user: { role?: string | null; permissions?: string[] | null } | null | undefined
): boolean {
  if (!user) return false
  if (hasWildcard(effectivePermissionSet(user))) return true
  if (hasAnyPermission(user, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])) return true
  if (hasAnyPermission(user, [...TENANT_ADMIN_AREA_PERMISSION_CODES])) return true
  return hasAnyPermission(user, [...STORE_DASHBOARD_ROUTE_PERMISSION_CODES])
}
