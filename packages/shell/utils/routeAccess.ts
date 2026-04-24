/**
 * Shell route/menu access: `route:*` / wildcards, tenant-admin broad access, and
 * staff (employee/manager/hr) HRMS+core shell baseline when JWT omits route rows.
 */

import {
  canAccessTenantAdminArea,
  coalesceEffectivePermissionStrings,
  effectivePermissionSet,
  hasAnyPermission,
  hasWildcard,
  mergePermissionsFromJwtPayload,
  PLATFORM_SUPER_ADMIN_IDENTITY_CODES,
  userCanAccessRouteByPermissions,
  normalizeRoutePathForRbac,
} from '@etelios/shared'
import { getAccessToken } from '@etelios/shared/lib/auth/tokenManager'
import { getNavTierForUser, type NavTier } from '@etelios/shared/lib/hrms-nav-access'
import { getHRMSUrl } from '../lib/microservice-urls'

/**
 * When Zustand `user` is still null but a real access token exists (hydration race or async persist),
 * derive role + effective permissions from the JWT so shell nav is not empty. APIs still enforce ACL.
 */
export function resolveShellNavUser(
  storeUser: { role?: string | null; permissions?: unknown } | null | undefined
): { role?: string | null; permissions?: unknown } | null {
  if (storeUser) return storeUser
  if (typeof window === 'undefined') return null
  const token = getAccessToken()
  if (!token || token.length < 20 || token.includes('mock') || token.startsWith('mock-')) return null
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'))) as Record<string, unknown>
    const rawRole = payload.role ?? payload.user_role ?? payload.userRole
    const roleStr = typeof rawRole === 'string' ? rawRole : ''
    return mergePermissionsFromJwtPayload({ role: roleStr, permissions: [] }, token)
  } catch {
    return null
  }
}

/** Always permission-driven; kept for older env checks / logging. */
export function isShellStrictPermissionRoutesEnabled(): boolean {
  return true
}

/** Strip query; for absolute URLs use pathname so menu hrefs match access rules. */
function pathOnlyForAccessCheck(href: string): string {
  if (href.startsWith('http://') || href.startsWith('https://')) {
    try {
      return new URL(href).pathname
    } catch {
      return href
    }
  }
  const q = href.indexOf('?')
  return q >= 0 ? href.slice(0, q) : href
}

/**
 * Cross-tenant / platform shell routes — must NOT be unlocked by {@link canAccessTenantAdminArea} alone,
 * or every "company admin" sees Tenant Management → Super Admin (same bug as showing super-admin nav to tenant admin).
 */
function isPlatformSuperAdminShellPath(pathname: string): boolean {
  const p = (pathname || '/').replace(/\/+$/, '') || '/'
  if (p === '/admin/super-admin' || p.startsWith('/admin/super-admin/')) return true
  if (p === '/super-admin' || p.startsWith('/super-admin/')) return true
  if (p === '/admin/tenants' || p.startsWith('/admin/tenants/')) return true
  return false
}

/** When JWT omits `route:` codes, managers/employees would get an empty sidebar. Allow HRMS self-serve paths only if origin is HRMS (or shell-only paths). */
const HRMS_STAFF_PATH_PREFIXES = [
  '/',
  '/attendance',
  '/payroll',
  '/payslips',
  '/geofencing',
  '/performance',
  '/recruitment',
  '/training',
  '/benefits',
  '/compliance',
  '/deductions',
  '/employees',
  '/stores',
  '/roster',
  '/tasks',
  '/my-workday',
  '/workforce',
  '/sla',
  '/onboarding',
  '/hiring',
] as const

/**
 * Production often serves HRMS under /hrms/... (same app origin). Must match `normalizeRoutePathForRbac`
 * for `route:*` checks — staff baseline was only matching /tasks, not /hrms/tasks, so JTS/HMS links hid in prod.
 */
function isHrmsPathnameStaffBaseline(pathnameOrUrl: string): boolean {
  const norm = normalizeRoutePathForRbac(pathnameOrUrl)
  const s = (norm || '/').replace(/\/+$/, '') || '/'
  if (s === '/') return true
  for (const pre of HRMS_STAFF_PATH_PREFIXES) {
    if (pre === '/') continue
    if (s === pre || s.startsWith(`${pre}/`)) return true
  }
  return false
}

function isStaffRbacNavTier(tier: NavTier): boolean {
  return tier === 'employee' || tier === 'manager' || tier === 'hr'
}

/**
 * Unlocks shell + HRMS (same-origin as configured HRMS) nav for staff without granular `route:*` in JWT.
 * Does not unlock CRM / inventory / financial / admin.
 */
function canAccessByStaffHrmShellBaseline(
  user: { role?: string | null; permissions?: unknown } | null | undefined,
  path: string
): boolean {
  if (!user) return false
  if (canAccessTenantAdminArea({ role: user.role, permissions: coalesceEffectivePermissionStrings(user) })) {
    return false
  }
  if (hasWildcard(effectivePermissionSet({ permissions: coalesceEffectivePermissionStrings(user) }))) {
    return false
  }
  const tier = getNavTierForUser(user)
  if (!isStaffRbacNavTier(tier)) return false

  if (path.startsWith('http://') || path.startsWith('https://')) {
    try {
      const u = new URL(path)
      const hrms = getHRMSUrl()
      if (hrms) {
        try {
          const hr = new URL(hrms)
          if (u.origin === hr.origin) {
            return isHrmsPathnameStaffBaseline(u.pathname)
          }
        } catch {
          return isHrmsPathnameStaffBaseline(u.pathname)
        }
        // Menu hrefs may be app.etelios.com/hrms/... while env still points at ALB host — origins differ, path is still HRMS
        return isHrmsPathnameStaffBaseline(u.pathname)
      }
      // NEXT_PUBLIC_HRMS_URL missing in client bundle but menu built with same-origin /hrms (still our links)
      return isHrmsPathnameStaffBaseline(u.pathname)
    } catch {
      return false
    }
  }

  const pathKey = pathOnlyForAccessCheck(path)

  const pKey = (pathKey || '/').replace(/\/+$/, '') || '/'
  if (
    pKey === '/dashboard' ||
    pKey === '/store-dashboard' ||
    pKey === '/documents' ||
    pKey === '/notifications'
  ) {
    return true
  }
  if (pKey.startsWith('/admin') || pKey.startsWith('/system')) {
    return false
  }
  if (pKey === '/store-management' || pKey === '/store-details' || pKey.startsWith('/store-management/')) {
    return true
  }

  return isHrmsPathnameStaffBaseline(pathKey)
}

export function canAccessRouteForUser(
  user: { role?: string | null; permissions?: unknown } | null | undefined,
  path: string
): boolean {
  if (!user) return false
  const strings = coalesceEffectivePermissionStrings(user)
  const synth = { permissions: strings }
  if (hasWildcard(effectivePermissionSet(synth))) return true
  if (userCanAccessRouteByPermissions(synth, path)) return true
  if (canAccessByStaffHrmShellBaseline(user, path)) return true

  const pathKey = pathOnlyForAccessCheck(path)

  // Tenant/org admins often have capability codes but no route:/path rows; show most shell nav (APIs still enforce ACL).
  if (
    canAccessTenantAdminArea({
      role: user.role,
      permissions: strings,
    })
  ) {
    if (isPlatformSuperAdminShellPath(pathKey)) {
      return hasAnyPermission(synth, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])
    }
    return true
  }
  return false
}

/**
 * Filter menu trees by `path` or `href` (shell sidebars use `href` for MFE links).
 */
export function filterMenuItems<T extends { path?: string; href?: string; items?: T[] }>(
  items: T[],
  user: { role?: string | null; permissions?: unknown } | null | undefined
): T[] {
  if (!user) return []

  return items.filter((item) => {
    if (item.items && item.items.length > 0) {
      const filteredSubItems = filterMenuItems(item.items, user)
      if (filteredSubItems.length > 0) {
        item.items = filteredSubItems
        return true
      }
      const leaf = item.path ?? item.href
      if (leaf) {
        return canAccessRouteForUser(user, leaf)
      }
      return false
    }

    const leaf = item.path ?? item.href
    if (leaf) {
      return canAccessRouteForUser(user, leaf)
    }

    return true
  })
}
