import { NextRequest, NextResponse } from 'next/server'
import { tenantsService } from '@/lib/services/tenants.service'
import { getAuthHeader } from '@/lib/api-route-helpers'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// Backend URL from env (set NEXT_PUBLIC_API_BASE_URL)
const BACKEND_IP_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || process.env.API_BASE_URL?.trim() || ''

// CRITICAL: Disable SSL verification for self-signed certificates (development only!)
if (process.env.NODE_ENV !== 'production') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
}

/**
 * GET /api/tenants/{id} - Get company by ID
 * READ-ONLY operation - Platform Admin can only view company details
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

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

    // Validate authentication using helper
    const authHeader = getAuthHeader(request)

    if (!authHeader) {
      console.warn('[Admin MFE] GET /api/tenants/[id] - No auth token found')
      return NextResponse.json(
        { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
        { status: 401 }
      )
    }

    console.log('🔑 [Admin MFE] GET /api/tenants/[id] - Auth present, ID:', id)
    
    // Skip service layer - directly call backend (service uses localStorage)
    console.log('🔄 [Admin MFE] Fetching tenant by ID from backend...')
    
    const possibleEndpoints = [
      `${BACKEND_IP_URL}/api/tenants/${id}`,           // ✅ IP first
      `${BACKEND_IP_URL}/api/admin/tenants/${id}`,     // IP alternate
      `${ADMIN_API_URL}/tenants/${id}`,                // Domain fallback
      `${BACKEND_API_URL}/admin/tenants/${id}`,        // Domain fallback
      `${API_BASE_URL}/api/admin/tenants/${id}`        // Domain fallback
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log(`🔄 [Admin MFE] Attempting GET: ${backendUrl}`)
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': authHeader,
            'Host': 'api.etelios.com'  // CRITICAL: Required by backend
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })
        
        console.log(`📡 [Admin MFE] Response from ${backendUrl}: ${response.status}`)

        if (response.ok) {
          const result = await response.json()
          console.log(`✅ [Admin MFE] Company fetched successfully: ${result.data?.name || 'Unknown'}`)
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Company retrieved successfully'
          })
        } else if (response.status === 404) {
          console.warn(`⚠️ [Admin MFE] Company ${id} not found at ${backendUrl}`)
          // Don't return immediately - try other endpoints
          lastError = new Error('Company not found (404)')
          continue
        }
      } catch (error) {
        lastError = error as Error
        console.error(`❌ [Admin MFE] Error at ${backendUrl}:`, error)
        continue
      }
    }

    console.error(`❌ [Admin MFE] All backend endpoints failed. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch company from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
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
  { params }: { params: Promise<{ id: string }> }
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
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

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

    // Validate authentication using helper
    const authHeader = getAuthHeader(request)

    if (!authHeader) {
      console.warn('[Admin MFE] DELETE /api/tenants/[id] - No auth token found')
      return NextResponse.json(
        { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
        { status: 401 }
      )
    }
    
    console.log('🔑 [Admin MFE] DELETE /api/tenants/[id] - Auth present, ID:', id)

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
        `${BACKEND_IP_URL}/api/tenants/${id}`,           // ✅ IP first
        `${BACKEND_IP_URL}/api/admin/tenants/${id}`,     // IP alternate
        `${ADMIN_API_URL}/tenants/${id}`,                // Domain fallback
        `${BACKEND_API_URL}/admin/tenants/${id}`,        // Domain fallback
        `${API_BASE_URL}/api/admin/tenants/${id}`        // Domain fallback
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log(`🔄 [Admin MFE] Attempting DELETE: ${backendUrl}`)
          
          response = await fetch(backendUrl, {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': authHeader,
              'Host': 'api.etelios.com'  // CRITICAL: Required by backend
            },
            credentials: 'include',
            signal: AbortSignal.timeout(15000)
          })
          
          console.log(`📡 [Admin MFE] Response from ${backendUrl}: ${response.status}`)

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
