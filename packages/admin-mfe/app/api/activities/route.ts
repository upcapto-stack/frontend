import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '10')

    const possibleEndpoints = [
      `${ADMIN_API_URL}/activities?limit=${limit}`,
      `${BACKEND_API_URL}/admin/activities?limit=${limit}`,
      `${API_BASE_URL}/api/admin/activities?limit=${limit}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch activities from backend endpoint')
        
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
          const data = await response.json()
          console.log('✅ Successfully fetched activities from backend endpoint')
          return NextResponse.json(data.data || data)
        } else {
          const errorData = await response.json().catch(() => ({}))
          console.warn(`❌ Backend API returned ${response.status} for backend endpoint:`, errorData)
        }
      } catch (error) {
        lastError = error as Error
        // Don't log URLs to prevent exposing sensitive environment variables
        console.warn('❌ Failed to fetch activities from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for activities. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch activities from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching activities:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch activities',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

