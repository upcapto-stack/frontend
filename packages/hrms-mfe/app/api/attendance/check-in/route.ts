import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl, getAttendanceApiUrl } from '@/lib/api-config-helper'
// API Configuration

// POST /api/attendance/check-in - Check in
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const ATTENDANCE_API_URL = getAttendanceApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    
    // Validate required fields
    if (!body.employeeId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Employee ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to check in via backend API
    const possibleEndpoints = [
      `${ATTENDANCE_API_URL}/check-in`,
      `${BACKEND_API_URL}/attendance/check-in`,
      `${HRMS_API_URL}/attendance/check-in`,
      `${API_BASE_URL}/api/attendance/check-in`
    ]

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
          console.log('✅ Successfully checked in at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Check-in successful'
          }, { status: 201 })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to check in at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for check-in. Last error:`, lastError?.message)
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

