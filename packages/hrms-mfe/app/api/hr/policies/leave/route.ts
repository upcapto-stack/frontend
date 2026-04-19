import { NextRequest, NextResponse } from 'next/server'

import { normalizeTenantIdForUpstream } from '@etelios/shared'
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration

// GET /api/hr/policies/leave - Get leave policy
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const qs = request.nextUrl.searchParams.toString()
    const q = qs ? `?${qs}` : ''
    // Try to fetch from backend API (forward ?employee_id= etc. for per-employee policy)
    const possibleEndpoints = [
      `${HRMS_API_URL}/policies/leave${q}`,
      `${BACKEND_API_URL}/hr/policies/leave${q}`,
      `${API_BASE_URL}/api/hr/policies/leave${q}`,
      `${HRMS_API_URL}/leave-policy${q}`,
      `${BACKEND_API_URL}/hr/leave-policy${q}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    const hasAuth = !!request.headers.get('authorization')
    const hasTenant = !!request.headers.get('x-tenant-id')

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('[policies/leave] Trying:', backendUrl, '| Auth:', hasAuth, '| X-Tenant-Id:', hasTenant)

        const tidRaw =
          request.headers.get('x-tenant-id') ||
          request.headers.get('X-Tenant-Id') ||
          ''
        const tid = tidRaw ? normalizeTenantIdForUpstream(tidRaw) : ''
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(tid && {
              'X-Tenant-Id': tid
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const result = await response.json()
          const data = result.data ?? result
          const keys = data && typeof data === 'object' ? Object.keys(data) : []
          const leaveTypesCount = Array.isArray(data?.leaveTypes) ? data.leaveTypes.length : Array.isArray(data?.leave_types) ? data.leave_types.length : Array.isArray(data) ? data.length : 0
          console.log('[policies/leave] ✅ Success from', backendUrl, '| keys:', keys.join(', ') || '(not object)', '| leaveTypes count:', leaveTypesCount)
          return NextResponse.json({
            success: true,
            data: data,
            message: result.message || 'Leave policy retrieved successfully'
          })
        }

        const text = await response.text()
        console.warn('[policies/leave] ❌', backendUrl, '→', response.status, text.slice(0, 200))
      } catch (error) {
        lastError = error as Error
        console.warn('[policies/leave] ❌', backendUrl, 'error:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for leave policy. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch leave policy from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching leave policy:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch leave policy',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

