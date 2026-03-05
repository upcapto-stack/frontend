import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`

/**
 * GET /api/payroll/preview - Get payroll preview for employee (Shell dashboard)
 */
export async function GET(request: NextRequest) {
  try {
    const employeeId = request.nextUrl.searchParams.get('employeeId')
    if (!employeeId) {
      return NextResponse.json({ success: false, error: 'employeeId required' }, { status: 400 })
    }
    const qs = `employeeId=${encodeURIComponent(employeeId)}`
    const possibleEndpoints = [
      `${HR_API_URL}/payroll/preview?${qs}`,
      `${BACKEND_API_URL}/hr/payroll/preview?${qs}`,
      `${BACKEND_API_URL}/payroll/preview?${qs}`
    ].filter(u => u.startsWith('http'))

    if (possibleEndpoints.length === 0) {
      return NextResponse.json({ success: true, data: null })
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
          signal: AbortSignal.timeout(30000)
        })
        if (res.ok) {
          const result = await res.json()
          const data = result?.data ?? result
          return NextResponse.json({ success: true, data })
        }
      } catch {
        continue
      }
    }

    return NextResponse.json({ success: true, data: null })
  } catch (error) {
    console.error('Error in payroll/preview API:', error)
    return NextResponse.json({ success: true, data: null })
  }
}
