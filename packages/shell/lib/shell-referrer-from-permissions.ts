'use client'

import {
  hasAnyPermission,
  mergePermissionsFromJwtPayload,
  PLATFORM_SUPER_ADMIN_IDENTITY_CODES,
  resolvePostLoginShellPath,
} from '@etelios/shared'
import { getAccessToken } from '@etelios/shared/lib/auth/tokenManager'
import { getConfiguredAdminMfeBaseUrl } from '@/lib/microservice-urls'

function readTokenFromBrowser(): string | null {
  try {
    return getAccessToken()
  } catch {
    return null
  }
}

function readUserRecordFromBrowser(): { permissions?: string[] } | null {
  if (typeof window === 'undefined') return null
  try {
    const raw =
      localStorage.getItem('user_data') || localStorage.getItem('userData') || localStorage.getItem('user')
    if (!raw) return null
    const u = JSON.parse(raw) as { permissions?: unknown }
    const perms = Array.isArray(u.permissions) ? (u.permissions as string[]).map(String) : []
    return { ...u, permissions: perms }
  } catch {
    return null
  }
}

export function getShellReferrerForStoredSession(shellBaseUrl: string): string {
  const base = shellBaseUrl.replace(/\/+$/, '')
  const token = readTokenFromBrowser()
  const raw = readUserRecordFromBrowser()
  if (!raw) return `${base}/dashboard`
  const merged = mergePermissionsFromJwtPayload(
    { ...raw, permissions: raw.permissions ?? [] },
    token
  ) as { permissions?: string[] }
  if (hasAnyPermission(merged, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])) {
    const adminMfe = getConfiguredAdminMfeBaseUrl()
    if (adminMfe) return `${adminMfe}/super-admin`
  }
  const path = resolvePostLoginShellPath(merged)
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}
