import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const JTS_API_URL = `${BACKEND_API_URL}/jts`

// PATCH /api/jts/tasks/:id/status - Change task status
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Task ID is required' },
        { status: 400 }
      )
    }

    if (!body.status) {
      return NextResponse.json(
        { success: false, error: 'Status is required' },
        { status: 400 }
      )
    }

    // Validate status
    const validStatuses = ['assigned', 'in_progress', 'on_hold', 'completed', 'cancelled']
    if (!validStatuses.includes(body.status)) {
      return NextResponse.json(
        { 
          success: false, 
          error: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to update via backend API
    const possibleEndpoints = [
      `${JTS_API_URL}/tasks/${id}/status`,
      `${BACKEND_API_URL}/jts/tasks/${id}/status`,
      `${API_BASE_URL}/api/jts/tasks/${id}/status`,
      `${BACKEND_API_URL}/task/tasks/${id}/status`,
      `${API_BASE_URL}/api/task/tasks/${id}/status`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to update task status at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'PATCH',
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
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully updated task status at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Task status updated successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { 
              success: false, 
              error: `Task with ID ${id} not found`,
              message: 'Task not found in backend'
            },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to update task status at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for task status update. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update task status in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error updating task status:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update task status',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

