/**
 * Maps GET /tasks/sla/alerts (and compat) rows to UI rows — supports Task-shaped
 * and quickstart-shaped payloads (`assignee`, `team`, `taskCode`, `status` WARNING|BREACHED).
 */

export type SlaAlertSeverity = 'CRITICAL' | 'WARNING' | 'BREACHED' | 'INFO'

export type SlaAlertRow = {
  id: string
  taskId: string
  taskCode?: string
  taskTitle: string
  employeeName: string
  teamLabel?: string
  slaType: string
  severity: SlaAlertSeverity
  timeRemaining: string
  breachTime: string
  status: string
  assignedBy: string
  priority: string
  remainingMinutes?: number
  slaStatusRaw?: string
  /** When present, UI may call PATCH .../breach-events/:id/acknowledge */
  breachLogId?: string
}

function toMinutesText(mins: number): string {
  const abs = Math.abs(mins)
  if (abs < 60) return `${abs} minute${abs === 1 ? '' : 's'}`
  const h = Math.floor(abs / 60)
  return `${h} hour${h === 1 ? '' : 's'}`
}

function deriveSeverity(slaStatus: string, dueAt: string): SlaAlertSeverity {
  const s = String(slaStatus || '').toUpperCase()
  if (s === 'BREACH' || s === 'EXTRA_DELAY' || s === 'BREACHED' || s === 'OVERDUE') return 'BREACHED'
  if (s === 'ON_TRACK' || s === 'OK' || s === 'HEALTHY') return 'INFO'
  if (s === 'PRE_SLA' || s === 'AT_RISK' || s === 'WARNING') return 'WARNING'
  if (!dueAt) return 'INFO'
  const diffMins = Math.floor((new Date(dueAt).getTime() - Date.now()) / 60000)
  if (diffMins < 0) return 'BREACHED'
  if (diffMins <= 60) return 'CRITICAL'
  if (diffMins <= 180) return 'WARNING'
  return 'INFO'
}

export function mapSlaAlertApiRow(taskRaw: unknown): SlaAlertRow {
  const task = taskRaw as Record<string, unknown>
  const assignee = task.assignee as Record<string, unknown> | undefined
  const team = task.team as Record<string, unknown> | undefined
  const assignedTo = task.assignedToEmployee as Record<string, unknown> | undefined

  const dueAt = String(task?.dueAt || task?.due_date || task?.dueDate || '')
  const slaRaw = String(
    task?.slaStatus || task?.sla_status || task?.status || ''
  ).trim()

  const rem =
    typeof task.remainingMinutes === 'number'
      ? task.remainingMinutes
      : typeof task.remaining_minutes === 'number'
        ? (task.remaining_minutes as number)
        : undefined

  const diffMins = dueAt
    ? Math.floor((new Date(dueAt).getTime() - Date.now()) / 60000)
    : typeof rem === 'number'
      ? rem
      : 0

  const severity = deriveSeverity(slaRaw, dueAt)
  const status = severity === 'BREACHED' ? 'BREACHED' : 'ACTIVE'

  let timeRemaining: string
  if (typeof rem === 'number' && Number.isFinite(rem)) {
    timeRemaining = rem < 0 ? `Overdue by ${toMinutesText(rem)}` : `${toMinutesText(rem)} left`
  } else if (!dueAt) {
    timeRemaining = 'N/A'
  } else {
    timeRemaining =
      diffMins < 0 ? `Overdue by ${toMinutesText(diffMins)}` : `${toMinutesText(diffMins)} until due`
  }

  const taskId = String(task.taskId || task.id || task._id || '')
  const id =
    taskId ||
    String(task.id || task._id || '') ||
    `sla-${Math.random().toString(36).slice(2)}`

  let employeeName = 'Unassigned'
  if (assignee && typeof assignee === 'object') {
    employeeName = String(
      assignee.name || assignee.fullName || assignee.employeeId || assignee.id || 'Unassigned'
    )
  } else if (assignedTo && typeof assignedTo === 'object') {
    employeeName = String(
      assignedTo.name || assignedTo.fullName || assignedTo.employeeId || 'Unassigned'
    )
  } else {
    employeeName = String(task?.employeeName || 'Unassigned')
  }

  let teamLabel: string | undefined
  if (team && typeof team === 'object') {
    teamLabel = String(team.name || team.code || team.id || '').trim() || undefined
  }

  const breachLogId = (() => {
    const v =
      task.breachLogId ??
      task.breach_log_id ??
      task.logId ??
      task.log_id ??
      task.slaBreachLogId
    return v != null && String(v).trim() ? String(v).trim() : undefined
  })()

  const taskCode =
    typeof task.taskCode === 'string'
      ? task.taskCode
      : typeof task.task_code === 'string'
        ? task.task_code
        : undefined

  return {
    id,
    taskId: taskId || id,
    taskCode: taskCode || undefined,
    taskTitle: String(task?.title || task?.name || 'Untitled task'),
    employeeName,
    teamLabel,
    slaType: 'Task SLA',
    severity,
    timeRemaining,
    breachTime: dueAt || new Date().toISOString(),
    status,
    assignedBy: String(task?.source || 'System'),
    priority: String(task?.priority || 'MEDIUM'),
    remainingMinutes: typeof rem === 'number' ? rem : undefined,
    slaStatusRaw: slaRaw || undefined,
    breachLogId,
  }
}

export function mapSlaAlertList(raw: unknown[]): SlaAlertRow[] {
  if (!Array.isArray(raw)) return []
  return raw.map((r) => mapSlaAlertApiRow(r))
}

/** Flatten GET /tasks/sla/executive-summary (or similar) for simple KPI cards. */
export function formatSlaExecutiveSummaryRows(raw: unknown): { label: string; value: string }[] {
  if (raw == null || typeof raw !== 'object') return []
  const root = raw as Record<string, unknown>
  const inner =
    root.data != null && typeof root.data === 'object' && !Array.isArray(root.data)
      ? (root.data as Record<string, unknown>)
      : root
  const out: { label: string; value: string }[] = []
  for (const [key, val] of Object.entries(inner)) {
    if (val != null && typeof val === 'object' && !Array.isArray(val)) continue
    const label = key
      .replace(/_/g, ' ')
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (s) => s.toUpperCase())
      .trim()
    out.push({ label, value: String(val) })
  }
  return out.slice(0, 12)
}
