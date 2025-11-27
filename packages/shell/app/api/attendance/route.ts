import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`

// GET /api/attendance - Get attendance data
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const month = searchParams.get('month')
    const year = searchParams.get('year')

    // Build query parameters
    const params = new URLSearchParams()
    if (employeeId) params.append('employeeId', employeeId)
    if (startDate) params.append('startDate', startDate)
    if (endDate) params.append('endDate', endDate)
    if (month) params.append('month', month)
    if (year) params.append('year', year)

    // Try to fetch attendance from backend API
    const possibleEndpoints = [
      `${HR_API_URL}/attendance?${params.toString()}`,
      `${BACKEND_API_URL}/hr/attendance?${params.toString()}`,
      `${API_BASE_URL}/api/hr/attendance?${params.toString()}`,
      `${BACKEND_API_URL}/attendance?${params.toString()}`,
      `${API_BASE_URL}/api/attendance?${params.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch attendance from backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched attendance from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Attendance retrieved successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        // Don't log URLs to prevent exposing sensitive environment variables
        console.warn('❌ Failed to fetch attendance from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for attendance. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch attendance from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error in attendance API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch attendance', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/attendance - Mark attendance
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Handle different request formats (check-in/check-out vs standard attendance)
    const isCheckInOut = body.type === 'check-in' || body.type === 'check-out'
    
    // For check-in/check-out, we need employeeId from auth or body
    // For standard attendance, we need employeeId and date
    if (isCheckInOut) {
      // Check-in/check-out format
      const attendanceData = {
        employeeId: body.employeeId,
        type: body.type,
        timestamp: body.timestamp || new Date().toISOString(),
        location: body.location || null,
        selfie: body.selfie || null,
        locationAvailable: body.locationAvailable || false,
        selfieAvailable: body.selfieAvailable || false,
        autoCheckIn: body.autoCheckIn || false
      }
      
      // Try to mark attendance via backend API
      const possibleEndpoints = [
        `${HR_API_URL}/attendance/check-${body.type === 'check-in' ? 'in' : 'out'}`,
        `${BACKEND_API_URL}/hr/attendance/check-${body.type === 'check-in' ? 'in' : 'out'}`,
        `${API_BASE_URL}/api/hr/attendance/check-${body.type === 'check-in' ? 'in' : 'out'}`,
        `${HR_API_URL}/attendance`,
        `${BACKEND_API_URL}/hr/attendance`,
        `${API_BASE_URL}/api/hr/attendance`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('🔍 Trying to mark attendance at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify(attendanceData),
            credentials: 'include',
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok) {
            const result = await response.json()
            console.log('✅ Successfully marked attendance at backend endpoint')
            return NextResponse.json({
              success: true,
              data: result.data || result,
              message: result.message || `Check-${body.type === 'check-in' ? 'in' : 'out'} successful`
            }, { status: 201 })
          } else {
            const errorData = await response.json().catch(() => ({}))
            if (errorData.error || errorData.message) {
              return NextResponse.json(
                { 
                  success: false, 
                  error: errorData.error || 'Failed to mark attendance',
                  message: errorData.message || 'Failed to mark attendance'
                },
                { status: response.status }
              )
            }
          }
        } catch (error) {
          lastError = error as Error
          console.warn('❌ Failed to mark attendance at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      // All backend endpoints failed - return error
      console.error(`All backend endpoints failed for attendance marking. Last error:`, lastError?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to mark attendance in backend', 
          message: 'Backend API is unavailable. Please try again later.' 
        },
        { status: 503 }
      )
    }

    // Standard attendance format
    // Validate required fields
    if (!body.employeeId || !body.date) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'employeeId and date are required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to mark attendance via backend API
    const possibleEndpoints = [
      `${HR_API_URL}/attendance`,
      `${BACKEND_API_URL}/hr/attendance`,
      `${API_BASE_URL}/api/hr/attendance`,
      `${BACKEND_API_URL}/attendance`,
      `${API_BASE_URL}/api/attendance`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to mark attendance at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully marked attendance at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Attendance marked successfully'
          }, { status: 201 })
        } else {
          const errorData = await response.json().catch(() => ({}))
          if (errorData.error || errorData.message) {
            return NextResponse.json(
              { 
                success: false, 
                error: errorData.error || 'Failed to mark attendance',
                message: errorData.message || 'Failed to mark attendance'
              },
              { status: response.status }
            )
          }
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to mark attendance at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for attendance marking. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to mark attendance in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error in attendance marking API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to mark attendance', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

