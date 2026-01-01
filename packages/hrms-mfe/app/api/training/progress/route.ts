import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration

// GET /api/hr/training/progress - Get training progress
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const employeeId = searchParams.get('employeeId') || ''
    const programId = searchParams.get('programId') || ''
    const status = searchParams.get('status') || ''

    // Build query parameters
    const params = new URLSearchParams()
    if (page) params.append('page', page.toString())
    if (limit) params.append('limit', limit.toString())
    if (employeeId) params.append('employeeId', employeeId)
    if (programId) params.append('programId', programId)
    if (status) params.append('status', status)

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${HRMS_API_URL}/training/progress?${params.toString()}`,
      `${BACKEND_API_URL}/hr/training/progress?${params.toString()}`,
      `${API_BASE_URL}/api/hr/training/progress?${params.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        // Don't log URLs to prevent exposing sensitive environment variables
        console.log('🔍 Trying to fetch training progress from backend endpoint')
        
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
          console.log('✅ Successfully fetched training progress from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            pagination: result.pagination,
            message: result.message || 'Training progress retrieved successfully'
          })
        }

        // Handle 404 - return empty array for list endpoints
        if (response.status === 404) {
          return NextResponse.json({
            success: true,
            data: [],
            pagination: {
              page: 1,
              limit: 25,
              total: 0,
              totalPages: 0
            },
            message: 'No training progress found'
          })
        }

        // Handle 429 - rate limit
        if (response.status === 429) {
          return NextResponse.json(
            {
              success: false,
              error: 'Rate limit exceeded',
              message: 'Too many requests. Please try again later.'
            },
            { status: 429 }
          )
        }

        // Handle 500 - server error
        if (response.status === 500) {
          console.error('Backend returned 500 error')
          continue // Try next endpoint
        }

        // Handle 502/503/504 - service unavailable
        if ([502, 503, 504].includes(response.status)) {
          console.warn(`Backend returned ${response.status}, trying next endpoint`)
          continue // Try next endpoint
        }

        // Other errors - log and continue
        console.warn(`Backend returned ${response.status}`)
        continue
      } catch (error) {
        lastError = error as Error
        // Don't log URLs to prevent exposing sensitive environment variables
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - determine error type
    if (response?.status === 404) {
      return NextResponse.json({
        success: true,
        data: [],
        pagination: {
          page: 1,
          limit: 25,
          total: 0,
          totalPages: 0
        },
        message: 'No training progress found'
      })
    }

    if (response?.status === 429) {
      return NextResponse.json(
        {
          success: false,
          error: 'Rate limit exceeded',
          message: 'Too many requests. Please try again later.'
        },
        { status: 429 }
      )
    }

    if (response?.status === 500) {
      return NextResponse.json(
        {
          success: false,
          error: 'Internal server error',
          message: 'Backend server error. Please try again later.'
        },
        { status: 500 }
      )
    }

    // Network error or service unavailable
    console.error(`All backend endpoints failed for training progress. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch training progress from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching training progress:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch training progress',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
