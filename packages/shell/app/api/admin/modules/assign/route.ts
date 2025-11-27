import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// POST /api/admin/modules/assign - Assign module to tenant
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.tenantId || !body.moduleId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'tenantId and moduleId are required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to assign module via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/tenants/${body.tenantId}/modules`,
      `${BACKEND_API_URL}/admin/tenants/${body.tenantId}/modules`,
      `${API_BASE_URL}/api/admin/tenants/${body.tenantId}/modules`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to assign module at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify({ moduleId: body.moduleId, module: body.module }),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully assigned module at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Module assigned successfully'
          }, { status: 201 })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to assign module at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for module assignment. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to assign module in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error assigning module:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to assign module', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// DELETE /api/admin/modules/assign - Remove module from tenant
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const tenantId = searchParams.get('tenantId')
    const moduleId = searchParams.get('moduleId')
    
    if (!tenantId || !moduleId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'tenantId and moduleId are required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to remove module via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/tenants/${tenantId}/modules/${moduleId}`,
      `${BACKEND_API_URL}/admin/tenants/${tenantId}/modules/${moduleId}`,
      `${API_BASE_URL}/api/admin/tenants/${tenantId}/modules/${moduleId}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to remove module at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          console.log('✅ Successfully removed module at backend endpoint')
          return NextResponse.json({
            success: true,
            message: 'Module removed successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to remove module at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for module removal. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to remove module in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error removing module:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to remove module', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

