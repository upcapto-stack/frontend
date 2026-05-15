import { useEffect, useMemo, useState } from 'react'
import type { Task, SLAStatus } from '@/lib/types/task.types'
import { getEarliestSlaDeadline, type EarliestSlaTimeSource } from '@/lib/jts-formatters'

/**
 * Earliest of: policy window (anchor + slaMinutes), SLA `dueAt`, task `dueAt` — re-evaluated every 30s.
 */
export function useSlaDeadline(
  slaStatus: SLAStatus | null,
  task: Task | null
): { minutes: number; source: EarliestSlaTimeSource; atIso: string | null } {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (!slaStatus) return
    const id = setInterval(() => setTick((n) => n + 1), 30_000)
    return () => clearInterval(id)
  }, [slaStatus?.taskId])

  return useMemo(() => {
    if (!slaStatus) return { minutes: 0, source: 'none' as const, atIso: null as string | null }
    return getEarliestSlaDeadline(task, slaStatus)
  }, [slaStatus, task, tick])
}
