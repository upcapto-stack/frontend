import { NextRequest, NextResponse } from 'next/server'
import { normalizeTenantIdForUpstream } from '@etelios/shared'
import { getBackendApiUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const BACKEND_API_URL = getBackendApiUrl()

function buildForwardHeaders(request: NextRequest): HeadersInit {
  const headers: Record<string, string> = {
    Accept: 'application/json',
  }
  const ct = request.headers.get('content-type')
  if (ct) headers['Content-Type'] = ct
  else if (request.method !== 'GET' && request.method !== 'HEAD') {
    headers['Content-Type'] = 'application/json'
  }
  const auth = request.headers.get('authorization')
  if (auth) headers.Authorization = auth
  const tid = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id')
  if (tid) headers['X-Tenant-Id'] = normalizeTenantIdForUpstream(tid)
  const cookie = request.headers.get('cookie')
  if (cookie) headers.Cookie = cookie
  return headers
}

async function proxy(
  request: NextRequest,
  params: Promise<{ path?: string[] }>
): Promise<NextResponse> {
  const { path: segments = [] } = await params
  const suffix = segments.length ? '/' + segments.map(encodeURIComponent).join('/') : ''
  const qs = request.nextUrl.searchParams.toString()
  const q = qs ? `?${qs}` : ''
  if (!BACKEND_API_URL.startsWith('http')) {
    return NextResponse.json(
      { success: false, message: 'Backend URL is not configured' },
      { status: 503 }
    )
  }
  const target = `${BACKEND_API_URL}/real-users${suffix}${q}`
  const init: RequestInit = {
    method: request.method,
    headers: buildForwardHeaders(request),
    credentials: 'include',
    signal: AbortSignal.timeout(25_000),
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    init.body = await request.text()
  }
  const res = await fetch(target, init)
  const text = await res.text()
  const outHeaders = new Headers()
  const ct = res.headers.get('content-type')
  if (ct) outHeaders.set('Content-Type', ct)
  return new NextResponse(text, { status: res.status, headers: outHeaders })
}

export async function GET(request: NextRequest, ctx: { params: Promise<{ path?: string[] }> }) {
  return proxy(request, ctx.params)
}

export async function POST(request: NextRequest, ctx: { params: Promise<{ path?: string[] }> }) {
  return proxy(request, ctx.params)
}

export async function PUT(request: NextRequest, ctx: { params: Promise<{ path?: string[] }> }) {
  return proxy(request, ctx.params)
}

export async function PATCH(request: NextRequest, ctx: { params: Promise<{ path?: string[] }> }) {
  return proxy(request, ctx.params)
}

export async function DELETE(request: NextRequest, ctx: { params: Promise<{ path?: string[] }> }) {
  return proxy(request, ctx.params)
}
