import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// POST /api/tenants/{id}/suspend - Suspend tenant
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()
    
    if (!id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Tenant ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Prepare suspend request body
    const suspendData = {
      reason: body.reason || 'Suspended by admin',
      suspensionDate: body.suspensionDate || new Date().toISOString().split('T')[0]
    }

    // Try to suspend via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/tenants/${id}/suspend`,
      `${BACKEND_API_URL}/admin/tenants/${id}/suspend`,
      `${API_BASE_URL}/api/admin/tenants/${id}/suspend`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to suspend tenant at backend endpoint')
        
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
          body: JSON.stringify(suspendData),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully suspended tenant at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Tenant suspended successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { 
              success: false, 
              error: `Tenant with ID ${id} not found`,
              message: 'Tenant not found'
            },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to suspend tenant at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for tenant suspension ${id}. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to suspend tenant in backend', 
        message: 'Backend API is unavailable. Tenant was not suspended. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error suspending tenant:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to suspend tenant',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

