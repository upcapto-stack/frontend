import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`

// GET /api/benefits/stats
// Note: All requests go to backend API - no mock data
export async function GET(request: NextRequest) {
  try {
    // Try to fetch from real backend API
    try {
      const backendUrl = `${HRMS_API_URL}/benefits/stats`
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
        const data = await response.json()
        return NextResponse.json({
          success: true,
          data: data.data || data,
          message: data.message || 'Benefits statistics retrieved successfully'
        })
      }
    } catch (backendError) {
      console.error('Backend API error:', backendError)
    }

    // If all endpoints failed, return error
    console.error(`All backend endpoints failed for benefits stats`)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch benefits statistics from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching benefits statistics:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch benefits statistics', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
