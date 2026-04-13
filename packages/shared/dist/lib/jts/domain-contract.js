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
];
export const JTS_TASK_PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
export const JTS_TASK_SOURCES = ['SYSTEM', 'MANAGER', 'SELF', 'TEMPLATE', 'SCHEDULER'];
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
];
export const JTS_APPROVAL_DECISION_STATUSES = ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'];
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
];
/** Recurrence (scheduler-owned; task row may be instance) */
export const JTS_RECURRENCE_FREQUENCIES = ['DAILY', 'WEEKLY', 'MONTHLY', 'CRON'];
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
];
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
];
/** Escalation ladder (tenant-configurable; example levels) */
export const JTS_ESCALATION_LEVELS = [0, 1, 2, 3];
/** Example routing labels — map to org role ids in tenant config */
export const JTS_ESCALATION_ROUTING_LABELS = [
    'DIRECT_MANAGER',
    'BRANCH_MANAGER',
    'REGIONAL',
    'HEAD_OFFICE_OPS',
    'FOUNDER_OFFICE',
];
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
];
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
];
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
];
