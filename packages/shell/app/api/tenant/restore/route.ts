import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

/**
 * POST /api/tenant/restore - Restore tenant from backup
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const token = request.headers.get('authorization')?.replace('Bearer ', '') ||
                 request.cookies.get('auth-token')?.value ||
                 request.cookies.get('access_token')?.value

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
        { status: 401 }
      )
    }

    const tenantId = request.headers.get('x-tenant-id')

    if (!tenantId) {
      return NextResponse.json(
        { success: false, error: 'TENANT_CONTEXT_REQUIRED', message: 'Tenant context is required' },
        { status: 400 }
      )
    }

    if (!body.backupId) {
      return NextResponse.json(
        { success: false, error: 'BACKUP_ID_REQUIRED', message: 'Backup ID is required' },
        { status: 400 }
      )
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenants/${tenantId}/restore`,
      `${BACKEND_API_URL}/restore`,
      `${API_BASE_URL}/api/tenants/${tenantId}/restore`
    ]

    let response: Response | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'X-Tenant-Id': tenantId
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(60000)
        })
        if (response.ok || response.status === 201) {
          const data = await response.json()
          return NextResponse.json({ success: true, data: data.data || data }, { status: 201 })
        }
      } catch (error) {
        continue
      }
    }
    return NextResponse.json(
      { success: false, error: 'Failed to restore from backup in backend', message: 'Backend API is unavailable' },
      { status: 503 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to restore from backup', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
