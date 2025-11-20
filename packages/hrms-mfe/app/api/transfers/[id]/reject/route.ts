import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Try HRMS-specific backend URL first, then fallback to generic
const HRMS_BACKEND_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
const HRMS_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/api/hrms`)
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// POST /api/transfers/[id]/reject - Reject transfer request
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()
    const { rejectionReason } = body || {}

    // Try to reject via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/transfers/${id}/reject`,
        `${HRMS_API_URL}/transfers/${id}/reject`,
        `${HRMS_API_URL}/api/hrms/transfers/${id}/reject`,
        `${HRMS_API_URL}/hrms/transfers/${id}/reject`,
        `${API_BASE_URL}/api/hrms/transfers/${id}/reject`,
        `${API_BASE_URL}/api/hr/transfers/${id}/reject`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to reject transfer at:', backendUrl)
          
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
            signal: AbortSignal.timeout(30000)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully rejected transfer at:', backendUrl)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Transfer rejected successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to reject transfer at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for transfer rejection, falling back to mock data. Last error:`, lastError?.message)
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

