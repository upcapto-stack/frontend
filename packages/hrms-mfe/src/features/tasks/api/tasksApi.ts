import type { TaskRow } from '@etelios/shared/components/jts'
import { getCurrentEmployeeId } from '@/lib/auth-helpers'
import type { TaskFilters, TaskPriority, TaskStatus } from '@/lib/types/task.types'
import type { TasksListFetchInput } from '../types/tasks.types'

const ALLOWED_SLA = new Set(['OK', 'PRE_SLA', 'BREACH', 'EXTRA_DELAY'])
const ALLOWED_TASK_STATUS = new Set([
  'PENDING',
  'ASSIGNED',
  'IN_PROGRESS',
  'COMPLETED',
  'DONE',
  'CANCELLED',
  'ARCHIVED',
  'REJECTED',
  'BLOCKED',
  'ON_HOLD',
])

export function normalizeSlaStatus(raw: unknown): TaskRow['slaStatus'] {
  const s = String(raw || '').trim().toUpperCase()
  if (ALLOWED_SLA.has(s)) return s as TaskRow['slaStatus']
  if (s === 'ON_TRACK' || s === 'HEALTHY') return 'OK'
  if (s === 'AT_RISK' || s === 'WARNING') return 'PRE_SLA'
  if (s === 'BREACHED' || s === 'OVERDUE') return 'BREACH'
  if (s === 'SEVERELY_OVERDUE') return 'EXTRA_DELAY'
  return 'OK'
}

export function normalizeTaskStatus(raw: unknown): TaskRow['status'] {
  const s = String(raw || '').trim().toUpperCase()
  return (ALLOWED_TASK_STATUS.has(s) ? s : 'PENDING') as TaskRow['status']
}

/** Fetch tasks from API (assigned-to-me vs self-task approval queue). */
export async function fetchTasks(filters: TasksListFetchInput): Promise<TaskRow[]> {
  try {
    const { jtsClient } = await import('@/lib/api/jts-client')
    const statusForApi =
      filters.statusFilter !== 'all' && !['due-today', 'overdue'].includes(filters.statusFilter)
        ? filters.statusFilter
        : undefined
    const listParams: Record<string, string | number | boolean> = {}
    if (statusForApi) listParams.status = statusForApi
    if (filters.priorityFilter !== 'all') listParams.priority = filters.priorityFilter
    if (filters.searchTerm?.trim()) listParams.search = filters.searchTerm.trim()

    const taskFilters: TaskFilters = {}
    if (statusForApi) taskFilters.status = statusForApi as TaskStatus
    if (filters.priorityFilter !== 'all') {
      taskFilters.priority = filters.priorityFilter as TaskPriority
    }
    if (filters.searchTerm?.trim()) taskFilters.search = filters.searchTerm.trim()

    let response: any
    if (filters.taskListScope === 'self') {
      response = await jtsClient.getSelfTasksMy(listParams)
    } else if (filters.taskListScope === 'assigned_by_me' && filters.assignerId) {
      response = await jtsClient.getTasks({
        ...taskFilters,
        assignerId: filters.assignerId,
      })
    } else {
      try {
        response = await jtsClient.getTasksMy(listParams)
      } catch {
        const assigneeId = getCurrentEmployeeId()
        const strictAssigneeId =
          assigneeId && /^EMP[-_A-Z0-9]+$/i.test(String(assigneeId).trim()) ? assigneeId : undefined
        response = await jtsClient.getTasks({
          ...taskFilters,
          ...(strictAssigneeId ? { employeeId: strictAssigneeId } : {}),
        })
      }
    }
    const tasks = response.data || response.tasks || []

    return tasks
      .map((task: any) => {
        const rawId = task?.id ?? task?._id ?? task?.taskId ?? task?.task_id
        const id = rawId != null ? String(rawId) : ''
        if (!id) return null
        const priority = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].includes(task?.priority)
          ? task.priority
          : 'MEDIUM'
        const rawDue = task?.dueAt ?? task?.due_date ?? task?.dueDate
        const dueAt =
          rawDue != null && String(rawDue).trim() !== '' && String(rawDue) !== 'undefined'
            ? String(rawDue)
            : ''
        return {
          id,
          title: String(task?.title || task?.name || 'Untitled task'),
          priority,
          status: normalizeTaskStatus(task?.status),
          dueAt,
          slaStatus: normalizeSlaStatus(task?.slaStatus),
          taskCode: task?.taskCode ? String(task.taskCode) : undefined,
          isBlocked: Boolean(task?.isBlocked),
          escalationLevel: typeof task?.escalationLevel === 'number' ? task.escalationLevel : undefined,
        } as TaskRow
      })
      .filter(Boolean) as TaskRow[]
  } catch (error) {
    console.error('Error fetching tasks:', error)
    return [] as TaskRow[]
  }
}

/** Same as previous page inline `queryFn` for task summary. */
export async function fetchTaskSummary(strictEmployeeId: string | null) {
  const { jtsClient } = await import('@/lib/api/jts-client')
  return jtsClient.getTaskSummary(strictEmployeeId)
}
