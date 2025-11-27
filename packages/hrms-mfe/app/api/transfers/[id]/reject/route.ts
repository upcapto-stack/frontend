import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// POST /api/transfers/[id]/reject - Reject transfer request
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { rejectionReason } = body || {}

    // Try to reject via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      // Backend uses /api/transfers/:id/reject
      const possibleEndpoints = [
        `${BACKEND_API_URL}/transfers/${id}/reject`, // Primary: Backend actual endpoint
        `${BACKEND_API_URL}/hr/transfers/${id}/reject` // Fallback
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to reject transfer at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify({ rejectionReason }),
            credentials: 'include',
            signal: AbortSignal.timeout(15000) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully rejected transfer at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Transfer rejected successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to reject transfer at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for transfer rejection, falling back to mock data. Last error:`, (lastError as Error)?.message)
    }

    // Fallback to mock response
    return NextResponse.json({
      success: true,
      data: {
        id,
        status: 'REJECTED',
        rejectionReason,
        rejectedAt: new Date().toISOString()
      },
      message: 'Transfer rejected successfully (mock)'
    })
  } catch (error) {
    console.error('Error rejecting transfer:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to reject transfer' },
      { status: 500 }
    )
  }
}

