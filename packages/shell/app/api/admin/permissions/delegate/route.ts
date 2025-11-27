import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// POST /api/admin/permissions/delegate - Delegate permissions from one user to another
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.fromUserId || !body.toUserId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'fromUserId and toUserId are required',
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

    // Try to delegate permissions via backend API
    const endpoint = `${ADMIN_API_URL}/permissions/delegate`

    const possibleEndpoints = [
      endpoint,
      endpoint.replace(ADMIN_API_URL, `${BACKEND_API_URL}/admin`),
      endpoint.replace(ADMIN_API_URL, `${API_BASE_URL}/api/admin`)
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to delegate permissions at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify({
            fromUserId: body.fromUserId,
            toUserId: body.toUserId,
            permissions: body.permissions,
            notes: body.notes || ''
          }),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully delegated permissions at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Permissions delegated successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to delegate permissions at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for permission delegation. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delegate permissions in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error delegating permissions:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delegate permissions', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

