import { NextRequest, NextResponse } from 'next/server'
import { tenantsService } from '@/lib/services/tenants.service'
import { getAuthHeader } from '@/lib/api-route-helpers'

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000').replace(/\/+$/, '')
const BACKEND = API_BASE.endsWith('/api') ? API_BASE : `${API_BASE}/api`

// Kept for DELETE handler below (multi-endpoint domain fallback pattern).
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`
const BACKEND_IP_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || process.env.API_BASE_URL?.trim() || ''

// CRITICAL: Disable SSL verification for self-signed certificates (development only!)
if (process.env.NODE_ENV !== 'production') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
}

function getToken(request: NextRequest): string | null {
  return request.cookies.get('access_token')?.value ||
         request.cookies.get('auth-token')?.value ||
         request.headers.get('authorization')?.replace('Bearer ', '') ||
         null
}

/**
 * GET /api/tenants/{id} - Get tenant by ID.
 * Canonical BFF pattern. The previous multi-endpoint variant injected a
 * hardcoded `Host: api.etelios.com` header which confused the local
 * backend gateway and forced 503 on every request.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  if (!id) {
    return NextResponse.json(
      { success: false, error: 'Tenant ID is required', message: 'Validation failed' },
      { status: 400 }
    )
  }
  const token = getToken(request)
  if (!token) {
    return NextResponse.json(
      { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
      { status: 401 }
    )
  }
  try {
    const res = await fetch(`${BACKEND}/tenants/${encodeURIComponent(id)}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      credentials: 'include',
      signal: AbortSignal.timeout(8000),
    })
    if (res.ok) {
      const body = await res.json()
      return NextResponse.json({ success: true, data: body.data ?? body })
    }
    if (res.status === 404) {
      return NextResponse.json(
        { success: false, error: 'Tenant not found' },
        { status: 404 }
      )
    }
    const errBody = await res.json().catch(() => ({}))
    return NextResponse.json(
      { success: false, error: errBody?.error ?? errBody?.message ?? `Backend error (${res.status})` },
      { status: res.status }
    )
  } catch (err: unknown) {
    return NextResponse.json(
      { success: false, error: 'Backend unavailable', message: (err as Error).message },
      { status: 503 }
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
