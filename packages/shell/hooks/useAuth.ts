/**
 * Shell Auth Hook - Re-exported from Shared
 * 
 * This file is kept for backward compatibility.
 * All imports should eventually migrate to:
 * import { useAuth } from '@etelios/shared/hooks'
 * 
 * The shared hook uses Zustand store as single source of truth.
 * For server-side cookie-based auth, the store should be updated
 * by the login API route after successful authentication.
 */

// Re-export client-safe shared hook for SSG compatibility
export { useAuthClient as useAuth } from '@etelios/shared'
export type { AuthState } from '@etelios/shared'