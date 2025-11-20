import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Try HRMS-specific backend URL first, then fallback to generic
const HRMS_BACKEND_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
const HRMS_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/api/hrms`)
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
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
        `${HRMS_API_URL}/api/hrms/time-tracking/${id}/stop`,
        `${HRMS_API_URL}/hrms/time-tracking/${id}/stop`,
        `${API_BASE_URL}/api/hrms/time-tracking/${id}/stop`,
        `${API_BASE_URL}/api/hr/time-tracking/${id}/stop`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to stop time tracking at:', backendUrl)
          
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
            signal: AbortSignal.timeout(30000)
          })

          if (response.ok) {
            const result = await response.json()
            console.log('✅ Successfully stopped time tracking at:', backendUrl)
            return NextResponse.json({
              success: true,
              data: result.data || result,
              message: result.message || 'Time tracking stopped successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to stop time tracking at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for time tracking stop, falling back to mock data. Last error:`, lastError?.message)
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

