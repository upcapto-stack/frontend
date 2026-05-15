'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from '@etelios/shared/hooks/useAuth'

function useReportData<T>(endpoint: string, params: Record<string, string>, enabled = true) {
  const { token, user, isReady } = useAuth()
  const tenantId = user?.tenantId ?? ''
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const paramKey = useMemo(() => JSON.stringify(params), [params])

  const fetchData = useCallback(async () => {
    if (!enabled || !isReady || !token || !tenantId) return
    setLoading(true)
    setError(null)
    try {
      const qs = new URLSearchParams(
        Object.fromEntries(Object.entries(params).filter(([, v]) => Boolean(v)))
      ).toString()
      const res = await fetch(`${endpoint}?${qs}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'X-Tenant-Id': tenantId,
        },
        signal: AbortSignal.timeout(15_000),
      })
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { message?: string }
        throw new Error(body.message ?? `HTTP ${res.status}`)
      }
      const json = (await res.json()) as { data?: T }
      setData(json.data ?? null)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [endpoint, paramKey, token, tenantId, enabled, isReady])

  useEffect(() => {
    void fetchData()
  }, [fetchData])

  return { data, loading, error, refetch: fetchData }
}

export function useAttendancePayroll(storeId: string, month: string) {
  return useReportData<AttendancePayrollData>(
    '/api/analytics/hr/attendance-payroll',
    { storeId, month },
    Boolean(storeId) && Boolean(month)
  )
}

export function useJTSProductivity(storeId: string, month: string) {
  return useReportData<JTSProductivityData>(
    '/api/analytics/jts/productivity',
    { storeId, month },
    Boolean(storeId) && Boolean(month)
  )
}

export function useTechnicianBreakage(storeId: string, month: string) {
  return useReportData<TechnicianBreakageData>(
    '/api/analytics/lab/technician-breakage',
    { storeId, month },
    Boolean(storeId) && Boolean(month)
  )
}

export function canViewSalary(role: string | undefined): boolean {
  return ['admin', 'hr', 'finance', 'superadmin'].includes((role ?? '').toLowerCase())
}

/** Real technician names only for privileged roles; others see anonymized labels. */
export function canViewTechnicianNames(role: string | undefined): boolean {
  return ['admin', 'hr', 'superadmin'].includes((role ?? '').toLowerCase())
}

export function anonymizeName(name: string, index: number, canView: boolean): string {
  return canView ? name : `Technician ${String.fromCharCode(65 + index)}`
}

export interface AttendancePayrollData {
  month: string
  storeId: string
  storeName: string
  workingDays: number
  staff: Array<{
    employeeId: string
    name: string
    role: string
    daysPresent: number
    daysAbsent: number
    attendancePct: number
    leavesUsed: number
    overtimeHours: number
    grossSalary: number
    deductions: number
    netPayroll: number
    costPerPresentDay: number
  }>
  summary: {
    totalStaff: number
    avgAttendancePct: number
    totalPayrollCost: number
    costPerPresentDayAvg: number
  }
}

export interface JTSProductivityData {
  month: string
  storeId: string
  summary: {
    totalTasksCreated: number
    totalTasksCompleted: number
    completionRate: number
    avgResolutionHours: number
    slaBreachRate: number
    overdueTasks: number
  }
  byType: Array<{
    taskType: string
    created: number
    completed: number
    avgResolutionHours: number
    slaHours: number
    slaBreachCount: number
  }>
  byAssignee: Array<{
    employeeId: string
    name: string
    assigned: number
    completed: number
    completionRate: number
    avgResolutionHours: number
    overdueCount: number
  }>
  weeklyTrend: Array<{ week: string; created: number; completed: number }>
}

export interface TechnicianBreakageData {
  month: string
  storeId: string
  summary: { totalBreakages: number; totalValue: number; avgBreakagePerTech: number }
  technicians: Array<{
    employeeId: string
    name: string
    jobTitle: string
    ordersHandled: number
    breakages: number
    breakageRate: number
    breakageValue: number
    breakageTypes: Record<string, number>
    trend: 'excellent' | 'stable' | 'worsening'
  }>
}
