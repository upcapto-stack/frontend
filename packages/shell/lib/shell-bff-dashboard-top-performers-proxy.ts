import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { shellJsonUpstreamHeaders } from '@/lib/shell-upstream-auth'

function getBackendApiUrl(): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
  if (baseUrl.endsWith('/api') || baseUrl.endsWith('/api/')) {
    return baseUrl.replace(/\/+$/, '')
  }
  return `${baseUrl.replace(/\/+$/, '')}/api`
}

function createFetchOptions(request: NextRequest, options: RequestInit = {}): RequestInit {
  const upstream = shellJsonUpstreamHeaders(request)
  return {
    ...options,
    headers: {
      ...upstream,
      ...(options.headers as Record<string, string>),
    },
    credentials: 'include' as RequestCredentials,
    signal: AbortSignal.timeout(30_000),
  }
}

function handleApiError(error: unknown): { status: number; response: Record<string, unknown> } {
  const err = error as { code?: string; message?: string; name?: string }
  if (
    err.code === 'UNABLE_TO_VERIFY_LEAF_SIGNATURE' ||
    err.code === 'CERT_HAS_EXPIRED' ||
    err.message?.includes('certificate') ||
    err.message?.includes('SSL')
  ) {
    return {
      status: 502,
      response: {
        success: false,
        error: 'SSL Certificate Error',
        message: 'Backend SSL certificate validation failed',
      },
    }
  }

  if (err.name === 'TypeError' && err.message?.includes('fetch')) {
    return {
      status: 502,
      response: {
        success: false,
        error: 'Network Error',
        message: 'Unable to connect to backend server.',
      },
    }
  }

  return {
    status: 500,
    response: {
      success: false,
      error: 'Internal Server Error',
      message: err.message || 'An unexpected error occurred',
    },
  }
}

const dev = () => process.env.NODE_ENV === 'development'

export async function proxyShellDashboardTopPerformersGet(request: NextRequest): Promise<NextResponse> {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''

    const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
    const possibleEndpoints = [
      `${BACKEND_API_URL}/dashboard/top-performers`,
      `${API_BASE_URL}${apiPrefix}/dashboard/top-performers`,
      `${BACKEND_API_URL}/hr/dashboard/top-performers`,
      `${API_BASE_URL}${apiPrefix}/hr/dashboard/top-performers`,
      `${BACKEND_API_URL}/sales/dashboard/top-performers`,
      `${API_BASE_URL}${apiPrefix}/sales/dashboard/top-performers`,
    ]

    let response: Response | null = null
    let lastError: Error | null = null
    let lastResponseStatus: number | null = null

    for (const endpoint of possibleEndpoints) {
      try {
        if (dev()) {
          console.log(`Trying backend endpoint: ${endpoint}`)
        }

        response = await fetch(endpoint, {
          method: 'GET',
          ...createFetchOptions(request),
          signal: AbortSignal.timeout(10_000),
        })

        lastResponseStatus = response.status

        const contentType = response.headers.get('content-type') || ''

        if (contentType.includes('application/json')) {
          const data = await response.json()

          if (response.ok) {
            return NextResponse.json(
              Array.isArray(data) ? data : (data as { data?: unknown }).data || []
            )
          }

          if (response.status === 404) {
            return NextResponse.json([])
          }

          if (response.status === 400 || response.status === 401 || response.status === 403) {
            return NextResponse.json(
              {
                success: false,
                error: data.error || data.message || 'Request failed',
                message: data.message || `Backend returned ${response.status}`,
              },
              { status: response.status }
            )
          }

          continue
        }

        const text = await response.text()

        if (response.status === 404) {
          return NextResponse.json([])
        }

        if (response.status === 400 || response.status === 401 || response.status === 403) {
          return NextResponse.json(
            {
              success: false,
              error: 'Backend returned invalid response',
              message: `Backend returned ${response.status}: ${text.substring(0, 100)}`,
            },
            { status: response.status }
          )
        }

        continue
      } catch (error) {
        lastError = error as Error

        const errorMessage = error instanceof Error ? error.message : 'Unknown error'
        if (
          errorMessage.includes('certificate') ||
          errorMessage.includes('SSL') ||
          errorMessage.includes('TLS') ||
          errorMessage.includes('CERT')
        ) {
          if (dev()) {
            console.warn('SSL certificate error (development):', errorMessage)
          }
          continue
        }

        if (dev()) {
          console.warn(`Failed to fetch from ${endpoint}:`, errorMessage)
        }
        continue
      }
    }

    if (lastResponseStatus === 404) {
      return NextResponse.json([])
    }

    if (lastError) {
      const { status, response: errorResponse } = handleApiError(lastError)
      return NextResponse.json(
        {
          ...errorResponse,
          error: errorResponse.error || 'Failed to fetch top performers from backend',
          message: errorResponse.message || 'Backend API is unavailable. Please try again later.',
        },
        { status }
      )
    }

    return NextResponse.json([])
  } catch (error) {
    console.error('Error in top performers API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch top performers', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
