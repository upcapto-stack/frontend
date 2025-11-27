import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const ATTENDANCE_API_URL = `${BACKEND_API_URL}/attendance`

// POST /api/attendance/check-out - Check out
export async function POST(request: NextRequest) {
  try {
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

    // Try to check out via backend API
    const possibleEndpoints = [
      `${ATTENDANCE_API_URL}/check-out`,
      `${BACKEND_API_URL}/attendance/check-out`,
      `${HRMS_API_URL}/attendance/check-out`,
      `${API_BASE_URL}/api/attendance/check-out`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to check out at backend endpoint')
        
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

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully checked out at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Check-out successful'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to check out at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for check-out. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to check out via backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error in check-out API:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to check out',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

