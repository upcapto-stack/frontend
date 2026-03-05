import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`

/**
 * GET /api/roster - Get roster for employee + date (Shell dashboard)
 * Proxies to backend. Returns empty array when backend unavailable so dashboard does not 404.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId') || searchParams.get('employee_id')
    const date = searchParams.get('date')
    const startDate = searchParams.get('startDate') || date
    const endDate = searchParams.get('endDate') || date

    const params = new URLSearchParams()
    if (employeeId) params.append('employeeId', employeeId)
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
          const data = Array.isArray(result) ? result : result?.data ?? result?.roster ?? []
          return NextResponse.json(Array.isArray(data) ? { success: true, data } : { success: true, data: [] })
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
