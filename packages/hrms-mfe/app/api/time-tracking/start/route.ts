import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration - Uses environment variables
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    const { employee_id, project, task, description } = body

    if (!employee_id || !project || !task) {
      return NextResponse.json(
        { success: false, error: 'Employee ID, project, and task are required' },
        { status: 400 }
      )
    }

    // Try to start in real backend API - try multiple endpoint patterns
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

      console.warn(`All backend endpoints failed for time tracking start, backend API unavailable. Last error:`, (lastError as Error)?.message)
    
    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to start time tracking',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error starting time tracking:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to start time tracking' },
      { status: 500 }
    )
  }
}

