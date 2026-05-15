/**
 * Timezone-safe display helpers for JTS (checklist §0).
 */
import type { SLAStatus, Task } from '@/lib/types/task.types'

export function formatDueAt(iso: Date | string | undefined | null): string {
  if (iso == null || iso === '') return '—'
  try {
    const d = typeof iso === 'string' ? new Date(iso) : iso
    if (Number.isNaN(d.getTime())) return String(iso)
    return d.toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return String(iso)
  }
}

export function formatIsoShort(iso: string | undefined | null): string {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleString()
  } catch {
    return iso
  }
}

export type EarliestSlaTimeSource = 'none' | 'sla_due_at' | 'task_due_at' | 'policy_window'

function toValidDate(value: Date | string | undefined | null): Date | null {
  if (!value) return null
  const d = value instanceof Date ? value : new Date(value)
  return Number.isNaN(d.getTime()) ? null : d
}

/**
 * Returns earliest deadline and remaining minutes from available sources.
 * Priority by time (earliest wins): policy window, SLA dueAt, task dueAt.
 */
export function getEarliestSlaDeadline(
  task: Task | null,
  slaStatus: SLAStatus | null
): { minutes: number; source: EarliestSlaTimeSource; atIso: string | null } {
  if (!slaStatus) return { minutes: 0, source: 'none', atIso: null }

  const nowMs = Date.now()
  const candidates: Array<{ atMs: number; source: EarliestSlaTimeSource }> = []

  const slaDue = toValidDate(slaStatus.dueAt)
  if (slaDue) candidates.push({ atMs: slaDue.getTime(), source: 'sla_due_at' })

  const taskDue = toValidDate(task?.dueAt)
  if (taskDue) candidates.push({ atMs: taskDue.getTime(), source: 'task_due_at' })

  const taskCreated = toValidDate(task?.createdAt)
  if (taskCreated && Number.isFinite(slaStatus.slaMinutes)) {
    const policyMs = taskCreated.getTime() + slaStatus.slaMinutes * 60_000
    candidates.push({ atMs: policyMs, source: 'policy_window' })
  }

  if (candidates.length === 0) return { minutes: 0, source: 'none', atIso: null }

  const earliest = candidates.reduce((min, c) => (c.atMs < min.atMs ? c : min))
  const minutes = Math.round((earliest.atMs - nowMs) / 60_000)
  return { minutes, source: earliest.source, atIso: new Date(earliest.atMs).toISOString() }
}
