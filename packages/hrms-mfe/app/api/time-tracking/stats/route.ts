import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration - Uses environment variables
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const searchParams = request.nextUrl.searchParams
    const employeeId = searchParams.get('employee_id')
    const startDate = searchParams.get('start_date')
    const endDate = searchParams.get('end_date')

    // Try to fetch from real backend API first
    try {
        const params = new URLSearchParams()
        if (employeeId) params.append('employee_id', employeeId)
        if (startDate) params.append('start_date', startDate)
        if (endDate) params.append('end_date', endDate)

        const backendUrl = `${HRMS_API_URL}/time-tracking/stats?${params.toString()}`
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
            message: result.message || 'Time tracking stats retrieved successfully'
          })
        }
      } catch (backendError) {
        console.error('Backend API call failed:', backendError)
        // Return error instead of mock data
        return NextResponse.json(
          { 
            success: false, 
            error: 'Failed to fetch time tracking stats from backend', 
            message: 'Backend API is unavailable. Please try again later.' 
          },
          { status: 503 }
        )
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch time tracking stats',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching time tracking stats:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch time tracking stats' },
      { status: 500 }
    )
  }
}

