import { NextRequest, NextResponse } from 'next/server'
import { tenantsService } from '@/lib/services/tenants.service'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

/**
 * GET /api/tenants/{id} - Get company by ID
 * READ-ONLY operation - Platform Admin can only view company details
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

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
      const result = await tenantsService.getTenantById(id)
      return NextResponse.json({
        success: true,
        data: result,
        message: 'Company retrieved successfully'
      })
    } catch (serviceError: any) {
      // Fallback to direct backend call
      const possibleEndpoints = [
        `${ADMIN_API_URL}/tenants/${id}`,
        `${BACKEND_API_URL}/admin/tenants/${id}`,
        `${API_BASE_URL}/api/admin/tenants/${id}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            credentials: 'include',
            signal: AbortSignal.timeout(10000)
          })

          if (response.ok) {
            const result = await response.json()
            return NextResponse.json({
              success: true,
              data: result.data || result,
              message: result.message || 'Company retrieved successfully'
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
          error: 'Failed to fetch company from backend', 
          message: 'Backend API is unavailable. Please try again later.' 
        },
        { status: 503 }
      )
    }
  } catch (error) {
    console.error('Error fetching company:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch company',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

/**
 * PUT /api/tenants/{id} - REMOVED: Platform Admin cannot update tenant details
 * Tenant details editing is tenant-operational
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return NextResponse.json(
    { 
      success: false, 
      error: 'FORBIDDEN',
      message: 'Platform Admin cannot update company details. Company management is tenant-operational and must be performed by company admins.'
    },
    { status: 403 }
  )
}

/**
 * DELETE /api/tenants/{id} - Delete company
 * Platform Admin operation - Only company lifecycle management allowed
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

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
      await tenantsService.deleteTenant(id)
      return NextResponse.json({
        success: true,
        message: 'Company deleted successfully'
      })
    } catch (serviceError: any) {
      // Fallback to direct backend call
      const possibleEndpoints = [
        `${ADMIN_API_URL}/tenants/${id}`,
        `${BACKEND_API_URL}/admin/tenants/${id}`,
        `${API_BASE_URL}/api/admin/tenants/${id}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          response = await fetch(backendUrl, {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            credentials: 'include',
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok || response.status === 204) {
            return NextResponse.json({
              success: true,
              message: 'Company deleted successfully'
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
          error: 'Failed to delete company in backend', 
          message: 'Backend API is unavailable. Company was not deleted. Please try again later.' 
        },
        { status: 503 }
      )
    }
  } catch (error) {
    console.error('Error deleting company:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete company',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
