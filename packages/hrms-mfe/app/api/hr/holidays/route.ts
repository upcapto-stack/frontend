import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

const authAndTenant = (request: NextRequest) => ({
  'Content-Type': 'application/json',
  ...(request.headers.get('authorization') && {
    Authorization: request.headers.get('authorization') || '',
  }),
  ...(request.headers.get('x-tenant-id') && {
    'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
  }),
})

/**
 * GET /api/hr/holidays?year=2024 (§9.3.1)
 */
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const year = searchParams.get('year') || new Date().getFullYear().toString()
    const storeId = searchParams.get('storeId') || ''
    const region = searchParams.get('region') || ''

    const params = new URLSearchParams()
    params.set('year', year)
    if (storeId) params.set('storeId', storeId)
    if (region) params.set('region', region)

    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/holidays?${params.toString()}`,
      `${HRMS_API_URL}/holidays?${params.toString()}`,
      `${API_BASE_URL}/api/hr/holidays?${params.toString()}`,
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: authAndTenant(request),
          credentials: 'include',
          signal: AbortSignal.timeout(10000),
        })
        if (response.ok) {
          const result = await response.json()
          return NextResponse.json({
            success: true,
            data: result.data ?? result,
            message: result.message,
          })
        }
      } catch {
        continue
      }
    }
    return NextResponse.json(
      { success: false, error: 'Failed to fetch holidays', message: 'Backend unavailable' },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching holidays:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch holidays' },
      { status: 500 }
    )
  }
}

/**
 * POST /api/hr/holidays – create holiday (§9.3.2)
 */
export async function POST(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()

    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/holidays`,
      `${HRMS_API_URL}/holidays`,
      `${API_BASE_URL}/api/hr/holidays`,
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: authAndTenant(request),
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(10000),
        })
        if (response.ok || response.status === 201) {
          const result = await response.json()
          return NextResponse.json({
            success: true,
            data: result.data ?? result,
            message: result.message,
          })
        }
      } catch {
        continue
      }
    }
    return NextResponse.json(
      { success: false, error: 'Failed to create holiday', message: 'Backend unavailable' },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error creating holiday:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create holiday' },
      { status: 500 }
    )
  }
}
