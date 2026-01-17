import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// GET /api/users - Get all users (READ-ONLY)
// NOTE: Platform Admin can only VIEW users, not create/edit/delete them
// This endpoint requires tenantId filter to view users of a specific company
// User management (create/edit/delete) is tenant-operational and must be done by tenant admins
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const role = searchParams.get('role') || 'all'
    const status = searchParams.get('status') || 'all'
    const tenantId = searchParams.get('tenantId') || 'all'

    // Try to fetch from backend API
    const params = new URLSearchParams()
    if (page) params.append('page', page.toString())
    if (limit) params.append('limit', limit.toString())
    if (search) params.append('search', search)
    if (role && role !== 'all') params.append('role', role)
    if (status && status !== 'all') params.append('status', status)
    if (tenantId && tenantId !== 'all') params.append('tenantId', tenantId)

    const possibleEndpoints = [
      `${ADMIN_API_URL}/users?${params.toString()}`,
      `${BACKEND_API_URL}/admin/users?${params.toString()}`,
      `${API_BASE_URL}/api/admin/users?${params.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch users from backend endpoint')
        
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
          const result = await response.json()
          console.log('✅ Successfully fetched users from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Users retrieved successfully'
          })
        }

        // Handle 404 - return empty array for list endpoints
        if (response.status === 404) {
          return NextResponse.json({
            success: true,
            data: [],
            pagination: {
              page: 1,
              limit: 25,
              total: 0,
              totalPages: 0
            },
            message: 'No users found'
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
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - determine error type
    if (response?.status === 404) {
      return NextResponse.json({
        success: true,
        data: [],
        pagination: {
          page: 1,
          limit: 25,
          total: 0,
          totalPages: 0
        },
        message: 'No users found'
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
    console.error(`All backend endpoints failed for users. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch users from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch users',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/users - REMOVED: Platform Admin cannot create tenant users
// Tenant users must be managed by tenant admins within their own tenant context
export async function POST(request: NextRequest) {
  return NextResponse.json(
    { 
      success: false, 
      error: 'FORBIDDEN',
      message: 'Platform Admin cannot create tenant users. User management is tenant-operational and must be performed by tenant admins.'
    },
    { status: 403 }
  )
}

// PUT /api/users - REMOVED: Platform Admin cannot update tenant users
// Tenant users must be managed by tenant admins within their own tenant context
export async function PUT(request: NextRequest) {
  return NextResponse.json(
    { 
      success: false, 
      error: 'FORBIDDEN',
      message: 'Platform Admin cannot update tenant users. User management is tenant-operational and must be performed by tenant admins.'
    },
    { status: 403 }
  )
}

// OLD PUT HANDLER - REMOVED FOR PLATFORM ADMIN
/*
export async function PUT_OLD(request: NextRequest) {
  try {
    const body = await request.json()
    
    if (!body.id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'User ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Prepare user data for backend - handle name field
    const userData = {
      ...body,
      // Handle name field - split if provided as single name
      firstName: body.firstName || (body.name ? body.name.split(' ')[0] : undefined),
      lastName: body.lastName || (body.name ? body.name.split(' ').slice(1).join(' ') : undefined),
      // Include modules if provided
      modules: body.modules || [],
      // Include permissions if provided
      permissions: body.permissions || []
    }

    // Try to update via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/users/${body.id}`,
      `${BACKEND_API_URL}/admin/users/${body.id}`,
      `${API_BASE_URL}/api/admin/users/${body.id}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to update user at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify(userData),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully updated user at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'User updated successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { success: false, error: `User with ID ${body.id} not found`, message: 'User not found in backend' },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to update user at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for user update. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update user in backend', 
        message: 'Backend API is unavailable. User was not updated. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update user',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
*/

// DELETE /api/users - REMOVED: Platform Admin cannot delete tenant users
// Tenant users must be managed by tenant admins within their own tenant context
export async function DELETE(request: NextRequest) {
  return NextResponse.json(
    { 
      success: false, 
      error: 'FORBIDDEN',
      message: 'Platform Admin cannot delete tenant users. User management is tenant-operational and must be performed by tenant admins.'
    },
    { status: 403 }
  )
}

// OLD DELETE HANDLER - REMOVED FOR PLATFORM ADMIN
/*
export async function DELETE_OLD(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('id')
    
    if (!userId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'User ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to delete via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/users/${userId}`,
      `${BACKEND_API_URL}/admin/users/${userId}`,
      `${API_BASE_URL}/api/admin/users/${userId}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to delete user at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          console.log('✅ Successfully deleted user at backend endpoint')
          return NextResponse.json({
            success: true,
            message: 'User deleted successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { success: false, error: `User with ID ${userId} not found`, message: 'User not found in backend' },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to delete user at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for user deletion. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete user in backend', 
        message: 'Backend API is unavailable. User was not deleted. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error deleting user:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete user',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
*/
