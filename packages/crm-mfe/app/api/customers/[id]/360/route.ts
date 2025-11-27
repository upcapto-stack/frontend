import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const CRM_API_URL = `${BACKEND_API_URL}/crm`

// GET /api/customers/:id/360 - Get customer 360° view
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Customer ID is required' },
        { status: 400 }
      )
    }

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${CRM_API_URL}/customers/${id}/360`,
      `${BACKEND_API_URL}/crm/customers/${id}/360`,
      `${API_BASE_URL}/api/crm/customers/${id}/360`,
      `${CRM_API_URL}/customers/${id}/view`,
      `${BACKEND_API_URL}/crm/customers/${id}/view`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch customer 360 view from backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched customer 360 view from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Customer 360 view retrieved successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { 
              success: false, 
              error: `Customer with ID ${id} not found`,
              message: 'Customer not found in backend'
            },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for customer 360 view. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch customer 360 view from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching customer 360 view:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch customer 360 view',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

