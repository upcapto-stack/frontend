import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { createFetchOptions } from '@/lib/api-route-helpers'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const API_BASE_URL = getApiBaseUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const SHELL_URL = (process.env.NEXT_PUBLIC_SHELL_URL || '').replace(/\/+$/, '')

    if (!body.userId && !body.role) {
      return NextResponse.json(
        { success: false, error: 'userId or role is required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    if (!Array.isArray(body.permissions)) {
      return NextResponse.json(
        { success: false, error: 'permissions array is required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    const endpoint = body.userId
      ? `${BACKEND_API_URL}/admin/users/${body.userId}/permissions`
      : `${BACKEND_API_URL}/admin/roles/${body.role}/permissions`

    const possibleEndpoints = [
      endpoint,
      endpoint.replace(BACKEND_API_URL, `${API_BASE_URL}/api`),
      ...(SHELL_URL ? [`${SHELL_URL}/api/admin/permissions/assign`] : []),
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const payload =
          backendUrl.includes('/api/admin/permissions/assign')
            ? { userId: body.userId, role: body.role, permissions: body.permissions }
            : { permissions: body.permissions }
        const response = await fetch(backendUrl, {
          method: 'POST',
          ...createFetchOptions(request, {
            body: JSON.stringify(payload),
          }),
          signal: AbortSignal.timeout(15000),
        })

        if (response.ok) {
          const result = await response.json()
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Permissions assigned successfully',
          })
        }
      } catch {
        continue
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to assign permissions in backend',
        message: 'Backend API is unavailable. Please try again later.',
      },
      { status: 503 }
    )
  } catch {
    return NextResponse.json(
      { success: false, error: 'Failed to assign permissions', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
