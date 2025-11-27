import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`

// POST /api/hr/leaves/{id}/approve - Approve leave
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    
    if (!id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Leave ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to approve via backend API
    const possibleEndpoints = [
      `${HRMS_API_URL}/leaves/${id}/approve`,
      `${BACKEND_API_URL}/hr/leaves/${id}/approve`,
      `${API_BASE_URL}/api/hr/leaves/${id}/approve`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to approve leave at backend endpoint')
        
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
          console.log('✅ Successfully approved leave at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Leave approved successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to approve leave at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for leave approval ${id}. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to approve leave in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error approving leave:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to approve leave',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

