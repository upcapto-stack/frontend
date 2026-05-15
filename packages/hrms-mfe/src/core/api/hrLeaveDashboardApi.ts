import type { ApiResponse } from '@/lib/api-utils'
import { apiClient } from '@etelios/shared'

export type UrgentApproval = {
  id: string
  employee: string
  employeeName?: string
  leaveType: string
  dates: string
  days: number
  totalDays?: number
  appliedDate: string
  submittedAt?: string
  daysPending: number
  startDate?: string
  endDate?: string
}

export type LeaveStats = {
  pendingApprovals: number
  approvedToday: number
  rejectedToday: number
  thisMonthApplications: number
  totalApplications: number
  onLeaveCurrently: number
  expiringBalance: number
  avgDaysPerEmployee: number
}

function paginationTotal(pagination: unknown): number | undefined {
  if (pagination && typeof pagination === 'object' && 'total' in pagination) {
    const t = (pagination as { total: unknown }).total
    return typeof t === 'number' ? t : undefined
  }
  return undefined
}

export type HrLeaveDashboardBundle = {
  stats: LeaveStats
  urgentApprovals: UrgentApproval[]
}

/** Same aggregation as `app/hr/leave/dashboard/page.tsx` `fetchDashboardData`. */
export async function fetchHrLeaveDashboard(): Promise<HrLeaveDashboardBundle> {
  const today = new Date()
  const todayStr = today.toISOString().split('T')[0]
  const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0]

  const pendingResponse = await apiClient.get('/api/hr/leaves', {
    params: { status: 'Pending', limit: 100, page: 1 },
  })
  const pendingResult = { success: true, data: pendingResponse.data } as ApiResponse
  const pendingLeaves =
    pendingResult.success && Array.isArray(pendingResult.data) ? (pendingResult.data as unknown[]) : []
  const pendingPagTotal = paginationTotal(pendingResult.pagination)
  const pendingCount =
    pendingResult.success && pendingPagTotal != null ? pendingPagTotal : pendingLeaves.length

  const approvedTodayResponse = await apiClient.get('/api/hr/leaves', {
    params: { status: 'Approved', dateFrom: todayStr, dateTo: todayStr, limit: 50, page: 1 },
  })
  const approvedTodayResult = { success: true, data: approvedTodayResponse.data } as ApiResponse
  const approvedTodayLeaves =
    approvedTodayResult.success && Array.isArray(approvedTodayResult.data)
      ? (approvedTodayResult.data as unknown[])
      : []
  const approvedTodayPagTotal = paginationTotal(approvedTodayResult.pagination)
  const approvedTodayCount =
    approvedTodayResult.success && approvedTodayPagTotal != null
      ? approvedTodayPagTotal
      : approvedTodayLeaves.length

  const rejectedTodayResponse = await apiClient.get('/api/hr/leaves', {
    params: { status: 'Rejected', dateFrom: todayStr, dateTo: todayStr, limit: 50, page: 1 },
  })
  const rejectedTodayResult = { success: true, data: rejectedTodayResponse.data } as ApiResponse
  const rejectedTodayLeaves =
    rejectedTodayResult.success && Array.isArray(rejectedTodayResult.data)
      ? (rejectedTodayResult.data as unknown[])
      : []
  const rejectedTodayPagTotal = paginationTotal(rejectedTodayResult.pagination)
  const rejectedTodayCount =
    rejectedTodayResult.success && rejectedTodayPagTotal != null
      ? rejectedTodayPagTotal
      : rejectedTodayLeaves.length

  const thisMonthResponse = await apiClient.get('/api/hr/leaves', {
    params: { dateFrom: firstDayOfMonth, dateTo: todayStr, limit: 200, page: 1 },
  })
  const thisMonthResult = { success: true, data: thisMonthResponse.data } as ApiResponse
  const thisMonthLeaves =
    thisMonthResult.success && Array.isArray(thisMonthResult.data) ? (thisMonthResult.data as unknown[]) : []
  const thisMonthPagTotal = paginationTotal(thisMonthResult.pagination)
  const thisMonthCount =
    thisMonthResult.success && thisMonthPagTotal != null ? thisMonthPagTotal : thisMonthLeaves.length

  const allLeavesResponse = await apiClient.get('/api/hr/leaves', {
    params: { limit: 1, page: 1 },
  })
  const allLeavesResult = { success: true, data: allLeavesResponse.data } as ApiResponse
  const allLeavesPagTotal = paginationTotal(allLeavesResult.pagination)
  const totalCount = allLeavesResult.success && allLeavesPagTotal != null ? allLeavesPagTotal : 0

  const thirtyDaysAgo = new Date(today)
  thirtyDaysAgo.setDate(today.getDate() - 30)
  const thirtyDaysAhead = new Date(today)
  thirtyDaysAhead.setDate(today.getDate() + 30)

  const onLeaveResponse = await apiClient.get('/api/hr/leaves', {
    params: {
      status: 'Approved',
      dateFrom: thirtyDaysAgo.toISOString().split('T')[0],
      dateTo: thirtyDaysAhead.toISOString().split('T')[0],
      limit: 200,
      page: 1,
    },
  })
  const onLeaveResult = { success: true, data: onLeaveResponse.data } as ApiResponse
  const onLeaveData =
    onLeaveResult.success && Array.isArray(onLeaveResult.data) ? (onLeaveResult.data as unknown[]) : []
  const currentlyOnLeave = onLeaveData.filter((leave) => {
    const lv = leave as Record<string, unknown>
    if (!lv.startDate || !lv.endDate) return false
    const start = new Date(String(lv.startDate))
    const end = new Date(String(lv.endDate))
    return start <= today && today <= end
  })

  const urgent: UrgentApproval[] = pendingLeaves
    .map((leave: unknown): UrgentApproval | null => {
      const l = leave as Record<string, unknown>
      const appliedDate = l.submittedAt || l.appliedDate || l.createdAt
      if (!appliedDate) return null
      const applied = new Date(String(appliedDate))
      const daysPending = Math.floor((today.getTime() - applied.getTime()) / (1000 * 60 * 60 * 24))
      return {
        id: String(l.id || l._id || ''),
        employee: String(l.employeeName || (l.employee as { name?: string })?.name || l.employeeId || 'Unknown'),
        employeeName: l.employeeName ? String(l.employeeName) : (l.employee as { name?: string })?.name,
        leaveType: String(l.leaveType || l.type || 'Unknown'),
        dates:
          l.startDate && l.endDate
            ? `${new Date(String(l.startDate)).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' })} - ${new Date(String(l.endDate)).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}`
            : 'N/A',
        days: Number(l.totalDays || l.days || 0),
        totalDays: l.totalDays != null ? Number(l.totalDays) : l.days != null ? Number(l.days) : undefined,
        appliedDate: new Date(String(appliedDate)).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        submittedAt: String(appliedDate),
        daysPending,
        startDate: l.startDate ? String(l.startDate) : undefined,
        endDate: l.endDate ? String(l.endDate) : undefined,
      }
    })
    .filter((item): item is UrgentApproval => item !== null && item.daysPending > 1)
    .sort((a, b) => b.daysPending - a.daysPending)
    .slice(0, 10)

  const totalDays = thisMonthLeaves.reduce((sum: number, leave: unknown) => {
    const lv = leave as Record<string, unknown>
    return sum + Number(lv.totalDays || lv.days || 0)
  }, 0)
  const uniqueEmployees = new Set(
    thisMonthLeaves
      .map((leave: unknown) => {
        const lv = leave as Record<string, unknown>
        return String(lv.employeeId || (lv.employee as { id?: string })?.id || '')
      })
      .filter(Boolean)
  )
  const avgDays = uniqueEmployees.size > 0 ? totalDays / uniqueEmployees.size : 0

  const stats: LeaveStats = {
    pendingApprovals: pendingCount,
    approvedToday: approvedTodayCount,
    rejectedToday: rejectedTodayCount,
    thisMonthApplications: thisMonthCount,
    totalApplications: totalCount,
    onLeaveCurrently: currentlyOnLeave.length,
    expiringBalance: 0,
    avgDaysPerEmployee: Math.round(avgDays * 10) / 10,
  }

  return { stats, urgentApprovals: urgent }
}
