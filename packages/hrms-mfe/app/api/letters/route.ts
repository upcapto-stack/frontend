import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

// GET /api/letters - Get all HR letters
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const HR_LETTER_API_URL = `${BACKEND_API_URL}/hr-letter`
    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get('status')
    const type = searchParams.get('type')
    const employeeId = searchParams.get('employeeId')

    // Try multiple endpoint patterns - backend might use different paths
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/letters`,           // Most likely: /api/hr/letters
        `${BACKEND_API_URL}/hr/letter`,            // Alternative: /api/hr/letter
        `${HR_LETTER_API_URL}/letters`,            // Legacy: /api/hr-letter/letters
        `${BACKEND_API_URL}/hr-letter/letters`     // Legacy: /api/hr-letter/letters
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          const url = new URL(backendUrl)
          if (status) url.searchParams.append('status', status)
          if (type) url.searchParams.append('type', type)
          if (employeeId) url.searchParams.append('employeeId', employeeId)

          response = await fetch(url.toString(), {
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
              message: 'Letters fetched successfully'
            })
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to fetch letters from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
      
      // All endpoints failed - return error instead of mock data
      console.error(`All backend endpoints failed for letters. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to fetch letters from backend', 
          message: 'Backend API is unavailable. Please try again later.' 
        },
        { status: 503 }
      )
  } catch (error) {
    console.error('Error fetching letters:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch letters', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/letters - Create new HR letter
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const HR_LETTER_API_URL = `${BACKEND_API_URL}/hr-letter`
    const body = await request.json()

    // Try multiple endpoint patterns - backend might use different paths
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/letters`,           // Most likely: /api/hr/letters
        `${BACKEND_API_URL}/hr/letter`,            // Alternative: /api/hr/letter
        `${HR_LETTER_API_URL}/letters`,            // Legacy: /api/hr-letter/letters
        `${BACKEND_API_URL}/hr-letter/letters`     // Legacy: /api/hr-letter/letters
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
              message: data.message || 'Letter created successfully'
            }, { status: 201 })
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to create letter at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
      
      // All endpoints failed - return error instead of mock data
      console.error(`All backend endpoints failed for creating letter. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to create letter in backend', 
          message: 'Backend API is unavailable. Please try again later.' 
        },
        { status: 503 }
      )
  } catch (error) {
    console.error('Error creating letter:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create letter', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

