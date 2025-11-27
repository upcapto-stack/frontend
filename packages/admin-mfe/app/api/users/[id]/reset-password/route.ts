import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// POST /api/users/{id}/reset-password - Reset user password
export async function POST(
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
          error: 'User ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    if (!body.newPassword) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'New password is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Prepare reset password request body
    const resetData = {
      newPassword: body.newPassword,
      forceChange: body.forceChange !== undefined ? body.forceChange : true
    }

    // Try to reset password via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/users/${id}/reset-password`,
      `${BACKEND_API_URL}/admin/users/${id}/reset-password`,
      `${API_BASE_URL}/api/admin/users/${id}/reset-password`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to reset password at backend endpoint')
        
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
          body: JSON.stringify(resetData),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully reset password at backend endpoint')
          return NextResponse.json({
            success: true,
            message: result.message || 'Password reset successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { 
              success: false, 
              error: `User with ID ${id} not found`,
              message: 'User not found'
            },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to reset password at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for password reset ${id}. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to reset password in backend', 
        message: 'Backend API is unavailable. Password was not reset. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error resetting password:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to reset password',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

