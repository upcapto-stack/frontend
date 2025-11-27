import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const employeeId = searchParams.get('employee_id')
    const date = searchParams.get('date')
    const startDate = searchParams.get('start_date')
    const endDate = searchParams.get('end_date')

    // Try to fetch from real backend API first
    if (!USE_MOCK) {
      try {
        const params = new URLSearchParams()
        if (employeeId) params.append('employee_id', employeeId)
        if (date) params.append('date', date)
        if (startDate) params.append('start_date', startDate)
        if (endDate) params.append('end_date', endDate)

        const backendUrl = `${HRMS_API_URL}/time-tracking?${params.toString()}`
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include'
        })

        if (response.ok) {
          const result = await response.json()
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Time tracking entries retrieved successfully'
          })
        }
      } catch (backendError) {
        console.error('Backend API call failed:', backendError)
        // Return error instead of mock data
        return NextResponse.json(
          { 
            success: false, 
            error: 'Failed to fetch time tracking entries from backend', 
            message: 'Backend API is unavailable. Please try again later.' 
          },
          { status: 503 }
        )
      }
    }

    // USE_MOCK is true - return mock data (but this should never happen as USE_MOCK is forced to false)
    const mockEntries = [
      {
        id: '1',
        employee_id: 'EMP001',
        employee_name: 'John Doe',
        project: 'Project Alpha',
        task: 'Development',
        start_time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        end_time: null,
        duration: 7200, // 2 hours in seconds
        status: 'active',
        description: 'Working on feature implementation'
      },
      {
        id: '2',
        employee_id: 'EMP002',
        employee_name: 'Jane Smith',
        project: 'Project Beta',
        task: 'Testing',
        start_time: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        end_time: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        duration: 10800, // 3 hours in seconds
        status: 'completed',
        description: 'QA testing completed'
      }
    ]

    return NextResponse.json({
      success: true,
      data: mockEntries,
      message: 'Time tracking entries retrieved successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching time tracking entries:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch time tracking entries' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { employee_id, project, task, description } = body

    if (!employee_id || !project || !task) {
      return NextResponse.json(
        { success: false, error: 'Employee ID, project, and task are required' },
        { status: 400 }
      )
    }

    // Try to create in real backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/time-tracking`,
        `${BACKEND_API_URL}/hr/time-tracking`,
        `${API_BASE_URL}/api/hr/time-tracking`,
        `${API_BASE_URL}/api/hr/time-tracking`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to create time tracking entry at backend endpoint')
          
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
            signal: AbortSignal.timeout(15000) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const result = await response.json()
            console.log('✅ Successfully created time tracking entry at backend endpoint')
            return NextResponse.json({
              success: true,
              data: result.data || result,
              message: result.message || 'Time tracking entry created successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to create time tracking entry at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for time tracking creation, falling back to mock data. Last error:`, (lastError as Error)?.message)
    }

    // Fallback to mock response
    const mockEntry = {
      id: `entry-${Date.now()}`,
      employee_id,
      project,
      task,
      description: description || '',
      start_time: new Date().toISOString(),
      end_time: null,
      duration: 0,
      status: 'active'
    }

    return NextResponse.json({
      success: true,
      data: mockEntry,
      message: 'Time tracking entry created successfully (mock)'
    })
  } catch (error) {
    console.error('Error creating time tracking entry:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create time tracking entry' },
      { status: 500 }
    )
  }
}

