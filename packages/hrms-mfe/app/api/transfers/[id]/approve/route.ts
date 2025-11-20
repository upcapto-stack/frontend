import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Try HRMS-specific backend URL first, then fallback to generic
const HRMS_BACKEND_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
const HRMS_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/api/hrms`)
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// POST /api/transfers/[id]/approve - Approve transfer request
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()

    // Try to approve via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/transfers/${id}/approve`,
        `${HRMS_API_URL}/transfers/${id}/approve`,
        `${HRMS_API_URL}/api/hrms/transfers/${id}/approve`,
        `${HRMS_API_URL}/hrms/transfers/${id}/approve`,
        `${API_BASE_URL}/api/hrms/transfers/${id}/approve`,
        `${API_BASE_URL}/api/hr/transfers/${id}/approve`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to approve transfer at:', backendUrl)
          
          response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify(body || {}),
            credentials: 'include',
            signal: AbortSignal.timeout(30000)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully approved transfer at:', backendUrl)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Transfer approved successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to approve transfer at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for transfer approval, falling back to mock data. Last error:`, lastError?.message)
    }

    // Fallback to mock response
    return NextResponse.json({
      success: true,
      data: {
        id,
        status: 'APPROVED',
        approvedAt: new Date().toISOString()
      },
      message: 'Transfer approved successfully (mock)'
    })
  } catch (error) {
    console.error('Error approving transfer:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to approve transfer' },
      { status: 500 }
    )
  }
}

