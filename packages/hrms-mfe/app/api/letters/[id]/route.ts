import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_LETTER_API_URL = `${BACKEND_API_URL}/hr-letter`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// Mock data (shared with route.ts)
const mockLetters: any[] = []

// GET /api/letters/[id] - Get letter by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_LETTER_API_URL}/letters/${id}`,
        `${BACKEND_API_URL}/hr-letter/letters/${id}`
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
              message: 'Letter fetched successfully'
            })
          }
        } catch (error) {
          console.warn(`Failed to fetch letter from ${backendUrl}:`, error)
          continue
        }
      }
    }

    // Fallback to mock data
    const letter = mockLetters.find(l => l.id === id || l.letterId === id)
    if (!letter) {
      return NextResponse.json(
        { success: false, error: 'Letter not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: letter,
      message: 'Letter fetched successfully (mock)'
    })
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

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_LETTER_API_URL}/letters/${id}`,
        `${BACKEND_API_URL}/hr-letter/letters/${id}`
      ]

      let response: Response | null = null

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
          }
        } catch (error) {
          console.warn(`Failed to update letter at ${backendUrl}:`, error)
          continue
        }
      }
    }

    // Fallback to mock data
    const letterIndex = mockLetters.findIndex(l => l.id === id || l.letterId === id)
    if (letterIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Letter not found' },
        { status: 404 }
      )
    }

    mockLetters[letterIndex] = {
      ...mockLetters[letterIndex],
      ...body,
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: mockLetters[letterIndex],
      message: 'Letter updated successfully (mock)'
    })
  } catch (error) {
    console.error('Error updating letter:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update letter', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

