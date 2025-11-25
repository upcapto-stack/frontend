// Task Types - JTS v3

export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

export type TaskStatus = 
  | 'DRAFT'
  | 'PENDING_APPROVAL'
  | 'ASSIGNED'
  | 'ACCEPTED'
  | 'IN_PROGRESS'
  | 'ON_HOLD'
  | 'PENDING_REVIEW'
  | 'COMPLETED'
  | 'REJECTED'

export type TaskSource = 'SYSTEM' | 'MANAGER' | 'SELF'

export interface Task {
  id: string
  tenantId: string
  title: string
  description: string
  priority: TaskPriority
  status: TaskStatus
  source: TaskSource
  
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
  
  // Task Type & SLA
  typeId?: string
  taskType?: TaskType
  slaMinutes: number
  dueAt: Date | string
  
  // Workday linkage
  workdayId?: string
  
  // Approval (for self-tasks)
  requiresApproval: boolean
  approval?: TaskApproval
  
  // Timestamps
  createdAt: Date | string
  acceptedAt?: Date | string
  startedAt?: Date | string
  completedAt?: Date | string
  updatedAt?: Date | string
  
  // Additional fields
  estimatedHours?: number
  actualHours?: number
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
  dueAt?: Date | string
  source?: TaskSource
  requiresApproval?: boolean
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
  employeeId?: string
  assignerId?: string
  status?: TaskStatus | TaskStatus[]
  priority?: TaskPriority | TaskPriority[]
  source?: TaskSource
  date?: string
  workdayId?: string
  requiresApproval?: boolean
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

