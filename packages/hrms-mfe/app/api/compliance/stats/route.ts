import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`

// GET /api/compliance/stats - Get compliance statistics
// Note: All requests go to backend API - no mock data
export async function GET(request: NextRequest) {
  try {
    const possibleEndpoints = [
      `${HR_API_URL}/compliance/stats`,
      `${BACKEND_API_URL}/hr/compliance/stats`
    ]

    let response: Response | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(8000)
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: 'Stats fetched successfully'
          })
        }
      } catch (error) {
        console.warn('Failed to fetch stats from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // If all endpoints failed, return error
    console.error(`All backend endpoints failed for compliance stats`)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch compliance statistics from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch stats', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

