import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

const authAndTenant = (request: NextRequest) => ({
  'Content-Type': 'application/json',
  ...(request.headers.get('authorization') && {
    Authorization: request.headers.get('authorization') || '',
  }),
  ...(request.headers.get('x-tenant-id') && {
    'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
  }),
})

/**
 * GET /api/hr/leave/notification-settings (§9.6.1)
 */
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()

    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leave/notification-settings`,
      `${BACKEND_API_URL}/hr/settings/leave-notifications`,
      `${HRMS_API_URL}/leave/notification-settings`,
      `${API_BASE_URL}/api/hr/leave/notification-settings`,
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: authAndTenant(request),
          credentials: 'include',
          signal: AbortSignal.timeout(10000),
        })
        if (response.ok) {
          const result = await response.json()
          return NextResponse.json({
            success: true,
            data: result.data ?? result,
            message: result.message,
          })
        }
      } catch {
        continue
      }
    }
    return NextResponse.json(
      { success: false, error: 'Failed to fetch notification settings', message: 'Backend unavailable' },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching leave notification settings:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch notification settings' },
      { status: 500 }
    )
  }
}

/**
 * PUT /api/hr/leave/notification-settings (§9.6.2)
 */
export async function PUT(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()

    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leave/notification-settings`,
      `${HRMS_API_URL}/leave/notification-settings`,
      `${API_BASE_URL}/api/hr/leave/notification-settings`,
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'PUT',
          headers: authAndTenant(request),
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(10000),
        })
        if (response.ok) {
          const result = await response.json()
          return NextResponse.json({
            success: true,
            message: result.message ?? 'Notification settings saved',
          })
        }
      } catch {
        continue
      }
    }
    return NextResponse.json(
      { success: false, error: 'Failed to save notification settings', message: 'Backend unavailable' },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error saving leave notification settings:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to save notification settings' },
      { status: 500 }
    )
  }
}
