import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration

// POST /api/hr/payroll-runs/:id/override - Create payroll override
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
    const body = await request.json()

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Payroll run ID is required' },
        { status: 400 }
      )
    }

    // Validate required fields
    if (!body.employeeId || !body.componentCode || body.overrideAmount === undefined) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Employee ID, component code, and override amount are required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to create override via backend API
    const possibleEndpoints = [
      `${HRMS_API_URL}/payroll-runs/${id}/override`,
      `${BACKEND_API_URL}/hr/payroll-runs/${id}/override`,
      `${API_BASE_URL}/api/hr/payroll-runs/${id}/override`,
      `${HRMS_API_URL}/payroll/runs/${id}/override`,
      `${BACKEND_API_URL}/hr/payroll/runs/${id}/override`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to create payroll override at backend endpoint')
        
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
          body: JSON.stringify({
            ...body,
            runId: id
          }),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok || response.status === 201) {
          const result = await response.json()
          console.log('✅ Successfully created payroll override at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Payroll override created successfully'
          }, { status: 201 })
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
        console.warn('❌ Failed to create payroll override at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for payroll override. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create payroll override in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error creating payroll override:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create payroll override',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

