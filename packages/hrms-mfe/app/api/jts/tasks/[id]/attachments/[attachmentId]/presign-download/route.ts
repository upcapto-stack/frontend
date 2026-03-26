import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'

const TIMEOUT_MS = 10000

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; attachmentId: string }> }
) {
  const { id, attachmentId } = await params
  if (!id || !attachmentId) {
    return NextResponse.json(
      { success: false, error: 'Task ID and attachment ID are required' },
      { status: 400 }
    )
  }

  const BACKEND_API_URL = getBackendApiUrl()
  const API_BASE_URL = getApiBaseUrl()
  const JTS_API_URL = `${BACKEND_API_URL}/jts`
  const possibleEndpoints = [
    `${JTS_API_URL}/tasks/${id}/attachments/${attachmentId}/presign-download`,
    `${BACKEND_API_URL}/jts/tasks/${id}/attachments/${attachmentId}/presign-download`,
    `${API_BASE_URL}/api/jts/tasks/${id}/attachments/${attachmentId}/presign-download`,
  ]

  for (const backendUrl of possibleEndpoints) {
    try {
      const response = await fetch(backendUrl, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(request.headers.get('authorization') && {
            Authorization: request.headers.get('authorization') || '',
          }),
          ...(request.headers.get('x-tenant-id') && {
            'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
          }),
        },
        credentials: 'include',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      if (response.ok) {
        const result = await response.json().catch(() => ({}))
        return NextResponse.json(
          {
            success: true,
            data: (result as { data?: unknown }).data ?? result,
            message: (result as { message?: string }).message || 'Download URL generated successfully',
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
      error: 'Failed to generate attachment download URL',
      message: 'Backend API is unavailable',
    },
    { status: 503 }
  )
}
