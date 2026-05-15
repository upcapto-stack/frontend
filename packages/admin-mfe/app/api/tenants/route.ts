import { NextRequest, NextResponse } from 'next/server'
import { tenantsService } from '@/lib/services/tenants.service'
import { getAuthHeader, createFetchOptions } from '@/lib/api-route-helpers'

// API Configuration - env only (set NEXT_PUBLIC_API_BASE_URL)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || process.env.API_BASE_URL?.trim() || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`
const BACKEND_IP_URL = API_BASE_URL || ''

// CRITICAL: Disable SSL verification for self-signed certificates (development only!)
// Set environment variable to bypass SSL verification in Node.js
if (process.env.NODE_ENV !== 'production') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
}

/**
 * GET /api/tenants - Get all companies (tenants)
 * READ-ONLY operation - Platform Admin can only view companies
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || 'all'

    // Validate authentication using helper
    const authHeader = getAuthHeader(request)

    if (!authHeader) {
      console.warn('[Admin MFE] GET /api/tenants - No auth token found')
      return NextResponse.json(
        { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
        { status: 401 }
      )
    }
    
    console.log('🔑 [Admin MFE] GET /api/tenants - Auth present')
    
    // Extract token for service layer (which expects just the token, not Bearer prefix)
    const token = authHeader.replace('Bearer ', '')

    // Use service layer
    try {
      const result = await tenantsService.getTenants({
        search: search || undefined,
        status: status !== 'all' ? status : undefined,
        page,
        limit
      })

      const list = Array.isArray(result.data) ? result.data : []
      const total = result.total || list.length
      const totalPages = result.totalPages || Math.ceil(total / limit) || 1
      return NextResponse.json({
        success: true,
        data: list,
        // Nested `pagination` matches TenantListResponse so the client can read
        // res.pagination.{total,total_pages,page,per_page} per its typed contract.
        pagination: {
          page: result.page || page,
          per_page: result.limit || limit,
          total,
          total_pages: totalPages,
        },
        // Top-level pagination fields kept for back-compat with older consumers
        // that read these directly (e.g. some platform companies pages).
        total,
        page: result.page || page,
        limit: result.limit || limit,
        totalPages,
        message: 'Companies retrieved successfully'
      })
    } catch (serviceError: any) {
      // If service layer fails, try direct backend call as fallback
      const params = new URLSearchParams()
      if (page) params.append('page', page.toString())
      if (limit) params.append('limit', limit.toString())
      if (search) params.append('search', search)
      if (status && status !== 'all') params.append('status', status)

      const possibleEndpoints = [
        `${BACKEND_IP_URL}/api/tenants?${params.toString()}`,           // ✅ IP first
        `${BACKEND_IP_URL}/api/admin/tenants?${params.toString()}`,     // IP alternate
        `${ADMIN_API_URL}/tenants?${params.toString()}`,                // Domain fallback
        `${BACKEND_API_URL}/admin/tenants?${params.toString()}`,        // Domain fallback
        `${API_BASE_URL}/api/admin/tenants?${params.toString()}`        // Domain fallback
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
            const list = Array.isArray(result.data) ? result.data : Array.isArray(result) ? result : []
            const total = result.total ?? list.length
            return NextResponse.json({
              success: true,
              data: list,
              pagination: {
                page: result.page ?? page,
                per_page: result.limit ?? limit,
                total,
                total_pages: result.totalPages ?? (Math.ceil(total / limit) || 1),
              },
              total,
              page: result.page ?? page,
              limit: result.limit ?? limit,
              message: result.message || 'Companies retrieved successfully'
            })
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
          error: 'Failed to fetch companies from backend', 
          message: 'Backend API is unavailable. Please try again later.' 
        },
        { status: 503 }
      )
    }
  } catch (error) {
    console.error('Error fetching companies:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch companies',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

/**
 * POST /api/tenants - Create new company (tenant)
 * Platform Admin operation - Only company lifecycle management allowed
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate authentication using helper
    const authHeader = getAuthHeader(request)

    if (!authHeader) {
      console.warn('[Admin MFE] POST /api/tenants - No auth token found')
      return NextResponse.json(
        { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
        { status: 401 }
      )
    }
    
    console.log('🔑 [Admin MFE] POST /api/tenants - Auth present')

    // Validate required fields
    if (!body.name || !body.email) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Validation failed',
          message: 'Name and email are required'
        },
        { status: 400 }
      )
    }

    // CRITICAL: Direct backend call (service layer uses localStorage - not available server-side!)
    // Try multiple backend endpoints - IP address first (works!), then domain fallback
    const possibleEndpoints = [
      `${BACKEND_IP_URL}/api/tenants`,           // ✅ THIS WORKS!
      `${BACKEND_IP_URL}/api/admin/tenants`,     // Alternate IP endpoint
      `${BACKEND_API_URL}/tenants`,              // Domain fallback
      `${API_BASE_URL}/api/tenants`,             // Domain fallback
      `${ADMIN_API_URL}/tenants`,                // Domain fallback
      `${BACKEND_API_URL}/admin/tenants`         // Domain fallback
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log(`🔄 [Admin MFE] Attempting to create tenant at: ${backendUrl}`)
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': authHeader,
            'Host': 'api.etelios.com'  // CRITICAL: Required by backend
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        console.log(`📡 Response from ${backendUrl}: ${response.status}`)
        
        if (response.ok || response.status === 201) {
          const result = await response.json()
          console.log(`✅ Tenant created successfully via ${backendUrl}`)
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Company created successfully'
          }, { status: 201 })
        }
      } catch (error) {
        lastError = error as Error
        console.error(`❌ Failed at ${backendUrl}:`, error)
        continue
      }
    }

    console.error(`❌ All backend endpoints failed. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create company in backend', 
        message: 'Backend API is unavailable. Company was not saved. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error creating company:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create company',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
