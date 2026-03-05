import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const BACKEND_API_URL = getBackendApiUrl()
const HR_API_URL = `${BACKEND_API_URL}/hr`

/**
 * GET /api/attendance/stats - Get attendance stats for employee (Shell dashboard)
 * Proxies to backend. Returns empty stats when backend unavailable or 403.
 */
export async function GET(request: NextRequest) {
  try {
    const employeeId = request.nextUrl.searchParams.get('employeeId')
    if (!employeeId) {
      return NextResponse.json({ success: false, error: 'employeeId required' }, { status: 400 })
    }
    const qs = `employeeId=${encodeURIComponent(employeeId)}`
    const possibleEndpoints = [
      `${HR_API_URL}/attendance/stats?${qs}`,
      `${BACKEND_API_URL}/hr/attendance/stats?${qs}`,
      `${BACKEND_API_URL}/attendance/stats?${qs}`
    ].filter(u => u.startsWith('http'))

    if (possibleEndpoints.length === 0) {
      return NextResponse.json({
        success: true,
        data: { present: 0, absent: 0, leave: 0, late: 0, onTime: 0 }
      })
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
          signal: AbortSignal.timeout(10000),
          cache: 'no-store'
        })
        if (res.ok) {
          const result = await res.json()
          const data = result?.data ?? result
          return NextResponse.json({ success: true, data })
        }
        if (res.status === 403) {
          return NextResponse.json({
            success: true,
            data: { present: 0, absent: 0, leave: 0, late: 0, onTime: 0 }
          })
        }
      } catch {
        continue
      }
    }

    return NextResponse.json({
      success: true,
      data: { present: 0, absent: 0, leave: 0, late: 0, onTime: 0 }
    })
  } catch (error) {
    console.error('Error in attendance/stats API:', error)
    return NextResponse.json({
      success: true,
      data: { present: 0, absent: 0, leave: 0, late: 0, onTime: 0 }
    })
  }
}
