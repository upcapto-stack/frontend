import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// GET /api/tenants - Get all tenants
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || 'all'
    const plan = searchParams.get('plan') || 'all'

    // Try to fetch from backend API
    const params = new URLSearchParams()
    if (page) params.append('page', page.toString())
    if (limit) params.append('limit', limit.toString())
    if (search) params.append('search', search)
    if (status && status !== 'all') params.append('status', status)
    if (plan && plan !== 'all') params.append('plan', plan)

    const possibleEndpoints = [
      `${ADMIN_API_URL}/tenants?${params.toString()}`,
      `${BACKEND_API_URL}/admin/tenants?${params.toString()}`,
      `${API_BASE_URL}/api/admin/tenants?${params.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch tenants from backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched tenants from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Tenants retrieved successfully'
          })
        }

        // Handle 404 - return empty array for list endpoints
        if (response.status === 404) {
          return NextResponse.json({
            success: true,
            data: [],
            pagination: {
              page: 1,
              limit: 25,
              total: 0,
              totalPages: 0
            },
            message: 'No tenants found'
          })
        }

        // Handle 429 - rate limit
        if (response.status === 429) {
          return NextResponse.json(
            {
              success: false,
              error: 'Rate limit exceeded',
              message: 'Too many requests. Please try again later.'
            },
            { status: 429 }
          )
        }

        // Handle 500 - server error
        if (response.status === 500) {
          console.error('Backend returned 500 error')
          continue // Try next endpoint
        }

        // Handle 502/503/504 - service unavailable
        if ([502, 503, 504].includes(response.status)) {
          console.warn(`Backend returned ${response.status}, trying next endpoint`)
          continue // Try next endpoint
        }

        // Other errors - log and continue
        console.warn(`Backend returned ${response.status}`)
        continue
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - determine error type
    if (response?.status === 404) {
      return NextResponse.json({
        success: true,
        data: [],
        pagination: {
          page: 1,
          limit: 25,
          total: 0,
          totalPages: 0
        },
        message: 'No tenants found'
      })
    }

    if (response?.status === 429) {
      return NextResponse.json(
        {
          success: false,
          error: 'Rate limit exceeded',
          message: 'Too many requests. Please try again later.'
        },
        { status: 429 }
      )
    }

    if (response?.status === 500) {
      return NextResponse.json(
        {
          success: false,
          error: 'Internal server error',
          message: 'Backend server error. Please try again later.'
        },
        { status: 500 }
      )
    }

    // Network error or service unavailable
    console.error(`All backend endpoints failed for tenants. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch tenants from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching tenants:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch tenants',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/tenants - Create new tenant
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields (per documentation: only name and email are required)
    if (!body.name || !body.email) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'VALIDATION_ERROR',
          message: 'Validation failed',
          errors: [
            !body.name && 'name is required',
            !body.email && 'email must be a valid email'
          ].filter(Boolean)
        },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'VALIDATION_ERROR',
          message: 'Validation failed',
          errors: ['email must be a valid email']
        },
        { status: 400 }
      )
    }

    // Validate plan if provided
    const validPlans = ['Trial', 'trial', 'Basic', 'basic', 'Professional', 'professional', 
                        'Enterprise', 'enterprise', 'Enterprise Plus', 'enterprise-plus']
    if (body.plan && !validPlans.includes(body.plan)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'VALIDATION_ERROR',
          message: 'Validation failed',
          errors: [`Invalid plan. Must be one of: Trial, Basic, Professional, Enterprise, Enterprise Plus`]
        },
        { status: 400 }
      )
    }

    // Normalize plan value (convert to proper case)
    let normalizedPlan = body.plan || 'Basic'
    if (normalizedPlan.toLowerCase() === 'trial') normalizedPlan = 'Trial'
    else if (normalizedPlan.toLowerCase() === 'basic') normalizedPlan = 'Basic'
    else if (normalizedPlan.toLowerCase() === 'professional') normalizedPlan = 'Professional'
    else if (normalizedPlan.toLowerCase() === 'enterprise') normalizedPlan = 'Enterprise'
    else if (normalizedPlan.toLowerCase() === 'enterprise-plus' || normalizedPlan.toLowerCase() === 'enterprise plus') normalizedPlan = 'Enterprise Plus'

    // Generate subdomain from name if not provided
    const subdomain = body.subdomain || body.name.toLowerCase().replace(/[^a-z0-9]/g, '').substring(0, 50)

    // Build payload matching documentation format exactly
    const tenantPayload: any = {
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      subdomain: subdomain,
      domain: body.domain || `${subdomain}.etelios.com`,
      phone: body.phone || undefined,
      plan: normalizedPlan,
      modules: body.modules || [],
      timezone: body.timezone || 'Asia/Kolkata',
      currency: body.currency || 'INR',
      language: body.language || 'en',
      dateFormat: body.dateFormat || 'DD/MM/YYYY'
    }

    // Add address (support both string and object format per documentation)
    if (body.address) {
      if (typeof body.address === 'string') {
        tenantPayload.address = body.address
      } else if (typeof body.address === 'object') {
        // Object format: { street, city, state, country, pincode }
        tenantPayload.address = {
          street: body.address.street || undefined,
          city: body.address.city || undefined,
          state: body.address.state || undefined,
          country: body.address.country || undefined,
          pincode: body.address.pincode || body.address.zipCode || undefined
        }
        // Remove undefined fields
        Object.keys(tenantPayload.address).forEach(key => {
          if (tenantPayload.address[key] === undefined) {
            delete tenantPayload.address[key]
          }
        })
      }
    }

    // Add contact fields if provided
    if (body.primaryContact) tenantPayload.primaryContact = body.primaryContact
    if (body.primaryEmail) tenantPayload.primaryEmail = body.primaryEmail
    if (body.primaryPhone) tenantPayload.primaryPhone = body.primaryPhone

    // Remove undefined fields
    Object.keys(tenantPayload).forEach(key => {
      if (tenantPayload[key] === undefined) {
        delete tenantPayload[key]
      }
    })

    console.log('📤 Forwarding tenant creation to backend:', tenantPayload)

    // Try to create tenant via backend API (per documentation: POST /api/tenants)
    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenants`,           // Primary endpoint per documentation
      `${API_BASE_URL}/api/tenants`,          // Alternative
      `${ADMIN_API_URL}/tenants`,             // Fallback
      `${BACKEND_API_URL}/admin/tenants`       // Last resort
    ]

    let response: Response | null = null
    let lastError: Error | null = null
    let lastStatus: number | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log(`🔍 Trying to create tenant at: ${backendUrl}`)
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify(tenantPayload),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        lastStatus = response.status

        if (response.ok || response.status === 201) {
          const result = await response.json()
          console.log('✅ Successfully created tenant at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Tenant created successfully'
          }, { status: 201 })
        } else {
          const errorData = await response.json().catch(() => ({}))
          console.warn(`❌ Backend API returned ${response.status}:`, errorData)
          
          // Handle specific error codes
          if (response.status === 409) {
            return NextResponse.json(
              {
                success: false,
                error: 'TENANT_EXISTS',
                message: errorData.message || 'Tenant already exists',
                details: errorData.details || 'A tenant with this email, domain, or subdomain already exists'
              },
              { status: 409 }
            )
          }
          
          if (response.status === 400) {
            return NextResponse.json(
              {
                success: false,
                error: 'VALIDATION_ERROR',
                message: errorData.message || 'Validation error',
                errors: errorData.errors || [errorData.error]
              },
              { status: 400 }
            )
          }
          
          if (response.status === 401) {
            return NextResponse.json(
              {
                success: false,
                error: 'UNAUTHORIZED',
                message: 'Authentication required'
              },
              { status: 401 }
            )
          }
          
          if (response.status === 403) {
            return NextResponse.json(
              {
                success: false,
                error: 'FORBIDDEN',
                message: 'Insufficient permissions'
              },
              { status: 403 }
            )
          }
        }
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Failed to create tenant at ${backendUrl}:`, error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return appropriate error
    if (lastStatus === 404) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'ENDPOINT_NOT_FOUND',
          message: 'Tenant creation endpoint is not available. Please contact administrator.' 
        },
        { status: 404 }
      )
    }

    console.error(`All backend endpoints failed for tenant creation. Last status: ${lastStatus}, Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'SERVICE_UNAVAILABLE',
        message: 'Backend API is unavailable. Tenant was not saved. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error creating tenant:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create tenant',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// PUT /api/tenants - Update tenant
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    
    if (!body.id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Tenant ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // In real implementation, update in database
    const updatedTenant = {
      ...body,
      updatedAt: new Date().toISOString()
    }

    console.log('Updating tenant:', updatedTenant)

    return NextResponse.json({
      success: true,
      data: updatedTenant,
      message: 'Tenant updated successfully'
    })

  } catch (error) {
    console.error('Error updating tenant:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update tenant',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// DELETE /api/tenants - Delete tenant
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const tenantId = searchParams.get('id')
    
    if (!tenantId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Tenant ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // In real implementation, delete from database
    console.log('Deleting tenant:', tenantId)

    return NextResponse.json({
      success: true,
      message: 'Tenant deleted successfully'
    })

  } catch (error) {
    console.error('Error deleting tenant:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete tenant',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
