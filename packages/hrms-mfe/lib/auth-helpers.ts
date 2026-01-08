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
  
  // Try multiple possible fields
  return (user as any).employeeId || user.id || (user as any).userId || null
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

