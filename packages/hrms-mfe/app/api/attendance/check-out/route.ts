import { NextRequest, NextResponse } from 'next/server'

import { stripEmptyStringGpsFields } from '@etelios/shared'
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl, getAttendanceApiUrl } from '@/lib/api-config-helper'
import { getTenantIdFromRequest, resolveAuthorizationForUpstream } from '@/lib/api-route-helpers'

function base64ImageToBuffer(data: string): Buffer | null {
  const base64 = data.includes(',') ? data.split(',')[1]! : data
  try {
    return Buffer.from(base64.replace(/\s/g, ''), 'base64')
  } catch {
    return null
  }
}

function buildCheckOutUpstreamInit(
  backendBody: Record<string, unknown>,
  authHeader: string | null,
  tenantId: string | null
): { headers: Record<string, string>; body: BodyInit } {
  const base: Record<string, string> = {
    Accept: 'application/json',
    ...(authHeader ? { Authorization: authHeader } : {}),
    ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
  }
  const selfieRaw = typeof backendBody.selfie === 'string' ? backendBody.selfie.trim() : ''
  const buf = selfieRaw ? base64ImageToBuffer(selfieRaw) : null

  if (buf && buf.length > 0) {
    const form = new FormData()
    for (const [k, v] of Object.entries(backendBody)) {
      if (k === 'selfie' || v === undefined || v === null) continue
      if (typeof v === 'object' && !Array.isArray(v)) {
        form.append(k, JSON.stringify(v))
      } else {
        form.append(k, String(v))
      }
    }
    form.append('selfie', new Blob([new Uint8Array(buf)], { type: 'image/jpeg' }), 'selfie.jpg')
    return { headers: base, body: form }
  }

  return {
    headers: { ...base, 'Content-Type': 'application/json' },
    body: JSON.stringify(backendBody),
  }
}

// POST /api/attendance/check-out - Clock out (proxies to backend clock-out)
// Backend expects: latitude, longitude, notes, optional selfie (multipart field `selfie`).
// Frontend sends: employeeId, latitude, longitude, notes; we forward and add employee_id for backend.
export async function POST(request: NextRequest) {
  try {
    const ATTENDANCE_API_URL = getAttendanceApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = stripEmptyStringGpsFields(
      (await request.json().catch(() => ({}))) as Record<string, unknown>
    )
    
    if (!body.employeeId) {
      return NextResponse.json(
        { success: false, error: 'Employee ID is required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    // Build backend body: backend doc uses latitude, longitude, notes; may expect employee_id
    const backendBody = {
      ...body,
      employee_id: body.employee_id ?? body.employeeId,
      latitude: body.latitude,
      longitude: body.longitude,
      notes: body.notes ?? 'Clock out from office'
    }

    const possibleEndpoints = [
      `${ATTENDANCE_API_URL}/clock-out`,
      `${BACKEND_API_URL}/attendance/clock-out`,
      `${ATTENDANCE_API_URL}/check-out`,
      `${BACKEND_API_URL}/attendance/check-out`,
      `${HRMS_API_URL}/attendance/clock-out`,
      `${HRMS_API_URL}/attendance/check-out`,
      `${API_BASE_URL}/api/attendance/clock-out`,
      `${API_BASE_URL}/api/attendance/check-out`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    const authHeader = resolveAuthorizationForUpstream(request)
    const tenantId = getTenantIdFromRequest(request)

    for (const backendUrl of possibleEndpoints) {
      try {
        const { headers: upHeaders, body: upBody } = buildCheckOutUpstreamInit(
          backendBody,
          authHeader,
          tenantId
        )
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: upHeaders,
          body: upBody,
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Clock-out recorded successfully'
          })
        }

        const errBody = await response.json().catch(() => ({}))
        const errMessage = errBody?.message ?? errBody?.error ?? 'Request failed'

        if (response.status === 400) {
          return NextResponse.json(
            { success: false, error: errBody?.error ?? errMessage, message: errMessage },
            { status: 400 }
          )
        }
        if (response.status === 404) {
          return NextResponse.json(
            { success: false, error: errBody?.error ?? 'Resource not found', message: errMessage },
            { status: 404 }
          )
        }
        if (response.status === 429) {
          return NextResponse.json(
            { success: false, error: 'Rate limit exceeded', message: errMessage },
            { status: 429 }
          )
        }
        if (response.status === 500) continue
        if ([502, 503, 504].includes(response.status)) continue
        continue
      } catch (error) {
        lastError = error as Error
        continue
      }
    }

    // All backend endpoints failed - determine error type
    if (response?.status === 404) {
      return NextResponse.json(
        {
          success: false,
          error: 'Resource not found',
          message: 'The requested resource was not found'
        },
        { status: 404 }
      )
    }

    if (response?.status === 429) {
      return NextResponse.json(
        {
          success: false,
          error: 'Rate limit exceeded',
          message: 'Too many requests. Please try again later.'
        },
        { status: 429 }
      )
    }

    if (response?.status === 500) {
      return NextResponse.json(
        {
          success: false,
          error: 'Internal server error',
          message: 'Backend server error. Please try again later.'
        },
        { status: 500 }
      )
    }

    // Network error or service unavailable
    console.error(`All backend endpoints failed for check-out. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to check out via backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error in check-out API:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to check out',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

