import { NextRequest, NextResponse } from 'next/server'

import { formatJtsApiErrorMessage } from '@/lib/api/jts-error'
import { collectJtsUpstreamUrlsForSubpath } from '@/lib/jts-collect-upstream-urls'
import { jtsUpstreamHeaders } from '@/lib/jts-upstream-proxy-shared'

/**
 * Unique upstream URLs for GET/POST `/jts/tasks`.
 * When `NEXT_PUBLIC_API_BASE_URL` already ends with `/api`, avoid `/api/api/jts/...` (404 from gateway).
 */
function collectJtsTaskUrls(querySuffix: string): string[] {
  return collectJtsUpstreamUrlsForSubpath('tasks', querySuffix)
}

// GET /api/jts/tasks - Get all tasks
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    /** Forward all list filters to JTS (employeeId, search, assignerId, etc.). */
    const params = new URLSearchParams(searchParams.toString())
    if (!params.has('page')) params.set('page', '1')
    if (!params.has('limit')) params.set('limit', '25')

    const headers = jtsUpstreamHeaders(request)

    const possibleEndpoints = collectJtsTaskUrls(params.toString())

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        // Don't log URLs to prevent exposing sensitive environment variables
        console.log('🔍 Trying to fetch tasks from backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers,
          credentials: 'include',
          signal: AbortSignal.timeout(25000)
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
    const headers = jtsUpstreamHeaders(request)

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

    const possibleEndpoints = collectJtsTaskUrls('')

    let response: Response | null = null
    let lastError: unknown = null
    let only404 = true
    let hadReachableResponse = false
    let lastUpstream5xx: { status: number; body: unknown } | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        // Don't log URLs to prevent exposing sensitive environment variables
        console.log('🔍 Trying to create task at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers,
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(25000)
        })

        hadReachableResponse = true
        if (response.status !== 404) only404 = false

        if (response.ok || response.status === 201) {
          const result = await response.json()
          console.log('✅ Successfully created task at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Task created successfully'
          }, { status: 201 })
        }

        // 404 can be path mismatch across deployments; try next candidate endpoint first.
        if (response.status === 404) {
          console.warn('JTS create endpoint returned 404, trying next endpoint candidate')
          continue
        }

        // Preserve backend validation/auth/business errors for frontend visibility.
        if ([400, 401, 403, 409, 422, 429].includes(response.status)) {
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

        // Upstream outage classes: try next candidate; keep last body for diagnostics.
        if ([500, 502, 503, 504].includes(response.status)) {
          const text = await response.text().catch(() => '')
          let parsed: unknown = text
          try {
            parsed = text ? JSON.parse(text) : null
          } catch {
            parsed = { raw: text.slice(0, 1200) }
          }
          lastUpstream5xx = { status: response.status, body: parsed }
          console.warn(`JTS create: upstream ${response.status}`, text.slice(0, 500))
          continue
        }
      } catch (error) {
        lastError = error
        only404 = false
        // Don't log URLs to prevent exposing sensitive environment variables
        console.warn('❌ Failed to create task at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed — avoid misleading "unavailable" when every path was 404.
    console.error(
      `All backend endpoints failed for task creation. Last error:`,
      lastError instanceof Error ? lastError.message : lastError
    )
    if (hadReachableResponse && only404 && response?.status === 404) {
      return NextResponse.json(
        {
          success: false,
          error: 'JTS create task endpoint not found',
          message:
            'No matching JTS POST route on the configured backend. Set NEXT_PUBLIC_API_BASE_URL or NEXT_PUBLIC_API_URL to the API gateway that mounts JTS, or set JTS_API_URL / NEXT_PUBLIC_JTS_API_URL to the JTS base. Confirm jts-service exposes POST /api/jts/tasks, /jts/tasks, /hrms/jts/tasks, or /v1/tasks.',
        },
        { status: 502 }
      )
    }
    if (lastError instanceof Error && lastError.name === 'AbortError') {
      return NextResponse.json(
        {
          success: false,
          error: 'JTS request timed out',
          message: 'The task service did not respond in time. Check backend load and NEXT_PUBLIC_API_BASE_URL.',
        },
        { status: 504 }
      )
    }

    if (lastUpstream5xx) {
      const b = lastUpstream5xx.body as Record<string, unknown> | null
      const msg =
        (typeof b?.message === 'string' && b.message.trim()) ||
        (typeof b?.error === 'string' && b.error.trim()) ||
        `JTS upstream returned HTTP ${lastUpstream5xx.status}`
      const upstreamCode =
        (typeof b?.code === 'string' && b.code.trim()) || 'JTS_UPSTREAM_ERROR'
      const isDev = process.env.NODE_ENV !== 'production'
      const isProdEnv = process.env.NODE_ENV === 'production'
      const dupBlob = `${msg} ${upstreamCode}`
      const isTaskCodeDuplicate =
        /E11000/i.test(dupBlob) &&
        (/tenant_id_1_code_1|tasks/i.test(dupBlob) || /duplicate key/i.test(dupBlob))
      const friendlyMessage = formatJtsApiErrorMessage(
        lastUpstream5xx.status,
        lastUpstream5xx.body,
        isProdEnv
      )
      return NextResponse.json(
        {
          success: false,
          error: isTaskCodeDuplicate ? 'TASK_CODE_DUPLICATE' : upstreamCode,
          message: friendlyMessage,
          upstreamStatus: lastUpstream5xx.status,
          ...(isDev ? { upstream: lastUpstream5xx.body } : {}),
        },
        { status: isTaskCodeDuplicate ? 409 : 502 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create task in backend',
        message:
          (lastError instanceof Error && lastError.message.includes('fetch')) || !hadReachableResponse
            ? 'Could not reach the task service. Confirm the backend is running and API_BASE_URL points to the API that hosts JTS.'
            : 'All task create endpoint candidates failed. Check server logs and JTS service health.',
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

