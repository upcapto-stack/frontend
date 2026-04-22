import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { shouldPassthroughGatewayClientStatus } from '@/lib/gateway-passthrough-status'

/**
 * GET/POST/PUT/DELETE /api/payroll/employees — proxy to payroll service (no mock rows).
 */
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const search = new URL(request.url).search || ''

    const candidates = [
      `${BACKEND_API_URL}/payroll/employees${search}`,
      `${BACKEND_API_URL}/api/payroll/employees${search}`,
      `${API_BASE_URL}/api/payroll/employees${search}`,
    ]

    let lastError: Error | null = null
    for (const backendUrl of candidates) {
      try {
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization') || '',
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
            }),
          },
          credentials: 'include',
          signal: AbortSignal.timeout(30_000),
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            pagination: data.pagination,
            message: data.message ?? 'Employees retrieved',
          })
        }
        if (shouldPassthroughGatewayClientStatus(response.status)) {
          const text = await response.text()
          return new NextResponse(text, {
            status: response.status,
            headers: { 'Content-Type': response.headers.get('content-type') || 'application/json' },
          })
        }
      } catch (e) {
        lastError = e as Error
        continue
      }
    }

    console.error('payroll/employees upstream failed', lastError?.message)
    return NextResponse.json(
      {
        success: false,
        error: 'PAYROLL_EMPLOYEES_UNAVAILABLE',
        message: 'Payroll employees API is unavailable.',
        data: null,
        unavailable: true,
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('payroll/employees route:', error)
    return NextResponse.json({ success: false, message: 'Internal error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  return forwardMutation(request, 'POST')
}

export async function PUT(request: NextRequest) {
  return forwardMutation(request, 'PUT')
}

export async function DELETE(request: NextRequest) {
  return forwardMutation(request, 'DELETE')
}

async function forwardMutation(request: NextRequest, method: string) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body =
      method === 'DELETE' ? undefined : await request.json().catch(() => ({}))
    const search = method === 'DELETE' ? new URL(request.url).search : ''

    const candidates = [
      `${BACKEND_API_URL}/payroll/employees${search}`,
      `${API_BASE_URL}/api/payroll/employees${search}`,
    ]

    let lastError: Error | null = null
    for (const backendUrl of candidates) {
      try {
        const response = await fetch(backendUrl, {
          method,
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization') || '',
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
            }),
          },
          body: body !== undefined ? JSON.stringify(body) : undefined,
          credentials: 'include',
          signal: AbortSignal.timeout(30_000),
        })

        if (response.ok || shouldPassthroughGatewayClientStatus(response.status)) {
          const text = await response.text()
          return new NextResponse(text, {
            status: response.status,
            headers: { 'Content-Type': response.headers.get('content-type') || 'application/json' },
          })
        }
      } catch (e) {
        lastError = e as Error
        continue
      }
    }

    return NextResponse.json(
      { success: false, message: 'Payroll employees API unavailable', error: lastError?.message },
      { status: 503 }
    )
  } catch (error) {
    console.error('payroll/employees mutation:', error)
    return NextResponse.json({ success: false, message: 'Internal error' }, { status: 500 })
  }
}
