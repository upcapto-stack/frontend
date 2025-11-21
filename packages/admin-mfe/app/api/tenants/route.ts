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
        console.log('🔍 Trying to fetch tenants from:', backendUrl)
        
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
          console.log('✅ Successfully fetched tenants from:', backendUrl)
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Tenants retrieved successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Failed to fetch from ${backendUrl}:`, error)
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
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

    // Try to create via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/tenants`,
      `${BACKEND_API_URL}/admin/tenants`,
      `${API_BASE_URL}/api/admin/tenants`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to create tenant at:', backendUrl)
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully created tenant at:', backendUrl)
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Tenant created successfully'
          }, { status: 201 })
        }
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Failed to create tenant at ${backendUrl}:`, error)
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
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

    // Try to update via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/tenants/${body.id}`,
      `${BACKEND_API_URL}/admin/tenants/${body.id}`,
      `${API_BASE_URL}/api/admin/tenants/${body.id}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to update tenant at:', backendUrl)
        
        response = await fetch(backendUrl, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully updated tenant at:', backendUrl)
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Tenant updated successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { success: false, error: `Tenant with ID ${body.id} not found`, message: 'Tenant not found in backend' },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Failed to update tenant at ${backendUrl}:`, error)
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for tenant update. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update tenant in backend', 
        message: 'Backend API is unavailable. Tenant was not updated. Please try again later.' 
      },
      { status: 503 }
    )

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

    // Try to delete via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/tenants/${tenantId}`,
      `${BACKEND_API_URL}/admin/tenants/${tenantId}`,
      `${API_BASE_URL}/api/admin/tenants/${tenantId}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to delete tenant at:', backendUrl)
        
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
          console.log('✅ Successfully deleted tenant at:', backendUrl)
          return NextResponse.json({
            success: true,
            message: 'Tenant deleted successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { success: false, error: `Tenant with ID ${tenantId} not found`, message: 'Tenant not found in backend' },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Failed to delete tenant at ${backendUrl}:`, error)
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for tenant deletion. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete tenant in backend', 
        message: 'Backend API is unavailable. Tenant was not deleted. Please try again later.' 
      },
      { status: 503 }
    )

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
        name: 'Etelios Opticals Pvt Ltd',
        domain: 'etelios.com',
        subdomain: 'etelios',
        email: 'admin@etelios.com',
        phone: '+91-9876543210',
        address: '123 Business Park, Mumbai, Maharashtra 400001',
        status: 'Active',
        plan: 'Enterprise',
        planDetails: {
          name: 'Enterprise',
          price: 50000,
          currency: 'INR',
          billing: 'Monthly',
          features: ['Unlimited Users', 'Advanced Analytics', 'Priority Support', 'Custom Integrations']
        },
        subscription: {
          startDate: '2023-01-01',
          endDate: '2024-12-31',
          renewalDate: '2024-12-31',
          autoRenewal: true,
          paymentStatus: 'Paid'
        },
        usage: {
          users: 150,
          maxUsers: 500,
          storage: 25.5, // GB
          maxStorage: 100, // GB
          apiCalls: 45000,
          maxApiCalls: 100000
        },
        settings: {
          timezone: 'Asia/Kolkata',
          currency: 'INR',
          language: 'en',
          dateFormat: 'DD/MM/YYYY',
          customDomain: true,
          ssoEnabled: true,
          backupEnabled: true
        },
        contact: {
          primaryContact: 'Rajesh Kumar',
          primaryEmail: 'rajesh@etelios.com',
          primaryPhone: '+91-9876543210',
          billingContact: 'Finance Team',
          billingEmail: 'finance@etelios.com',
          technicalContact: 'IT Team',
          technicalEmail: 'it@etelios.com'
        },
        createdAt: '2023-01-01',
        updatedAt: '2024-01-15',
        lastLoginAt: '2024-01-15T10:30:00Z',
        notes: 'Premium customer with custom requirements'
      },
      {
        id: 'TENANT-002',
        name: 'Vision Care Solutions',
        domain: 'visioncare.in',
        subdomain: 'visioncare',
        email: 'admin@visioncare.in',
        phone: '+91-9876543211',
        address: '456 Tech Hub, Bangalore, Karnataka 560001',
        status: 'Active',
        plan: 'Professional',
        planDetails: {
          name: 'Professional',
          price: 25000,
          currency: 'INR',
          billing: 'Monthly',
          features: ['Up to 100 Users', 'Standard Analytics', 'Email Support', 'Basic Integrations']
        },
        subscription: {
          startDate: '2023-06-01',
          endDate: '2024-05-31',
          renewalDate: '2024-05-31',
          autoRenewal: true,
          paymentStatus: 'Paid'
        },
        usage: {
          users: 75,
          maxUsers: 100,
          storage: 15.2, // GB
          maxStorage: 50, // GB
          apiCalls: 25000,
          maxApiCalls: 50000
        },
        settings: {
          timezone: 'Asia/Kolkata',
          currency: 'INR',
          language: 'en',
          dateFormat: 'DD/MM/YYYY',
          customDomain: false,
          ssoEnabled: false,
          backupEnabled: true
        },
        contact: {
          primaryContact: 'Priya Sharma',
          primaryEmail: 'priya@visioncare.in',
          primaryPhone: '+91-9876543211',
          billingContact: 'Accounts Team',
          billingEmail: 'accounts@visioncare.in',
          technicalContact: 'Admin',
          technicalEmail: 'admin@visioncare.in'
        },
        createdAt: '2023-06-01',
        updatedAt: '2024-01-14',
        lastLoginAt: '2024-01-14T15:45:00Z',
        notes: 'Growing business, potential for upgrade'
      },
      {
        id: 'TENANT-003',
        name: 'Optical World Chain',
        domain: 'opticalworld.co.in',
        subdomain: 'opticalworld',
        email: 'admin@opticalworld.co.in',
        phone: '+91-9876543212',
        address: '789 Commercial Street, Delhi, Delhi 110001',
        status: 'Trial',
        plan: 'Trial',
        planDetails: {
          name: 'Trial',
          price: 0,
          currency: 'INR',
          billing: 'Free',
          features: ['Up to 10 Users', 'Basic Features', 'Community Support']
        },
        subscription: {
          startDate: '2024-01-01',
          endDate: '2024-01-31',
          renewalDate: '2024-01-31',
          autoRenewal: false,
          paymentStatus: 'Free'
        },
        usage: {
          users: 8,
          maxUsers: 10,
          storage: 2.1, // GB
          maxStorage: 5, // GB
          apiCalls: 1500,
          maxApiCalls: 5000
        },
        settings: {
          timezone: 'Asia/Kolkata',
          currency: 'INR',
          language: 'en',
          dateFormat: 'DD/MM/YYYY',
          customDomain: false,
          ssoEnabled: false,
          backupEnabled: false
        },
        contact: {
          primaryContact: 'Amit Singh',
          primaryEmail: 'amit@opticalworld.co.in',
          primaryPhone: '+91-9876543212',
          billingContact: 'Amit Singh',
          billingEmail: 'amit@opticalworld.co.in',
          technicalContact: 'Amit Singh',
          technicalEmail: 'amit@opticalworld.co.in'
        },
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15',
        lastLoginAt: '2024-01-15T09:20:00Z',
        notes: 'Trial user, needs follow-up for conversion'
      },
      {
        id: 'TENANT-004',
        name: 'Lens Craft Studio',
        domain: 'lenscraft.com',
        subdomain: 'lenscraft',
        email: 'admin@lenscraft.com',
        phone: '+91-9876543213',
        address: '321 Design District, Pune, Maharashtra 411001',
        status: 'Suspended',
        plan: 'Basic',
        planDetails: {
          name: 'Basic',
          price: 10000,
          currency: 'INR',
          billing: 'Monthly',
          features: ['Up to 25 Users', 'Basic Analytics', 'Email Support']
        },
        subscription: {
          startDate: '2023-09-01',
          endDate: '2024-08-31',
          renewalDate: '2024-08-31',
          autoRenewal: false,
          paymentStatus: 'Overdue'
        },
        usage: {
          users: 20,
          maxUsers: 25,
          storage: 8.5, // GB
          maxStorage: 25, // GB
          apiCalls: 12000,
          maxApiCalls: 25000
        },
        settings: {
          timezone: 'Asia/Kolkata',
          currency: 'INR',
          language: 'en',
          dateFormat: 'DD/MM/YYYY',
          customDomain: false,
          ssoEnabled: false,
          backupEnabled: true
        },
        contact: {
          primaryContact: 'Neha Gupta',
          primaryEmail: 'neha@lenscraft.com',
          primaryPhone: '+91-9876543213',
          billingContact: 'Finance',
          billingEmail: 'finance@lenscraft.com',
          technicalContact: 'Neha Gupta',
          technicalEmail: 'neha@lenscraft.com'
        },
        createdAt: '2023-09-01',
        updatedAt: '2024-01-10',
        lastLoginAt: '2024-01-05T14:30:00Z',
        notes: 'Payment overdue, suspended until payment received'
      },
      {
        id: 'TENANT-005',
        name: 'Specsavers India',
        domain: 'specsavers.in',
        subdomain: 'specsavers',
        email: 'admin@specsavers.in',
        phone: '+91-9876543214',
        address: '654 Corporate Plaza, Chennai, Tamil Nadu 600001',
        status: 'Active',
        plan: 'Enterprise Plus',
        planDetails: {
          name: 'Enterprise Plus',
          price: 100000,
          currency: 'INR',
          billing: 'Annual',
          features: ['Unlimited Users', 'Advanced Analytics', '24/7 Support', 'White Label', 'Custom Development']
        },
        subscription: {
          startDate: '2023-04-01',
          endDate: '2025-03-31',
          renewalDate: '2025-03-31',
          autoRenewal: true,
          paymentStatus: 'Paid'
        },
        usage: {
          users: 500,
          maxUsers: -1, // Unlimited
          storage: 150.8, // GB
          maxStorage: 500, // GB
          apiCalls: 250000,
          maxApiCalls: 1000000
        },
        settings: {
          timezone: 'Asia/Kolkata',
          currency: 'INR',
          language: 'en',
          dateFormat: 'DD/MM/YYYY',
          customDomain: true,
          ssoEnabled: true,
          backupEnabled: true
        },
        contact: {
          primaryContact: 'Rohit Sharma',
          primaryEmail: 'rohit@specsavers.in',
          primaryPhone: '+91-9876543214',
          billingContact: 'Finance Director',
          billingEmail: 'finance@specsavers.in',
          technicalContact: 'CTO',
          technicalEmail: 'cto@specsavers.in'
        },
        createdAt: '2023-04-01',
        updatedAt: '2024-01-16',
        lastLoginAt: '2024-01-16T11:15:00Z',
        notes: 'Largest customer, requires dedicated support'
      }
    ]

    // Apply filters
    let filteredTenants = tenants
    
    if (search) {
      filteredTenants = filteredTenants.filter(tenant =>
        tenant.name.toLowerCase().includes(search.toLowerCase()) ||
        tenant.domain.toLowerCase().includes(search.toLowerCase()) ||
        tenant.email.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (status !== 'all') {
      filteredTenants = filteredTenants.filter(tenant => 
        tenant.status.toLowerCase() === status.toLowerCase()
      )
    }

    if (plan !== 'all') {
      filteredTenants = filteredTenants.filter(tenant => 
        tenant.plan.toLowerCase() === plan.toLowerCase()
      )
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedTenants = filteredTenants.slice(startIndex, endIndex)

    // Calculate stats
    const stats = {
      total: filteredTenants.length,
      totalRevenue: filteredTenants.reduce((sum, t) => sum + t.planDetails.price, 0),
      totalUsers: filteredTenants.reduce((sum, t) => sum + t.usage.users, 0),
      totalStorage: filteredTenants.reduce((sum, t) => sum + t.usage.storage, 0),
      avgUsersPerTenant: filteredTenants.length > 0 
        ? filteredTenants.reduce((sum, t) => sum + t.usage.users, 0) / filteredTenants.length
        : 0,
      byStatus: {
        active: filteredTenants.filter(t => t.status === 'Active').length,
        trial: filteredTenants.filter(t => t.status === 'Trial').length,
        suspended: filteredTenants.filter(t => t.status === 'Suspended').length,
        inactive: filteredTenants.filter(t => t.status === 'Inactive').length
      },
      byPlan: {
        trial: filteredTenants.filter(t => t.plan === 'Trial').length,
        basic: filteredTenants.filter(t => t.plan === 'Basic').length,
        professional: filteredTenants.filter(t => t.plan === 'Professional').length,
        enterprise: filteredTenants.filter(t => t.plan === 'Enterprise').length,
        enterprisePlus: filteredTenants.filter(t => t.plan === 'Enterprise Plus').length
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        tenants: paginatedTenants,
        pagination: {
          page,
          limit,
          total: filteredTenants.length,
          pages: Math.ceil(filteredTenants.length / limit),
          hasNext: endIndex < filteredTenants.length,
          hasPrev: page > 1
        },
        stats
      },
      message: 'Tenants retrieved successfully'
    })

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

    // In real implementation, save to database
    console.log('Creating tenant:', newTenant)

    return NextResponse.json({
      success: true,
      data: newTenant,
      message: 'Tenant created successfully'
    }, { status: 201 })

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
