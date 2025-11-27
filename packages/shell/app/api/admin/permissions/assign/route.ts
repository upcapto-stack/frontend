import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// POST /api/admin/permissions/assign - Assign permissions to user or role
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.userId && !body.role) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'userId or role is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    if (!body.permissions || !Array.isArray(body.permissions)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'permissions array is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to assign permissions via backend API
    const endpoint = body.userId 
      ? `${ADMIN_API_URL}/users/${body.userId}/permissions`
      : `${ADMIN_API_URL}/roles/${body.role}/permissions`

    const possibleEndpoints = [
      endpoint,
      endpoint.replace(ADMIN_API_URL, `${BACKEND_API_URL}/admin`),
      endpoint.replace(ADMIN_API_URL, `${API_BASE_URL}/api/admin`)
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to assign permissions at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify({ permissions: body.permissions }),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully assigned permissions at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Permissions assigned successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to assign permissions at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for permission assignment. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to assign permissions in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error assigning permissions:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to assign permissions', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PUT /api/admin/permissions/assign - Update permissions
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.userId && !body.role) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'userId or role is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    if (!body.permissions || !Array.isArray(body.permissions)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'permissions array is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to update permissions via backend API
    const endpoint = body.userId 
      ? `${ADMIN_API_URL}/users/${body.userId}/permissions`
      : `${ADMIN_API_URL}/roles/${body.role}/permissions`

    const possibleEndpoints = [
      endpoint,
      endpoint.replace(ADMIN_API_URL, `${BACKEND_API_URL}/admin`),
      endpoint.replace(ADMIN_API_URL, `${API_BASE_URL}/api/admin`)
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to update permissions at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify({ permissions: body.permissions }),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully updated permissions at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Permissions updated successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to update permissions at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for permission update. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update permissions in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error updating permissions:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update permissions', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

