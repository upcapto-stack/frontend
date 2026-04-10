import {
  effectivePermissionSet,
  hasAnyPermission,
  hasWildcard,
  parseEffectiveCodesFromPermissionPayload,
  PLATFORM_SUPER_ADMIN_PERMISSION_CODES,
} from '@etelios/shared'

/** True when JWT carries platform super-admin capability codes (no `role` string checks). */
export function tokenAllowsSuperAdminAccess(token: string | null): boolean {
  if (!token || token.length < 20) return false
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return false
    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'))) as Record<string, unknown>
    const codes = parseEffectiveCodesFromPermissionPayload(payload) ?? []
    if (codes.length === 0) return false
    const synth = { permissions: codes }
    if (hasWildcard(effectivePermissionSet(synth))) return true
    return hasAnyPermission(synth, [...PLATFORM_SUPER_ADMIN_PERMISSION_CODES])
  } catch {
    return false
  }
}
