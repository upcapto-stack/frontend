'use client'

import { buildModuleUrl } from '@etelios/shared/lib/cross-module-navigation'

/** Opens HRMS task detail in a new tab (uses NEXT_PUBLIC_HRMS_MFE_URL / dev fallback). */
export function openHrmsJtsTaskDetail(taskId: string): void {
  if (typeof window === 'undefined') return
  const url = buildModuleUrl('hrms', `tasks/${encodeURIComponent(taskId)}`)
  if (!url) {
    console.warn('[reports] Cannot open JTS task: HRMS module URL is not configured')
    return
  }
  window.open(url, '_blank', 'noopener,noreferrer')
}

/** Opens HRMS task list filtered to overdue (JTS productivity follow-up). */
export function openHrmsOverdueTasks(): void {
  if (typeof window === 'undefined') return
  const url = buildModuleUrl('hrms', 'tasks?status=overdue')
  if (!url) {
    console.warn('[reports] Cannot open overdue tasks: HRMS module URL is not configured')
    return
  }
  window.open(url, '_blank', 'noopener,noreferrer')
}

/** Opens HRMS with staff context for breakage / lab records (best-effort deep link). */
export function openHrmsStaffRecords(employeeId: string): void {
  if (typeof window === 'undefined') return
  const q = new URLSearchParams({ employeeId, tab: 'tasks' })
  const url = buildModuleUrl('hrms', `my-workday?${q.toString()}`)
  if (!url) {
    console.warn('[reports] Cannot open staff records: HRMS module URL is not configured')
    return
  }
  window.open(url, '_blank', 'noopener,noreferrer')
}
