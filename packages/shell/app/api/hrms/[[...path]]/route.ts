import { NextRequest, NextResponse } from 'next/server'

/**
 * Proxy /api/hrms/* from Shell to HRMS MFE.
 * When the app is loaded in Shell context (e.g. ALB/), dashboard calls
 * /api/hrms/dashboard/stats which would hit Shell; without this route
 * Shell returns 404 and dashboard stats stay empty. Employee list works
 * because /api/hr/* is already proxied to backend. This forwards
 * /api/hrms/* to the HRMS MFE so stats (and other hrms APIs) work.
 */
const HRMS_BASE = (process.env.NEXT_PUBLIC_HRMS_URL || '').replace(/\/+$/, '')

async function handleRequest(request: NextRequest, path: string[], method: string) {
  if (!HRMS_BASE || !HRMS_BASE.startsWith('http')) {
    return NextResponse.json(
      {
        success: false,
        error: 'HRMS URL not configured',
        message: 'Set NEXT_PUBLIC_HRMS_URL for dashboard stats when using Shell.'
      },
      { status: 503 }
    )
  }

  const pathSegment = path?.length ? path.join('/') : ''
  const query = request.nextUrl.searchParams.toString()
  const targetUrl = `${HRMS_BASE}/api/hrms${pathSegment ? `/${pathSegment}` : ''}${query ? `?${query}` : ''}`

  const headers: Record<string, string> = {
    'Content-Type': request.headers.get('content-type') || 'application/json',
    ...(request.headers.get('authorization') && { Authorization: request.headers.get('authorization')! }),
    ...(request.headers.get('x-tenant-id') && { 'X-Tenant-Id': request.headers.get('x-tenant-id')! }),
    ...(request.headers.get('cookie') && { Cookie: request.headers.get('cookie')! }),
  }

  try {
    const init: RequestInit = {
      method,
      headers,
      credentials: 'include',
      signal: AbortSignal.timeout(30000),
    }
    if (method !== 'GET' && method !== 'HEAD') {
      try {
        const body = await request.text()
        if (body) init.body = body
      } catch {
        // no body
      }
    }
    const res = await fetch(targetUrl, init)
    const data = await res.json().catch(() => ({}))
    return NextResponse.json(data, { status: res.status })
  } catch (error) {
    console.error('Proxy /api/hrms error:', error)
    return NextResponse.json(
      { success: false, error: 'HRMS API unavailable', message: 'Please try again later.' },
      { status: 503 }
    )
  }
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params
  return handleRequest(request, path, 'GET')
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params
  return handleRequest(request, path, 'POST')
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params
  return handleRequest(request, path, 'PUT')
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params
  return handleRequest(request, path, 'PATCH')
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params
  return handleRequest(request, path, 'DELETE')
}
