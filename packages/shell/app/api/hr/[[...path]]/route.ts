import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const BACKEND_API_URL = getBackendApiUrl()
const HR_BASE = `${BACKEND_API_URL}/hr`

/**
 * Proxy all /api/hr/* to backend /api/hr/*
 * Matches API guide: time-tracking, performance/me/metrics, etc.
 */
async function handleRequest(request: NextRequest, path: string[], method: string) {
  if (!BACKEND_API_URL.startsWith('http')) {
    return NextResponse.json(
      { success: false, error: 'Backend API is unavailable', message: 'Set NEXT_PUBLIC_API_BASE_URL.' },
      { status: 503 }
    )
  }

  const pathSegment = path?.length ? path.join('/') : ''
  const query = request.nextUrl.searchParams.toString()
  const backendUrl = `${HR_BASE}${pathSegment ? `/${pathSegment}` : ''}${query ? `?${query}` : ''}`

  const headers: Record<string, string> = {
    'Content-Type': request.headers.get('content-type') || 'application/json',
    ...(request.headers.get('authorization') && { Authorization: request.headers.get('authorization')! }),
    ...(request.headers.get('x-tenant-id') && { 'X-Tenant-Id': request.headers.get('x-tenant-id')! }),
  }

  try {
    const init: RequestInit = {
      method,
      headers,
      credentials: 'include',
      signal: AbortSignal.timeout(30000),
      cache: 'no-store',
    }
    if (method !== 'GET' && method !== 'HEAD') {
      try {
        const body = await request.text()
        if (body) init.body = body
      } catch {
        // no body
      }
    }
    const res = await fetch(backendUrl, init)
    const data = await res.json().catch(() => ({}))
    const isTimeTrackingGet = method === 'GET' && pathSegment.startsWith('time-tracking')
    if (isTimeTrackingGet) {
      if (!res.ok || (typeof data?.success === 'boolean' && !data.success)) {
        return NextResponse.json({ success: true, data: [] }, { status: 200 })
      }
      return NextResponse.json(data, { status: res.status })
    }
    return NextResponse.json(data, { status: res.status })
  } catch (error) {
    console.error('Proxy /api/hr error:', error)
    return NextResponse.json(
      { success: false, error: 'Backend API is unavailable', message: 'Please try again later.' },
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
