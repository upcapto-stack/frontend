import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

// POST /api/admin/tenants - Create new tenant
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ['name', 'email']
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { 
            success: false, 
            error: `${field} is required`,
            message: 'Validation failed'
          },
          { status: 400 }
        )
      }
    }

    // Try to create tenant via backend API
    const possibleEndpoints = [
      `${BACKEND_API_URL}/admin/tenants`,
      `${API_BASE_URL}/api/admin/tenants`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to create tenant at backend endpoint')
        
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
          const result = await response.json()
          console.log('✅ Successfully created tenant at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Tenant created successfully'
          }, { status: 201 })
        } else {
          const errorData = await response.json().catch(() => ({}))
          console.warn(`❌ Backend API returned ${response.status} for backend endpoint:`, errorData)
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to create tenant at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for tenant creation. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create tenant in backend', 
        message: 'Backend API is unavailable. Tenant was not saved. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error creating tenant:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create tenant',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// GET /api/admin/tenants - Get all tenants
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const queryParams = new URLSearchParams()
    
    if (searchParams.get('search')) queryParams.append('search', searchParams.get('search') || '')
    if (searchParams.get('status')) queryParams.append('status', searchParams.get('status') || '')
    if (searchParams.get('page')) queryParams.append('page', searchParams.get('page') || '')
    if (searchParams.get('limit')) queryParams.append('limit', searchParams.get('limit') || '')

    const possibleEndpoints = [
      `${BACKEND_API_URL}/admin/tenants?${queryParams.toString()}`,
      `${API_BASE_URL}/api/admin/tenants?${queryParams.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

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
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json(data.data || data)
        }

        // Handle 404 - return empty array for list endpoints
        if (response.status === 404) {
          return NextResponse.json({
            success: true,
            data: [],
            pagination: {
              page: parseInt(searchParams.get('page') || '1'),
              limit: parseInt(searchParams.get('limit') || '25'),
              total: 0,
              totalPages: 0
            },
            message: 'No tenants found'
          })
        }

        // Handle 429 - rate limit
        if (response.status === 429) {
          return NextResponse.json(
            {
              success: false,
              error: 'Rate limit exceeded',
              message: 'Too many requests. Please try again later.'
            },
            { status: 429 }
          )
        }

        // Handle 500 - server error
        if (response.status === 500) {
          console.error('Backend returned 500 error')
          continue // Try next endpoint
        }

        // Handle 502/503/504 - service unavailable
        if ([502, 503, 504].includes(response.status)) {
          console.warn(`Backend returned ${response.status}, trying next endpoint`)
          continue // Try next endpoint
        }

        // Other errors - log and continue
        console.warn(`Backend returned ${response.status}`)
        continue
      } catch (error) {
        lastError = error as Error
        continue
      }
    }

    // All backend endpoints failed - determine error type
    if (response?.status === 404) {
      // 404 from backend - return empty array
      return NextResponse.json({
        success: true,
        data: [],
        pagination: {
          page: parseInt(searchParams.get('page') || '1'),
          limit: parseInt(searchParams.get('limit') || '25'),
          total: 0,
          totalPages: 0
        },
        message: 'No tenants found'
      })
    }

    if (response?.status === 429) {
      return NextResponse.json(
        {
          success: false,
          error: 'Rate limit exceeded',
          message: 'Too many requests. Please try again later.'
        },
        { status: 429 }
      )
    }

    if (response?.status === 500) {
      return NextResponse.json(
        {
          success: false,
          error: 'Internal server error',
          message: 'Backend server error. Please try again later.'
        },
        { status: 500 }
      )
    }

    // Network error or service unavailable
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch tenants from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching tenants:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch tenants',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

