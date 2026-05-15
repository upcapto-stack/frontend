import { NextRequest, NextResponse } from 'next/server'

function getApiBaseUrl(): string {
  const base =
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    ''
  return (base || '').trim().replace(/\/+$/, '')
}

function getBackendApiUrl(): string {
  const base = getApiBaseUrl()
  if (!base) return ''
  if (base.endsWith('/api')) return base
  return `${base}/api`
}

function extractBearerFromRequest(req: NextRequest): string | null {
  const fromHeader =
    req.headers.get('authorization') ||
    req.headers.get('Authorization') ||
    req.headers.get('AUTHORIZATION')
  if (fromHeader && fromHeader.trim()) {
    return /^Bearer\s+/i.test(fromHeader) ? fromHeader : `Bearer ${fromHeader}`
  }
  const cookieToken =
    req.cookies.get('access_token')?.value ||
    req.cookies.get('auth-token')?.value ||
    req.cookies.get('auth_token')?.value ||
    ''
  if (!cookieToken) return null
  return `Bearer ${cookieToken}`
}

function decodeTenantFromBearer(bearer: string | null): string | null {
  if (!bearer) return null
  try {
    const token = bearer.replace(/^Bearer\s+/i, '')
    const payloadBase64 = token.split('.')[1]
    if (!payloadBase64) return null
    const json = Buffer.from(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8')
    const payload = JSON.parse(json) as Record<string, unknown>
    const raw = payload.tenantId ?? payload.tenant_id ?? payload.organizationId ?? payload.companyId ?? null
    if (raw == null) return null
    const value = String(raw).trim().toLowerCase()
    return value || null
  } catch {
    return null
  }
}

export async function GET(req: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    if (!BACKEND_API_URL) {
      return NextResponse.json(
        { success: false, message: 'API base URL not configured' },
        { status: 503 }
      )
    }

    const url = new URL(req.url)
    const page = url.searchParams.get('page') || '1'
    const limit = url.searchParams.get('limit') || '200'
    const search = url.searchParams.get('search') || ''
    const status = url.searchParams.get('status') || ''

    const params = new URLSearchParams({ page, limit })
    if (search) params.set('search', search)
    if (status) params.set('status', status)

    const auth = extractBearerFromRequest(req)
    const tenantId =
      req.headers.get('x-tenant-id') ||
      req.headers.get('X-Tenant-Id') ||
      decodeTenantFromBearer(auth)

    const upstream = `${BACKEND_API_URL}/hr/stores?${params.toString()}`
    const res = await fetch(upstream, {
      method: 'GET',
      headers: {
        ...(auth ? { Authorization: auth } : {}),
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(15000),
    })

    const body = await res.text()
    const contentType = res.headers.get('content-type') || 'application/json'
    return new NextResponse(body, {
      status: res.status,
      headers: { 'Content-Type': contentType },
    })
  } catch {
    return NextResponse.json(
      { success: false, message: 'Failed to fetch stores from backend' },
      { status: 503 }
    )
  }
}
