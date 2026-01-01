import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration

// POST /api/hr/payroll-runs/:id/post - Post payroll to accounting system
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { id } = await params
    const body = await request.json().catch(() => ({}))

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Payroll run ID is required' },
        { status: 400 }
      )
    }

    // Validate required fields if provided
    if (body.jvNumber && !body.jvNumber.trim()) {
      return NextResponse.json(
        { success: false, error: 'JV number cannot be empty if provided' },
        { status: 400 }
      )
    }

    // Try to post via backend API
    const possibleEndpoints = [
      `${HRMS_API_URL}/payroll-runs/${id}/post`,
      `${BACKEND_API_URL}/hr/payroll-runs/${id}/post`,
      `${API_BASE_URL}/api/hr/payroll-runs/${id}/post`,
      `${HRMS_API_URL}/payroll/runs/${id}/post`,
      `${BACKEND_API_URL}/hr/payroll/runs/${id}/post`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to post payroll run at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          body: Object.keys(body).length > 0 ? JSON.stringify(body) : undefined,
          credentials: 'include',
          signal: AbortSignal.timeout(20000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully posted payroll run at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Payroll posted successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { 
              success: false, 
              error: `Payroll run with ID ${id} not found`,
              message: 'Payroll run not found in backend'
            },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to post payroll run at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for payroll post. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to post payroll run in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error posting payroll run:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to post payroll run',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

