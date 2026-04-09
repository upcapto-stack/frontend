import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl, getAttendanceApiUrl } from '@/lib/api-config-helper'
// API Configuration

// GET /api/attendance/today - Get today's attendance
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const ATTENDANCE_API_URL = getAttendanceApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId') || ''

    // Build query parameters
    const params = new URLSearchParams()
    if (employeeId) params.append('employeeId', employeeId)
    // Add today's date
    const today = new Date().toISOString().split('T')[0]
    params.append('date', today)

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${ATTENDANCE_API_URL}/today${params.toString() ? '?' + params.toString() : ''}`,
      `${BACKEND_API_URL}/attendance/today${params.toString() ? '?' + params.toString() : ''}`,
      `${HRMS_API_URL}/attendance/today${params.toString() ? '?' + params.toString() : ''}`,
      `${API_BASE_URL}/api/attendance/today${params.toString() ? '?' + params.toString() : ''}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    const authFromHeader = request.headers.get('authorization')
    const tokenFromCookie = request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
    const authHeader = authFromHeader || (tokenFromCookie ? `Bearer ${tokenFromCookie}` : '')
    let tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    const jwtRaw =
      authFromHeader?.replace(/^Bearer\s+/i, '').trim() || tokenFromCookie || ''
    if (!tenantId && jwtRaw) {
      try {
        const parts = jwtRaw.split('.')
        if (parts.length === 3) {
          const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
          const p = JSON.parse(raw)
          tenantId = p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
        }
      } catch { /* ignore */ }
    }

    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { Authorization: authHeader } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched today\'s attendance from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Today\'s attendance retrieved successfully'
          })
        }

        // Handle 401/403 - forward auth errors
        if (response.status === 401 || response.status === 403) {
          const errBody = await response.json().catch(() => ({}))
          return NextResponse.json(
            {
              success: false,
              error: errBody?.error || (response.status === 401 ? 'Unauthorized' : 'Forbidden'),
              message: errBody?.message || errBody?.hint || (response.status === 401 ? 'Access token required' : 'Access denied')
            },
            { status: response.status }
          )
        }

        // Handle 404 - return empty data
        if (response.status === 404) {
          return NextResponse.json({
            success: true,
            data: null,
            message: 'No attendance record found for today'
          })
        }

        // Handle 429 - rate limit
        if (response.status === 429) {
          return NextResponse.json(
            {
              success: false,
              error: 'Rate limit exceeded',
              message: 'Too many requests. Please try again later.'
            },
            { status: 429 }
          )
        }

        // Handle 500 - server error
        if (response.status === 500) {
          console.error('Backend returned 500 error')
          continue // Try next endpoint
        }

        // Handle 502/503/504 - service unavailable
        if ([502, 503, 504].includes(response.status)) {
          console.warn(`Backend returned ${response.status}, trying next endpoint`)
          continue // Try next endpoint
        }

        // Other errors - log and continue
        console.warn(`Backend returned ${response.status}`)
        continue
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - determine error type
    if (response?.status === 404) {
      return NextResponse.json({
        success: true,
        data: null,
        message: 'No attendance record found for today'
      })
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
    console.error(`All backend endpoints failed for today's attendance. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch today\'s attendance from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching today\'s attendance:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch today\'s attendance',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

