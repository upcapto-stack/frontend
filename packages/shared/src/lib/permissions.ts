/**
 * Backend-driven effective permissions only. No role→permission matrix.
 * Codes come from JWT claims and/or GET /api/permission/user/:id (merged into user.permissions).
 */

function unwrapData<T>(raw: unknown): T {
  if (raw && typeof raw === 'object' && 'data' in (raw as object)) {
    return (raw as { data: T }).data
  }
  return raw as T
}

/** Collect permission code strings from API / JWT shapes (not effective computation — passthrough). */
export function parseEffectiveCodesFromPermissionPayload(raw: unknown): string[] {
  const body = unwrapData<Record<string, unknown>>(raw)
  const candidates: unknown[] = [
    body.effectivePermissions,
    body.effective_permissions,
    body.permissions,
    body.grantedPermissions,
    body.granted_permissions,
  ]
  for (const c of candidates) {
    if (Array.isArray(c) && c.length > 0) {
      return [...new Set(c.map(String).filter(Boolean))]
    }
  }
  return []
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

/** Merge permission codes from JWT into user.permissions (union). */
export function mergePermissionsFromJwtPayload<T extends { permissions?: string[] }>(
  user: T,
  accessToken: string | null | undefined
): T {
  if (!accessToken) return user
  const payload = decodeJwtPayload(accessToken)
  if (!payload) return user
  const fromJwt = parseEffectiveCodesFromPermissionPayload(payload)
  if (fromJwt.length === 0) return user
  const existing = Array.isArray(user.permissions) ? user.permissions : []
  const merged = [...new Set([...existing, ...fromJwt])]
  return { ...user, permissions: merged }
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
 * Route gate: `*` / `route:*` from backend; if JWT includes any `route:` code, only those match paths;
 * otherwise fall back to role-based route lists (navigation until backend emits route: codes).
 */
export function canAccessRouteWithUserPermissions(
  user: { role?: string | null; permissions?: unknown } | null | undefined,
  path: string,
  canAccessRouteByRole: (role: string | null | undefined, path: string) => boolean
): boolean {
  if (!user) return false
  const strings = coalesceEffectivePermissionStrings(user)
  const synth = { permissions: strings }
  if (hasWildcard(effectivePermissionSet(synth))) return true
  if (strings.some((s) => s.startsWith('route:'))) {
    return userCanAccessRouteByPermissions(synth, path)
  }
  return canAccessRouteByRole(user.role ?? null, path)
}
