/**
 * Auth Helper Functions
 * Replaces direct localStorage reads with Zustand store
 * Use these helpers instead of localStorage.getItem()
 */

import { useAuthStore } from '@etelios/shared/stores'
import { getAccessToken } from '@etelios/shared/lib/auth/tokenManager'

/**
 * Get current user role from Zustand store
 * Replaces: localStorage.getItem('userRole')
 * 
 * @returns User role or null
 */
export function getUserRole(): string | null {
  if (typeof window === 'undefined') return null
  const store = useAuthStore.getState()
  return store.user?.role || null
}

/**
 * `role` claim from access token (JWT). Use when Zustand may still hold a stale persisted user
 * (e.g. direct open `/tasks/board?token=...&user=...` before store sync).
 */
export function getRoleFromAccessToken(tokenOverride?: string | null): string | null {
  if (typeof window === 'undefined') return null
  const token = tokenOverride ?? getAccessToken()
  if (!token || token.split('.').length < 2) return null
  try {
    const json = atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))
    const payload = JSON.parse(json) as { role?: unknown; userRole?: unknown; user_role?: unknown }
    const r = payload.role ?? payload.userRole ?? payload.user_role
    return typeof r === 'string' && r.trim() ? r : null
  } catch {
    return null
  }
}

/** Prefer JWT role, then store — matches backend session for nav / task views. */
export function getEffectiveAppRole(): string | null {
  return getRoleFromAccessToken() ?? getUserRole()
}

/**
 * Get current employee ID from Zustand store
 * Replaces: localStorage.getItem('user') then parsing for employeeId
 * 
 * @returns Employee ID or null
 */
export function getCurrentEmployeeId(): string | null {
  if (typeof window === 'undefined') return null
  const store = useAuthStore.getState()
  const user = store.user
  if (!user) return null
  
  // Try multiple possible fields (backend/JWT often use employee_id e.g. EMP-2026-886706)
  return (user as any).employeeId || (user as any).employee_id || user.id || (user as any).userId || null
}

/**
 * Strict employee ID resolver.
 * Unlike `getCurrentEmployeeId`, this does NOT fall back to generic user IDs
 * (e.g. admin auth ids like LENSTRACK-ADMIN-001).
 */
export function getCurrentEmployeeIdStrict(): string | null {
  if (typeof window === 'undefined') return null
  const store = useAuthStore.getState()
  const user = store.user
  if (!user) return null

  const direct = (user as any).employeeId || (user as any).employee_id || null
  if (!direct) return null
  const value = String(direct).trim()
  return value || null
}

/**
 * Get current employee name from Zustand store
 * Replaces: localStorage.getItem('user') then parsing for name
 * 
 * @returns Employee name or 'Unknown'
 */
export function getCurrentEmployeeName(): string {
  if (typeof window === 'undefined') return 'Unknown'
  const store = useAuthStore.getState()
  const user = store.user
  if (!user) return 'Unknown'
  
  // Try multiple possible fields
  return user.name || (user as any).fullName || (user as any).employeeName || 'Unknown'
}

// Names that are placeholders; show email (user detail) instead in navbar/profile
const GENERIC_NAMES = ['Admin User', 'Admin', 'User', 'Administrator', '']

/**
 * Get display name for header/sidebar: real name, or email if name is generic placeholder.
 * Avoids showing "Admin" / "Admin User" when backend sends that; shows actual user detail (email) instead.
 */
export function getDisplayName(user: { name?: string; email?: string; fullName?: string; employeeName?: string } | null): string {
  if (!user) return 'User'
  const raw = (user.name || (user as any).fullName || (user as any).employeeName || '').trim()
  const isGeneric = !raw || GENERIC_NAMES.includes(raw) || raw.toLowerCase() === 'admin' || raw.toLowerCase() === 'administrator'
  if (raw && !isGeneric) return raw
  return user.email?.trim() || 'User'
}

/**
 * Get current user ID from Zustand store
 * Replaces: localStorage.getItem('user') then parsing for id
 * 
 * @returns User ID or null
 */
export function getUserId(): string | null {
  if (typeof window === 'undefined') return null
  const store = useAuthStore.getState()
  return store.user?.id || null
}

const MONGO_OBJECT_ID_RE = /^[a-f0-9]{24}$/i

/**
 * JTS pending-approvals APIs expect `approverId` as a 24-char hex MongoDB id (JWT `userId`),
 * not HR employee codes like LENSTRACK-ADMIN-001. Prefer JWT, then store `user.id` if hex.
 */
export function getJtsApproverObjectId(): string | null {
  if (typeof window === 'undefined') return null

  const token = getAccessToken()
  if (token) {
    try {
      const parts = token.split('.')
      if (parts.length === 3) {
        const json = atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'))
        const payload = JSON.parse(json) as { userId?: string; sub?: string; id?: string }
        const raw = String(payload.userId || payload.sub || payload.id || '').trim()
        if (raw && MONGO_OBJECT_ID_RE.test(raw)) return raw
      }
    } catch {
      /* ignore */
    }
  }

  const id = getUserId()
  const fromStore = id ? String(id).trim() : ''
  if (fromStore && MONGO_OBJECT_ID_RE.test(fromStore)) return fromStore

  return null
}

