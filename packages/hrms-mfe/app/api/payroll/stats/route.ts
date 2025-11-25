import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

// GET /api/payroll/stats
// Note: All requests go to backend API - no mock data
export async function GET(request: NextRequest) {
  try {
    // Try to fetch from real backend API
    try {
      // Backend uses /api/hr/payroll/runs for payroll data (stats can be derived from runs)
      const backendUrl = `${BACKEND_API_URL}/hr/payroll/runs`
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
          message: data.message || 'Payroll statistics retrieved successfully'
        })
      }
    } catch (backendError) {
      console.error('Backend API error:', backendError)
    }

    // If all endpoints failed, return error
    console.error(`All backend endpoints failed for payroll stats`)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch payroll statistics from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching payroll statistics:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch payroll statistics', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
