import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// GET /api/admin/roles - Get all roles (READ-ONLY)
// NOTE: Platform Admin can only VIEW roles, not create/edit/delete them
// Role management is tenant-operational and must be done by tenant admins
// This endpoint should be used with tenantId filter to view roles of a specific company
export async function GET(request: NextRequest) {
  try {
    // Try to fetch from backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/roles`,
      `${BACKEND_API_URL}/admin/roles`,
      `${API_BASE_URL}/api/admin/roles`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch roles from backend endpoint')
        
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
          console.log('✅ Successfully fetched roles from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Roles retrieved successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for roles. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch roles from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching roles:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch roles',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/admin/roles - REMOVED: Platform Admin cannot create tenant roles
// Tenant roles must be managed by tenant admins within their own tenant context
export async function POST(request: NextRequest) {
  return NextResponse.json(
    { 
      success: false, 
      error: 'FORBIDDEN',
      message: 'Platform Admin cannot create tenant roles. Role management is tenant-operational and must be performed by tenant admins.'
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
    if (!body.name || !body.code) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Name and code are required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to create via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/roles`,
      `${BACKEND_API_URL}/admin/roles`,
      `${API_BASE_URL}/api/admin/roles`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to create role at backend endpoint')
        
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
          console.log('✅ Successfully created role at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Role created successfully'
          }, { status: 201 })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to create role at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for role creation. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create role in backend', 
        message: 'Backend API is unavailable. Role was not saved. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error creating role:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create role',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
*/

