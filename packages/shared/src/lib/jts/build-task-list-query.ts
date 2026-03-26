/**
 * Canonical JTS task list query params for browser + proxies.
 * Maps legacy frontend keys to backend-friendly names.
 */
export type TaskListFilterInput = {
  page?: number
  limit?: number
  /** Assignee: prefer JTS employee id / backend employee id */
  employeeId?: string
  /** @deprecated use employeeId — still accepted for older pages */
  assignedToEmployeeId?: string
  /** Some backends expect `assignedTo` */
  assignedTo?: string
  assignerId?: string
  status?: string | string[]
  priority?: string | string[]
  source?: string
  date?: string
  workdayId?: string
  requiresApproval?: boolean
  search?: string
  taskType?: string
  /** Review queue: filter by reviewer */
  reviewerEmployeeId?: string
}

export function appendTaskListFilters(params: URLSearchParams, filters: TaskListFilterInput): void {
  const assignee =
    filters.employeeId ||
    filters.assignedToEmployeeId ||
    filters.assignedTo
  if (assignee) {
    params.set('employeeId', assignee)
    params.set('assignedTo', assignee)
  }
  if (filters.assignerId) params.set('assignerId', filters.assignerId)
  if (filters.page != null) params.set('page', String(filters.page))
  if (filters.limit != null) params.set('limit', String(filters.limit))
  if (filters.date) params.set('date', filters.date)
  if (filters.workdayId) params.set('workdayId', filters.workdayId)
  if (filters.requiresApproval != null) params.set('requiresApproval', String(filters.requiresApproval))
  if (filters.search) params.set('search', filters.search)
  if (filters.taskType) params.set('taskType', filters.taskType)
  if (filters.reviewerEmployeeId) params.set('reviewerEmployeeId', filters.reviewerEmployeeId)

  const appendMulti = (key: string, val: string | string[] | undefined) => {
    if (val === undefined) return
    if (Array.isArray(val)) {
      val.forEach((v) => params.append(key, v))
    } else {
      params.set(key, val)
    }
  }
  appendMulti('status', filters.status)
  appendMulti('priority', filters.priority)
  if (filters.source) params.set('source', filters.source)
}
