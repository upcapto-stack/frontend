import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// GET /api/admin/organizations - Get organizations (READ-ONLY)
// NOTE: If organizations are tenant-level, Platform Admin can only VIEW them
// Organization management is tenant-operational and must be done by tenant admins
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const type = searchParams.get('type') || ''
    const tenantId = searchParams.get('tenantId') || ''
    const status = searchParams.get('status') || ''

    // Build query parameters
    const params = new URLSearchParams()
    if (page) params.append('page', page.toString())
    if (limit) params.append('limit', limit.toString())
    if (search) params.append('search', search)
    if (type) params.append('type', type)
    if (tenantId) params.append('tenantId', tenantId)
    if (status) params.append('status', status)

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/organizations?${params.toString()}`,
      `${BACKEND_API_URL}/admin/organizations?${params.toString()}`,
      `${API_BASE_URL}/api/admin/organizations?${params.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch organizations from backend endpoint')
        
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
          console.log('✅ Successfully fetched organizations from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            pagination: result.pagination,
            message: result.message || 'Organizations retrieved successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for organizations. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch organizations from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching organizations:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch organizations',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/admin/organizations - REMOVED: Platform Admin cannot create tenant organizations
// Tenant organizations must be managed by tenant admins within their own tenant context
// NOTE: If organizations are platform-level, this restriction may need to be reviewed
export async function POST(request: NextRequest) {
  return NextResponse.json(
    { 
      success: false, 
      error: 'FORBIDDEN',
      message: 'Platform Admin cannot create tenant organizations. Organization management is tenant-operational and must be performed by tenant admins.'
    },
    { status: 403 }
  )
}

// OLD POST HANDLER - REMOVED FOR PLATFORM ADMIN
/*
export async function POST_OLD(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.name || !body.code || !body.type || !body.tenantId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Name, code, type, and tenantId are required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to create via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/organizations`,
      `${BACKEND_API_URL}/admin/organizations`,
      `${API_BASE_URL}/api/admin/organizations`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to create organization at backend endpoint')
        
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
          console.log('✅ Successfully created organization at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Organization created successfully'
          }, { status: 201 })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to create organization at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for organization creation. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create organization in backend', 
        message: 'Backend API is unavailable. Organization was not saved. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error creating organization:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create organization',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
*/

