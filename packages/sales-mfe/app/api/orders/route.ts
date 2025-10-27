import { NextRequest, NextResponse } from 'next/server'

// Get all orders
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || 'all'
    const type = searchParams.get('type') || 'all'
    const priority = searchParams.get('priority') || 'all'
    const customer = searchParams.get('customer') || 'all'
    const salesRep = searchParams.get('salesRep') || 'all'

    // Mock data - in real implementation, this would come from database
    const orders = [
      {
        id: '1',
        orderNumber: 'SO-2024-001',
        customer: 'ABC Corp',
        customerCompany: 'ABC Corporation',
        date: '2024-01-15',
        amount: 125000,
        status: 'processing',
        paymentStatus: 'pending',
        salesRep: 'John Smith',
        priority: 'high',
        items: 4,
        deliveryDate: '2024-02-15',
        type: 'sales',
        createdAt: '2024-01-15',
        updatedAt: '2024-01-15'
      },
      {
        id: '2',
        orderNumber: 'PO-2024-002',
        customer: 'XYZ Suppliers',
        customerCompany: 'XYZ Suppliers Ltd',
        date: '2024-01-14',
        amount: 180000,
        status: 'approved',
        paymentStatus: 'partial',
        salesRep: 'Mike Johnson',
        priority: 'medium',
        items: 3,
        deliveryDate: '2024-02-14',
        type: 'purchase',
        createdAt: '2024-01-14',
        updatedAt: '2024-01-14'
      },
      {
        id: '3',
        orderNumber: 'SO-2024-003',
        customer: 'Tech Solutions',
        customerCompany: 'Tech Solutions Inc',
        date: '2024-01-13',
        amount: 320000,
        status: 'shipped',
        paymentStatus: 'paid',
        salesRep: 'Sarah Brown',
        priority: 'critical',
        items: 6,
        deliveryDate: '2024-02-13',
        type: 'sales',
        createdAt: '2024-01-13',
        updatedAt: '2024-01-13'
      }
    ]

    // Filter orders based on search parameters
    let filteredOrders = orders

    if (search) {
      filteredOrders = filteredOrders.filter(order =>
        order.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
        order.customer.toLowerCase().includes(search.toLowerCase()) ||
        order.customerCompany.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (status !== 'all') {
      filteredOrders = filteredOrders.filter(order => order.status === status)
    }

    if (type !== 'all') {
      filteredOrders = filteredOrders.filter(order => order.type === type)
    }

    if (priority !== 'all') {
      filteredOrders = filteredOrders.filter(order => order.priority === priority)
    }

    if (customer !== 'all') {
      filteredOrders = filteredOrders.filter(order => order.customer === customer)
    }

    if (salesRep !== 'all') {
      filteredOrders = filteredOrders.filter(order => order.salesRep === salesRep)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedOrders = filteredOrders.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: {
        orders: paginatedOrders,
        pagination: {
          page,
          limit,
          total: filteredOrders.length,
          pages: Math.ceil(filteredOrders.length / limit)
        }
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch orders'
    }, { status: 500 })
  }
}

// Create new order
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Mock data - in real implementation, this would save to database
    const newOrder = {
      id: `SO-${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'draft'
    }

    return NextResponse.json({
      success: true,
      data: newOrder
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to create order'
    }, { status: 500 })
  }
}
