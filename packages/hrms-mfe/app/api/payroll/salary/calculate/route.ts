import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'

// POST /api/payroll/salary/calculate - Calculate salary
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`
    const body = await request.json()
    
    // Validate required fields
    if (!body.employee_id || !body.gross_monthly) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Employee ID and gross monthly salary are required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to calculate via backend API
    const possibleEndpoints = [
      `${PAYROLL_API_URL}/salary/calculate`,
      `${BACKEND_API_URL}/payroll/salary/calculate`,
      `${API_BASE_URL}/api/payroll/salary/calculate`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to calculate salary at backend endpoint')
        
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
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully calculated salary at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Salary calculated successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to calculate salary at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for salary calculation. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to calculate salary in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error calculating salary:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to calculate salary',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

