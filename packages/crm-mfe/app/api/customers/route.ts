import { NextRequest, NextResponse } from 'next/server'

// GET /api/customers - Get all customers
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || 'all'
    const segment = searchParams.get('segment') || 'all'

    // Mock data - in real implementation, this would come from database
    const customers = [
      {
        id: 'CUST-001',
        name: 'Rajesh Kumar',
        company: 'ABC Opticals Pvt Ltd',
        email: 'rajesh@abcopticals.com',
        phone: '+91-9876543210',
        address: '123 MG Road, Mumbai, Maharashtra 400001',
        segment: 'Enterprise',
        status: 'Active',
        totalOrders: 45,
        totalValue: 2500000,
        lastOrderDate: '2024-01-15',
        registrationDate: '2023-06-15',
        loyaltyPoints: 2500,
        preferredProducts: ['Progressive Lenses', 'Designer Frames'],
        assignedSalesRep: 'Priya Sharma',
        creditLimit: 500000,
        outstandingAmount: 125000,
        paymentTerms: 'Net 30',
        notes: 'Premium customer, prefers high-end products'
      },
      {
        id: 'CUST-002',
        name: 'Sunita Patel',
        company: 'Vision Care Center',
        email: 'sunita@visioncare.com',
        phone: '+91-9876543211',
        address: '456 FC Road, Pune, Maharashtra 411005',
        segment: 'SMB',
        status: 'Active',
        totalOrders: 28,
        totalValue: 850000,
        lastOrderDate: '2024-01-12',
        registrationDate: '2023-08-20',
        loyaltyPoints: 850,
        preferredProducts: ['Single Vision Lenses', 'Basic Frames'],
        assignedSalesRep: 'Amit Singh',
        creditLimit: 200000,
        outstandingAmount: 45000,
        paymentTerms: 'Net 15',
        notes: 'Regular customer, bulk orders monthly'
      },
      {
        id: 'CUST-003',
        name: 'Dr. Vikram Mehta',
        company: 'Mehta Eye Clinic',
        email: 'vikram@mehtaeye.com',
        phone: '+91-9876543212',
        address: '789 Park Street, Delhi, Delhi 110001',
        segment: 'Professional',
        status: 'Active',
        totalOrders: 67,
        totalValue: 1800000,
        lastOrderDate: '2024-01-10',
        registrationDate: '2023-03-10',
        loyaltyPoints: 1800,
        preferredProducts: ['Specialty Lenses', 'Medical Frames'],
        assignedSalesRep: 'Neha Gupta',
        creditLimit: 300000,
        outstandingAmount: 75000,
        paymentTerms: 'Net 45',
        notes: 'Medical professional, requires specialized products'
      },
      {
        id: 'CUST-004',
        name: 'Optical World Chain',
        company: 'Optical World Retail Ltd',
        email: 'procurement@opticalworld.com',
        phone: '+91-9876543213',
        address: '321 Commercial Street, Bangalore, Karnataka 560001',
        segment: 'Enterprise',
        status: 'Active',
        totalOrders: 156,
        totalValue: 5200000,
        lastOrderDate: '2024-01-14',
        registrationDate: '2022-12-01',
        loyaltyPoints: 5200,
        preferredProducts: ['All Categories'],
        assignedSalesRep: 'Rohit Sharma',
        creditLimit: 1000000,
        outstandingAmount: 250000,
        paymentTerms: 'Net 60',
        notes: 'Largest customer, chain of 25+ stores'
      },
      {
        id: 'CUST-005',
        name: 'Lens Craft Studio',
        company: 'Lens Craft Studio',
        email: 'orders@lenscraftstudio.com',
        phone: '+91-9876543214',
        address: '654 Brigade Road, Bangalore, Karnataka 560025',
        segment: 'SMB',
        status: 'Inactive',
        totalOrders: 12,
        totalValue: 180000,
        lastOrderDate: '2023-11-20',
        registrationDate: '2023-09-15',
        loyaltyPoints: 180,
        preferredProducts: ['Custom Lenses'],
        assignedSalesRep: 'Kavya Reddy',
        creditLimit: 100000,
        outstandingAmount: 0,
        paymentTerms: 'Net 30',
        notes: 'New customer, needs nurturing'
      }
    ]

    // Apply filters
    let filteredCustomers = customers
    
    if (search) {
      filteredCustomers = filteredCustomers.filter(customer =>
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.company.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (status !== 'all') {
      filteredCustomers = filteredCustomers.filter(customer => 
        customer.status.toLowerCase() === status.toLowerCase()
      )
    }

    if (segment !== 'all') {
      filteredCustomers = filteredCustomers.filter(customer => 
        customer.segment.toLowerCase() === segment.toLowerCase()
      )
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedCustomers = filteredCustomers.slice(startIndex, endIndex)

    // Calculate stats
    const stats = {
      total: filteredCustomers.length,
      active: filteredCustomers.filter(c => c.status === 'Active').length,
      inactive: filteredCustomers.filter(c => c.status === 'Inactive').length,
      totalValue: filteredCustomers.reduce((sum, c) => sum + c.totalValue, 0),
      avgOrderValue: filteredCustomers.length > 0 
        ? filteredCustomers.reduce((sum, c) => sum + c.totalValue, 0) / filteredCustomers.reduce((sum, c) => sum + c.totalOrders, 0)
        : 0
    }

    return NextResponse.json({
      success: true,
      data: {
        customers: paginatedCustomers,
        pagination: {
          page,
          limit,
          total: filteredCustomers.length,
          pages: Math.ceil(filteredCustomers.length / limit),
          hasNext: endIndex < filteredCustomers.length,
          hasPrev: page > 1
        },
        stats
      },
      message: 'Customers retrieved successfully'
    })

  } catch (error) {
    console.error('Error fetching customers:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch customers',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/customers - Create new customer
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'company']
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

    // Generate customer ID
    const customerId = `CUST-${Date.now().toString().slice(-6)}`

    // Create customer object
    const newCustomer = {
      id: customerId,
      name: body.name,
      company: body.company,
      email: body.email,
      phone: body.phone,
      address: body.address || '',
      segment: body.segment || 'SMB',
      status: 'Active',
      totalOrders: 0,
      totalValue: 0,
      lastOrderDate: null,
      registrationDate: new Date().toISOString().split('T')[0],
      loyaltyPoints: 0,
      preferredProducts: body.preferredProducts || [],
      assignedSalesRep: body.assignedSalesRep || 'Unassigned',
      creditLimit: body.creditLimit || 100000,
      outstandingAmount: 0,
      paymentTerms: body.paymentTerms || 'Net 30',
      notes: body.notes || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // In real implementation, save to database
    console.log('Creating customer:', newCustomer)

    return NextResponse.json({
      success: true,
      data: newCustomer,
      message: 'Customer created successfully'
    }, { status: 201 })

  } catch (error) {
    console.error('Error creating customer:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create customer',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// PUT /api/customers - Update customer
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    
    if (!body.id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Customer ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // In real implementation, update in database
    const updatedCustomer = {
      ...body,
      updatedAt: new Date().toISOString()
    }

    console.log('Updating customer:', updatedCustomer)

    return NextResponse.json({
      success: true,
      data: updatedCustomer,
      message: 'Customer updated successfully'
    })

  } catch (error) {
    console.error('Error updating customer:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update customer',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// DELETE /api/customers - Delete customer
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const customerId = searchParams.get('id')
    
    if (!customerId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Customer ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // In real implementation, delete from database
    console.log('Deleting customer:', customerId)

    return NextResponse.json({
      success: true,
      message: 'Customer deleted successfully'
    })

  } catch (error) {
    console.error('Error deleting customer:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete customer',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
