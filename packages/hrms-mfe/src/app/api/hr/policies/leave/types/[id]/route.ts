import { NextRequest, NextResponse } from 'next/server'

import { leaveTypeUpdateAttempts } from '@/lib/hr-leave-type-upstream'
import { getTenantIdFromRequest, resolveAuthorizationForUpstream } from '@/lib/api-route-helpers'

/** PUT /api/hr/policies/leave/types/:id — update leave type (proxies to HR backend). */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    if (!id || id === 'new') {
      return NextResponse.json(
        { success: false, error: 'Invalid id', message: 'Use POST /api/hr/policies/leave/types to create.' },
        { status: 400 }
      )
    }

    const body = await request.json()
    const attempts = leaveTypeUpdateAttempts(id, body)

    const authHeader = resolveAuthorizationForUpstream(request)
    const tenantId = getTenantIdFromRequest(request)

    let lastStatus = 503
    let lastBody = ''

    for (const { url: backendUrl, payload } of attempts) {
      try {
        const response = await fetch(backendUrl, {
          method: 'PUT',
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
            message: (rec.message as string) || 'Leave type updated',
          })
        }
      } catch {
        continue
      }
    }

    const hint =
      lastStatus === 404
        ? 'hr-service returned 404 for every tried route. Implement PUT on your leave-type resource and align leaveTypeUpdateAttempts() in hr-leave-type-upstream.ts.'
        : undefined

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update leave type on backend',
        message: lastBody || 'No upstream endpoint accepted the request.',
        status: lastStatus,
        ...(hint ? { hint } : {}),
      },
      { status: lastStatus >= 400 ? lastStatus : 503 }
    )
  } catch (error) {
    console.error('[policies/leave/types/:id] PUT', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update leave type', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
