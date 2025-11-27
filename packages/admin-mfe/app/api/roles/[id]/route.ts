import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// GET /api/admin/roles/{id} - Get role by ID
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
          error: 'Role ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/roles/${id}`,
      `${BACKEND_API_URL}/admin/roles/${id}`,
      `${API_BASE_URL}/api/admin/roles/${id}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch role from backend endpoint')
        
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
          console.log('✅ Successfully fetched role from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Role retrieved successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { 
              success: false, 
              error: `Role with ID ${id} not found`,
              message: 'Role not found'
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
    console.error(`All backend endpoints failed for role ${id}. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch role from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching role:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch role',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// PUT /api/admin/roles/{id} - Update role
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()
    
    if (!id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Role ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to update via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/roles/${id}`,
      `${BACKEND_API_URL}/admin/roles/${id}`,
      `${API_BASE_URL}/api/admin/roles/${id}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to update role at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'PUT',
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

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully updated role at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Role updated successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { 
              success: false, 
              error: `Role with ID ${id} not found`,
              message: 'Role not found'
            },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to update role at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for role update ${id}. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update role in backend', 
        message: 'Backend API is unavailable. Role was not updated. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error updating role:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update role',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// DELETE /api/admin/roles/{id} - Delete role
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    
    if (!id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Role ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to delete via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/roles/${id}`,
      `${BACKEND_API_URL}/admin/roles/${id}`,
      `${API_BASE_URL}/api/admin/roles/${id}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to delete role at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'DELETE',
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
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok || response.status === 204) {
          console.log('✅ Successfully deleted role at backend endpoint')
          return NextResponse.json({
            success: true,
            message: 'Role deleted successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { 
              success: false, 
              error: `Role with ID ${id} not found`,
              message: 'Role not found'
            },
            { status: 404 }
          )
        } else if (response.status === 403) {
          return NextResponse.json(
            { 
              success: false, 
              error: 'Cannot delete system role',
              message: 'System roles cannot be deleted'
            },
            { status: 403 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to delete role at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for role deletion ${id}. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete role in backend', 
        message: 'Backend API is unavailable. Role was not deleted. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error deleting role:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete role',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

