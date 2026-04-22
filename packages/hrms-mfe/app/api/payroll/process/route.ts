import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { buildPayrollCycleRef } from '@/lib/payroll-cycle-ref'
import { getAuthHeader } from '@/lib/api-route-helpers'
import { shouldPassthroughGatewayClientStatus } from '@/lib/gateway-passthrough-status'

function buildWorkflowCycleUrl(base: string, cycleRef: string): string {
  const normalizedBase = base.replace(/\/+$/, '')
  const withApiSuffix =
    normalizedBase.endsWith('/api') || normalizedBase.endsWith('/api/')
      ? normalizedBase.replace(/\/+$/, '')
      : `${normalizedBase}/api`
  return `${withApiSuffix}/payroll-workflow/cycle/${encodeURIComponent(cycleRef)}`
}

/**
 * GET /api/payroll/process?month=&year=
 * Authoritative payroll **cycle** from gateway (`/payroll-workflow/cycle/{cycleRef}`).
 * In-app pages should prefer {@link getPayrollCycle} in `lib/services/payroll-workflow-api.ts` (same upstream).
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const month = searchParams.get('month')
    const year = searchParams.get('year')
    if (!month || !year) {
      return NextResponse.json(
        { success: false, error: 'month and year are required', message: 'Bad request' },
        { status: 400 }
      )
    }
    const m = parseInt(month, 10)
    const y = parseInt(year, 10)
    if (!Number.isFinite(m) || !Number.isFinite(y)) {
      return NextResponse.json({ success: false, error: 'Invalid month/year' }, { status: 400 })
    }
    const cycleRef = buildPayrollCycleRef(m, y)
    const BACKEND = getBackendApiUrl()
    const API_BASE = getApiBaseUrl().replace(/\/+$/, '')
    const auth = getAuthHeader(request)
    const tid = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id')
    const headers: Record<string, string> = { 'Content-Type': 'application/json' }
    if (auth) headers.Authorization = auth
    if (tid) headers['X-Tenant-Id'] = tid

    const candidates: string[] = []
    if (BACKEND) candidates.push(buildWorkflowCycleUrl(BACKEND, cycleRef))
    if (API_BASE) candidates.push(buildWorkflowCycleUrl(API_BASE, cycleRef))

    if (candidates.length === 0) {
      return NextResponse.json(
        { success: false, code: 'NO_UPSTREAM', message: 'API base URL is not configured' },
        { status: 503 }
      )
    }

    let lastStatus = 502
    for (const url of candidates) {
      try {
        const res = await fetch(url, {
          method: 'GET',
          headers,
          credentials: 'include',
          signal: AbortSignal.timeout(28_000),
        })
        lastStatus = res.status
        if (res.ok) {
          const data = await res.json()
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            cycleRef,
            message: data.message ?? 'Payroll cycle retrieved',
          })
        }
        if (shouldPassthroughGatewayClientStatus(res.status)) {
          const buf = await res.arrayBuffer()
          const ct = res.headers.get('content-type') || 'application/json'
          return new NextResponse(buf, {
            status: res.status,
            headers: { 'Content-Type': ct },
          })
        }
      } catch {
        continue
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: 'CYCLE_UNAVAILABLE',
        message: 'Payroll cycle API is unavailable.',
        cycleRef,
      },
      { status: process.env.NODE_ENV === 'production' ? 503 : lastStatus }
    )
  } catch (error) {
    console.error('GET /api/payroll/process:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to load payroll cycle' },
      { status: 500 }
    )
  }
}

/**
 * POST /api/payroll/process — start payroll run (`dryRun` forwarded to backend when supported).
 */
export async function POST(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`
    const body = await request.json()
    const { month, year, payrollDate, employees, dryRun } = body

    const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/payroll/runs`,
      `${BACKEND_API_URL}/hr/payroll/runs/process`,
      `${PAYROLL_API_URL}/process`,
      `${API_BASE_URL}${apiPrefix}/hr/payroll/runs`,
    ]

    const payload =
      dryRun !== undefined
        ? { ...body, dryRun: Boolean(dryRun) }
        : body

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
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
          body: JSON.stringify(payload),
          credentials: 'include',
          signal: AbortSignal.timeout(30_000),
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || 'Payroll processing started successfully',
          })
        }
        console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
      } catch (error) {
        lastError = error as Error
        console.warn('Payroll run POST failed:', error instanceof Error ? error.message : 'Unknown')
        continue
      }
    }

    console.warn('All backend endpoints failed for payroll processing', lastError?.message)

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process payroll',
        message: 'Backend API is unavailable. Please try again later.',
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error starting payroll processing:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to start payroll processing' },
      { status: 500 }
    )
  }
}

/** Pause/resume/retry are not supported without a backend contract — do not fake success. */
export async function PUT() {
  return NextResponse.json(
    {
      success: false,
      error: 'NOT_SUPPORTED',
      message: 'Processing controls are not implemented. Use payroll run status from the backend.',
    },
    { status: 501 }
  )
}
