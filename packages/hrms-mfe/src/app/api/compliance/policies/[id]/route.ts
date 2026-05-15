import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

// API Configuration
// GET /api/compliance/policies/[id] - Get policy by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const HR_API_URL = getHrApiUrl()
    const { id } = await params

    const possibleEndpoints = [
        `${HR_API_URL}/compliance/policies/${id}`,
        `${BACKEND_API_URL}/hr/compliance/policies/${id}`
      ]

      let response: Response | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(8000)
          })

          if (response.ok) {
            const data = await response.json()
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: 'Policy fetched successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to fetch policy from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch policy',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching policy:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch policy', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PUT /api/compliance/policies/[id] - Update policy
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const HR_API_URL = getHrApiUrl()
    const { id } = await params
    const body = await request.json()

    const possibleEndpoints = [
        `${HR_API_URL}/compliance/policies/${id}`,
        `${BACKEND_API_URL}/hr/compliance/policies/${id}`
      ]

      let response: Response | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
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
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok) {
            const data = await response.json()
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Policy updated successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to update policy at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update policy',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error updating policy:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update policy', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// DELETE /api/compliance/policies/[id] - Delete policy
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const HR_API_URL = getHrApiUrl()
    const { id } = await params

    const possibleEndpoints = [
        `${HR_API_URL}/compliance/policies/${id}`,
        `${BACKEND_API_URL}/hr/compliance/policies/${id}`
      ]

      let response: Response | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          response = await fetch(backendUrl, {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok) {
            const data = await response.json()
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Policy deleted successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to delete policy at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete policy',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error deleting policy:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete policy', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

