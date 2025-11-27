import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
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
    
    // Validate required fields
    const requiredFields = ['name', 'domain', 'email', 'plan']
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { 
            success: false, 
            error: `${field} is required`,
            message: 'Validation failed'
          },
          { status: 400 }
        )
      }
    }

    // Generate tenant ID
    const tenantId = `TENANT-${Date.now().toString().slice(-6)}`

    // Generate subdomain from name if not provided
    const subdomain = body.subdomain || body.name.toLowerCase().replace(/[^a-z0-9]/g, '')

    // Set plan details based on plan
    const planDetails = {
      'Trial': { name: 'Trial', price: 0, currency: 'INR', billing: 'Free', features: ['Up to 10 Users', 'Basic Features', 'Community Support'] },
      'Basic': { name: 'Basic', price: 10000, currency: 'INR', billing: 'Monthly', features: ['Up to 25 Users', 'Basic Analytics', 'Email Support'] },
      'Professional': { name: 'Professional', price: 25000, currency: 'INR', billing: 'Monthly', features: ['Up to 100 Users', 'Standard Analytics', 'Email Support', 'Basic Integrations'] },
      'Enterprise': { name: 'Enterprise', price: 50000, currency: 'INR', billing: 'Monthly', features: ['Unlimited Users', 'Advanced Analytics', 'Priority Support', 'Custom Integrations'] },
      'Enterprise Plus': { name: 'Enterprise Plus', price: 100000, currency: 'INR', billing: 'Annual', features: ['Unlimited Users', 'Advanced Analytics', '24/7 Support', 'White Label', 'Custom Development'] }
    }

    // Create tenant object
    const newTenant = {
      id: tenantId,
      name: body.name,
      domain: body.domain,
      subdomain: subdomain,
      email: body.email,
      phone: body.phone || '',
      address: body.address || '',
      status: body.plan === 'Trial' ? 'Trial' : 'Active',
      plan: body.plan,
      planDetails: planDetails[body.plan as keyof typeof planDetails],
      subscription: {
        startDate: new Date().toISOString().split('T')[0],
        endDate: body.plan === 'Trial' 
          ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 30 days for trial
          : new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 1 year
        renewalDate: body.plan === 'Trial' 
          ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          : new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        autoRenewal: body.plan !== 'Trial',
        paymentStatus: body.plan === 'Trial' ? 'Free' : 'Pending'
      },
      usage: {
        users: 0,
        maxUsers: body.plan === 'Trial' ? 10 : body.plan === 'Basic' ? 25 : body.plan === 'Professional' ? 100 : -1,
        storage: 0,
        maxStorage: body.plan === 'Trial' ? 5 : body.plan === 'Basic' ? 25 : body.plan === 'Professional' ? 50 : body.plan === 'Enterprise' ? 100 : 500,
        apiCalls: 0,
        maxApiCalls: body.plan === 'Trial' ? 5000 : body.plan === 'Basic' ? 25000 : body.plan === 'Professional' ? 50000 : body.plan === 'Enterprise' ? 100000 : 1000000
      },
      settings: {
        timezone: body.timezone || 'Asia/Kolkata',
        currency: body.currency || 'INR',
        language: body.language || 'en',
        dateFormat: body.dateFormat || 'DD/MM/YYYY',
        customDomain: ['Enterprise', 'Enterprise Plus'].includes(body.plan),
        ssoEnabled: ['Enterprise', 'Enterprise Plus'].includes(body.plan),
        backupEnabled: body.plan !== 'Trial'
      },
      contact: {
        primaryContact: body.primaryContact || '',
        primaryEmail: body.email,
        primaryPhone: body.phone || '',
        billingContact: body.billingContact || body.primaryContact || '',
        billingEmail: body.billingEmail || body.email,
        technicalContact: body.technicalContact || body.primaryContact || '',
        technicalEmail: body.technicalEmail || body.email
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastLoginAt: null,
      notes: body.notes || ''
    }

    // Try to create tenant via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/tenants`,
      `${BACKEND_API_URL}/admin/tenants`,
      `${API_BASE_URL}/api/admin/tenants`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to create tenant at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify(newTenant),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully created tenant at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result || newTenant,
            message: result.message || 'Tenant created successfully'
          }, { status: 201 })
        } else {
          const errorData = await response.json().catch(() => ({}))
          console.warn(`❌ Backend API returned ${response.status} for backend endpoint:`, errorData)
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to create tenant at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for tenant creation. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create tenant in backend', 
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
