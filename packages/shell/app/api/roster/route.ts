import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`

/**
 * GET /api/roster - Get roster for employee + date (Shell dashboard)
 * Proxies to backend. Returns empty array when backend unavailable so dashboard does not 404.
 */
function getTenantIdFromRequest(request: NextRequest): string | null {
  const header = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id')
  if (header?.trim()) return header.trim()
  const auth = request.headers.get('authorization')
  const token = auth?.startsWith('Bearer ') ? auth.slice(7) : null
  if (!token) return null
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const payload = JSON.parse(Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8'))
    return payload?.tenantId ?? payload?.tenant_id ?? payload?.organizationId ?? payload?.organization_id ?? null
  } catch {
    return null
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId') || searchParams.get('employee_id')
    const date = searchParams.get('date')
    const startDate = searchParams.get('startDate') || date
    const endDate = searchParams.get('endDate') || date
    const tenantId = getTenantIdFromRequest(request)

    const params = new URLSearchParams()
    if (tenantId) {
      params.append('tenantId', tenantId)
      params.append('tenant_id', tenantId)
    }
    if (employeeId) {
      params.append('employeeId', employeeId)
      params.append('employee_id', employeeId) // some backends expect snake_case
    }
    if (date) params.append('date', date)
    if (startDate) params.append('startDate', startDate)
    if (endDate) params.append('endDate', endDate)

    const qs = params.toString()
    const possibleEndpoints = [
      `${HR_API_URL}/roster?${qs}`,
      `${BACKEND_API_URL}/hr/roster?${qs}`,
      `${API_BASE_URL}/api/hr/roster?${qs}`,
      `${BACKEND_API_URL}/roster?${qs}`
    ].filter(u => u.startsWith('http'))

    if (possibleEndpoints.length === 0) {
      return NextResponse.json({ success: true, data: [] })
    }

    for (const backendUrl of possibleEndpoints) {
      try {
        const res = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && { Authorization: request.headers.get('authorization')! }),
            ...(request.headers.get('x-tenant-id') && { 'X-Tenant-Id': request.headers.get('x-tenant-id')! })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })
        if (res.ok) {
          const result = await res.json()
          // Backend may return: [...], { data: [] }, { data: { roster: [] } }, { roster: [] }
          let data = result?.data ?? result?.roster ?? result
          if (data && typeof data === 'object' && !Array.isArray(data) && (data.roster || data.data))
            data = data.roster ?? data.data
          const arr = Array.isArray(data) ? data : []
          return NextResponse.json({ success: true, data: arr })
        }
      } catch {
        continue
      }
    }

    return NextResponse.json({ success: true, data: [] })
  } catch (error) {
    console.error('Error in roster API:', error)
    return NextResponse.json({ success: true, data: [] })
  }
}
