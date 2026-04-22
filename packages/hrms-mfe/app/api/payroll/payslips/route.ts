import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { shouldPassthroughGatewayClientStatus } from '@/lib/gateway-passthrough-status'

function payrollPayslipsCandidates(search: string): string[] {
  const BACKEND_API_URL = getBackendApiUrl()
  const API_BASE_URL = getApiBaseUrl()
  return [
    `${BACKEND_API_URL}/payroll/payslips${search}`,
    `${BACKEND_API_URL}/api/payroll/payslips${search}`,
    `${API_BASE_URL}/api/payroll/payslips${search}`,
  ]
}

export async function GET(request: NextRequest) {
  try {
    const search = new URL(request.url).search || ''
    let lastError: Error | null = null

    for (const backendUrl of payrollPayslipsCandidates(search)) {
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
            message: data.message ?? 'Payslips retrieved',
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

    console.error('payroll/payslips GET failed', lastError?.message)
    return NextResponse.json(
      {
        success: false,
        error: 'PAYSLIPS_UNAVAILABLE',
        message: 'Payslips API is unavailable.',
        data: null,
        unavailable: true,
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('payslips GET:', error)
    return NextResponse.json({ success: false, message: 'Internal error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()

    const candidates = [
      `${BACKEND_API_URL}/payroll/generate-payslips`,
      `${BACKEND_API_URL}/api/payroll/generate-payslips`,
      `${API_BASE_URL}/api/payroll/generate-payslips`,
    ]

    let lastError: Error | null = null
    for (const backendUrl of candidates) {
      try {
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization') || '',
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
            }),
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(60_000),
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            message: data.message ?? 'Payslips generated',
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

    return NextResponse.json(
      { success: false, message: 'Generate payslips unavailable', error: lastError?.message },
      { status: 503 }
    )
  } catch (error) {
    console.error('payslips POST:', error)
    return NextResponse.json({ success: false, message: 'Internal error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()

    const candidates = [
      `${BACKEND_API_URL}/payroll/payslips/send`,
      `${BACKEND_API_URL}/payroll/payslips/distribute`,
      `${API_BASE_URL}/api/payroll/payslips/send`,
    ]

    let lastError: Error | null = null
    for (const backendUrl of candidates) {
      try {
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization') || '',
            }),
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(60_000),
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({ success: true, data: data.data ?? data })
        }
      } catch (e) {
        lastError = e as Error
        continue
      }
    }

    return NextResponse.json(
      { success: false, message: 'Payslip distribution unavailable', error: lastError?.message },
      { status: 503 }
    )
  } catch (error) {
    console.error('payslips PUT:', error)
    return NextResponse.json({ success: false, message: 'Internal error' }, { status: 500 })
  }
}
