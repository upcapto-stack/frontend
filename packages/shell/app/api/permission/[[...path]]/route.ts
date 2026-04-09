/**
 * Shell proxy: /api/permission/* → gateway permission service (Bearer + X-Tenant-Id + If-Match).
 * Mirrors HRMS MFE behaviour for apps hosted on shell origin.
 */
import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'
import { buildShellUpstreamAuth } from '@/lib/shell-upstream-auth'

export const runtime = 'nodejs'

const TIMEOUT_MS = 28_000

function forwardHeaders(req: NextRequest, method: string): Record<string, string> {
  const h: Record<string, string> = {}
  const m = method.toUpperCase()
  if (m !== 'GET' && m !== 'HEAD' && m !== 'OPTIONS') {
    const ct = req.headers.get('content-type')
    h['Content-Type'] = ct && ct.trim() ? ct : 'application/json'
  }
  const { authHeader, tenantId } = buildShellUpstreamAuth(req)
  if (authHeader) h.Authorization = authHeader
  if (tenantId) h['X-Tenant-Id'] = tenantId
  const ifMatch = req.headers.get('if-match') || req.headers.get('If-Match')
  if (ifMatch) h['If-Match'] = ifMatch
  return h
}

async function proxy(req: NextRequest, pathSegments: string[]): Promise<NextResponse> {
  const BACKEND = getBackendApiUrl()
  const API_BASE = getBackendApiBaseUrl().replace(/\/+$/, '')
  const tail = pathSegments.join('/')
  const search = new URL(req.url).search || ''
  const method = req.method.toUpperCase()

  const body =
    method === 'GET' || method === 'HEAD' || method === 'OPTIONS'
      ? undefined
      : await req.arrayBuffer()

  const candidates: string[] = []
  if (BACKEND) {
    candidates.push(`${BACKEND}/permission/${tail}${search}`)
    candidates.push(`${BACKEND}/api/permission/${tail}${search}`)
  }
  if (API_BASE) {
    const base = API_BASE.endsWith('/api') ? API_BASE : `${API_BASE}/api`
    candidates.push(`${base}/permission/${tail}${search}`)
  }

  if (candidates.length === 0) {
    return NextResponse.json(
      { success: false, code: 'PERMISSION_PROXY_CONFIG', message: 'API base URL is not configured' },
      { status: 503 }
    )
  }

  let lastStatus = 502
  for (const url of candidates) {
    try {
      const res = await fetch(url, {
        method,
        headers: forwardHeaders(req, method),
        body: body && body.byteLength > 0 ? body : undefined,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      lastStatus = res.status
      if (res.ok || res.status === 201 || res.status === 204) {
        const buf = await res.arrayBuffer()
        const ct = res.headers.get('content-type') || 'application/json'
        const out = new NextResponse(buf, {
          status: res.status,
          headers: { 'Content-Type': ct },
        })
        const etag = res.headers.get('etag')
        if (etag) out.headers.set('ETag', etag)
        return out
      }
      if ([400, 401, 403, 404, 409, 412, 422, 429].includes(res.status)) {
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

  return NextResponse.json(
    {
      success: false,
      code: 'PERMISSION_UPSTREAM',
      message: 'Permission service unavailable',
    },
    { status: process.env.NODE_ENV === 'production' ? 502 : lastStatus }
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
