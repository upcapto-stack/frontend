import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// GET /api/admin/integrations - Get integrations
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const tenantId = searchParams.get('tenantId') || ''
    const provider = searchParams.get('provider') || ''
    const status = searchParams.get('status') || ''

    // Build query parameters
    const params = new URLSearchParams()
    if (tenantId) params.append('tenantId', tenantId)
    if (provider) params.append('provider', provider)
    if (status) params.append('status', status)

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/integrations?${params.toString()}`,
      `${BACKEND_API_URL}/admin/integrations?${params.toString()}`,
      `${API_BASE_URL}/api/admin/integrations?${params.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch integrations from backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched integrations from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Integrations retrieved successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for integrations. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch integrations from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching integrations:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch integrations',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/admin/integrations - Create integration
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.name || !body.type || !body.provider) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Name, type, and provider are required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to create via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/integrations`,
      `${BACKEND_API_URL}/admin/integrations`,
      `${API_BASE_URL}/api/admin/integrations`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to create integration at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok || response.status === 201) {
          const result = await response.json()
          console.log('✅ Successfully created integration at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Integration created successfully'
          }, { status: 201 })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to create integration at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for integration creation. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create integration in backend', 
        message: 'Backend API is unavailable. Integration was not saved. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error creating integration:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create integration',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

