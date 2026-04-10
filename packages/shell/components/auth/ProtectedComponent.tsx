"use client"

import { ReactNode } from 'react'
import {
  ProtectedByPermissions,
  coalesceEffectivePermissionStrings,
  effectivePermissionSet,
  hasAnyPermission,
  hasWildcard,
  useAuthStore,
} from '@etelios/shared'
import { readUserDataJson } from '@etelios/shared/lib/auth/tokenManager'

interface ProtectedComponentProps {
  children: ReactNode
  requiredPermissions?: string[]
  /** @deprecated Ignored for authorization; use auth store + requiredPermissions. */
  userRole?: string
  userPermissions?: string[]
  fallback?: ReactNode
  redirectTo?: string
}

export default function ProtectedComponent({
  children,
  requiredPermissions,
  userRole: _userRole,
  userPermissions = [],
  fallback,
  redirectTo = '/dashboard',
}: ProtectedComponentProps) {
  void _userRole
  return (
    <ProtectedByPermissions
      requiredPermissions={requiredPermissions}
      extraPermissionStrings={userPermissions}
      fallback={fallback}
      dashboardHref={redirectTo}
      loading={null}
    >
      {children}
    </ProtectedByPermissions>
  )
}

export function useProtectedComponentGate() {
  const checkPermission = (permissions: string[], _role?: string, userPerms?: string[]) => {
    void _role
    const storeUser = useAuthStore.getState().user
    const fromStore = storeUser
      ? coalesceEffectivePermissionStrings(storeUser as { permissions?: unknown })
      : []
    const merged = [...new Set([...fromStore, ...(userPerms || [])])]
    const u = { permissions: merged }
    if (hasWildcard(effectivePermissionSet(u))) return true
    return hasAnyPermission(u, permissions)
  }

  const getUserPermissions = (): string[] => {
    const storeUser = useAuthStore.getState().user
    if (storeUser?.permissions?.length) {
      return coalesceEffectivePermissionStrings(storeUser as { permissions?: unknown })
    }
    if (typeof window === 'undefined') return []
    try {
      const raw = readUserDataJson()
      if (!raw) return []
      const parsed = JSON.parse(raw) as { permissions?: string[] }
      return Array.isArray(parsed.permissions) ? parsed.permissions : []
    } catch {
      return []
    }
  }

  const getUserRole = (): string | null => {
    const storeUser = useAuthStore.getState().user
    if (storeUser?.role) return storeUser.role
    if (typeof window === 'undefined') return null
    try {
      const raw = readUserDataJson()
      if (!raw) return null
      const parsed = JSON.parse(raw) as { role?: string }
      return parsed.role ?? null
    } catch {
      return null
    }
  }

  return {
    checkPermission,
    getUserPermissions,
    getUserRole,
    hasPermission: (permissions: string[]) =>
      checkPermission(permissions, getUserRole() ?? undefined, getUserPermissions()),
  }
}
