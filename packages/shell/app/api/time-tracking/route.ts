import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'

const API_BASE_URL = getBackendApiBaseUrl()
const BACKEND_API_URL = getBackendApiUrl()
const HR_API_URL = `${BACKEND_API_URL}/hr`

/**
 * GET /api/time-tracking - Get time tracking entries for employee + date
 * Proxies to backend (HR service). Shell dashboard calls this.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId') || searchParams.get('employee_id')
    const date = searchParams.get('date')

    const params = new URLSearchParams()
    if (employeeId) {
      params.append('employeeId', employeeId)
      params.append('employee_id', employeeId)
    }
    if (date) params.append('date', date)

    const queryString = params.toString()
    const possibleEndpoints = [
      `${HR_API_URL}/time-tracking?${queryString}`,
      `${BACKEND_API_URL}/hr/time-tracking?${queryString}`,
      `${API_BASE_URL}/api/hr/time-tracking?${queryString}`,
      `${BACKEND_API_URL}/time-tracking?${queryString}`,
      `${API_BASE_URL}/api/time-tracking?${queryString}`
    ].filter(u => u.startsWith('http'))

    if (possibleEndpoints.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Backend API is unavailable', message: 'Set NEXT_PUBLIC_API_BASE_URL to your backend URL.' },
        { status: 503 }
      )
    }

    let lastError: Error | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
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
      {
        success: false,
        error: 'Backend API is unavailable',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error in time-tracking API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch time tracking' },
      { status: 500 }
    )
  }
}
