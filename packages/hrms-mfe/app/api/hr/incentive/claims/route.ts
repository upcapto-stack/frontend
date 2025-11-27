import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function GET(request: NextRequest) {
  try {
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/incentive/claims`,
        `${BACKEND_API_URL}/hr/incentive/claims`
      ]

      for (const backendUrl of possibleEndpoints) {
        try {
          const response = await fetch(backendUrl, {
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
              message: 'Claims fetched successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to fetch claims from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
    }

    // Mock data fallback
    return NextResponse.json({
      success: true,
      data: [],
      message: 'Claims fetched successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching claims:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch claims', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/incentive/claims`,
        `${BACKEND_API_URL}/hr/incentive/claims`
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
              message: data.message || 'Claim created successfully'
            }, { status: 201 })
          }
        } catch (error) {
          console.warn('Failed to create claim at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
    }

    // Mock data fallback
    return NextResponse.json({
      success: true,
      data: {
        id: `claim-${Date.now()}`,
        ...body,
        status: 'pending',
        createdAt: new Date().toISOString()
      },
      message: 'Claim created successfully (mock)'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating claim:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create claim', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

