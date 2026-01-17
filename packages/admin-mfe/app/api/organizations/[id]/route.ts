import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// GET /api/admin/organizations/{id} - Get organization by ID (READ-ONLY)
// NOTE: If organizations are tenant-level, Platform Admin can only VIEW them
// Organization management is tenant-operational and must be done by tenant admins
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    if (!id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Organization ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/organizations/${id}`,
      `${BACKEND_API_URL}/admin/organizations/${id}`,
      `${API_BASE_URL}/api/admin/organizations/${id}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch organization from backend endpoint')
        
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
          console.log('✅ Successfully fetched organization from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Organization retrieved successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { 
              success: false, 
              error: `Organization with ID ${id} not found`,
              message: 'Organization not found'
            },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for organization ${id}. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch organization from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching organization:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch organization',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// PUT /api/admin/organizations/{id} - REMOVED: Platform Admin cannot update tenant organizations
// Tenant organizations must be managed by tenant admins within their own tenant context
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return NextResponse.json(
    { 
      success: false, 
      error: 'FORBIDDEN',
      message: 'Platform Admin cannot update tenant organizations. Organization management is tenant-operational and must be performed by tenant admins.'
    },
    { status: 403 }
  )
}

// DELETE /api/admin/organizations/{id} - REMOVED: Platform Admin cannot delete tenant organizations
// Tenant organizations must be managed by tenant admins within their own tenant context
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return NextResponse.json(
    { 
      success: false, 
      error: 'FORBIDDEN',
      message: 'Platform Admin cannot delete tenant organizations. Organization management is tenant-operational and must be performed by tenant admins.'
    },
    { status: 403 }
  )
}

