import { NextRequest, NextResponse } from 'next/server'
import { tenantsService } from '@/lib/services/tenants.service'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

/**
 * POST /api/tenants/{id}/suspend - Suspend company
 * Platform Admin operation - Only company lifecycle management allowed
 */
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
          error: 'Company ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Validate authentication
    const token = request.headers.get('authorization')?.replace('Bearer ', '') ||
                 request.cookies.get('auth-token')?.value ||
                 request.cookies.get('access_token')?.value

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
        { status: 401 }
      )
    }

    // Use service layer
    try {
      await tenantsService.suspendTenant(id)
      return NextResponse.json({
        success: true,
        message: 'Company suspended successfully'
      })
    } catch (serviceError: any) {
      // Fallback to direct backend call
      const suspendData = {
        reason: body.reason || 'Suspended by platform admin'
      }

      const possibleEndpoints = [
        `${ADMIN_API_URL}/tenants/${id}/suspend`,
        `${BACKEND_API_URL}/admin/tenants/${id}/suspend`,
        `${API_BASE_URL}/api/admin/tenants/${id}/suspend`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(suspendData),
            credentials: 'include',
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok) {
            const result = await response.json()
            return NextResponse.json({
              success: true,
              data: result.data || result,
              message: result.message || 'Company suspended successfully'
            })
          } else if (response.status === 404) {
            return NextResponse.json(
              { 
                success: false, 
                error: `Company with ID ${id} not found`,
                message: 'Company not found'
              },
              { status: 404 }
            )
          }
        } catch (error) {
          lastError = error as Error
          continue
        }
      }

      console.error(`All backend endpoints failed. Last error:`, lastError?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to suspend company in backend', 
          message: 'Backend API is unavailable. Company was not suspended. Please try again later.' 
        },
        { status: 503 }
      )
    }
  } catch (error) {
    console.error('Error suspending company:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to suspend company',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
