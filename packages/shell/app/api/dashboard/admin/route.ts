import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

// GET /api/dashboard/admin - Admin dashboard stats
export async function GET(request: NextRequest) {
  try {
    const possibleEndpoints = [
      `${BACKEND_API_URL}/dashboard/admin`,
      `${API_BASE_URL}/api/dashboard/admin`,
      `${BACKEND_API_URL}/admin/dashboard`,
      `${API_BASE_URL}/api/admin/dashboard`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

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
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json(data.data || data)
        }
      } catch (error) {
        lastError = error as Error
        continue
      }
    }

    return NextResponse.json(
      { success: false, error: 'Failed to fetch admin dashboard stats from backend', message: 'Backend API is unavailable. Please try again later.' },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error in admin dashboard API:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch admin dashboard stats', message: 'Internal server error' }, { status: 500 })
  }
}

