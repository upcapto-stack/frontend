import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_LETTER_API_URL = `${BACKEND_API_URL}/hr-letter`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// POST /api/letters/[id]/submit - Submit letter
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json().catch(() => ({}))

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_LETTER_API_URL}/letters/${id}/submit`,
        `${BACKEND_API_URL}/hr-letter/letters/${id}/submit`
      ]

      let response: Response | null = null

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
              message: data.message || 'Letter submitted successfully'
            })
          }
        } catch (error) {
          console.warn(`Failed to submit letter at ${backendUrl}:`, error)
          continue
        }
      }
    }

    // Fallback to mock data
    return NextResponse.json({
      success: true,
      data: { id, status: 'SUBMITTED' },
      message: 'Letter submitted successfully (mock)'
    })
  } catch (error) {
    console.error('Error submitting letter:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to submit letter', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

