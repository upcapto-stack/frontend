import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// POST /api/auth/register - Register new employee
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.email || !body.name) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: email, name' },
        { status: 400 }
      )
    }

    // Try to register via backend API
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${BACKEND_API_URL}/auth/register`, // Primary: Backend actual endpoint
        `${API_BASE_URL}/api/auth/register`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('🔍 Trying to register employee at backend endpoint')
          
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
            signal: AbortSignal.timeout(15000) // 15 second timeout
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully registered employee at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Employee registered successfully'
            })
          } else {
            const errorData = await response.json().catch(() => ({}))
            console.warn(`❌ Backend API returned ${response.status} for backend endpoint:`, errorData)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('❌ Failed to register employee at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for registration, falling back to mock data. Last error:`, (lastError as Error)?.message)
    }

    // Mock response (fallback)
    return NextResponse.json({
      success: true,
      data: {
        id: Date.now().toString(),
        email: body.email,
        name: body.name,
        employeeId: body.employee_id || `EMP${Date.now()}`
      },
      message: 'Employee registered successfully (mock data)'
    })
  } catch (error) {
    console.error('Error registering employee:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to register employee', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

