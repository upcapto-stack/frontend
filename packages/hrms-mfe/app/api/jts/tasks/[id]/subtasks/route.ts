import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'

const TIMEOUT_MS = 15000

function buildHeaders(request: NextRequest): HeadersInit {
  return {
    'Content-Type': request.headers.get('content-type') || 'application/json',
    ...(request.headers.get('authorization') && {
      Authorization: request.headers.get('authorization') || '',
    }),
    ...(request.headers.get('x-tenant-id') && {
      'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
    }),
  }
}

async function proxySubtasks(
  request: NextRequest,
  id: string,
  method: 'GET' | 'POST'
): Promise<NextResponse> {
  const BACKEND_API_URL = getBackendApiUrl()
  const API_BASE_URL = getApiBaseUrl()
  const JTS_API_URL = `${BACKEND_API_URL}/jts`
  const search = new URL(request.url).search || ''
  const body = method === 'POST' ? JSON.stringify(await request.json()) : undefined

  const possibleEndpoints = [
    `${JTS_API_URL}/tasks/${id}/subtasks${search}`,
    `${BACKEND_API_URL}/jts/tasks/${id}/subtasks${search}`,
    `${API_BASE_URL}/api/jts/tasks/${id}/subtasks${search}`,
  ]

  let lastError: Error | null = null
  for (const backendUrl of possibleEndpoints) {
    try {
      const response = await fetch(backendUrl, {
        method,
        headers: buildHeaders(request),
        body,
        credentials: 'include',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      if (response.ok || response.status === 201) {
        const result = await response.json().catch(() => ({}))
        return NextResponse.json(
          {
            success: true,
            data: (result as { data?: unknown }).data ?? result,
            message:
              (result as { message?: string }).message ||
              (method === 'GET' ? 'Subtasks retrieved successfully' : 'Subtask created successfully'),
          },
          { status: response.status }
        )
      }
      if (response.status === 404) continue
    } catch (error) {
      lastError = error as Error
      continue
    }
  }

  return NextResponse.json(
    {
      success: false,
      error: `Failed to ${method === 'GET' ? 'fetch subtasks' : 'create subtask'}`,
      message: lastError?.message || 'Backend API is unavailable',
    },
    { status: 503 }
  )
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  if (!id) {
    return NextResponse.json({ success: false, error: 'Task ID is required' }, { status: 400 })
  }
  return proxySubtasks(request, id, 'GET')
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  if (!id) {
    return NextResponse.json({ success: false, error: 'Task ID is required' }, { status: 400 })
  }
  return proxySubtasks(request, id, 'POST')
}
