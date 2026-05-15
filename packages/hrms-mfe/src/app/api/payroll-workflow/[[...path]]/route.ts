/**
 * Proxy: browser → /api/payroll-workflow/* → gateway /api/payroll-workflow/* (Bearer + X-Tenant-Id + optional X-Company-Id).
 */
import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import {
  getTenantIdFromRequest,
  resolveAuthorizationForUpstream,
} from '@/lib/api-route-helpers'
import { shouldPassthroughGatewayClientStatus } from '@/lib/gateway-passthrough-status'

export const runtime = 'nodejs'

const TIMEOUT_MS = 28_000

function buildPayrollWorkflowUrl(base: string, tail: string, search: string): string {
  const normalizedBase = base.replace(/\/+$/, '')
  const withApiSuffix =
    normalizedBase.endsWith('/api') || normalizedBase.endsWith('/api/')
      ? normalizedBase.replace(/\/+$/, '')
      : `${normalizedBase}/api`
  return `${withApiSuffix}/payroll-workflow/${tail}${search}`
}

function forwardHeaders(req: NextRequest, method: string): Record<string, string> {
  const h: Record<string, string> = {}
  const m = method.toUpperCase()
  if (m !== 'GET' && m !== 'HEAD' && m !== 'OPTIONS') {
    const ct = req.headers.get('content-type')
    h['Content-Type'] = ct && ct.trim() ? ct : 'application/json'
  }
  const auth = resolveAuthorizationForUpstream(req)
  if (auth) h.Authorization = auth
  let tid =
    req.headers.get('x-tenant-id') ||
    req.headers.get('X-Tenant-Id') ||
    getTenantIdFromRequest(req)
  if (tid) h['X-Tenant-Id'] = tid
  const company =
    req.headers.get('x-company-id') || req.headers.get('X-Company-Id')
  if (company) h['X-Company-Id'] = company
  const ifMatch = req.headers.get('if-match') || req.headers.get('If-Match')
  if (ifMatch) h['If-Match'] = ifMatch
  return h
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

  const candidates: string[] = []
  if (BACKEND) {
    candidates.push(buildPayrollWorkflowUrl(BACKEND, tail, search))
  }
  if (API_BASE) {
    candidates.push(buildPayrollWorkflowUrl(API_BASE, tail, search))
  }

  if (candidates.length === 0) {
    return NextResponse.json(
      {
        success: false,
        code: 'PAYROLL_WORKFLOW_PROXY_CONFIG',
        message: 'API base URL is not configured',
      },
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
      if (shouldPassthroughGatewayClientStatus(res.status)) {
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
      code: 'PAYROLL_WORKFLOW_UPSTREAM',
      message: 'Payroll workflow service unavailable',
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
