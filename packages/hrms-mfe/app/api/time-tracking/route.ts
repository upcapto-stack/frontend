import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration - Uses environment variables
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const searchParams = request.nextUrl.searchParams
    const employeeId = searchParams.get('employee_id')
    const date = searchParams.get('date')
    const startDate = searchParams.get('start_date')
    const endDate = searchParams.get('end_date')

    // Try to fetch from real backend API first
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

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch time tracking entries',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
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
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    const { employee_id, project, task, description } = body

    if (!employee_id || !project || !task) {
      return NextResponse.json(
        { success: false, error: 'Employee ID, project, and task are required' },
        { status: 400 }
      )
    }

    // Try to create in real backend API - try multiple endpoint patterns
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

      console.warn(`All backend endpoints failed for time tracking creation, backend API unavailable. Last error:`, (lastError as Error)?.message)
    
    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create time tracking entry',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error creating time tracking entry:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create time tracking entry' },
      { status: 500 }
    )
  }
}

