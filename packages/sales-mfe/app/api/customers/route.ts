import { NextRequest, NextResponse } from 'next/server'

// Get all customers
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || 'all'
    const category = searchParams.get('category') || 'all'
    const location = searchParams.get('location') || 'all'
    const salesRep = searchParams.get('salesRep') || 'all'

    // Mock data - in real implementation, this would come from database
    const customers = [
      {
        id: '1',
        name: 'John Doe',
        company: 'ABC Corp',
        email: 'john.doe@abccorp.com',
        phone: '+91-9876543210',
        status: 'active',
        revenue: 2500000,
        orders: 45,
        lastOrder: '2024-01-15',
        category: 'enterprise',
        location: 'Mumbai',
        salesRep: 'John Smith',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '2',
        name: 'Jane Smith',
        company: 'XYZ Ltd',
        email: 'jane.smith@xyzltd.com',
        phone: '+91-9876543211',
        status: 'active',
        revenue: 1800000,
        orders: 38,
        lastOrder: '2024-01-14',
        category: 'smb',
        location: 'Delhi',
        salesRep: 'Mike Johnson',
        createdAt: '2024-01-02',
        updatedAt: '2024-01-14'
      },
      {
        id: '3',
        name: 'Mike Wilson',
        company: 'DEF Inc',
        email: 'mike.wilson@definc.com',
        phone: '+91-9876543212',
        status: 'inactive',
        revenue: 900000,
        orders: 32,
        lastOrder: '2023-12-28',
        category: 'startup',
        location: 'Bangalore',
        salesRep: 'Sarah Brown',
        createdAt: '2024-01-03',
        updatedAt: '2023-12-28'
      }
    ]

    // Filter customers based on search parameters
    let filteredCustomers = customers

    if (search) {
      filteredCustomers = filteredCustomers.filter(customer =>
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.company.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase()) ||
        customer.phone.includes(search)
      )
    }

    if (status !== 'all') {
      filteredCustomers = filteredCustomers.filter(customer => customer.status === status)
    }

    if (category !== 'all') {
      filteredCustomers = filteredCustomers.filter(customer => customer.category === category)
    }

    if (location !== 'all') {
      filteredCustomers = filteredCustomers.filter(customer => customer.location === location)
    }

    if (salesRep !== 'all') {
      filteredCustomers = filteredCustomers.filter(customer => customer.salesRep === salesRep)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedCustomers = filteredCustomers.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: {
        customers: paginatedCustomers,
        pagination: {
          page,
          limit,
          total: filteredCustomers.length,
          pages: Math.ceil(filteredCustomers.length / limit)
        }
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch customers'
    }, { status: 500 })
  }
}

// Create new customer
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Mock data - in real implementation, this would save to database
    const newCustomer = {
      id: `CUST-${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: newCustomer
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to create customer'
    }, { status: 500 })
  }
}
