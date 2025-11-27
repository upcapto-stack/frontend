import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// PUT /api/admin/notifications/{id}/read - Mark notification as read
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    
    if (!id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Notification ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to update via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/notifications/${id}/read`,
      `${BACKEND_API_URL}/admin/notifications/${id}/read`,
      `${API_BASE_URL}/api/admin/notifications/${id}/read`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to mark notification as read at backend endpoint')
        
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
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully marked notification as read at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Notification marked as read'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { 
              success: false, 
              error: `Notification with ID ${id} not found`,
              message: 'Notification not found'
            },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to mark notification as read at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for notification read ${id}. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to mark notification as read in backend', 
        message: 'Backend API is unavailable. Notification was not updated. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error marking notification as read:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to mark notification as read',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

