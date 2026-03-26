import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const isProd = process.env.NODE_ENV === 'production'

function tasksErrorMessage(code: string): string {
  if (isProd) return 'Unable to load tasks. Try again later or contact support.'
  if (code === 'MISSING_API_BASE') return 'NEXT_PUBLIC_API_BASE_URL is not configured'
  if (code === 'JTS_UNAVAILABLE') return 'Could not reach JTS — check API URL, auth, and ingress.'
  return 'Tasks request failed'
}

/**
 * GET /api/tasks — Shell dashboard / JTS
 * Proxies to backend. Distinguishes empty list vs upstream failure.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId')
    const status = searchParams.get('status')

    const params = new URLSearchParams()
    if (employeeId) {
      params.set('employeeId', employeeId)
      params.set('assignedTo', employeeId)
    }
    if (status) params.set('status', status)

    const qs = params.toString()
    const possibleEndpoints = [
      `${BACKEND_API_URL}/jts/tasks?${qs}`,
      `${BACKEND_API_URL}/tasks?${qs}`,
      `${API_BASE_URL}/api/jts/tasks?${qs}`,
      `${API_BASE_URL}/api/tasks?${qs}`,
    ].filter((u) => u.startsWith('http'))

    if (possibleEndpoints.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'MISSING_API_BASE',
          message: 'NEXT_PUBLIC_API_BASE_URL is not configured',
          data: [],
        },
        { status: 503 }
      )
    }

    let lastStatus = 0
    for (const backendUrl of possibleEndpoints) {
      try {
        const res = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization')!,
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id')!,
            }),
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000),
        })
        lastStatus = res.status
        if (res.ok) {
          const result = await res.json()
          const data = Array.isArray(result) ? result : result?.data ?? result?.tasks ?? []
          return NextResponse.json(
            Array.isArray(data) ? { success: true, data } : { success: true, data: [] }
          )
        }
      } catch {
        continue
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: 'JTS_UNAVAILABLE',
        message: tasksErrorMessage('JTS_UNAVAILABLE'),
        data: [],
        ...(isProd ? {} : { upstreamStatus: lastStatus || undefined }),
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error in tasks API:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'TASKS_ROUTE_ERROR',
        message: isProd ? tasksErrorMessage('TASKS_ROUTE_ERROR') : error instanceof Error ? error.message : 'Unknown error',
        data: [],
      },
      { status: 500 }
    )
  }
}
