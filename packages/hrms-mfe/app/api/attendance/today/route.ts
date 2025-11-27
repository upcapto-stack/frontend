import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const ATTENDANCE_API_URL = `${BACKEND_API_URL}/attendance`

// GET /api/attendance/today - Get today's attendance
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId') || ''

    // Build query parameters
    const params = new URLSearchParams()
    if (employeeId) params.append('employeeId', employeeId)
    // Add today's date
    const today = new Date().toISOString().split('T')[0]
    params.append('date', today)

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${ATTENDANCE_API_URL}/today${params.toString() ? '?' + params.toString() : ''}`,
      `${BACKEND_API_URL}/attendance/today${params.toString() ? '?' + params.toString() : ''}`,
      `${HRMS_API_URL}/attendance/today${params.toString() ? '?' + params.toString() : ''}`,
      `${API_BASE_URL}/api/attendance/today${params.toString() ? '?' + params.toString() : ''}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch today\'s attendance from backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched today\'s attendance from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Today\'s attendance retrieved successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for today's attendance. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch today\'s attendance from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching today\'s attendance:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch today\'s attendance',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

