import { apiClient } from '@etelios/shared'

function extractHrEmployeesForTeam(raw: unknown): { employeeId: string; reportingManager?: string }[] {
  const r = raw as Record<string, unknown> | unknown[] | null | undefined
  let list: unknown[] = []
  if (Array.isArray(r)) list = r
  else if (r && typeof r === 'object') {
    const d = (r as Record<string, unknown>).data
    if (Array.isArray(d)) list = d
    else if (d && typeof d === 'object' && Array.isArray((d as Record<string, unknown>).data)) {
      list = (d as Record<string, unknown>).data as unknown[]
    }
  }
  return list
    .map((item) => {
      const o = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>
      return {
        employeeId: String(o.employeeId || o.id || '').trim(),
        reportingManager: String(o.reportingManager || o.reporting_manager || o.managerName || ''),
      }
    })
    .filter((e) => e.employeeId)
}

/** Same team-id resolution as `tasks/review-queue` and `tasks/reviews` manager scope. */
export async function fetchManagerTeamEmployeeIds(args: {
  managerId: string
  managerNameLower: string
}): Promise<string[]> {
  const myId = args.managerId.trim()
  if (!myId) return []
  try {
    const res = await apiClient.get('/api/hr/employees', {
      params: { manager: myId, limit: 300, page: 1 },
    })
    let rows = extractHrEmployeesForTeam(res.data)
    if (!rows.length) {
      const allRes = await apiClient.get('/api/hr/employees', { params: { limit: 500, page: 1 } })
      rows = extractHrEmployeesForTeam(allRes.data)
      const myLower = myId.toLowerCase()
      const nameLower = args.managerNameLower
      rows = rows.filter((e) => {
        const rm = String(e.reportingManager || '').toLowerCase()
        if (!rm) return false
        return rm.includes(myLower) || (nameLower.length > 2 && rm.includes(nameLower))
      })
    }
    return rows.map((e) => e.employeeId)
  } catch {
    return []
  }
}
