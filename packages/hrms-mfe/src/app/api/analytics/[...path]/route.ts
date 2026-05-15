import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiUrl, getApiBaseUrl } from '@/lib/api-config-helper'
import { getTenantIdFromRequest, resolveAuthorizationForUpstream } from '@/lib/api-route-helpers'

export const runtime = 'nodejs'

type Ctx = { params: Promise<{ path?: string[] }> }

async function proxy(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  const tail = (path ?? []).join('/')
  if (!tail) {
    return NextResponse.json({ success: false, message: 'Missing analytics path' }, { status: 400 })
  }

  const method = req.method.toUpperCase()
  const search = new URL(req.url).search || ''
  const body =
    method === 'GET' || method === 'HEAD' || method === 'OPTIONS' ? undefined : await req.arrayBuffer()

  const auth = resolveAuthorizationForUpstream(req)
  const tenantId = getTenantIdFromRequest(req)
  if (!auth || !tenantId) {
    return NextResponse.json(
      {
        success: false,
        message: 'Authentication or tenant context missing',
      },
      { status: 401 }
    )
  }

  const BACKEND = getBackendApiUrl().replace(/\/+$/, '')
  const API_BASE = getApiBaseUrl().replace(/\/+$/, '')
  const candidates = [...new Set([
    BACKEND ? `${BACKEND}/analytics/${tail}${search}` : '',
    API_BASE ? `${API_BASE}/api/analytics/${tail}${search}` : '',
  ].filter(Boolean))]

  if (candidates.length === 0) {
    return NextResponse.json(
      { success: false, message: 'API base URL is not configured' },
      { status: 503 }
    )
  }

  let lastStatus = 502
  for (const url of candidates) {
    try {
      const res = await fetch(url, {
        method,
        headers: {
          ...(method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS'
            ? { 'Content-Type': req.headers.get('content-type') || 'application/json' }
            : {}),
          Authorization: auth,
          'X-Tenant-Id': tenantId,
        },
        body: body && body.byteLength > 0 ? body : undefined,
        signal: AbortSignal.timeout(20_000),
      })
      lastStatus = res.status
      const buf = await res.arrayBuffer()
      const ct = res.headers.get('content-type') || 'application/json'
      return new NextResponse(buf, { status: res.status, headers: { 'Content-Type': ct } })
    } catch {
      // try next endpoint
    }
  }

  return NextResponse.json(
    { success: false, message: 'Analytics service unavailable' },
    { status: lastStatus || 503 }
  )
}

export async function GET(req: NextRequest, ctx: Ctx) {
  return proxy(req, ctx)
}
export async function POST(req: NextRequest, ctx: Ctx) {
  return proxy(req, ctx)
}
export async function PUT(req: NextRequest, ctx: Ctx) {
  return proxy(req, ctx)
}
export async function PATCH(req: NextRequest, ctx: Ctx) {
  return proxy(req, ctx)
}
export async function DELETE(req: NextRequest, ctx: Ctx) {
  return proxy(req, ctx)
}
