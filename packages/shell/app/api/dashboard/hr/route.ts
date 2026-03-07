import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

export async function GET(request: NextRequest) {
  try {
    const possibleEndpoints = [
      `${BACKEND_API_URL}/dashboard/hr`,
      `${API_BASE_URL}/api/dashboard/hr`,
      `${BACKEND_API_URL}/hr/dashboard`,
      `${API_BASE_URL}/api/hr/dashboard`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            ...(request.headers.get('authorization') && { 'Authorization': request.headers.get('authorization') || '' }),
            ...(request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') ? {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || ''
            } : {}),
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const data = await response.json()
          // Backend API guide: data.widgets.attendance.totalLoginTimeToday { hours, minutes, formatted, sessionsCount, sessions }
          return NextResponse.json(data.data ?? data)
        }
      } catch (error) {
        lastError = error as Error
        continue
      }
    }

    return NextResponse.json({ success: false, error: 'Failed to fetch hr dashboard stats from backend', message: 'Backend API is unavailable. Please try again later.' }, { status: 503 })
  } catch (error) {
    console.error('Error in hr dashboard API:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch hr dashboard stats', message: 'Internal server error' }, { status: 500 })
  }
}
