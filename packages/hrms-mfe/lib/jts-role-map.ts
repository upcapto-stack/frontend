import { JTS_TASK_STATUSES, type JtsRbacRole, type JtsTaskStatus } from '@etelios/shared/lib/jts'
import type { NavTier } from '@etelios/shared/lib/hrms-nav-access'

/**
 * Map HRMS nav tier (permission-first via {@link getNavTier}) to JTS matrix role for workflow hints.
 */
export function navTierToJtsRbacRole(tier: NavTier | null | undefined): JtsRbacRole {
  switch (tier) {
    case 'admin':
      return 'ADMIN'
    case 'hr':
      return 'HR'
    case 'manager':
      return 'MANAGER'
    case 'employee':
    default:
      return 'EMPLOYEE'
  }
}

/**
 * Map auth store `user.role` string to canonical JTS RBAC role (best-effort).
 * Prefer {@link navTierToJtsRbacRole} with {@link getNavTier}(user) for UI that should not branch on raw role strings.
 */
export function mapAppRoleToJtsRole(role: string | null | undefined): JtsRbacRole {
  const r = (role || '').toLowerCase().trim()
  if (!r) return 'EMPLOYEE'
  if (r.includes('super') && r.includes('admin')) return 'SUPERADMIN'
  if (r === 'superadmin' || r === 'super_admin') return 'SUPERADMIN'
  if (r.includes('founder')) return 'FOUNDER_OFFICE'
  if (r.includes('dept') || r.includes('department') || r === 'head') return 'DEPT_HEAD'
  if (r.includes('admin')) return 'ADMIN'
  if (r.includes('hr')) return 'HR'
  if (r.includes('manager') || r === 'lead') return 'MANAGER'
  if (r.includes('review')) return 'REVIEWER'
  if (r === 'employee' || r === 'staff') return 'EMPLOYEE'
  return 'EMPLOYEE'
}

/** Coerce API task status string to JTS union; unknown values fall back to IN_PROGRESS. */
export function toJtsTaskStatus(status: string): JtsTaskStatus {
  const list = JTS_TASK_STATUSES as readonly string[]
  if (list.includes(status)) return status as JtsTaskStatus
  return 'IN_PROGRESS'
}
