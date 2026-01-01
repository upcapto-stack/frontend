import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration

// POST /api/hr/leave-requests/:id/cancel - Cancel leave request
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { id } = await params
    const body = await request.json().catch(() => ({})) // Optional body

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Leave request ID is required' },
        { status: 400 }
      )
    }

    // Try to cancel via backend API
    const possibleEndpoints = [
      `${HRMS_API_URL}/leave-requests/${id}/cancel`,
      `${BACKEND_API_URL}/hr/leave-requests/${id}/cancel`,
      `${API_BASE_URL}/api/hr/leave-requests/${id}/cancel`,
      `${HRMS_API_URL}/leaves/${id}/cancel`,
      `${BACKEND_API_URL}/hr/leaves/${id}/cancel`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to cancel leave request at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          body: Object.keys(body).length > 0 ? JSON.stringify(body) : undefined,
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully cancelled leave request at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Leave request cancelled successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { 
              success: false, 
              error: `Leave request with ID ${id} not found`,
              message: 'Leave request not found in backend'
            },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to cancel leave request at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for leave cancellation. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to cancel leave request in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error cancelling leave request:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to cancel leave request',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

