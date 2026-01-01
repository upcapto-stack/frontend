import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration

// GET /api/hr/workforce - Get workforce data
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const storeId = searchParams.get('storeId') || ''
    const department = searchParams.get('department') || ''
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0]

    // Build query parameters
    const params = new URLSearchParams()
    if (storeId) params.append('storeId', storeId)
    if (department) params.append('department', department)
    if (date) params.append('date', date)

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${HRMS_API_URL}/workforce${params.toString() ? '?' + params.toString() : ''}`,
      `${BACKEND_API_URL}/hr/workforce${params.toString() ? '?' + params.toString() : ''}`,
      `${API_BASE_URL}/api/hr/workforce${params.toString() ? '?' + params.toString() : ''}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch workforce data from backend endpoint')
        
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
          console.log('✅ Successfully fetched workforce data from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Workforce data retrieved successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for workforce data. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch workforce data from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching workforce data:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch workforce data',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

