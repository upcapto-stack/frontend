import { NextRequest, NextResponse } from 'next/server'
import { USE_MOCK_API } from '@/lib/api-config'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_LETTER_API_URL = `${BACKEND_API_URL}/hr-letter`
const USE_MOCK = USE_MOCK_API // Use the global constant (forced to false)

// Mock data (shared with route.ts)
const mockLetters: any[] = []

// GET /api/letters/[id] - Get letter by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    // Always try backend first (USE_MOCK is forced to false)
    // Try multiple endpoint patterns - backend might use different paths
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/letters/${id}`,           // Most likely: /api/hr/letters/:id
      `${BACKEND_API_URL}/hr/letter/${id}`,            // Alternative: /api/hr/letter/:id
      `${HR_LETTER_API_URL}/letters/${id}`,            // Legacy: /api/hr-letter/letters/:id
      `${BACKEND_API_URL}/hr-letter/letters/${id}`     // Legacy: /api/hr-letter/letters/:id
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
            message: 'Letter fetched successfully'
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
        console.warn('Failed to fetch letter from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }
    
    // All endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for letter ${id}. Last error:`, (lastError as Error)?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch letter from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching letter:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch letter', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PUT /api/letters/[id] - Update letter
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    // Always try backend first (USE_MOCK is forced to false)
    // Try multiple endpoint patterns - backend might use different paths
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/letters/${id}`,           // Most likely: /api/hr/letters/:id
      `${BACKEND_API_URL}/hr/letter/${id}`,            // Alternative: /api/hr/letter/:id
      `${HR_LETTER_API_URL}/letters/${id}`,            // Legacy: /api/hr-letter/letters/:id
      `${BACKEND_API_URL}/hr-letter/letters/${id}`     // Legacy: /api/hr-letter/letters/:id
    ]

    let response: Response | null = null
    let lastError: Error | null = null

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
            message: data.message || 'Letter updated successfully'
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
        console.warn('Failed to update letter at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }
    
    // All endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for updating letter ${id}. Last error:`, (lastError as Error)?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update letter in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error updating letter:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update letter', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

