import { NextRequest, NextResponse } from 'next/server'

function getToken(request: NextRequest): string | null {
  return request.cookies.get('access_token')?.value ||
         request.cookies.get('auth-token')?.value ||
         request.headers.get('authorization')?.replace('Bearer ', '') ||
         null
}

/**
 * Empty PlatformSettings — NESTED shape, matching super-admin.types.ts.
 * SettingsTab reads settings.general.platformName / .features.maintenanceMode etc.
 * A flat shape would crash the form on first render.
 */
const DEFAULT_SETTINGS = {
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
 * GET /api/settings - return defaults immediately.
 *
 * The backend doesn't expose a platform-settings endpoint yet. Previously
 * the BFF probed 3 URLs with 10s timeout each (max ~30s before falling
 * back). That made the settings tab feel broken even though the result
 * was eventually the empty payload. Now we just return defaults instantly
 * — when backend ships a settings endpoint, fetch can be re-introduced.
 */
export async function GET(request: NextRequest) {
  const token = getToken(request)
  if (!token) {
    return NextResponse.json(
      { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
      { status: 401 }
    )
  }
  return NextResponse.json({ success: true, ...DEFAULT_SETTINGS })
}

/**
 * PATCH /api/settings - echo the body back without persistence.
 *
 * Matches super-admin-api.updatePlatformSettings() which sends PATCH.
 * No backend endpoint exists yet, so the UI's save button returns success
 * but the change is lost on refresh. Will be wired to the real endpoint
 * when backend ships /admin/v1/settings.
 */
export async function PATCH(request: NextRequest) {
  const token = getToken(request)
  if (!token) {
    return NextResponse.json(
      { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
      { status: 401 }
    )
  }
  const body = await request.json().catch(() => ({}))
  return NextResponse.json({ success: true, ...body })
}
