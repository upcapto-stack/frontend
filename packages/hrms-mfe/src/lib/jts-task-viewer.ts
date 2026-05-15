import type { Task } from '@/lib/types/task.types'
import { getCurrentEmployeeId, getCurrentEmployeeIdStrict } from '@/lib/auth-helpers'
import { getAccessToken } from '@etelios/shared/lib/auth/tokenManager'

export type TaskViewerPerspective = 'assignee' | 'reviewer' | 'assigner' | 'other'

function readJwtPayload(token: string | null): Record<string, unknown> | null {
  if (!token) return null
  try {
    const part = token.split('.')[1]
    if (!part) return null
    const base64 = part.replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(base64)) as Record<string, unknown>
  } catch {
    return null
  }
}

function norm(s: string | undefined | null): string {
  return String(s ?? '').trim().toLowerCase()
}

/**
 * Identity keys for the logged-in user (HR employee codes, Mongo ids from JWT/store).
 * Used to decide assignee vs assigner vs reviewer on a task.
 */
export function getCurrentUserEmployeeKeys(): string[] {
  const keys = new Set<string>()

  const push = (value: unknown) => {
    if (typeof value !== 'string') return
    const v = value.trim()
    if (!v) return
    keys.add(v.toLowerCase())
  }

  push(getCurrentEmployeeId())
  push(getCurrentEmployeeIdStrict())

  try {
    const raw = localStorage.getItem('user')
    if (raw) {
      const u = JSON.parse(raw) as Record<string, unknown>
      push(u.employeeId)
      push(u.employee_id)
      push(u.id)
      push(u.userId)
      push(u._id)
    }
  } catch {
    /* ignore */
  }

  const payload = readJwtPayload(getAccessToken())
  if (payload) {
    push(payload.employee_id)
    push(payload.employeeId)
    push(payload.userId)
    push(payload.sub)
  }

  return Array.from(keys)
}

export function resolveTaskViewerPerspective(task: Task, meKeys: string[]): TaskViewerPerspective {
  const keySet = new Set(meKeys.map((k) => k.toLowerCase()))
  const has = (id: string) => id.length > 0 && keySet.has(id)

  const assignee =
    norm(task.assignedToEmployeeId) ||
    norm(task.assignedToEmployee?.employeeId) ||
    norm(task.assignedToEmployee?.id)
  const reviewer =
    norm(task.reviewerEmployeeId) ||
    norm(task.reviewerEmployee?.employeeId) ||
    norm(task.reviewerEmployee?.id)
  const assigner =
    norm(task.createdByEmployeeId) ||
    norm(task.createdByEmployee?.employeeId) ||
    norm(task.createdByEmployee?.id)

  if (assignee && has(assignee)) return 'assignee'
  if (reviewer && has(reviewer)) return 'reviewer'
  if (assigner && has(assigner)) return 'assigner'
  return 'other'
}

export function taskViewerPerspectiveHint(p: TaskViewerPerspective): string {
  switch (p) {
    case 'assigner':
      return 'You created or assigned this task.'
    case 'reviewer':
      return 'You are the reviewer for this task.'
    case 'assignee':
      return ''
    case 'other':
      return 'You are viewing this task without an assignee, reviewer, or assigner role on it.'
  }
}
