'use client'

import { type ReactNode, useMemo } from 'react'
import { useAuthStore } from '../../stores/authStore'
import {
  coalesceEffectivePermissionStrings,
  effectivePermissionSet,
  hasAnyPermission,
  hasWildcard,
} from '../../lib/permissions'

export type ProtectedByPermissionsProps = {
  children: ReactNode
  /** Empty or omitted = allow all (no gate). */
  requiredPermissions?: string[]
  /** Union with effective permissions from the auth store (legacy prop pass-through). */
  extraPermissionStrings?: string[]
  fallback?: ReactNode
  /** Default dashboard / home link for built-in denial UI. */
  dashboardHref?: string
  /**
   * While auth is not ready: `undefined` = small loading text; `null` = render nothing (SSR-friendly).
   */
  loading?: ReactNode | null
}

function defaultHomeHref(): string {
  if (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_SHELL_URL) {
    return process.env.NEXT_PUBLIC_SHELL_URL.replace(/\/+$/, '') + '/dashboard'
  }
  return '/dashboard'
}

/**
 * Canonical permission gate: **auth store** effective codes + optional `extraPermissionStrings`.
 * Use inside apps wrapped with **PermissionProvider** (or any app that syncs `@etelios/shared` auth store).
 */
export function ProtectedByPermissions({
  children,
  requiredPermissions = [],
  extraPermissionStrings = [],
  fallback,
  dashboardHref,
  loading,
}: ProtectedByPermissionsProps) {
  const user = useAuthStore((s) => s.user)
  const isReady = useAuthStore((s) => s.isReady)

  const strings = useMemo(() => {
    const fromUser = user ? coalesceEffectivePermissionStrings(user as { permissions?: unknown }) : []
    return [...new Set([...fromUser, ...extraPermissionStrings])]
  }, [user, extraPermissionStrings])

  const synth = { permissions: strings }
  const normalizedRole = String((user as { role?: string } | null)?.role ?? '')
    .toLowerCase()
    .replace(/[\s_-]/g, '')
  const isTenantAdminRole = normalizedRole === 'tenantadmin' || normalizedRole === 'admin'

  if (!isReady) {
    if (loading === null) return null
    if (loading !== undefined) return <>{loading}</>
    return (
      <div className="flex min-h-[120px] items-center justify-center p-4 text-sm text-gray-500">
        Loading…
      </div>
    )
  }

  const allowed =
    requiredPermissions.length === 0 ||
    isTenantAdminRole ||
    hasWildcard(effectivePermissionSet(synth)) ||
    hasAnyPermission(synth, requiredPermissions)

  if (allowed) return <>{children}</>

  if (fallback != null) return <>{fallback}</>

  const home = dashboardHref ?? defaultHomeHref()

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6 dark:bg-gray-900">
      <div className="w-full max-w-md rounded-lg bg-white p-8 text-center shadow dark:bg-gray-800">
        <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Access denied</h2>
        <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
          You don&apos;t have the required permissions for this page.
        </p>
        <p className="mb-4 text-xs text-gray-500 dark:text-gray-500">
          Required: {requiredPermissions.length ? requiredPermissions.join(', ') : '—'}
        </p>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            className="rounded border border-gray-300 px-4 py-2 text-sm dark:border-gray-600"
            onClick={() => window.history.back()}
          >
            Go back
          </button>
          <a
            href={home}
            className="rounded bg-blue-600 px-4 py-2 text-center text-sm text-white no-underline"
          >
            Home
          </a>
        </div>
      </div>
    </div>
  )
}
