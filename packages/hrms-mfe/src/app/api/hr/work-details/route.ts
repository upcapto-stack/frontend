import { NextRequest, NextResponse } from 'next/server'
import { getHrApiUrl } from '@/lib/api-config-helper'
import { createFetchOptions, validateTenantHeader } from '@/lib/api-route-helpers'

export const dynamic = 'force-dynamic'

/**
 * POST /api/hr/work-details
 * Alias for HR service: POST {HR}/work-details (same payload as onboarding work-details).
 */
export async function POST(request: NextRequest) {
  const validationError = validateTenantHeader(request, {
    requireTenant: true,
    allowSuperAdminWithoutTenant: false,
  })
  if (validationError) return validationError

  let backendUrl = ''
  try {
    const body = await request.json()
    const HR_API_URL = getHrApiUrl()
    backendUrl = `${HR_API_URL}/work-details`

    const response = await fetch(backendUrl, {
      method: 'POST',
      ...createFetchOptions(request),
      body: JSON.stringify(body),
    })

    const contentType = response.headers.get('content-type')
    const isJson = contentType?.includes('application/json')
    if (!isJson) {
      const text = await response.text()
      return NextResponse.json(
        {
          success: false,
          error: 'Backend returned non-JSON response',
          message: text.slice(0, 200),
        },
        { status: response.status || 500 }
      )
    }

    const data = await response.json()
    return NextResponse.json(
      {
        success: response.ok,
        data: data.data ?? data,
        message: data.message,
        error: response.ok ? undefined : (data.error || data.message || 'Request failed'),
        ...(data.errors && { errors: data.errors }),
        ...(data.validationErrors && { validationErrors: data.validationErrors }),
      },
      { status: response.status }
    )
  } catch (error: unknown) {
    const err = error as { message?: string }
    console.error('[API Proxy] POST work-details failed:', backendUrl, err)
    return NextResponse.json(
      {
        success: false,
        error: 'Proxy failed',
        message: err.message || 'An internal server error occurred',
      },
      { status: 500 }
    )
  }
}
