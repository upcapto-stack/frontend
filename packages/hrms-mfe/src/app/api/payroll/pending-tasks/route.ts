import { NextRequest, NextResponse } from 'next/server'

import { getBackendApiUrl } from '@/lib/api-config-helper'

/** GET /api/payroll/pending-tasks — proxied to payroll service, empty list on missing upstream. */
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    if (!BACKEND_API_URL) {
      return NextResponse.json({
        success: true,
        data: [] as unknown[],
        message: 'No backend configured; no pending tasks',
        _debug: { hint: 'empty API base' },
      })
    }

    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
    const tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id')
    const backendUrl = `${BACKEND_API_URL}/payroll/pending-tasks`

    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { Authorization: authHeader } : {}),
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      },
      credentials: 'include',
      signal: AbortSignal.timeout(15_000),
    })

    const contentType = response.headers.get('content-type') || ''
    if (contentType.includes('application/json')) {
      const data = (await response.json()) as { data?: unknown; message?: string; success?: boolean }
      if (response.ok) {
        const list = data.data
        return NextResponse.json({
          success: data.success !== false,
          data: Array.isArray(list) ? list : list != null ? [list] : [],
          message: data.message || 'Pending tasks retrieved successfully',
        })
      }
      if (response.status === 404) {
        return NextResponse.json({
          success: true,
          data: [] as unknown[],
          message: 'No pending tasks from upstream (404)',
        })
      }
    }

    if (response.status === 404) {
      return NextResponse.json({
        success: true,
        data: [] as unknown[],
        message: 'No pending tasks from upstream (404)',
      })
    }

    return NextResponse.json(
      { success: false, error: 'Failed to fetch pending tasks', message: `Upstream ${response.status}` },
      { status: response.status >= 400 && response.status < 600 ? response.status : 502 }
    )
  } catch (error) {
    console.error('Error fetching payroll pending tasks:', error)
    return NextResponse.json(
      { success: true, data: [] as unknown[], message: 'No pending tasks (BFF error)' }
    )
  }
}
