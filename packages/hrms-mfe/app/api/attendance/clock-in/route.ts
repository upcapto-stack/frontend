import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/attendance/clock-in
 * HRMS MFE proxy: forwards to shell's clock-in API so that when the attendance page is opened
 * from HRMS (e.g. port 3002 or production HRMS URL), check-in still hits the correct endpoint.
 *
 * Production: Set NEXT_PUBLIC_SHELL_URL in HRMS MFE env to the shell app URL (e.g. same as
 * CodeBuild/ECS parameter /etelios/frontend/NEXT_PUBLIC_SHELL_URL). Example:
 *   NEXT_PUBLIC_SHELL_URL=https://app.yourcompany.com
 * Then this proxy will call https://app.yourcompany.com/api/attendance/clock-in
 */
const CLOCK_IN_TIMEOUT_MS = 20000

function getShellUrlForServer(): string {
  const raw = process.env.NEXT_PUBLIC_SHELL_URL?.trim() || ''
  if (!raw) {
    if (process.env.NODE_ENV === 'production') {
      console.error('❌ [HRMS clock-in] NEXT_PUBLIC_SHELL_URL is not set. Required in production for attendance check-in.')
    }
    return process.env.NODE_ENV === 'production' ? '' : 'http://localhost:3000'
  }
  if (raw.includes('$(') || raw.includes('${')) {
    if (process.env.NODE_ENV === 'production') {
      console.error('❌ [HRMS clock-in] NEXT_PUBLIC_SHELL_URL looks like an unresolved placeholder.')
    }
    return process.env.NODE_ENV === 'production' ? '' : 'http://localhost:3000'
  }
  return raw.replace(/\/+$/, '')
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}))
    const { latitude, longitude, employeeId, selfie, location, ...rest } = body as Record<string, unknown>

    if (latitude == null || longitude == null) {
      return NextResponse.json(
        { success: false, error: 'latitude and longitude are required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    const shellBase = getShellUrlForServer()
    if (!shellBase) {
      return NextResponse.json(
        {
          success: false,
          error: 'Clock-in not configured',
          message: 'NEXT_PUBLIC_SHELL_URL is not set. Set it to the shell app URL (e.g. https://app.example.com) for attendance check-in.',
        },
        { status: 503 }
      )
    }
    const clockInUrl = `${shellBase}/api/attendance/clock-in`
    const authHeader = request.headers.get('authorization')
    const tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id')
    const cookie = request.headers.get('cookie')

    // Shell expects: latitude, longitude, notes?, timestamp?, photo? (backend derives user from JWT)
    const payload = {
      latitude: Number(latitude),
      longitude: Number(longitude),
      notes: (rest.notes as string) ?? 'Punch in from HRMS attendance',
      timestamp: (rest.timestamp as number) ?? Date.now(),
      ...(typeof selfie === 'string' && selfie ? { photo: selfie } : {}),
      ...(rest.accuracy != null ? { accuracy: Number(rest.accuracy) } : {}),
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(authHeader ? { Authorization: authHeader } : {}),
      ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      ...(cookie ? { Cookie: cookie } : {}),
    }

    const response = await fetch(clockInUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      credentials: 'include',
      signal: AbortSignal.timeout(CLOCK_IN_TIMEOUT_MS),
      cache: 'no-store',
    })

    const data = await response.json().catch(() => ({ error: 'Invalid JSON from shell' }))
    return NextResponse.json(data, { status: response.status })
  } catch (error) {
    console.error('[HRMS POST /api/attendance/clock-in] Proxy to shell failed:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Clock-in service unavailable',
        message: error instanceof Error ? error.message : 'No response received from server.',
      },
      { status: 503 }
    )
  }
}
