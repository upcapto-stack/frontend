import type { Task } from '@/lib/types/task.types'
import type { BoardColumnKey } from '@/lib/jts-board-utils'
import { BOARD_COLUMN_API_STATUS } from '@/lib/jts-board-utils'
import { toJtsTaskStatus } from '@/lib/jts-role-map'
import type { JtsSubtask, JtsRbacRole, JtsTaskAction, JtsTaskStatus } from '@etelios/shared/lib/jts'
import { canTransition, isActionAllowed } from '@etelios/shared/lib/jts'

type LifecycleGuardResult = {
  allowed: boolean
  reason?: string
}

function normalizeStatus(status: string): JtsTaskStatus {
  return status as JtsTaskStatus
}

export function hasEvidence(task: Task, attachments: Array<{ isEvidence?: boolean }> = []): boolean {
  if (!task.requiresEvidence) return true
  if (attachments.some((a) => a.isEvidence)) return true
  return Array.isArray(task.attachments) && task.attachments.length > 0
}

export function isChecklistComplete(task: Task, subtasks: JtsSubtask[] = []): boolean {
  if (subtasks.length === 0) return true
  const required = subtasks.filter((s) => s.requiredForParentCompletion !== false)
  if (required.length === 0) return true
  return required.every((s) => s.completed)
}

export function canUseAction(
  task: Task,
  role: JtsRbacRole,
  action: JtsTaskAction,
  toStatus?: JtsTaskStatus
): LifecycleGuardResult {
  if (!isActionAllowed(role, action)) {
    return { allowed: false, reason: 'Your role is not permitted for this action.' }
  }
  if (toStatus && !canTransition(normalizeStatus(task.status), toStatus, { actorRole: role })) {
    return { allowed: false, reason: `Transition ${task.status} -> ${toStatus} is not allowed.` }
  }
  return { allowed: true }
}

export function canSubmitForReview(
  task: Task,
  subtasks: JtsSubtask[] = [],
  attachments: Array<{ isEvidence?: boolean }> = []
): LifecycleGuardResult {
  if (!isChecklistComplete(task, subtasks)) {
    return { allowed: false, reason: 'Complete required checklist items before submitting for review.' }
  }
  if (!hasEvidence(task, attachments)) {
    return { allowed: false, reason: 'Evidence is required before submitting for review.' }
  }
  return { allowed: true }
}

export function canCompleteTask(
  task: Task,
  subtasks: JtsSubtask[] = [],
  attachments: Array<{ isEvidence?: boolean }> = []
): LifecycleGuardResult {
  if (task.requiresReview && task.status !== 'PENDING_REVIEW') {
    return { allowed: false, reason: 'This task requires review. Submit for review first.' }
  }
  if (!isChecklistComplete(task, subtasks)) {
    return { allowed: false, reason: 'Complete required checklist items before completing task.' }
  }
  if (!hasEvidence(task, attachments)) {
    return { allowed: false, reason: 'Evidence is required before completing task.' }
  }
  return { allowed: true }
}

export function getWorkflowRisks(task: Task): string[] {
  const risks: string[] = []
  if (task.isBlocked || task.status === 'BLOCKED') risks.push('Blocked')
  if (task.requiresReview && task.status !== 'PENDING_REVIEW' && task.status !== 'COMPLETED') {
    risks.push('Review required')
  }
  if (task.requiresEvidence) risks.push('Evidence required')
  if (task.escalationLevel && task.escalationLevel > 0) risks.push(`Escalation L${task.escalationLevel}`)
  return risks
}

const ELEVATED_ROLES: JtsRbacRole[] = [
  'MANAGER',
  'DEPT_HEAD',
  'HR',
  'ADMIN',
  'SUPERADMIN',
  'FOUNDER_OFFICE',
]

export function canUseElevatedLifecycleActions(role: JtsRbacRole): boolean {
  return ELEVATED_ROLES.includes(role)
}

/** Best-effort guard before board column move (shared matrix; backend remains authoritative). */
export function validateBoardMove(
  currentStatus: string,
  targetColumn: BoardColumnKey,
  role: JtsRbacRole
): LifecycleGuardResult {
  const from = toJtsTaskStatus(currentStatus)
  const targetRaw = BOARD_COLUMN_API_STATUS[targetColumn]
  const to = toJtsTaskStatus(targetRaw)
  if (!canTransition(from, to, { actorRole: role })) {
    return {
      allowed: false,
      reason: `Cannot move ${currentStatus} → ${targetRaw} with your role (transition not allowed in product matrix).`,
    }
  }
  return { allowed: true }
}

export function isExecutionBlocked(task: Task): boolean {
  return !!(task.isBlocked || task.status === 'BLOCKED')
}

export function hasDependencyHints(task: Task): boolean {
  return Array.isArray(task.dependencyTaskIds) && task.dependencyTaskIds.length > 0
}

