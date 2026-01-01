import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

// GET /api/hr/performance/data - Get performance data
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId') || ''
    const type = searchParams.get('type') || 'all'

    // Build query parameters
    const params = new URLSearchParams()
    if (employeeId) params.append('employeeId', employeeId)
    if (type) params.append('type', type)

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${HRMS_API_URL}/performance/data?${params.toString()}`,
      `${BACKEND_API_URL}/hr/performance/data?${params.toString()}`,
      `${API_BASE_URL}/api/hr/performance/data?${params.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch performance data from backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched performance data from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Performance data retrieved successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for performance data. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch performance data from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching performance data:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch performance data',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

