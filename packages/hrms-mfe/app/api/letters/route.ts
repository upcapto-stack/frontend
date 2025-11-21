import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_LETTER_API_URL = `${BACKEND_API_URL}/hr-letter`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// Mock data for fallback
const mockLetters = [
  {
    id: 'LTR-001',
    letterId: 'LTR-001',
    type: 'APPOINTMENT',
    employeeId: 'EMP001',
    employeeName: 'John Doe',
    date: '2024-01-15',
    status: 'DRAFT',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'LTR-002',
    letterId: 'LTR-002',
    type: 'TRANSFER',
    employeeId: 'EMP002',
    employeeName: 'Jane Smith',
    date: '2024-01-14',
    status: 'SUBMITTED',
    createdAt: '2024-01-14T10:00:00Z',
    updatedAt: '2024-01-14T10:00:00Z'
  },
  {
    id: 'LTR-003',
    letterId: 'LTR-003',
    type: 'PROMOTION',
    employeeId: 'EMP003',
    employeeName: 'Bob Wilson',
    date: '2024-01-13',
    status: 'APPROVED',
    createdAt: '2024-01-13T10:00:00Z',
    updatedAt: '2024-01-13T10:00:00Z'
  }
]

// GET /api/letters - Get all HR letters
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get('status')
    const type = searchParams.get('type')
    const employeeId = searchParams.get('employeeId')

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_LETTER_API_URL}/letters`,
        `${BACKEND_API_URL}/hr-letter/letters`
      ]

      let response: Response | null = null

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
          console.warn(`Failed to fetch letters from ${backendUrl}:`, error)
          continue
        }
      }
    }

    // Fallback to mock data
    let filteredLetters = [...mockLetters]
    if (status) {
      filteredLetters = filteredLetters.filter(l => l.status === status.toUpperCase())
    }
    if (type) {
      filteredLetters = filteredLetters.filter(l => l.type === type.toUpperCase())
    }
    if (employeeId) {
      filteredLetters = filteredLetters.filter(l => l.employeeId === employeeId)
    }

    return NextResponse.json({
      success: true,
      data: filteredLetters,
      message: 'Letters fetched successfully (mock)'
    })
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
    const body = await request.json()

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_LETTER_API_URL}/letters`,
        `${BACKEND_API_URL}/hr-letter/letters`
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
              message: data.message || 'Letter created successfully'
            }, { status: 201 })
          }
        } catch (error) {
          console.warn(`Failed to create letter at ${backendUrl}:`, error)
          continue
        }
      }
    }

    // Fallback to mock data
    const newLetter = {
      id: `LTR-${String(mockLetters.length + 1).padStart(3, '0')}`,
      letterId: `LTR-${String(mockLetters.length + 1).padStart(3, '0')}`,
      type: body.type || 'APPOINTMENT',
      employeeId: body.employeeId || '',
      employeeName: body.employeeName || '',
      date: body.date || new Date().toISOString().split('T')[0],
      status: 'DRAFT',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...body
    }
    mockLetters.push(newLetter)

    return NextResponse.json({
      success: true,
      data: newLetter,
      message: 'Letter created successfully (mock)'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating letter:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create letter', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

