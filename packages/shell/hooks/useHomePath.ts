'use client'

import { useMemo } from 'react'
import {
  useAuth,
  resolvePostLoginShellPath,
  PLATFORM_SUPER_ADMIN_IDENTITY_CODES,
  hasAnyPermission,
} from '@etelios/shared'
import { getConfiguredAdminMfeBaseUrl } from '@/lib/microservice-urls'

/**
 * Resolves the user's "home" destination path for back-button / dashboard-return UX.
 *
 * Mirrors the post-login redirect logic from `shell-referrer-from-permissions.ts`:
 *   - Platform super-admins → admin-mfe `/super-admin` (cross-origin URL)
 *   - Tenant admins / wildcard / route:/tenant-admin perms → `/tenant-admin`
 *   - Role-mapped roles (store-staff, finance-staff, etc.) → their role-specific shell path
 *   - Fallback → `/dashboard`
 *
 * The returned string MAY be a fully-qualified URL (for the super-admin admin-mfe redirect).
 * Callers should detect `startsWith('http')` and use `window.location.href` instead of
 * `router.push` for those — `router.push` does not navigate cross-origin in Next.js App Router.
 */
export function useHomePath(): string {
  const { user } = useAuth()

  return useMemo(() => {
    if (!user) return '/dashboard'

    const userLike = {
      role: (user as { role?: string | null }).role ?? null,
      permissions: Array.isArray((user as { permissions?: unknown }).permissions)
        ? ((user as { permissions: string[] }).permissions)
        : [],
    }

    if (hasAnyPermission(userLike, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])) {
      const adminMfe = getConfiguredAdminMfeBaseUrl()
      if (adminMfe) return `${adminMfe.replace(/\/+$/, '')}/super-admin`
    }

    return resolvePostLoginShellPath(userLike)
  }, [user])
}
