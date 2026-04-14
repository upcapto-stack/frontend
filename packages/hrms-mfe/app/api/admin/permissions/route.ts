import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { createFetchOptions } from '@/lib/api-route-helpers'

export async function GET(request: NextRequest) {
  try {
    const API_BASE_URL = getApiBaseUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const SHELL_URL = (process.env.NEXT_PUBLIC_SHELL_URL || '').replace(/\/+$/, '')

    const possibleEndpoints = [
      `${BACKEND_API_URL}/admin/permissions`,
      `${API_BASE_URL}/api/admin/permissions`,
      ...(SHELL_URL ? [`${SHELL_URL}/api/admin/permissions`] : []),
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'GET',
          ...createFetchOptions(request),
          signal: AbortSignal.timeout(10000),
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json(data.data || data)
        }
      } catch {
        continue
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch permissions from backend',
        message: 'Backend API is unavailable. Please try again later.',
      },
      { status: 503 }
    )
  } catch {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch permissions', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
