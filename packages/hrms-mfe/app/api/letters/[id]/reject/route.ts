import { NextRequest, NextResponse } from 'next/server'
import { USE_MOCK_API } from '@/lib/api-config'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_LETTER_API_URL = `${BACKEND_API_URL}/hr-letter`
const USE_MOCK = USE_MOCK_API // Use the global constant (forced to false)

// POST /api/letters/[id]/reject - Reject letter
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json().catch(() => ({}))

    // Always try backend first (USE_MOCK is forced to false)
    // Try multiple endpoint patterns - backend might use different paths
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/letters/${id}/reject`,           // Most likely: /api/hr/letters/:id/reject
      `${BACKEND_API_URL}/hr/letter/${id}/reject`,            // Alternative: /api/hr/letter/:id/reject
      `${HR_LETTER_API_URL}/letters/${id}/reject`,            // Legacy: /api/hr-letter/letters/:id/reject
      `${BACKEND_API_URL}/hr-letter/letters/${id}/reject`     // Legacy: /api/hr-letter/letters/:id/reject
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
            message: data.message || 'Letter rejected successfully'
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
        console.warn('Failed to reject letter at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }
    
    // All endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for rejecting letter ${id}. Last error:`, (lastError as Error)?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to reject letter in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error rejecting letter:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to reject letter', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

