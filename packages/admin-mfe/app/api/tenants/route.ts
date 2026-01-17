import { NextRequest, NextResponse } from 'next/server'
import { tenantsService } from '@/lib/services/tenants.service'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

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
      const result = await tenantsService.getTenants({
        search: search || undefined,
        status: status !== 'all' ? status : undefined,
        page,
        limit
      })

      return NextResponse.json({
        success: true,
        data: result.data || [],
        total: result.total || 0,
        page: result.page || page,
        limit: result.limit || limit,
        totalPages: result.totalPages || Math.ceil((result.total || 0) / limit),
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
        `${ADMIN_API_URL}/tenants?${params.toString()}`,
        `${BACKEND_API_URL}/admin/tenants?${params.toString()}`,
        `${API_BASE_URL}/api/admin/tenants?${params.toString()}`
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

    // Use service layer
    try {
      const result = await tenantsService.createTenant({
        name: body.name.trim(),
        email: body.email.trim().toLowerCase(),
        subdomain: body.subdomain?.trim().toLowerCase(),
        phone: body.phone || undefined,
        plan: body.plan || 'Basic',
        modules: body.modules || [],
        address: body.address || undefined,
        timezone: body.timezone || undefined,
        currency: body.currency || undefined,
        language: body.language || undefined,
        dateFormat: body.dateFormat || undefined,
        primaryContact: body.primaryContact || undefined
      })

      return NextResponse.json({
        success: true,
        data: result,
        message: 'Company created successfully'
      }, { status: 201 })
    } catch (serviceError: any) {
      // If service layer fails, try direct backend call as fallback
      const possibleEndpoints = [
        `${BACKEND_API_URL}/tenants`,
        `${API_BASE_URL}/api/tenants`,
        `${ADMIN_API_URL}/tenants`,
        `${BACKEND_API_URL}/admin/tenants`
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
            body: JSON.stringify(body),
            credentials: 'include',
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok || response.status === 201) {
            const result = await response.json()
            return NextResponse.json({
              success: true,
              data: result.data || result,
              message: result.message || 'Company created successfully'
            }, { status: 201 })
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
          error: 'Failed to create company in backend', 
          message: 'Backend API is unavailable. Company was not saved. Please try again later.' 
        },
        { status: 503 }
      )
    }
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
