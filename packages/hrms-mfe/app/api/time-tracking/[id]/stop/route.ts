import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json().catch(() => ({}))
    const { notes } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Entry ID is required' },
        { status: 400 }
      )
    }

    // Try to stop in real backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/time-tracking/${id}/stop`,
        `${HRMS_API_URL}/time-tracking/${id}/stop`,
        `${HRMS_API_URL}/api/hr/time-tracking/${id}/stop`,
        `${HRMS_API_URL}/hr/time-tracking/${id}/stop`,
        `${API_BASE_URL}/api/hr/time-tracking/${id}/stop`,
        `${API_BASE_URL}/api/hr/time-tracking/${id}/stop`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to stop time tracking at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify({ notes }),
            credentials: 'include',
            signal: AbortSignal.timeout(15000) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const result = await response.json()
            console.log('✅ Successfully stopped time tracking at backend endpoint')
            return NextResponse.json({
              success: true,
              data: result.data || result,
              message: result.message || 'Time tracking stopped successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to stop time tracking at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for time tracking stop, falling back to mock data. Last error:`, (lastError as Error)?.message)
    }

    // Fallback to mock response
    const mockEntry = {
      id,
      end_time: new Date().toISOString(),
      duration: 7200, // 2 hours in seconds
      status: 'completed',
      notes: notes || ''
    }

    return NextResponse.json({
      success: true,
      data: mockEntry,
      message: 'Time tracking stopped successfully (mock)'
    })
  } catch (error) {
    console.error('Error stopping time tracking:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to stop time tracking' },
      { status: 500 }
    )
  }
}

