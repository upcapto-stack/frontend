/**
 * Proxy for notification service paths: GET/PATCH/PUT/POST `/api/v1/notifications/*` → backend.
 * Browser uses same-origin `/api` + `/v1/notifications/...` (see jtsClient); this route catches the composed URL.
 */
import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { resolveAuthorizationForUpstream } from '@/lib/api-route-helpers'

export const runtime = 'nodejs'

const TIMEOUT_MS = 28_000

function forwardHeaders(req: NextRequest): Record<string, string> {
  const h: Record<string, string> = {
    'Content-Type': req.headers.get('content-type') || 'application/json',
  }
  const auth = resolveAuthorizationForUpstream(req)
  if (auth) h.Authorization = auth
  const tid = req.headers.get('x-tenant-id') || req.headers.get('X-Tenant-Id')
  if (tid) h['X-Tenant-Id'] = tid
  return h
}

async function proxy(req: NextRequest, pathSegments: string[]): Promise<NextResponse> {
  const BACKEND = getBackendApiUrl().replace(/\/+$/, '')
  const API_BASE = getApiBaseUrl().replace(/\/+$/, '')
  const tail = pathSegments.join('/')
  const suffix = tail ? `/${tail}` : ''
  const search = new URL(req.url).search || ''
  const method = req.method.toUpperCase()

  const body =
    method === 'GET' || method === 'HEAD' || method === 'OPTIONS'
      ? undefined
      : await req.arrayBuffer()

  const candidates: string[] = []
  if (BACKEND) {
    candidates.push(`${BACKEND}/v1/notifications${suffix}${search}`)
    candidates.push(`${BACKEND}/hrms/v1/notifications${suffix}${search}`)
    candidates.push(`${BACKEND}/notifications${suffix}${search}`)
    if (!BACKEND.endsWith('/api')) {
      candidates.push(`${BACKEND}/api/v1/notifications${suffix}${search}`)
    }
  }
  if (API_BASE) {
    const apiPrefix = API_BASE.endsWith('/api') ? API_BASE : `${API_BASE}/api`
    candidates.push(`${apiPrefix}/v1/notifications${suffix}${search}`)
    candidates.push(`${apiPrefix}/hrms/v1/notifications${suffix}${search}`)
  }

  if (candidates.length === 0) {
    return NextResponse.json(
      { success: false, code: 'NOTIFICATIONS_PROXY_CONFIG', message: 'API base URL is not configured' },
      { status: 503 }
    )
  }

  let lastStatus = 502
  for (const url of candidates) {
    try {
      const res = await fetch(url, {
        method,
        headers: forwardHeaders(req),
        body: body && body.byteLength > 0 ? body : undefined,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      lastStatus = res.status
      if (res.ok || res.status === 201 || res.status === 204) {
        const buf = await res.arrayBuffer()
        const ct = res.headers.get('content-type') || 'application/json'
        return new NextResponse(buf, {
          status: res.status,
          headers: { 'Content-Type': ct },
        })
      }

      if ([400, 401, 403, 404, 409, 422, 429].includes(res.status)) {
        const buf = await res.arrayBuffer()
        const ct = res.headers.get('content-type') || 'application/json'
        return new NextResponse(buf, {
          status: res.status,
          headers: { 'Content-Type': ct },
        })
      }
    } catch {
      continue
    }
  }

  const status =
    process.env.NODE_ENV === 'production'
      ? 502
      : lastStatus >= 400 && lastStatus < 600
        ? lastStatus
        : 502

  return NextResponse.json(
    {
      success: false,
      code: 'NOTIFICATIONS_UPSTREAM',
      message: 'Notification service unavailable',
    },
    { status }
  )
}

type Ctx = { params: Promise<{ path?: string[] }> }

export async function GET(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}

export async function POST(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}

export async function PUT(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}

export async function PATCH(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}

export async function DELETE(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}
