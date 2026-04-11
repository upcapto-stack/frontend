// Task Types - JTS v3

export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

export type TaskStatus = 
  | 'DRAFT'
  | 'PENDING_APPROVAL'
  | 'ASSIGNED'
  | 'ACCEPTED'
  | 'IN_PROGRESS'
  | 'ON_HOLD'
  | 'BLOCKED'
  | 'PENDING_REVIEW'
  | 'COMPLETED'
  | 'REOPENED'
  | 'REJECTED'
  | 'CANCELLED'
  | 'ARCHIVED'

export type TaskSource = 'SYSTEM' | 'MANAGER' | 'SELF'

export interface Task {
  id: string
  tenantId: string
  title: string
  description: string
  priority: TaskPriority
  status: TaskStatus
  source: TaskSource
  /** Display code from backend (e.g. TSK-2026-001) */
  taskCode?: string
  
  // Assignment
  createdByEmployeeId: string
  createdByEmployee?: {
    id: string
    name: string
    employeeId: string
  }
  assignedToEmployeeId: string
  assignedToEmployee?: {
    id: string
    name: string
    employeeId: string
  }
  reviewerEmployeeId?: string
  reviewerEmployee?: {
    id: string
    name: string
    employeeId: string
  }
  
  // Task Type & SLA
  typeId?: string
  taskType?: TaskType
  slaMinutes: number
  dueAt: Date | string
  slaPolicyId?: string
  
  // Workday linkage
  workdayId?: string
  
  // Approval (for self-tasks)
  requiresApproval: boolean
  approval?: TaskApproval
  /** Default approver for extension / closure when backend sets it on the task */
  approverEmployeeId?: string
  /** Policy flags (backend-driven) */
  requiresReview?: boolean
  requiresEvidence?: boolean
  requiresTimer?: boolean
  
  /** Blocked execution */
  isBlocked?: boolean
  blockedReason?: string
  escalationLevel?: number
  dependencyTaskIds?: string[]
  parentTaskId?: string
  isRecurring?: boolean
  recurrenceRuleId?: string
  
  // Timestamps
  createdAt: Date | string
  acceptedAt?: Date | string
  startedAt?: Date | string
  completedAt?: Date | string
  updatedAt?: Date | string
  
  // Additional fields
  estimatedHours?: number
  estimatedMinutes?: number
  actualHours?: number
  actualMinutes?: number
  attachments?: string[]
  notes?: string
}

export interface TaskType {
  id: string
  tenantId: string
  name: string
  category: string
  defaultPriority: TaskPriority
  slaRules?: TaskTypeSLARule[]
}

export interface TaskTypeSLARule {
  id: string
  taskTypeId: string
  priority: TaskPriority
  baseSLAMinutes: number
  basis: 'FIXED' | 'BUSINESS_HOURS'
}

export interface TaskApproval {
  id: string
  taskId: string
  requestedByEmployeeId: string
  approverEmployeeId: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  reason?: string
  createdAt: Date | string
  decidedAt?: Date | string
  /** When backend supports typed approvals (checklist §7) */
  approvalType?: string
  payload?: Record<string, unknown>
}

/** Task comment thread item */
export interface JtsTaskComment {
  id: string
  taskId: string
  body: string
  authorEmployeeId: string
  authorName?: string
  visibility?: 'INTERNAL' | 'TEAM' | 'PUBLIC'
  createdAt: string
  mentions?: string[]
}

/** Registered attachment / evidence */
export interface JtsTaskAttachment {
  id: string
  taskId: string
  fileName: string
  fileUrl?: string
  mimeType?: string
  isEvidence?: boolean
  uploadedByEmployeeId?: string
  createdAt?: string
}

/** Review item returned by task review listing. */
export interface JtsTaskReview {
  id: string
  taskId: string
  reviewerEmployeeId?: string
  reviewerName?: string
  status?: 'APPROVED' | 'REJECTED' | 'REWORK_REQUIRED' | string
  rating?: number
  checklistScore?: number
  remarks?: string
  notes?: string
  createdAt?: string
  updatedAt?: string
}

/** Task quality projection for read/update quality endpoints. */
export interface JtsTaskQuality {
  taskId: string
  rating?: number
  checklistScore?: number
  timelinessScore?: number
  qualityScore?: number
  remarks?: string
  updatedAt?: string
}

export interface TaskTimerSession {
  id: string
  taskId: string
  startedAt: string
  pausedAt?: string
  stoppedAt?: string
  durationSeconds?: number
}

export interface TaskTimer {
  id: string
  tenantId: string
  taskId: string
  employeeId: string
  startedAt: Date | string
  stoppedAt?: Date | string
  durationSeconds: number
  autoStopped: boolean
}

export interface TaskStatusHistory {
  id: string
  tenantId: string
  taskId: string
  fromStatus: TaskStatus
  toStatus: TaskStatus
  changedByEmployeeId: string
  changedAt: Date | string
  reason?: string
}

export interface TaskQualityRating {
  id: string
  taskId: string
  ratedByEmployeeId: string
  qualityScore: number // 1-5
  timelinessScore: number // 1-5
  thoroughnessScore: number // 1-5
  comments?: string
  createdAt: Date | string
}

// API Request/Response Types
export interface CreateTaskDto {
  title: string
  description: string
  priority: TaskPriority
  assignedToEmployeeId: string
  typeId?: string
  estimatedHours?: number
  estimatedMinutes?: number
  dueAt?: Date | string
  source?: TaskSource
  requiresApproval?: boolean
  reviewerEmployeeId?: string
  requiresReview?: boolean
  requiresEvidence?: boolean
  requiresTimer?: boolean
  parentTaskId?: string
  dependencyTaskIds?: string[]
  slaPolicyId?: string
  tags?: string[]
}

export interface UpdateTaskDto {
  title?: string
  description?: string
  priority?: TaskPriority
  status?: TaskStatus
  dueAt?: Date | string
  notes?: string
}

export interface TaskFilters {
  page?: number
  limit?: number
  /** Canonical assignee filter (JTS / HR employee id) */
  employeeId?: string
  /** @deprecated Prefer employeeId — normalized to query params in jtsClient */
  assignedToEmployeeId?: string
  assignerId?: string
  status?: TaskStatus | TaskStatus[]
  priority?: TaskPriority | TaskPriority[]
  source?: TaskSource
  date?: string
  workdayId?: string
  requiresApproval?: boolean
  search?: string
  taskType?: string
  reviewerEmployeeId?: string
}

export interface TaskListResponse {
  data: Task[]
  total: number
  page: number
  limit: number
}

// SLA Types
export interface SLAStatus {
  taskId: string
  slaMinutes: number
  dueAt: Date | string
  elapsedMinutes: number
  remainingMinutes: number
  percentComplete: number
  status: 'ON_TRACK' | 'WARNING' | 'BREACHED' | 'EXTRA_DELAY'
  breachedAt?: Date | string
}

export interface EscalationRule {
  id: string
  taskTypeId: string
  threshold: 'PRE_SLA' | 'SLA_BREACH' | 'EXTRA_DELAY'
  preSLAThresholdMinutes?: number
  extraDelayFactor?: number // e.g., 1.5 = 150%
  notifyRoles: string[]
}

