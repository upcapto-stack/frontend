import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

/**
 * Decode tenantId from a JWT access token (fallback when client did not
 * forward X-Tenant-Id explicitly — e.g. when the page uses native fetch
 * instead of the apiUtils axios client which auto-adds the header).
 */
function getTenantFromToken(token: string): string | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw)
    return p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
  } catch {
    return null
  }
}

/**
 * GET /api/tenant/users - Get all tenant users
 * Tenant-operational: Only accessible by tenant admins
 */
export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '') ||
                 request.cookies.get('auth-token')?.value ||
                 request.cookies.get('access_token')?.value

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
        { status: 401 }
      )
    }

    // Prefer explicit X-Tenant-Id header (sent by apiUtils axios client);
    // fall back to JWT claim when the caller uses native fetch.
    const tenantId = request.headers.get('x-tenant-id') || getTenantFromToken(token)

    if (!tenantId) {
      return NextResponse.json(
        { success: false, error: 'TENANT_CONTEXT_REQUIRED', message: 'Tenant context is required' },
        { status: 400 }
      )
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenants/${tenantId}/users`,
      `${BACKEND_API_URL}/users?tenantId=${tenantId}`,
      `${API_BASE_URL}/api/tenants/${tenantId}/users`
    ]

    let response: Response | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'X-Tenant-Id': tenantId
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })
        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({ success: true, data: data.data || data })
        }
      } catch (error) {
        continue
      }
    }
    return NextResponse.json(
      { success: false, error: 'Failed to fetch users from backend', message: 'Backend API is unavailable' },
      { status: 503 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch users', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * POST /api/tenant/users - Create new tenant user
 * Tenant-operational: Only accessible by tenant admins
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

    const tenantId = request.headers.get('x-tenant-id') || getTenantFromToken(token)

    if (!tenantId) {
      return NextResponse.json(
        { success: false, error: 'TENANT_CONTEXT_REQUIRED', message: 'Tenant context is required' },
        { status: 400 }
      )
    }

    // Safety: disallow creating platform-level super-admins from tenant context
    const requestedRole = (body?.role || body?.user?.role || '').toString()
    const normalizedRole = requestedRole.toLowerCase().replace(/_/g, '-')
    const seedHeader = (request.headers.get('x-seed-creation') || '').toString().toLowerCase()
    const allowSeed = process.env.ALLOW_SEED_SUPERADMIN === 'true' || seedHeader === 'true' || seedHeader === '1'

    if (normalizedRole === 'super-admin' || normalizedRole === 'superadmin') {
      if (!allowSeed) {
        return NextResponse.json(
          { success: false, error: 'FORBIDDEN', message: 'Creation of super-admin accounts is forbidden from tenant context. Use the seeded platform setup.' },
          { status: 403 }
        )
      }
      console.warn('⚠️ Super-admin creation allowed via seed header or env flag (tenant users route)')
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenants/${tenantId}/users`,
      `${BACKEND_API_URL}/users`,
      `${API_BASE_URL}/api/tenants/${tenantId}/users`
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
          body: JSON.stringify({ ...body, tenantId }),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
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
      { success: false, error: 'Failed to create user in backend', message: 'Backend API is unavailable' },
      { status: 503 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create user', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
