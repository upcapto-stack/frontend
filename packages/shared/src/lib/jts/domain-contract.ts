/**
 * Canonical JTS domain contract — enums, DTO sketches, event/notification keys.
 * Use with HRMS `task.types.ts` / backend OpenAPI; extend Task via intersection where needed.
 * @module @etelios/shared/lib/jts/domain-contract
 */

/** Aligns with HRMS `TaskStatus` — single source for guards and filters. */
export const JTS_TASK_STATUSES = [
  'DRAFT',
  'PENDING_APPROVAL',
  'ASSIGNED',
  'ACCEPTED',
  'IN_PROGRESS',
  'ON_HOLD',
  'BLOCKED',
  'PENDING_REVIEW',
  'COMPLETED',
  'REOPENED',
  'REJECTED',
  'CANCELLED',
  'ARCHIVED',
] as const

export type JtsTaskStatus = (typeof JTS_TASK_STATUSES)[number]

export const JTS_TASK_PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as const
export type JtsTaskPriority = (typeof JTS_TASK_PRIORITIES)[number]

export const JTS_TASK_SOURCES = ['SYSTEM', 'MANAGER', 'SELF', 'TEMPLATE', 'SCHEDULER'] as const
export type JtsTaskSource = (typeof JTS_TASK_SOURCES)[number]

/** Typed approvals — extends generic pending/approve beyond self-task only. */
export const JTS_APPROVAL_TYPES = [
  'SELF_TASK_CREATION',
  'TASK_CREATION',
  'COMPLETION',
  'EXTENSION',
  'QUALITY',
  'CLOSURE',
  'REASSIGNMENT',
  'EXCEPTION',
  'RECURRENCE_INSTANCE',
] as const

export type JtsApprovalType = (typeof JTS_APPROVAL_TYPES)[number]

export const JTS_APPROVAL_DECISION_STATUSES = ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'] as const
export type JtsApprovalDecisionStatus = (typeof JTS_APPROVAL_DECISION_STATUSES)[number]

/** Blocker / dependency semantics */
export const JTS_BLOCKER_TYPES = [
  'TASK_DEPENDENCY',
  'APPROVAL_PENDING',
  'EXTERNAL_VENDOR',
  'CUSTOMER',
  'INVENTORY',
  'LAB',
  'MANAGER_VALIDATION',
  'MATERIAL',
  'OTHER',
] as const

export type JtsBlockerType = (typeof JTS_BLOCKER_TYPES)[number]

export interface JtsTaskDependencyEdge {
  taskId: string
  dependsOnTaskId: string
  /** If true, this task cannot complete until depends-on is COMPLETED (or waived). */
  hard: boolean
}

export interface JtsTaskBlocker {
  id: string
  taskId: string
  blockerType: JtsBlockerType
  dependencyTaskIds: string[]
  blockedReason?: string
  blockedAt: string
  unblockedAt?: string
  unblockedByEmployeeId?: string
}

/** Subtasks / checklist */
export interface JtsSubtask {
  id: string
  taskId: string
  title: string
  order: number
  completed: boolean
  completedAt?: string
  completedByEmployeeId?: string
  requiredForParentCompletion?: boolean
}

/** Recurrence (scheduler-owned; task row may be instance) */
export const JTS_RECURRENCE_FREQUENCIES = ['DAILY', 'WEEKLY', 'MONTHLY', 'CRON'] as const
export type JtsRecurrenceFrequency = (typeof JTS_RECURRENCE_FREQUENCIES)[number]

export interface JtsRecurrenceRule {
  id: string
  tenantId: string
  frequency: JtsRecurrenceFrequency
  /** Cron when frequency === CRON */
  cronExpression?: string
  timezone: string
  /** ISO weekdays 1–7 or bitmask — backend defines */
  byWeekday?: number[]
  byMonthDay?: number
  endsAt?: string
  templateTaskId?: string
}

/** Extension request */
export interface JtsExtensionRequest {
  id: string
  taskId: string
  requestedByEmployeeId: string
  previousDueAt: string
  requestedDueAt: string
  reason: string
  status: JtsApprovalDecisionStatus
  decidedByEmployeeId?: string
  decidedAt?: string
  extensionCountForTask: number
}

/** Timeline / audit — append-only events */
export const JTS_TIMELINE_EVENT_TYPES = [
  'CREATED',
  'ASSIGNED',
  'ACCEPTED',
  'REJECTED_ASSIGNMENT',
  'STARTED',
  'PAUSED',
  'RESUMED',
  'COMMENT_ADDED',
  'ATTACHMENT_ADDED',
  'SUBMITTED_FOR_REVIEW',
  'REVIEW_APPROVED',
  'REVIEW_REJECTED',
  'SENT_BACK_FOR_REWORK',
  'RESUBMITTED',
  'COMPLETED',
  'CANCELLED',
  'REOPENED',
  'REASSIGNED',
  'DUE_DATE_CHANGED',
  'PRIORITY_CHANGED',
  'DESCRIPTION_EDITED',
  'ESCALATED',
  'DE_ESCALATED',
  'EXTENSION_REQUESTED',
  'EXTENSION_DECIDED',
  'SLA_OVERRIDDEN',
  'FORCE_CLOSED',
  'TIMER_STARTED',
  'TIMER_STOPPED',
] as const

export type JtsTimelineEventType = (typeof JTS_TIMELINE_EVENT_TYPES)[number]

export interface JtsTimelineEvent {
  id: string
  taskId: string
  type: JtsTimelineEventType
  at: string
  actorEmployeeId?: string
  actorRole?: string
  payload?: Record<string, unknown>
  immutable: true
}

/** Notification / reminder — product keys (channels resolved by notification service) */
export const JTS_NOTIFICATION_EVENTS = [
  'TASK_ASSIGNED',
  'TASK_ACCEPTED',
  'TASK_REJECTED',
  'DUE_SOON',
  'OVERDUE',
  'ESCALATION',
  'APPROVAL_REQUESTED',
  'APPROVAL_DECIDED',
  'COMMENT_MENTION',
  'COMPLETION_SUBMITTED',
  'REVIEW_SENT_BACK',
  'DAILY_DIGEST',
  'MANAGER_SUMMARY',
  'REMINDER_NO_ACCEPTANCE',
  'REMINDER_PENDING_APPROVAL',
  'REMINDER_STALLED',
] as const

export type JtsNotificationEvent = (typeof JTS_NOTIFICATION_EVENTS)[number]

export type JtsNotificationChannel = 'IN_APP' | 'EMAIL' | 'SMS' | 'WHATSAPP' | 'PUSH'

/** Escalation ladder (tenant-configurable; example levels) */
export const JTS_ESCALATION_LEVELS = [0, 1, 2, 3] as const
export type JtsEscalationLevel = (typeof JTS_ESCALATION_LEVELS)[number]

/** Example routing labels — map to org role ids in tenant config */
export const JTS_ESCALATION_ROUTING_LABELS = [
  'DIRECT_MANAGER',
  'BRANCH_MANAGER',
  'REGIONAL',
  'HEAD_OFFICE_OPS',
  'FOUNDER_OFFICE',
] as const

export type JtsEscalationRoutingLabel = (typeof JTS_ESCALATION_ROUTING_LABELS)[number]

/** Identity — document IDs (JWT sub vs HR employee vs Mongo id) */
export interface JtsIdentityMap {
  /** Auth subject from token */
  userId: string
  /** HR / workforce employee document id used in task.assignee */
  employeeId: string
  /** Optional display employee code */
  employeeCode?: string
}

/** Standard API error envelope (client should normalize to this) */
export interface JtsApiErrorBody {
  success: false
  code: string
  message: string
  details?: Record<string, unknown>
  traceId?: string
}

/** Query param naming — prefer camelCase in API; list filters */
export const JTS_TASK_LIST_FILTER_KEYS = [
  'page',
  'limit',
  'employeeId',
  'assignerId',
  'status',
  'priority',
  'source',
  'taskType',
  'branchId',
  'departmentId',
  'requiresApproval',
  'blocked',
  'escalationLevel',
  'hasAttachments',
  'approvalStatus',
  'dateFrom',
  'dateTo',
  'slaBreached',
  'search',
] as const

export type JtsTaskListFilterKey = (typeof JTS_TASK_LIST_FILTER_KEYS)[number]

/** Quality rubric (optional weighted) */
export interface JtsQualityCriterion {
  id: string
  label: string
  weight: number
  maxScore: number
}

export interface JtsQualityScorecard {
  taskId: string
  criteria: JtsQualityCriterion[]
  scores: Record<string, number>
  reviewerEmployeeId: string
  comments?: string
  submittedAt: string
}

/** Goals / KPI link (PM integration) */
export interface JtsGoalLink {
  goalId: string
  kraId?: string
  weightTowardGoal?: number
}

/** Workday / shift */
export interface JtsShiftHandover {
  fromShiftId: string
  toShiftId: string
  taskIds: string[]
  notes?: string
  at: string
}

/** Policy per task type (admin) */
export interface JtsTaskTypePolicy {
  taskTypeId: string
  whoCanCreate: string[]
  whoCanAssign: string[]
  defaultPriority: JtsTaskPriority
  defaultSlaMinutes: number
  requiresApprovalToCreate: boolean
  requiresEvidenceOnComplete: boolean
  requiresTimer: boolean
  autoEscalationPath: JtsEscalationRoutingLabel[]
  completionReviewRequired: boolean
  allowedApprovalTypes: JtsApprovalType[]
}

/** Role keys for permission matrix (extend per tenant) */
export const JTS_RBAC_ROLES = [
  'EMPLOYEE',
  'MANAGER',
  'HR',
  'REVIEWER',
  'DEPT_HEAD',
  'ADMIN',
  'SUPERADMIN',
  'FOUNDER_OFFICE',
] as const

export type JtsRbacRole = (typeof JTS_RBAC_ROLES)[number]

export const JTS_TASK_ACTIONS = [
  'CREATE',
  'EDIT',
  'DELETE',
  'ASSIGN',
  'REASSIGN',
  'ACCEPT',
  'REJECT_ASSIGNMENT',
  'START',
  'PAUSE',
  'RESUME',
  'COMPLETE',
  'SUBMIT_REVIEW',
  'APPROVE_REVIEW',
  'REJECT_REVIEW',
  'REQUEST_EXTENSION',
  'DECIDE_EXTENSION',
  'CANCEL',
  'REOPEN',
  'ARCHIVE',
  'FORCE_CLOSE',
  'SLA_OVERRIDE',
  'ESCALATE_MANUAL',
  'COMMENT',
  'UPLOAD_EVIDENCE',
  'BULK_ASSIGN',
] as const

export type JtsTaskAction = (typeof JTS_TASK_ACTIONS)[number]

export type JtsPermissionMatrix = Record<JtsRbacRole, Partial<Record<JtsTaskAction, boolean>>>
