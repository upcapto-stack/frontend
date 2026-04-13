/**
 * Fallback JTS proxy — forwards any /api/jts/* path not handled by a more specific route
 * (e.g. /tasks/summary/me, /tasks/:id/accept, /analytics, /approvals/pending).
 *
 * Production: enables same-origin / cookie-friendly access without exposing JTS host to the browser.
 */
import { NextRequest, NextResponse } from 'next/server'
import { resolveJtsBaseUrl } from '@etelios/shared/lib/jts'
import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { resolveAuthorizationForUpstream } from '@/lib/api-route-helpers'

export const runtime = 'nodejs'

const TIMEOUT_MS = 28_000

/**
 * After a 404, try the next upstream URL. Shared gateways often mount JTS under a different
 * prefix; the first hit may be hr-service or another app returning generic JSON/HTML 404
 * (not always `ROUTE_NOT_FOUND`), which would incorrectly stop the chain.
 */
function shouldTryNextJtsCandidate(status: number): boolean {
  return status === 404
}

/** Same as tasks proxy — try dedicated JTS host before shared API gateway candidates. */
function getExplicitJtsUpstreamBases(): string[] {
  const raw =
    process.env.JTS_API_URL?.trim() ||
    process.env.NEXT_PUBLIC_JTS_API_URL?.trim() ||
    ''
  if (!raw) return []
  const normalized = resolveJtsBaseUrl(raw).replace(/\/+$/, '')
  if (!normalized || normalized.includes('undefined')) return []
  const bases = new Set<string>([normalized])
  if (!normalized.endsWith('/api')) {
    bases.add(`${normalized}/api`)
  }
  return [...bases]
}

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

/** Avoid fetch() back to this Next app when API_BASE_URL was mis-set to the HRMS dev origin (infinite proxy loop). */
function sameOriginAsRequest(req: NextRequest, absoluteUrl: string): boolean {
  try {
    const incoming = new URL(req.url)
    const target = new URL(absoluteUrl)
    return incoming.hostname === target.hostname && incoming.port === target.port
  } catch {
    return false
  }
}

function addGatewayJtsCandidates(
  req: NextRequest,
  add: (u: string) => void,
  base: string,
  search: string,
  tail: string
): void {
  if (!base || base.includes('undefined')) return
  const paths = [
    `/v1/jts/${tail}${search}`,
    `/jts/${tail}${search}`,
    `/jts-service/jts/${tail}${search}`,
    `/v1/jts-service/jts/${tail}${search}`,
    `/hrms/jts/${tail}${search}`,
    `/hr/jts/${tail}${search}`,
  ]
  for (const p of paths) {
    const u = `${base.replace(/\/+$/, '')}${p}`
    if (!sameOriginAsRequest(req, u)) add(u)
  }
}

async function proxy(req: NextRequest, pathSegments: string[]): Promise<NextResponse> {
  const BACKEND = getBackendApiUrl()
  const API_BASE = getApiBaseUrl().replace(/\/+$/, '')
  const tail = pathSegments.join('/')
  const search = new URL(req.url).search || ''
  const method = req.method.toUpperCase()

  const body =
    method === 'GET' || method === 'HEAD' || method === 'OPTIONS'
      ? undefined
      : await req.arrayBuffer()

  const seen = new Set<string>()
  const candidates: string[] = []
  const add = (u: string) => {
    if (seen.has(u)) return
    seen.add(u)
    candidates.push(u)
  }

  for (const base of getExplicitJtsUpstreamBases()) {
    const v1 = `${base.replace(/\/+$/, '')}/v1/jts/${tail}${search}`
    const plain = `${base.replace(/\/+$/, '')}/jts/${tail}${search}`
    if (!sameOriginAsRequest(req, v1)) add(v1)
    if (!sameOriginAsRequest(req, plain)) add(plain)
  }

  /**
   * Try `/v1/jts/...` before `/jts/...` — some gateways route unversioned `/api/jts/*` to hr-service while
   * JTS lives under `/api/v1/jts/*`. Skip URLs that target this same Next origin (misconfigured env).
   */
  if (BACKEND) {
    addGatewayJtsCandidates(req, add, BACKEND, search, tail)
    if (!BACKEND.endsWith('/api')) {
      const u = `${BACKEND.replace(/\/+$/, '')}/api/jts/${tail}${search}`
      if (!sameOriginAsRequest(req, u)) add(u)
    }
    const root = BACKEND.replace(/\/api\/?$/, '')
    if (root && root !== BACKEND) {
      addGatewayJtsCandidates(req, add, root, search, tail)
    }
  }
  if (API_BASE) {
    const apiPrefix = API_BASE.endsWith('/api') ? API_BASE : `${API_BASE}/api`
    addGatewayJtsCandidates(req, add, apiPrefix, search, tail)
    const apiRoot = apiPrefix.replace(/\/api\/?$/, '')
    if (apiRoot && apiRoot !== apiPrefix) {
      addGatewayJtsCandidates(req, add, apiRoot, search, tail)
    }
  }

  if (candidates.length === 0) {
    return NextResponse.json(
      {
        success: false,
        code: 'JTS_PROXY_CONFIG',
        message:
          'No JTS upstream URLs to try. Set API_BASE_URL / NEXT_PUBLIC_API_BASE_URL to your API gateway (not this HRMS app URL), or set JTS_API_URL to the jts-service base. If API_BASE_URL is localhost:3002, it is wrong for server-side proxy.',
      },
      { status: 503 }
    )
  }

  let lastStatus = 502
  let lastRouteNotFound: { buf: ArrayBuffer; ct: string } | null = null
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

      // Preserve business/auth errors — but 404 ROUTE_NOT_FOUND often means wrong mount; try next URL.
      if ([400, 401, 403, 404, 409, 422, 429].includes(res.status)) {
        const buf = await res.arrayBuffer()
        const ct = res.headers.get('content-type') || 'application/json'
        if (shouldTryNextJtsCandidate(res.status)) {
          lastRouteNotFound = { buf, ct }
          continue
        }
        return new NextResponse(buf, {
          status: res.status,
          headers: { 'Content-Type': ct },
        })
      }
    } catch {
      continue
    }
  }

  if (lastRouteNotFound) {
    const ct = lastRouteNotFound.ct || 'application/json'
    try {
      const text = new TextDecoder().decode(lastRouteNotFound.buf)
      const j = JSON.parse(text) as Record<string, unknown>
      const svc = String(j?.service || '').toLowerCase()
      const p = String(j?.path || '')
      if (svc === 'hr-service' && p.includes('/jts/')) {
        return NextResponse.json(
          {
            success: false,
            code: 'JTS_NOT_MOUNTED_ON_API_BASE',
            message:
              'This API gateway (hr-service) does not expose JTS on the paths we tried. Point API_BASE_URL at a gateway that includes jts-service, or set JTS_API_URL / NEXT_PUBLIC_JTS_API_URL to the JTS base URL (same host you use when calling JTS directly).',
            path: p || undefined,
            triedProxy: true,
          },
          { status: 404, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
        )
      }
    } catch {
      /* return raw body */
    }
    return new NextResponse(lastRouteNotFound.buf, {
      status: 404,
      headers: { 'Content-Type': ct },
    })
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
      code: 'JTS_UPSTREAM',
      message: 'JTS service unavailable',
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
