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
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const category = searchParams.get('category') || ''
    const status = searchParams.get('status') || ''

    // Build query string for backend API
    const queryParams = new URLSearchParams()
    if (page) queryParams.set('page', page.toString())
    if (limit) queryParams.set('limit', limit.toString())
    if (search) queryParams.set('search', search)
    if (category) queryParams.set('category', category)
    if (status) queryParams.set('status', status)

    // Try to fetch from real backend API - try multiple endpoint patterns
    const possibleEndpoints = [
        `${HRMS_API_URL}/api/training/programs?${queryParams.toString()}`,
        `${HRMS_API_URL}/training/programs?${queryParams.toString()}`,
        `${HRMS_API_URL}/api/hr/training/programs?${queryParams.toString()}`,
        `${HRMS_API_URL}/hr/training/programs?${queryParams.toString()}`,
        `${API_BASE_URL}/api/hr/training/programs?${queryParams.toString()}`,
        `${API_BASE_URL}/api/hr/training/programs?${queryParams.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch training programs from backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(8000) // 8 second timeout (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully fetched training programs from backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              pagination: data.pagination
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
              message: 'No training programs found'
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
          console.warn(`Backend API returned ${response.status} for backend endpoint`)
          continue
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for training programs, backend API unavailable. Last error:`, (lastError as Error)?.message)
    
    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch training programs',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching training programs:', error)
    return NextResponse.json(
      { success: false, message: 'Error fetching training programs' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    
    // Validate required fields
    if (!body.programName || !body.programCode || !body.description || !body.category) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Try to create via backend API - try multiple endpoint patterns
    const possibleEndpoints = [
        `${HRMS_API_URL}/api/training/programs`,
        `${HRMS_API_URL}/training/programs`,
        `${HRMS_API_URL}/api/hr/training/programs`,
        `${HRMS_API_URL}/hr/training/programs`,
        `${API_BASE_URL}/api/hr/training/programs`,
        `${API_BASE_URL}/api/hr/training/programs`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to create training program at backend endpoint')
          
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
            const data = await response.json()
            console.log('✅ Successfully created training program at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Training program created successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to create training program at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for training program creation, backend API unavailable. Last error:`, (lastError as Error)?.message)
    
    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create training program',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error creating training program:', error)
    return NextResponse.json(
      { success: false, message: 'Error creating training program' },
      { status: 500 }
    )
  }
}
