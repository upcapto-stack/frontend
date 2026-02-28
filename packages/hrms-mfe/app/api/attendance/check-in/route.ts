import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl, getAttendanceApiUrl } from '@/lib/api-config-helper'
// API Configuration

// POST /api/attendance/check-in - Check in (proxies to backend POST /api/attendance/clock-in per API guide)
export async function POST(request: NextRequest) {
  try {
    const ATTENDANCE_API_URL = getAttendanceApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    console.log('[HRMS POST /api/attendance/check-in] Request body keys:', Object.keys(body || {}))

    if (!body.employeeId) {
      console.warn('[HRMS POST /api/attendance/check-in] Validation failed: employeeId is required but missing. body:', { ...body, selfie: body?.selfie ? '(present)' : '(missing)' })
      return NextResponse.json(
        { success: false, error: 'Employee ID is required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    // Backend API guide: POST /api/attendance/clock-in with latitude, longitude, notes (optional selfie)
    if (body.latitude == null || body.longitude == null) {
      return NextResponse.json(
        { success: false, error: 'latitude and longitude are required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    // Prefer backend clock-in (canonical); fallback to check-in for compatibility
    const possibleEndpoints = [
      `${BACKEND_API_URL}/attendance/clock-in`,
      `${API_BASE_URL}/api/attendance/clock-in`,
      `${ATTENDANCE_API_URL}/clock-in`,
      `${HRMS_API_URL}/attendance/clock-in`,
      `${ATTENDANCE_API_URL}/check-in`,
      `${BACKEND_API_URL}/attendance/check-in`,
      `${HRMS_API_URL}/attendance/check-in`,
      `${API_BASE_URL}/api/attendance/check-in`
    ].filter(u => u.startsWith('http'))

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to check in at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok || response.status === 201) {
          const result = await response.json()
          console.log('[HRMS POST /api/attendance/check-in] Backend check-in success')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Check-in successful'
          }, { status: 201 })
        } else {
          const errBody = await response.json().catch(() => ({}))
          console.warn('[HRMS POST /api/attendance/check-in] Backend returned non-OK:', { status: response.status, error: errBody?.error, message: errBody?.message })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('[HRMS POST /api/attendance/check-in] Backend request failed:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error('[HRMS POST /api/attendance/check-in] All backend endpoints failed. Last error:', lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to check in via backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error in check-in API:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to check in',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

