import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'

const TIMEOUT_MS = 15000

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; subtaskId: string }> }
) {
  const { id, subtaskId } = await params
  if (!id || !subtaskId) {
    return NextResponse.json(
      { success: false, error: 'Task ID and Subtask ID are required' },
      { status: 400 }
    )
  }

  const BACKEND_API_URL = getBackendApiUrl()
  const API_BASE_URL = getApiBaseUrl()
  const JTS_API_URL = `${BACKEND_API_URL}/jts`
  const body = JSON.stringify(await request.json())
  const possibleEndpoints = [
    `${JTS_API_URL}/tasks/${id}/subtasks/${subtaskId}/status`,
    `${BACKEND_API_URL}/jts/tasks/${id}/subtasks/${subtaskId}/status`,
    `${API_BASE_URL}/api/jts/tasks/${id}/subtasks/${subtaskId}/status`,
  ]

  for (const backendUrl of possibleEndpoints) {
    try {
      const response = await fetch(backendUrl, {
        method: 'PATCH',
        headers: {
          'Content-Type': request.headers.get('content-type') || 'application/json',
          ...(request.headers.get('authorization') && {
            Authorization: request.headers.get('authorization') || '',
          }),
          ...(request.headers.get('x-tenant-id') && {
            'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
          }),
        },
        body,
        credentials: 'include',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })

      if (response.ok) {
        const result = await response.json().catch(() => ({}))
        return NextResponse.json(
          {
            success: true,
            data: (result as { data?: unknown }).data ?? result,
            message: (result as { message?: string }).message || 'Subtask status updated successfully',
          },
          { status: response.status }
        )
      }
      if (response.status === 404) continue
    } catch {
      continue
    }
  }

  return NextResponse.json(
    {
      success: false,
      error: 'Failed to update subtask status',
      message: 'Backend API is unavailable',
    },
    { status: 503 }
  )
}
