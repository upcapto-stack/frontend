import type { JtsRbacRole, JtsTaskStatus } from './domain-contract'

/** One allowed transition row (product + API should match). */
export interface JtsTransitionRule {
  from: JtsTaskStatus
  to: JtsTaskStatus
  /** Who may trigger; empty = system/automatic only */
  actorRoles: JtsRbacRole[]
  /** Requires approval step before landing in `to` */
  requiresApproval: boolean
  /** System-generated (scheduler, SLA engine, recurrence) */
  automatic: boolean
  notes?: string
}

/**
 * Default transition matrix — extend per tenant in DB/config later.
 * Rows are illustrative; backend remains source of truth for enforcement.
 */
export const JTS_DEFAULT_TRANSITION_MATRIX: JtsTransitionRule[] = [
  { from: 'DRAFT', to: 'PENDING_APPROVAL', actorRoles: ['EMPLOYEE', 'MANAGER'], requiresApproval: false, automatic: false, notes: 'Self/task creation approval path' },
  { from: 'DRAFT', to: 'ASSIGNED', actorRoles: ['MANAGER', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: false },
  { from: 'PENDING_APPROVAL', to: 'ASSIGNED', actorRoles: ['MANAGER', 'HR', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: false, notes: 'Creation approved' },
  { from: 'PENDING_APPROVAL', to: 'REJECTED', actorRoles: ['MANAGER', 'HR', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: false },
  { from: 'ASSIGNED', to: 'ACCEPTED', actorRoles: ['EMPLOYEE'], requiresApproval: false, automatic: false },
  { from: 'ASSIGNED', to: 'REJECTED', actorRoles: ['EMPLOYEE'], requiresApproval: false, automatic: false, notes: 'Reject assignment' },
  { from: 'ACCEPTED', to: 'IN_PROGRESS', actorRoles: ['EMPLOYEE', 'MANAGER'], requiresApproval: false, automatic: false },
  { from: 'IN_PROGRESS', to: 'ON_HOLD', actorRoles: ['EMPLOYEE', 'MANAGER'], requiresApproval: false, automatic: false },
  { from: 'ON_HOLD', to: 'IN_PROGRESS', actorRoles: ['EMPLOYEE', 'MANAGER'], requiresApproval: false, automatic: false },
  { from: 'IN_PROGRESS', to: 'BLOCKED', actorRoles: ['EMPLOYEE', 'MANAGER', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: false, notes: 'Blocked / dependency' },
  { from: 'ON_HOLD', to: 'BLOCKED', actorRoles: ['EMPLOYEE', 'MANAGER', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: false },
  { from: 'ACCEPTED', to: 'BLOCKED', actorRoles: ['MANAGER', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: false },
  { from: 'BLOCKED', to: 'IN_PROGRESS', actorRoles: ['EMPLOYEE', 'MANAGER', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: false, notes: 'Unblock' },
  { from: 'BLOCKED', to: 'ON_HOLD', actorRoles: ['MANAGER', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: false },
  { from: 'IN_PROGRESS', to: 'PENDING_REVIEW', actorRoles: ['EMPLOYEE'], requiresApproval: false, automatic: false, notes: 'Submit for review' },
  { from: 'PENDING_REVIEW', to: 'COMPLETED', actorRoles: ['REVIEWER', 'MANAGER', 'DEPT_HEAD', 'ADMIN'], requiresApproval: false, automatic: false },
  { from: 'PENDING_REVIEW', to: 'IN_PROGRESS', actorRoles: ['REVIEWER', 'MANAGER'], requiresApproval: false, automatic: false, notes: 'Send back for rework' },
  { from: 'IN_PROGRESS', to: 'COMPLETED', actorRoles: ['EMPLOYEE', 'MANAGER'], requiresApproval: false, automatic: false, notes: 'Direct complete if no review required' },
  { from: 'COMPLETED', to: 'IN_PROGRESS', actorRoles: ['MANAGER', 'ADMIN', 'SUPERADMIN', 'FOUNDER_OFFICE'], requiresApproval: false, automatic: false, notes: 'Reopen' },
  { from: 'REOPENED', to: 'IN_PROGRESS', actorRoles: ['MANAGER', 'ADMIN', 'SUPERADMIN', 'FOUNDER_OFFICE'], requiresApproval: false, automatic: false, notes: 'Resume after reopen' },
  { from: 'COMPLETED', to: 'ARCHIVED', actorRoles: ['MANAGER', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: true, notes: 'May be scheduled' },
  { from: 'ASSIGNED', to: 'CANCELLED', actorRoles: ['MANAGER', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: false },
  { from: 'ACCEPTED', to: 'CANCELLED', actorRoles: ['MANAGER', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: false },
  { from: 'IN_PROGRESS', to: 'CANCELLED', actorRoles: ['MANAGER', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: false },
  { from: 'ON_HOLD', to: 'CANCELLED', actorRoles: ['MANAGER', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: false },
  { from: 'PENDING_REVIEW', to: 'CANCELLED', actorRoles: ['MANAGER', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: false },
  { from: 'IN_PROGRESS', to: 'COMPLETED', actorRoles: ['MANAGER', 'ADMIN', 'SUPERADMIN'], requiresApproval: false, automatic: false, notes: 'Force complete' },
]

export interface CanTransitionContext {
  actorRole: JtsRbacRole
  /** If true, skip role check (system job) */
  system?: boolean
}

export function findTransitionRules(from: JtsTaskStatus, to: JtsTaskStatus): JtsTransitionRule[] {
  return JTS_DEFAULT_TRANSITION_MATRIX.filter((r) => r.from === from && r.to === to)
}

/** Returns whether any rule allows this transition for the actor (or system). */
export function canTransition(
  from: JtsTaskStatus,
  to: JtsTaskStatus,
  ctx: CanTransitionContext
): boolean {
  const rules = findTransitionRules(from, to)
  if (rules.length === 0) return false
  if (ctx.system) return true
  return rules.some((r) => r.actorRoles.includes(ctx.actorRole))
}

/** Roles that may trigger transition `from → to` (union of matching rules). */
export function allowedRolesForTransition(from: JtsTaskStatus, to: JtsTaskStatus): JtsRbacRole[] {
  const rules = findTransitionRules(from, to)
  const set = new Set<JtsRbacRole>()
  for (const r of rules) {
    for (const role of r.actorRoles) set.add(role)
  }
  return [...set]
}

/** Distinct target statuses allowed from `from` for this actor (or system). */
export function getAllowedNextStatuses(from: JtsTaskStatus, ctx: CanTransitionContext): JtsTaskStatus[] {
  const seen = new Set<JtsTaskStatus>()
  const out: JtsTaskStatus[] = []
  for (const rule of JTS_DEFAULT_TRANSITION_MATRIX) {
    if (rule.from !== from) continue
    if (!canTransition(from, rule.to, ctx)) continue
    if (!seen.has(rule.to)) {
      seen.add(rule.to)
      out.push(rule.to)
    }
  }
  return out
}
