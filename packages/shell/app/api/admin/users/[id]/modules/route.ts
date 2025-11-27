import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// POST /api/admin/users/[id]/modules - Assign modules to user
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    
    if (!body.modules || !Array.isArray(body.modules)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'modules array is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to assign modules via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/users/${id}/modules`,
      `${BACKEND_API_URL}/admin/users/${id}/modules`,
      `${API_BASE_URL}/api/admin/users/${id}/modules`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to assign modules to user at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify({ modules: body.modules }),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully assigned modules at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Modules assigned successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to assign modules at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for module assignment. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to assign modules in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error assigning modules:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to assign modules', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PUT /api/admin/users/[id]/modules - Update user modules
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    
    if (!body.modules || !Array.isArray(body.modules)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'modules array is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to update modules via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/users/${id}/modules`,
      `${BACKEND_API_URL}/admin/users/${id}/modules`,
      `${API_BASE_URL}/api/admin/users/${id}/modules`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to update user modules at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify({ modules: body.modules }),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully updated modules at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Modules updated successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to update modules at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for module update. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update modules in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error updating modules:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update modules', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

