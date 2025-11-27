import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`

// POST /api/payroll/generate-payslips - Generate payslips
export async function POST(request: NextRequest) {
  try {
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

    // Try to generate via backend API
    const possibleEndpoints = [
      `${PAYROLL_API_URL}/generate-payslips`,
      `${BACKEND_API_URL}/payroll/generate-payslips`,
      `${API_BASE_URL}/api/payroll/generate-payslips`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to generate payslips at backend endpoint')
        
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
          signal: AbortSignal.timeout(30000) // 30 seconds for payslip generation
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully generated payslips at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Payslips generated successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to generate payslips at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for payslip generation. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to generate payslips in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error generating payslips:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to generate payslips',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

