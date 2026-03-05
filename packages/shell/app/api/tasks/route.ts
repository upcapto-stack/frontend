import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

/**
 * GET /api/tasks - Get tasks for employee (Shell dashboard / JTS)
 * Proxies to backend. Returns empty array when backend unavailable.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId')
    const status = searchParams.get('status')

    const params = new URLSearchParams()
    if (employeeId) params.append('employeeId', employeeId)
    if (status) params.append('status', status)

    const qs = params.toString()
    const possibleEndpoints = [
      `${BACKEND_API_URL}/jts/tasks?${qs}`,
      `${BACKEND_API_URL}/tasks?${qs}`,
      `${API_BASE_URL}/api/jts/tasks?${qs}`,
      `${API_BASE_URL}/api/tasks?${qs}`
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
          const data = Array.isArray(result) ? result : result?.data ?? result?.tasks ?? []
          return NextResponse.json(Array.isArray(data) ? { success: true, data } : { success: true, data: [] })
        }
      } catch {
        continue
      }
    }

    return NextResponse.json({ success: true, data: [] })
  } catch (error) {
    console.error('Error in tasks API:', error)
    return NextResponse.json({ success: true, data: [] })
  }
}
