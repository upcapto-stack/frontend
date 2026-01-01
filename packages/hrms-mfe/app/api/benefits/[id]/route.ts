import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
// GET single benefit
// Note: All mock data removed - all requests go to backend API
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { id } = await params

    // Try to fetch from real backend API
    try {
      const backendUrl = `${HRMS_API_URL}/benefits/${id}`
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
          data: data.data || data
        })
      }
    } catch (backendError) {
      console.error('Backend API error:', backendError)
    }

    // If all endpoints failed, return error
    console.error(`All backend endpoints failed for benefit ${id}`)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch benefit from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching benefit:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch benefit' },
      { status: 500 }
    )
  }
}

// PUT update benefit
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { id } = await params
    const body = await request.json()

    // Try to update via real backend API - try multiple endpoint patterns
    const possibleEndpoints = [
        `${HRMS_API_URL}/api/benefits/${id}`,
        `${HRMS_API_URL}/benefits/${id}`,
        `${HRMS_API_URL}/api/hr/benefits/${id}`,
        `${HRMS_API_URL}/hr/benefits/${id}`,
        `${API_BASE_URL}/api/hr/benefits/${id}`,
        `${API_BASE_URL}/api/hr/benefits/${id}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to update benefit at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'PUT',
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
            console.log('✅ Successfully updated benefit at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Benefit updated successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to update benefit at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.error(`All backend endpoints failed for benefit update. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to update benefit in backend', 
          message: 'Backend API is unavailable. Please try again later.' 
        },
        { status: 503 }
      )
  } catch (error) {
    console.error('Error updating benefit:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to update benefit' },
      { status: 500 }
    )
  }
}

// DELETE benefit
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const { id } = await params

    // Try to delete via real backend API first
    try {
        const backendUrl = `${HRMS_API_URL}/benefits/${id}`
        const response = await fetch(backendUrl, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include'
        })

        if (response.ok) {
          return NextResponse.json({
            success: true,
            message: 'Benefit deleted successfully'
          })
        }
      } catch (backendError) {
        console.error('Backend API error:', backendError)
      }

    // If all endpoints failed, return error
    console.error(`All backend endpoints failed for benefit deletion`)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete benefit from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error deleting benefit:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to delete benefit' },
      { status: 500 }
    )
  }
}





