import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
import { getAuthHeader, createFetchOptions } from '@/lib/api-route-helpers'

// GET /api/hr/stores - Get all stores (HR read-only view).
// Store CRUD ownership moved to shell /tenant-admin/stores — POST is no longer accepted here.
export async function GET(request: NextRequest) {
  try {
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '100')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || ''

    const params = new URLSearchParams()
    if (page) params.append('page', page.toString())
    if (limit) params.append('limit', limit.toString())
    if (search) params.append('search', search)
    if (status) params.append('status', status)

    const possibleEndpoints = [
      `${HRMS_API_URL}/stores?${params.toString()}`,
      `${BACKEND_API_URL}/hr/stores?${params.toString()}`,
      `${API_BASE_URL}/api/hr/stores?${params.toString()}`,
    ]
    const uniqueEndpoints = [...new Set(possibleEndpoints)]

    let response: Response | null = null
    let lastError: Error | null = null

    const authHeader = getAuthHeader(request)

    for (const backendUrl of uniqueEndpoints) {
      try {
        console.log('🔍 Trying to fetch stores from backend endpoint:', backendUrl)
        console.log('   Auth header:', authHeader ? 'Present' : 'Missing')

        response = await fetch(backendUrl, {
          method: 'GET',
          ...createFetchOptions(request),
          signal: AbortSignal.timeout(10000),
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched stores from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            pagination: result.pagination,
            message: result.message || 'Stores retrieved successfully',
          })
        }

        if (response.status === 401 || response.status === 403) {
          const errBody = await response.text()
          return NextResponse.json(
            {
              success: false,
              error: response.status === 401 ? 'Unauthorized' : 'Forbidden',
              message:
                response.status === 401
                  ? 'Authentication required. Please login again.'
                  : 'You do not have permission to access stores.',
              _debug: {
                backendUrl,
                upstreamStatus: response.status,
                upstreamBodyPreview: errBody.slice(0, 300),
              },
            },
            { status: response.status }
          )
        }

        if (response.status === 404) {
          return NextResponse.json({
            success: true,
            data: [],
            pagination: { page: 1, limit: 25, total: 0, totalPages: 0 },
            message: 'No stores found',
          })
        }

        if (response.status === 429) {
          return NextResponse.json(
            { success: false, error: 'Rate limit exceeded', message: 'Too many requests. Please try again later.' },
            { status: 429 }
          )
        }

        if (response.status === 500) {
          console.error('Backend returned 500 error')
          continue
        }

        if ([502, 503, 504].includes(response.status)) {
          console.warn(`Backend returned ${response.status}, trying next endpoint`)
          continue
        }

        console.warn(`Backend returned ${response.status}`)
        continue
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    if (response?.status === 401 || response?.status === 403) {
      return NextResponse.json(
        {
          success: false,
          error: response.status === 401 ? 'Unauthorized' : 'Forbidden',
          message:
            response.status === 401
              ? 'Authentication required. Please login again.'
              : 'You do not have permission to access stores.',
        },
        { status: response.status }
      )
    }

    console.error(`All backend endpoints failed for stores. Last error:`, lastError?.message)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch stores from backend',
        message: 'Backend API is unavailable. Please try again later.',
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching stores:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch stores', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/hr/stores - Removed. Store creation now lives in tenant-admin shell.
export async function POST() {
  return NextResponse.json(
    {
      success: false,
      error: 'METHOD_NOT_ALLOWED',
      message: 'Store creation has moved to /tenant-admin/stores in the shell. Submit there for approval.',
    },
    { status: 405, headers: { Allow: 'GET' } }
  )
}
