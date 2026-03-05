import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

export async function GET(request: NextRequest) {
  try {
    const possibleEndpoints = [
      `${ADMIN_API_URL}/system/health`,
      `${BACKEND_API_URL}/admin/system/health`,
      `${API_BASE_URL}/api/admin/system/health`,
    ].filter(Boolean)

    if (possibleEndpoints.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Backend URL not configured', message: 'Set NEXT_PUBLIC_API_BASE_URL in .env.local' },
        { status: 503 }
      )
    }

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization') || '',
            }),
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000),
        })

        if (response.ok) {
          const data = await response.json().catch(() => ({}))
          return NextResponse.json(data.data ?? data)
        }
      } catch {
        continue
      }
    }

    return NextResponse.json(
      { success: false, error: 'Backend unavailable', message: 'System health endpoint is unavailable. Check NEXT_PUBLIC_API_BASE_URL and backend.' },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching system health:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error', message: 'Failed to fetch system health' },
      { status: 500 }
    )
  }
}
