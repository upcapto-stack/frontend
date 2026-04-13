import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { resolveAuthorizationForUpstream } from '@/lib/api-route-helpers'

/**
 * POST body for create-self-task — shared by `/api/jts/self-tasks`, `/api/jts/tasks/self`,
 * and `/api/jts/tasks/self-tasks` so client paths never hit `tasks/[id]` (which only defines GET → 405).
 */
export async function handleJtsCreateSelfTaskPost(request: NextRequest): Promise<NextResponse> {
  try {
    const backend = getBackendApiUrl().replace(/\/+$/, '')
    const root = getApiBaseUrl().replace(/\/+$/, '')
    const withApi = root.endsWith('/api') ? root : `${root}/api`
    const JTS_API_URL = `${backend}/jts`
    const body = (await request.json()) as Record<string, unknown>
    const taskTypeId =
      (typeof body.taskType === 'string' && body.taskType.trim()) ||
      (typeof body.typeId === 'string' && body.typeId.trim()) ||
      (typeof body.task_type === 'string' && body.task_type.trim()) ||
      (typeof body.type_id === 'string' && body.type_id.trim()) ||
      ''

    if (!body.title || !taskTypeId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Title and task type are required',
          message: 'Validation failed',
        },
        { status: 400 }
      )
    }

    const forwardBody = { ...body, taskType: taskTypeId, typeId: taskTypeId }

    const possibleEndpoints: string[] = []
    const add = (u: string) => {
      if (u && !u.includes('undefined')) possibleEndpoints.push(u)
    }

    // Canonical under /jts (backend already .../api/jts/...)
    add(`${JTS_API_URL}/tasks/self`)
    add(`${JTS_API_URL}/tasks/self-tasks`)
    add(`${JTS_API_URL}/self-tasks`)
    add(`${backend}/v1/jts/tasks/self`)
    add(`${backend}/v1/jts/self-tasks`)
    add(`${backend}/hrms/jts/tasks/self`)
    add(`${backend}/hrms/jts/self-tasks`)
    // Only if backend is not already .../api (avoid /api/api/jts)
    if (!backend.endsWith('/api')) {
      add(`${backend}/api/jts/tasks/self`)
      add(`${backend}/api/jts/tasks/self-tasks`)
      add(`${backend}/api/jts/self-tasks`)
    }
    if (withApi && withApi !== backend) {
      add(`${withApi}/jts/tasks/self`)
      add(`${withApi}/jts/self-tasks`)
      add(`${withApi}/jts/tasks/self-tasks`)
    }
    add(`${backend}/task/self-tasks`)
    if (!root.endsWith('/api')) {
      add(`${withApi}/task/self-tasks`)
    } else {
      add(`${root}/task/self-tasks`)
    }

    let response: Response | null = null
    let lastError: Error | null = null
    const authHeader = resolveAuthorizationForUpstream(request)
    const tenant = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id')

    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader && { Authorization: authHeader }),
            ...(tenant && { 'X-Tenant-Id': tenant }),
          },
          body: JSON.stringify(forwardBody),
          credentials: 'include',
          signal: AbortSignal.timeout(15000),
        })

        if (response.ok || response.status === 201) {
          const result = await response.json()
          return NextResponse.json(
            {
              success: true,
              data: result.data || result,
              message: result.message || 'Self task created successfully, pending approval',
            },
            { status: 201 }
          )
        }

        if ([400, 401, 403, 409, 422, 429].includes(response.status)) {
          const err = await response.json().catch(() => ({}))
          return NextResponse.json(
            {
              success: false,
              error: (err as { error?: string }).error || 'Self task creation failed',
              message: (err as { message?: string }).message || 'Self task creation failed',
              ...(err && typeof err === 'object' ? err : {}),
            },
            { status: response.status }
          )
        }
      } catch (error) {
        lastError = error as Error
        continue
      }
    }

    console.error(`All backend endpoints failed for self task creation. Last error:`, lastError?.message)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create self task in backend',
        message: 'Backend API is unavailable. Please try again later.',
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error creating self task:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create self task',
        message: 'Internal server error',
      },
      { status: 500 }
    )
  }
}
