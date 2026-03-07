import { NextRequest, NextResponse } from 'next/server'

/**
 * Proxy GET/POST /api/attendance/leave from Shell to HRMS MFE.
 * Leaves page calls this when app is loaded in Shell (e.g. localhost:3000).
 * Without this route, Shell would 404 and leaves list would fail.
 */
const HRMS_BASE = (process.env.NEXT_PUBLIC_HRMS_URL || '').replace(/\/+$/, '')

async function handleRequest(request: NextRequest, method: 'GET' | 'POST') {
  if (!HRMS_BASE || !HRMS_BASE.startsWith('http')) {
    return NextResponse.json(
      {
        success: false,
        error: 'HRMS URL not configured',
        message: 'Set NEXT_PUBLIC_HRMS_URL (e.g. http://localhost:3002) when using Shell for leave APIs.'
      },
      { status: 503 }
    )
  }

  const query = request.nextUrl.searchParams.toString()
  const targetUrl = `${HRMS_BASE}/api/attendance/leave${query ? `?${query}` : ''}`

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
    const data = await res.json().catch(() => ({ success: false, error: 'Invalid JSON', data: [] }))
    return NextResponse.json(data, { status: res.status })
  } catch (error) {
    console.error('[Shell /api/attendance/leave] Proxy to HRMS failed:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'HRMS API unavailable',
        message: 'Leave service unreachable. Ensure HRMS is running (NEXT_PUBLIC_HRMS_URL) and try again.'
      },
      { status: 503 }
    )
  }
}

export async function GET(request: NextRequest) {
  return handleRequest(request, 'GET')
}

export async function POST(request: NextRequest) {
  return handleRequest(request, 'POST')
}
