import { NextRequest, NextResponse } from 'next/server'

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000').replace(/\/+$/, '')
const BACKEND = API_BASE.endsWith('/api') ? API_BASE : `${API_BASE}/api`

function getToken(request: NextRequest): string | null {
  return request.cookies.get('access_token')?.value ||
         request.cookies.get('auth-token')?.value ||
         request.headers.get('authorization')?.replace('Bearer ', '') ||
         null
}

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
 * Empty PlatformSettings — matches the nested shape in super-admin.types.ts
 * so SettingsTab can read settings.general.platformName / .features.maintenanceMode / etc.
 * without crashing on undefined access.
 */
const EMPTY_SETTINGS = {
  general: {
    platformName: 'Etelios HRMS',
    supportEmail: '',
    timezone: 'Asia/Kolkata',
  },
  features: {
    maintenanceMode: false,
    allowRegistration: true,
    emailNotifications: true,
  },
  integrations: {
    smtpHost: '',
    smtpPort: 587,
  },
  branding: {
    primaryColor: '#3b82f6',
    logoUrl: '',
  },
}

/**
 * GET /api/settings - platform settings. Falls back to defaults if backend
 * doesn't expose a platform-settings endpoint (returns 404 or any error).
 */
export async function GET(request: NextRequest) {
  const token = getToken(request)
  if (!token) {
    return NextResponse.json(
      { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
      { status: 401 }
    )
  }
  const tenantId = getTenantFromToken(token)
  const endpoints = [
    `${BACKEND}/admin/v1/settings`,
    `${BACKEND}/admin/settings`,
    `${BACKEND}/settings`,
  ]

  for (const url of endpoints) {
    try {
      const res = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
        },
        credentials: 'include',
        signal: AbortSignal.timeout(10000),
      })
      if (res.ok) {
        const body = await res.json()
        const inner = body && typeof body === 'object' && 'data' in body && !('error' in body) ? body.data : body
        // Spread the nested PlatformSettings at the top level so the consumer
        // reads result.general.X directly (API client does not unwrap).
        return NextResponse.json({ success: true, ...inner })
      }
      if (res.status === 404) continue
    } catch {
      continue
    }
  }
  // Backend doesn't expose platform settings — return defaults so the
  // settings tab renders editable fields instead of showing an error.
  return NextResponse.json({ success: true, ...EMPTY_SETTINGS })
}
