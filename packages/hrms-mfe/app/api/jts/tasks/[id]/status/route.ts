import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'

// PATCH /api/jts/tasks/:id/status - Change task status
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const JTS_API_URL = `${BACKEND_API_URL}/jts`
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

    // Validate canonical statuses (accept lowercase aliases from older clients)
    const statusAliases: Record<string, string> = {
      assigned: 'ASSIGNED',
      in_progress: 'IN_PROGRESS',
      on_hold: 'ON_HOLD',
      completed: 'COMPLETED',
      cancelled: 'CANCELLED',
      blocked: 'BLOCKED',
      pending_review: 'PENDING_REVIEW',
      accepted: 'ACCEPTED',
      pending_approval: 'PENDING_APPROVAL',
      rejected: 'REJECTED',
      archived: 'ARCHIVED',
      draft: 'DRAFT',
    }
    const canonicalStatuses = [
      'DRAFT',
      'PENDING_APPROVAL',
      'ASSIGNED',
      'ACCEPTED',
      'IN_PROGRESS',
      'ON_HOLD',
      'BLOCKED',
      'PENDING_REVIEW',
      'COMPLETED',
      'REJECTED',
      'CANCELLED',
      'ARCHIVED',
    ]
    const incoming = String(body.status || '')
    const upper = incoming.toUpperCase()
    const normalizedStatus = canonicalStatuses.includes(upper)
      ? upper
      : statusAliases[incoming.toLowerCase()]

    if (!normalizedStatus) {
      return NextResponse.json(
        { 
          success: false, 
          error: `Invalid status. Must be one of: ${canonicalStatuses.join(', ')}`,
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }
    const normalizedBody = { ...body, status: normalizedStatus }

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
          body: JSON.stringify(normalizedBody),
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

