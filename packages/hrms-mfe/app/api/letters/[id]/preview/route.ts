import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

// GET /api/letters/[id]/preview - Preview letter
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const HR_LETTER_API_URL = `${BACKEND_API_URL}/hr-letter`
    const { id } = await params

    // Always try backend first
    // Try multiple endpoint patterns - backend might use different paths
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/letters/${id}/preview`,           // Most likely: /api/hr/letters/:id/preview
      `${BACKEND_API_URL}/hr/letter/${id}/preview`,            // Alternative: /api/hr/letter/:id/preview
      `${HR_LETTER_API_URL}/letters/${id}/preview`,            // Legacy: /api/hr-letter/letters/:id/preview
      `${BACKEND_API_URL}/hr-letter/letters/${id}/preview`     // Legacy: /api/hr-letter/letters/:id/preview
    ]

    let response: Response | null = null
    let lastError: Error | null = null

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
            message: 'Letter preview fetched successfully'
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
        console.warn('Failed to fetch letter preview from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }
    
    // All endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for letter preview ${id}. Last error:`, (lastError as Error)?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch letter preview from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching letter preview:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch letter preview', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

