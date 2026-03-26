import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

/**
 * POST /api/tasks/:id/accept — proxy to JTS accept (Shell workforceApi)
 */
export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params
  if (!id) {
    return NextResponse.json({ success: false, message: 'Task id required' }, { status: 400 })
  }

  const base = API_BASE_URL.replace(/\/+$/, '')
  const possibleEndpoints = [
    `${BACKEND_API_URL}/jts/tasks/${encodeURIComponent(id)}/accept`,
    `${base}/jts/tasks/${encodeURIComponent(id)}/accept`,
    `${base}/api/jts/tasks/${encodeURIComponent(id)}/accept`,
  ].filter((u) => u.startsWith('http'))

  if (possibleEndpoints.length === 0) {
    return NextResponse.json(
      { success: false, error: 'MISSING_API_BASE', message: 'API base URL not configured' },
      { status: 503 }
    )
  }

  let body: unknown = {}
  try {
    body = await request.json()
  } catch {
    /* optional body */
  }

  for (const url of possibleEndpoints) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(request.headers.get('authorization') && {
            Authorization: request.headers.get('authorization')!,
          }),
          ...(request.headers.get('x-tenant-id') && {
            'X-Tenant-Id': request.headers.get('x-tenant-id')!,
          }),
        },
        body: JSON.stringify(body),
        credentials: 'include',
        signal: AbortSignal.timeout(15000),
      })
      const payload = await res.json().catch(() => ({}))
      if (res.ok) {
        return NextResponse.json({ success: true, data: payload.data ?? payload })
      }
    } catch {
      continue
    }
  }

  const msg =
    process.env.NODE_ENV === 'production'
      ? 'Unable to complete action. Try again later.'
      : 'JTS accept request failed'
  return NextResponse.json({ success: false, error: 'ACCEPT_FAILED', message: msg }, { status: 502 })
}
