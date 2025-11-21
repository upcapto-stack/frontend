import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// GET /api/users - Get all users
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const role = searchParams.get('role') || 'all'
    const status = searchParams.get('status') || 'all'
    const tenantId = searchParams.get('tenantId') || 'all'

    // Try to fetch from backend API
    const params = new URLSearchParams()
    if (page) params.append('page', page.toString())
    if (limit) params.append('limit', limit.toString())
    if (search) params.append('search', search)
    if (role && role !== 'all') params.append('role', role)
    if (status && status !== 'all') params.append('status', status)
    if (tenantId && tenantId !== 'all') params.append('tenantId', tenantId)

    const possibleEndpoints = [
      `${ADMIN_API_URL}/users?${params.toString()}`,
      `${BACKEND_API_URL}/admin/users?${params.toString()}`,
      `${API_BASE_URL}/api/admin/users?${params.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch users from:', backendUrl)
        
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
          console.log('✅ Successfully fetched users from:', backendUrl)
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Users retrieved successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Failed to fetch from ${backendUrl}:`, error)
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for users. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch users from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

    // Mock user data - REMOVED - No fallback
    /* const users = [
      {
        id: 'USER-001',
        tenantId: 'TENANT-001',
        tenantName: 'Etelios Opticals Pvt Ltd',
        firstName: 'Rajesh',
        lastName: 'Kumar',
        fullName: 'Rajesh Kumar',
        email: 'rajesh@etelios.com',
        phone: '+91-9876543210',
        role: 'Super Admin',
        permissions: ['all'],
        status: 'Active',
        department: 'Administration',
        designation: 'CEO',
        employeeId: 'EMP-001',
        avatar: '/avatars/rajesh-kumar.jpg',
        lastLoginAt: '2024-01-16T10:30:00Z',
        lastLoginIP: '192.168.1.100',
        loginCount: 1250,
        isEmailVerified: true,
        isPhoneVerified: true,
        twoFactorEnabled: true,
        preferences: {
          theme: 'dark',
          language: 'en',
          timezone: 'Asia/Kolkata',
          notifications: {
            email: true,
            sms: false,
            push: true
          }
        },
        profile: {
          dateOfBirth: '1985-05-15',
          gender: 'Male',
          address: '123 Business Park, Mumbai, Maharashtra 400001',
          emergencyContact: {
            name: 'Sunita Kumar',
            relationship: 'Spouse',
            phone: '+91-9876543211'
          }
        },
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2024-01-15T12:00:00Z',
        createdBy: 'System',
        notes: 'Company founder and primary administrator'
      },
      {
        id: 'USER-002',
        tenantId: 'TENANT-001',
        tenantName: 'Etelios Opticals Pvt Ltd',
        firstName: 'Priya',
        lastName: 'Sharma',
        fullName: 'Priya Sharma',
        email: 'priya@etelios.com',
        phone: '+91-9876543211',
        role: 'Admin',
        permissions: ['user_management', 'tenant_settings', 'reports'],
        status: 'Active',
        department: 'HR',
        designation: 'HR Manager',
        employeeId: 'EMP-002',
        avatar: '/avatars/priya-sharma.jpg',
        lastLoginAt: '2024-01-16T09:15:00Z',
        lastLoginIP: '192.168.1.101',
        loginCount: 890,
        isEmailVerified: true,
        isPhoneVerified: true,
        twoFactorEnabled: false,
        preferences: {
          theme: 'light',
          language: 'en',
          timezone: 'Asia/Kolkata',
          notifications: {
            email: true,
            sms: true,
            push: true
          }
        },
        profile: {
          dateOfBirth: '1990-08-22',
          gender: 'Female',
          address: '456 Residential Complex, Mumbai, Maharashtra 400002',
          emergencyContact: {
            name: 'Amit Sharma',
            relationship: 'Spouse',
            phone: '+91-9876543212'
          }
        },
        createdAt: '2023-01-15T00:00:00Z',
        updatedAt: '2024-01-14T15:30:00Z',
        createdBy: 'USER-001',
        notes: 'Responsible for HR operations and user management'
      },
      {
        id: 'USER-003',
        tenantId: 'TENANT-002',
        tenantName: 'Vision Care Solutions',
        firstName: 'Amit',
        lastName: 'Singh',
        fullName: 'Amit Singh',
        email: 'amit@visioncare.in',
        phone: '+91-9876543212',
        role: 'Manager',
        permissions: ['team_management', 'reports', 'basic_settings'],
        status: 'Active',
        department: 'Operations',
        designation: 'Operations Manager',
        employeeId: 'EMP-003',
        avatar: '/avatars/amit-singh.jpg',
        lastLoginAt: '2024-01-15T14:45:00Z',
        lastLoginIP: '192.168.2.100',
        loginCount: 567,
        isEmailVerified: true,
        isPhoneVerified: false,
        twoFactorEnabled: false,
        preferences: {
          theme: 'light',
          language: 'en',
          timezone: 'Asia/Kolkata',
          notifications: {
            email: true,
            sms: false,
            push: false
          }
        },
        profile: {
          dateOfBirth: '1988-12-10',
          gender: 'Male',
          address: '789 Tech Hub, Bangalore, Karnataka 560001',
          emergencyContact: {
            name: 'Neha Singh',
            relationship: 'Spouse',
            phone: '+91-9876543213'
          }
        },
        createdAt: '2023-06-01T00:00:00Z',
        updatedAt: '2024-01-12T10:20:00Z',
        createdBy: 'SYSTEM',
        notes: 'Team lead for operations department'
      },
      {
        id: 'USER-004',
        tenantId: 'TENANT-001',
        tenantName: 'Etelios Opticals Pvt Ltd',
        firstName: 'Neha',
        lastName: 'Gupta',
        fullName: 'Neha Gupta',
        email: 'neha@etelios.com',
        phone: '+91-9876543213',
        role: 'Employee',
        permissions: ['basic_access', 'profile_edit'],
        status: 'Active',
        department: 'Sales',
        designation: 'Sales Executive',
        employeeId: 'EMP-004',
        avatar: '/avatars/neha-gupta.jpg',
        lastLoginAt: '2024-01-16T08:30:00Z',
        lastLoginIP: '192.168.1.102',
        loginCount: 234,
        isEmailVerified: true,
        isPhoneVerified: true,
        twoFactorEnabled: false,
        preferences: {
          theme: 'light',
          language: 'en',
          timezone: 'Asia/Kolkata',
          notifications: {
            email: true,
            sms: false,
            push: true
          }
        },
        profile: {
          dateOfBirth: '1995-03-18',
          gender: 'Female',
          address: '321 Residential Area, Mumbai, Maharashtra 400003',
          emergencyContact: {
            name: 'Raj Gupta',
            relationship: 'Father',
            phone: '+91-9876543214'
          }
        },
        createdAt: '2023-03-01T00:00:00Z',
        updatedAt: '2024-01-10T16:45:00Z',
        createdBy: 'USER-002',
        notes: 'New team member, showing good performance'
      },
      {
        id: 'USER-005',
        tenantId: 'TENANT-003',
        tenantName: 'Optical World Chain',
        firstName: 'Rohit',
        lastName: 'Sharma',
        fullName: 'Rohit Sharma',
        email: 'rohit@opticalworld.co.in',
        phone: '+91-9876543214',
        role: 'Admin',
        permissions: ['user_management', 'tenant_settings', 'reports'],
        status: 'Inactive',
        department: 'Administration',
        designation: 'System Administrator',
        employeeId: 'EMP-005',
        avatar: '/avatars/rohit-sharma.jpg',
        lastLoginAt: '2024-01-05T12:00:00Z',
        lastLoginIP: '192.168.3.100',
        loginCount: 45,
        isEmailVerified: true,
        isPhoneVerified: false,
        twoFactorEnabled: false,
        preferences: {
          theme: 'dark',
          language: 'en',
          timezone: 'Asia/Kolkata',
          notifications: {
            email: false,
            sms: false,
            push: false
          }
        },
        profile: {
          dateOfBirth: '1992-07-25',
          gender: 'Male',
          address: '654 Commercial Street, Delhi, Delhi 110001',
          emergencyContact: {
            name: 'Kavya Sharma',
            relationship: 'Spouse',
            phone: '+91-9876543215'
          }
        },
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-05T12:00:00Z',
        createdBy: 'SYSTEM',
        notes: 'Trial user, account inactive due to trial expiry'
      }
    ]

    // Apply filters
    let filteredUsers = users
    
    if (search) {
      filteredUsers = filteredUsers.filter(user =>
        user.fullName.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.employeeId.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (role !== 'all') {
      filteredUsers = filteredUsers.filter(user => 
        user.role.toLowerCase() === role.toLowerCase()
      )
    }

    if (status !== 'all') {
      filteredUsers = filteredUsers.filter(user => 
        user.status.toLowerCase() === status.toLowerCase()
      )
    }

    if (tenantId !== 'all') {
      filteredUsers = filteredUsers.filter(user => 
        user.tenantId === tenantId
      )
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedUsers = filteredUsers.slice(startIndex, endIndex)

    // Calculate stats
    const stats = {
      total: filteredUsers.length,
      totalLogins: filteredUsers.reduce((sum, u) => sum + u.loginCount, 0),
      avgLoginsPerUser: filteredUsers.length > 0 
        ? filteredUsers.reduce((sum, u) => sum + u.loginCount, 0) / filteredUsers.length
        : 0,
      emailVerified: filteredUsers.filter(u => u.isEmailVerified).length,
      phoneVerified: filteredUsers.filter(u => u.isPhoneVerified).length,
      twoFactorEnabled: filteredUsers.filter(u => u.twoFactorEnabled).length,
      byStatus: {
        active: filteredUsers.filter(u => u.status === 'Active').length,
        inactive: filteredUsers.filter(u => u.status === 'Inactive').length,
        suspended: filteredUsers.filter(u => u.status === 'Suspended').length,
        pending: filteredUsers.filter(u => u.status === 'Pending').length
      },
      byRole: {
        superAdmin: filteredUsers.filter(u => u.role === 'Super Admin').length,
        admin: filteredUsers.filter(u => u.role === 'Admin').length,
        manager: filteredUsers.filter(u => u.role === 'Manager').length,
        employee: filteredUsers.filter(u => u.role === 'Employee').length
      },
      recentLogins: filteredUsers.filter(u => {
        const lastLogin = new Date(u.lastLoginAt)
        const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000)
        return lastLogin > oneDayAgo
      }).length
    }

    return NextResponse.json({
      success: true,
      data: {
        users: paginatedUsers,
        pagination: {
          page,
          limit,
          total: filteredUsers.length,
          pages: Math.ceil(filteredUsers.length / limit),
          hasNext: endIndex < filteredUsers.length,
          hasPrev: page > 1
        },
        stats
      },
      message: 'Users retrieved successfully'
    })

  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch users',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/users - Create new user
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ['firstName', 'lastName', 'email', 'role', 'tenantId']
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
      `${ADMIN_API_URL}/users`,
      `${BACKEND_API_URL}/admin/users`,
      `${API_BASE_URL}/api/admin/users`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to create user at:', backendUrl)
        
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
          console.log('✅ Successfully created user at:', backendUrl)
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'User created successfully'
          }, { status: 201 })
        } else {
          const errorData = await response.json().catch(() => ({}))
          console.warn(`❌ Backend API returned ${response.status} for ${backendUrl}:`, errorData)
        }
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Failed to create user at ${backendUrl}:`, error)
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for user creation. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create user in backend', 
        message: 'Backend API is unavailable. User was not saved. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error creating user:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create user',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// PUT /api/users - Update user
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    
    if (!body.id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'User ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to update via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/users/${body.id}`,
      `${BACKEND_API_URL}/admin/users/${body.id}`,
      `${API_BASE_URL}/api/admin/users/${body.id}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to update user at:', backendUrl)
        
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
          console.log('✅ Successfully updated user at:', backendUrl)
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'User updated successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { success: false, error: `User with ID ${body.id} not found`, message: 'User not found in backend' },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Failed to update user at ${backendUrl}:`, error)
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for user update. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update user in backend', 
        message: 'Backend API is unavailable. User was not updated. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update user',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// DELETE /api/users - Delete user
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('id')
    
    if (!userId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'User ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to delete via backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/users/${userId}`,
      `${BACKEND_API_URL}/admin/users/${userId}`,
      `${API_BASE_URL}/api/admin/users/${userId}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to delete user at:', backendUrl)
        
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
          console.log('✅ Successfully deleted user at:', backendUrl)
          return NextResponse.json({
            success: true,
            message: 'User deleted successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { success: false, error: `User with ID ${userId} not found`, message: 'User not found in backend' },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Failed to delete user at ${backendUrl}:`, error)
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for user deletion. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete user in backend', 
        message: 'Backend API is unavailable. User was not deleted. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error deleting user:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete user',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
