import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'

// POST /api/payroll/monthly - Process monthly payroll
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`
    const body = await request.json()
    
    // Validate required fields
    if (!body.month || !body.year) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Month and year are required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to process via backend API
    const possibleEndpoints = [
      `${PAYROLL_API_URL}/monthly`,
      `${BACKEND_API_URL}/payroll/monthly`,
      `${API_BASE_URL}/api/payroll/monthly`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to process monthly payroll at backend endpoint')
        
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
          signal: AbortSignal.timeout(30000) // 30 seconds for payroll processing
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully processed monthly payroll at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Monthly payroll processed successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to process monthly payroll at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for monthly payroll processing. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to process monthly payroll in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error processing monthly payroll:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to process monthly payroll',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

