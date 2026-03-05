import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`

/** POST /api/time-tracking/start - Start time tracking timer */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}))
    const employeeId = body.employeeId || body.employee_id
    if (!employeeId) {
      return NextResponse.json(
        { success: false, error: 'employeeId is required' },
        { status: 400 }
      )
    }

    const possibleEndpoints = [
      `${HR_API_URL}/time-tracking/start`,
      `${BACKEND_API_URL}/hr/time-tracking/start`,
      `${API_BASE_URL}/api/hr/time-tracking/start`,
      `${BACKEND_API_URL}/time-tracking/start`
    ].filter(u => u.startsWith('http'))

    let lastError: Error | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })
        if (response.ok) {
          const result = await response.json()
          return NextResponse.json(result.data !== undefined ? result : { data: result })
        }
      } catch (err) {
        lastError = err as Error
        continue
      }
    }

    return NextResponse.json(
      { success: false, error: 'Backend API is unavailable', message: 'Backend API is unavailable. Please try again later.' },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error in time-tracking/start:', error)
    return NextResponse.json({ success: false, error: 'Failed to start time tracking' }, { status: 500 })
  }
}
