import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_LETTER_API_URL = `${BACKEND_API_URL}/hr-letter`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/letters/[id]/preview - Preview letter
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_LETTER_API_URL}/letters/${id}/preview`,
        `${BACKEND_API_URL}/hr-letter/letters/${id}/preview`
      ]

      let response: Response | null = null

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
          }
        } catch (error) {
          console.warn(`Failed to fetch letter preview from ${backendUrl}:`, error)
          continue
        }
      }
    }

    // Fallback to mock data
    return NextResponse.json({
      success: true,
      data: {
        id,
        content: 'This is a preview of the letter content...',
        html: '<div>Letter Preview HTML</div>',
        pdf: null
      },
      message: 'Letter preview fetched successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching letter preview:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch letter preview', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

