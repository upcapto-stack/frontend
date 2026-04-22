import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { shouldPassthroughGatewayClientStatus } from '@/lib/gateway-passthrough-status'

/** GET /api/payroll/validation?month=&year= → upstream payroll validation gate */
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const search = new URL(request.url).search || ''

    const candidates = [
      `${BACKEND_API_URL}/payroll/validation${search}`,
      `${BACKEND_API_URL}/api/payroll/validation${search}`,
      `${API_BASE_URL}/api/payroll/validation${search}`,
    ].filter((u) => !u.includes('undefined'))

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
          signal: AbortSignal.timeout(15000),
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            message: data.message ?? 'Validation gate retrieved',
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

    console.error('payroll/validation upstream failed', lastError?.message)
    return NextResponse.json(
      {
        success: false,
        error: 'VALIDATION_GATE_UNAVAILABLE',
        message: 'Payroll validation gate is unavailable. Try again later.',
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('payroll/validation route error', error)
    return NextResponse.json({ success: false, message: 'Internal error' }, { status: 500 })
  }
}
