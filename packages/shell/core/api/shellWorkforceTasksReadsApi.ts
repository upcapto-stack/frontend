/** Shell workforce / JTS — today’s tasks for dashboard widget. */

import { workforceApi } from '@/lib/api/workforceApi'

export type ShellWorkforceTask = {
  id: string
  title: string
  description?: string
  status: 'assigned' | 'in_progress' | 'completed'
  priority: 'low' | 'medium' | 'high' | 'critical'
  dueDate?: string
  projectName?: string
}

function normalizePriority(raw: unknown): ShellWorkforceTask['priority'] {
  if (raw === 'low' || raw === 'medium' || raw === 'high' || raw === 'critical') return raw
  return 'medium'
}

function normalizeStatus(raw: unknown): ShellWorkforceTask['status'] {
  if (raw === 'assigned' || raw === 'in_progress' || raw === 'completed') return raw
  if (typeof raw === 'string') {
    const s = raw.toLowerCase()
    if (s.includes('complete') || s === 'done') return 'completed'
    if (s.includes('progress') || s === 'active') return 'in_progress'
  }
  return 'assigned'
}

function normalizeTask(raw: unknown, index: number): ShellWorkforceTask {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const id = String(r.id ?? r._id ?? r.taskId ?? `task-${index}`)
  return {
    id,
    title: String(r.title ?? r.name ?? r.label ?? 'Task'),
    description: typeof r.description === 'string' ? r.description : undefined,
    status: normalizeStatus(r.status ?? r.state),
    priority: normalizePriority(r.priority),
    dueDate:
      typeof r.dueDate === 'string'
        ? r.dueDate
        : typeof r.due_date === 'string'
          ? r.due_date
          : undefined,
    projectName:
      typeof r.projectName === 'string'
        ? r.projectName
        : typeof r.project_name === 'string'
          ? r.project_name
          : undefined,
  }
}

export async function fetchShellWorkforceTasksForEmployee(employeeId: string): Promise<ShellWorkforceTask[]> {
  const result = await workforceApi.getTasks(employeeId)
  if (!result.success || !result.data) return []
  const arr = Array.isArray(result.data) ? result.data : []
  return arr.map((row, i) => normalizeTask(row, i))
}
