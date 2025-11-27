import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/incentive/claims/${id}/reject`,
        `${BACKEND_API_URL}/hr/incentive/claims/${id}/reject`
      ]

      for (const backendUrl of possibleEndpoints) {
        try {
          const response = await fetch(backendUrl, {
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
              message: data.message || 'Claim rejected successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to reject claim at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
    }

    // Mock data fallback
    return NextResponse.json({
      success: true,
      data: {
        id,
        status: 'rejected',
        rejectionReason: body.rejectionReason || 'Rejected by HR',
        rejectedAt: new Date().toISOString()
      },
      message: 'Claim rejected successfully (mock)'
    })
  } catch (error) {
    console.error('Error rejecting claim:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to reject claim', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

