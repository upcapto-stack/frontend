import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiUrl, getBackendApiBaseUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const BACKEND_API_URL = getBackendApiUrl()
const API_BASE_URL = getBackendApiBaseUrl()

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

function getEmployeeIdFromToken(token: string): string | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw)
    return p?.employeeId ?? p?.employee_id ?? p?.sub ?? null
  } catch {
    return null
  }
}

/**
 * POST /api/attendance/track-location
 * 
 * PURPOSE: Check if employee is within geofence, handle grace period
 * 
 * FRONTEND CALLS THIS: Every 30 seconds when employee is clocked in
 * 
 * REQUEST BODY:
 * {
 *   latitude: number,
 *   longitude: number
 * }
 * 
 * EXPECTED BACKEND RESPONSE:
 * {
 *   success: true,
 *   data: {
 *     action: 'none' | 'warning' | 'logout',
 *     withinGeofence: boolean,
 *     gracePeriodRemaining?: number,  // minutes
 *     distance?: number,              // meters
 *     message?: string
 *   }
 * }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}))
    const { latitude, longitude } = body

    if (latitude == null || longitude == null) {
      return NextResponse.json(
        { success: false, error: 'latitude and longitude are required' },
        { status: 400 }
      )
    }

    // Get auth headers
    const authFromHeader = request.headers.get('authorization')
    const token = request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
    
    if (!authFromHeader && !token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', message: 'Login required to track location.' },
        { status: 401 }
      )
    }

    const authHeader = authFromHeader || (token ? `Bearer ${token}` : '')
    let tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    if (!tenantId && token) tenantId = getTenantFromToken(token)
    
    const employeeId = token ? getEmployeeIdFromToken(authHeader.replace(/^Bearer\s+/i, '')) : null

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(authHeader ? { Authorization: authHeader } : {}),
      ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
    }

    const payload = {
      latitude: Number(latitude),
      longitude: Number(longitude),
      timestamp: Date.now(),
      ...(employeeId ? { employeeId } : {}),
    }

    // Try multiple backend endpoint paths
    const backendEndpoints = [
      `${BACKEND_API_URL}/attendance/track-location`,
      `${BACKEND_API_URL}/hr/attendance/track-location`,
      `${BACKEND_API_URL}/api/attendance/track-location`,
      `${API_BASE_URL}/api/attendance/track-location`,
      `${API_BASE_URL}/api/hr/attendance/track-location`,
    ].filter(url => url && url.startsWith('http'))

    let lastError: string | null = null

    for (const url of backendEndpoints) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers,
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(10000),
          cache: 'no-store',
        })

        if (res.ok) {
          const data = await res.json()
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            message: data.message ?? 'Location tracked successfully'
          })
        }

        // If 4xx error, capture and continue
        if (res.status >= 400 && res.status < 500) {
          const errData = await res.json().catch(() => ({}))
          lastError = errData.message || errData.error || `Error ${res.status}`
        }
      } catch (e) {
        lastError = e instanceof Error ? e.message : 'Network error'
        continue
      }
    }

    // Backend not available or endpoint doesn't exist
    // Return safe default (within geofence) so UI doesn't break
    // This allows graceful degradation when backend doesn't support track-location
    console.warn('[track-location] Backend endpoint not available, returning safe default. Last error:', lastError)
    
    return NextResponse.json({
      success: true,
      data: {
        action: 'none',
        withinGeofence: true,
        message: 'Geofence tracking: backend endpoint not configured. Assuming within geofence.',
        _debug: {
          backendAvailable: false,
          hint: 'Configure POST /api/attendance/track-location on backend for geofence tracking',
          lastError,
        }
      }
    })

  } catch (error) {
    console.error('[track-location] Error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Track location failed',
        message: error instanceof Error ? error.message : 'Internal server error'
      },
      { status: 500 }
    )
  }
}
