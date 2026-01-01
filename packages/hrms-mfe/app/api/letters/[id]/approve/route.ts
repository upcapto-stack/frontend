import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

// POST /api/letters/[id]/approve - Approve letter
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const HR_LETTER_API_URL = `${BACKEND_API_URL}/hr-letter`
    const { id } = await params
    const body = await request.json().catch(() => ({}))

    // Always try backend first
    // Try multiple endpoint patterns - backend might use different paths
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/letters/${id}/approve`,           // Most likely: /api/hr/letters/:id/approve
      `${BACKEND_API_URL}/hr/letter/${id}/approve`,            // Alternative: /api/hr/letter/:id/approve
      `${HR_LETTER_API_URL}/letters/${id}/approve`,            // Legacy: /api/hr-letter/letters/:id/approve
      `${BACKEND_API_URL}/hr-letter/letters/${id}/approve`     // Legacy: /api/hr-letter/letters/:id/approve
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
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
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || 'Letter approved successfully'
          })
        } else if (response.status === 404) {
          // Backend returned 404 - letter doesn't exist
          return NextResponse.json(
            { success: false, error: `Letter with ID ${id} not found`, message: 'Letter not found in backend' },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('Failed to approve letter at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }
    
    // All endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for approving letter ${id}. Last error:`, (lastError as Error)?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to approve letter in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error approving letter:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to approve letter', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

