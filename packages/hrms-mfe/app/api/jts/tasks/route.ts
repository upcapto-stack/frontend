import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'

// GET /api/jts/tasks - Get all tasks
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const JTS_API_URL = `${BACKEND_API_URL}/jts`
    const { searchParams } = new URL(request.url)
    /** Forward all list filters to JTS (employeeId, search, assignerId, etc.). */
    const params = new URLSearchParams(searchParams.toString())
    if (!params.has('page')) params.set('page', '1')
    if (!params.has('limit')) params.set('limit', '25')

    const authHeader =
      request.headers.get('authorization') ||
      (request.cookies.get('access_token')?.value
        ? `Bearer ${request.cookies.get('access_token')?.value}`
        : '')

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${JTS_API_URL}/tasks?${params.toString()}`,
      `${BACKEND_API_URL}/jts/tasks?${params.toString()}`,
      `${API_BASE_URL}/api/jts/tasks?${params.toString()}`,
      `${BACKEND_API_URL}/task/tasks?${params.toString()}`,
      `${API_BASE_URL}/api/task/tasks?${params.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        // Don't log URLs to prevent exposing sensitive environment variables
        console.log('🔍 Trying to fetch tasks from backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader && {
              'Authorization': authHeader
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
          console.log('✅ Successfully fetched tasks from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            pagination: result.pagination,
            message: result.message || 'Tasks retrieved successfully'
          })
        }

        if (response.status === 401 || response.status === 403) {
          const result = await response.json().catch(() => ({}))
          return NextResponse.json(
            {
              success: false,
              error: (result as { error?: string }).error || 'Not authorized',
              message: (result as { message?: string }).message || 'Not authorized',
            },
            { status: response.status }
          )
        }

        // Do not mask integration issues as empty success.
        if (response.status === 404) {
          continue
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
        // Don't log URLs to prevent exposing sensitive environment variables
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - determine error type
    if (response?.status === 404) {
      return NextResponse.json(
        {
          success: false,
          error: 'JTS tasks endpoint not found',
          message: 'Backend contract mismatch: tasks list endpoint returned 404.',
        },
        { status: 502 }
      )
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
    console.error(`All backend endpoints failed for tasks. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch tasks from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching tasks:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch tasks',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/jts/tasks - Create task
export async function POST(request: NextRequest) {
  try {
    const authHeader =
      request.headers.get('authorization') ||
      (request.cookies.get('access_token')?.value
        ? `Bearer ${request.cookies.get('access_token')?.value}`
        : '')

    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const raw = await request.json()
    const assignedTo =
      raw.assignedTo ?? raw.assignedToEmployeeId ?? raw.assigneeId ?? raw.assigned_to
    const taskType = raw.taskType ?? raw.typeId ?? raw.task_type ?? raw.type_id
    const body = {
      ...raw,
      assignedTo: assignedTo ?? raw.assignedTo,
      taskType: taskType ?? raw.taskType,
      typeId: raw.typeId ?? taskType,
      assignedToEmployeeId: raw.assignedToEmployeeId ?? assignedTo,
    }

    if (!raw.title || !assignedTo) {
      return NextResponse.json(
        {
          success: false,
          error: 'Title and assignee (assignedTo / assignedToEmployeeId) are required',
          message: 'Validation failed',
        },
        { status: 400 }
      )
    }

    // Try to create via backend API
    const JTS_API_URL = `${getBackendApiUrl()}/jts`
    const possibleEndpoints = [
      `${JTS_API_URL}/tasks`,
      `${BACKEND_API_URL}/jts/tasks`,
      `${API_BASE_URL}/api/jts/tasks`,
      `${BACKEND_API_URL}/task/tasks`,
      `${API_BASE_URL}/api/task/tasks`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        // Don't log URLs to prevent exposing sensitive environment variables
        console.log('🔍 Trying to create task at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader && {
              'Authorization': authHeader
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
          console.log('✅ Successfully created task at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Task created successfully'
          }, { status: 201 })
        }

        // Preserve backend validation/auth/business errors for frontend visibility.
        if ([400, 401, 403, 404, 409, 422, 429].includes(response.status)) {
          const err = await response.json().catch(() => ({}))
          return NextResponse.json(
            {
              success: false,
              error:
                (err as { error?: string; code?: string }).error ||
                (err as { code?: string }).code ||
                'Task creation failed',
              message:
                (err as { message?: string }).message ||
                'Task creation failed',
              ...(err && typeof err === 'object' ? err : {}),
            },
            { status: response.status }
          )
        }

        // Upstream outage classes: try next candidate.
        if ([500, 502, 503, 504].includes(response.status)) {
          console.warn(`Backend returned ${response.status}, trying next endpoint`)
          continue
        }
      } catch (error) {
        lastError = error as Error
        // Don't log URLs to prevent exposing sensitive environment variables
        console.warn('❌ Failed to create task at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for task creation. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create task in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error creating task:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create task',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

