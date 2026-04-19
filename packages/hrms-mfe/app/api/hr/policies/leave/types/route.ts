import { NextRequest, NextResponse } from 'next/server'

import { leaveTypeCreateAttempts } from '@/lib/hr-leave-type-upstream'
import { getTenantIdFromRequest, resolveAuthorizationForUpstream } from '@/lib/api-route-helpers'

/** POST /api/hr/policies/leave/types — create leave type (proxies to HR backend). */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const attempts = leaveTypeCreateAttempts(body)

    const authHeader = resolveAuthorizationForUpstream(request)
    const tenantId = getTenantIdFromRequest(request)

    let lastStatus = 503
    let lastBody = ''

    for (const { url: backendUrl, payload } of attempts) {
      try {
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { Authorization: authHeader } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
          },
          body: JSON.stringify(payload),
          credentials: 'include',
          signal: AbortSignal.timeout(20_000),
        })
        lastStatus = response.status
        const text = await response.text()
        lastBody = text.slice(0, 800)

        if (response.ok) {
          let data: unknown = {}
          try {
            data = text ? JSON.parse(text) : {}
          } catch {
            data = { raw: text }
          }
          const rec = data as Record<string, unknown>
          const inner = rec.data ?? data
          return NextResponse.json({
            success: true,
            data: inner,
            message: (rec.message as string) || 'Leave type created',
          })
        }
      } catch {
        continue
      }
    }

    const hint =
      lastStatus === 404
        ? 'hr-service returned 404 for every tried route. Implement a create endpoint (e.g. POST /api/hr/policies/leave/types or POST /api/hr/policies/leave with a documented body), then match it here.'
        : undefined

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create leave type on backend',
        message: lastBody || 'No upstream endpoint accepted the request.',
        status: lastStatus,
        ...(hint ? { hint } : {}),
      },
      { status: lastStatus >= 400 ? lastStatus : 503 }
    )
  } catch (error) {
    console.error('[policies/leave/types] POST', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create leave type', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
