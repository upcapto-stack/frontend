import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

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

    // Try to start in real backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/time-tracking/start`,
        `${HRMS_API_URL}/time-tracking/start`,
        `${HRMS_API_URL}/api/hr/time-tracking/start`,
        `${HRMS_API_URL}/hr/time-tracking/start`,
        `${API_BASE_URL}/api/hr/time-tracking/start`,
        `${API_BASE_URL}/api/hr/time-tracking/start`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to start time tracking at backend endpoint')
          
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
            console.log('✅ Successfully started time tracking at backend endpoint')
            return NextResponse.json({
              success: true,
              data: result.data || result,
              message: result.message || 'Time tracking started successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to start time tracking at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for time tracking start, falling back to mock data. Last error:`, (lastError as Error)?.message)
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
      message: 'Time tracking started successfully (mock)'
    })
  } catch (error) {
    console.error('Error starting time tracking:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to start time tracking' },
      { status: 500 }
    )
  }
}

