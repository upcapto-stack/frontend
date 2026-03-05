import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

/**
 * GET /api/performance/employee/[employeeId] - Get performance for employee (Shell dashboard)
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ employeeId: string }> }
) {
  try {
    const { employeeId } = await params
    if (!employeeId) {
      return NextResponse.json({ success: false, error: 'employeeId required' }, { status: 400 })
    }
    const possibleEndpoints = [
      `${BACKEND_API_URL}/performance/employee/${employeeId}`,
      `${API_BASE_URL}/api/performance/employee/${employeeId}`,
      `${BACKEND_API_URL}/hr/performance/employee/${employeeId}`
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
          signal: AbortSignal.timeout(10000)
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
    console.error('Error in performance/employee API:', error)
    return NextResponse.json({ success: true, data: null })
  }
}
