/**
 * Auth Helper Functions
 * Replaces direct localStorage reads with Zustand store
 * Use these helpers instead of localStorage.getItem()
 */

import { useAuthStore } from '@etelios/shared/stores'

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

