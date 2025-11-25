import { NextRequest, NextResponse } from 'next/server'

// GET /api/customers/[id] - Get customer by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: customerId } = await params

    // Mock customer data - in real implementation, fetch from database
    const customers = {
      'CUST-001': {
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
        notes: 'Premium customer, prefers high-end products',
        // Additional detailed information
        contactHistory: [
          {
            date: '2024-01-15',
            type: 'Order',
            description: 'Placed order for 50 progressive lenses',
            amount: 125000,
            status: 'Completed'
          },
          {
            date: '2024-01-10',
            type: 'Call',
            description: 'Discussed new product launch',
            duration: '15 mins',
            outcome: 'Interested in demo'
          },
          {
            date: '2024-01-05',
            type: 'Email',
            description: 'Sent product catalog',
            status: 'Opened'
          }
        ],
        recentOrders: [
          {
            id: 'ORD-001',
            date: '2024-01-15',
            amount: 125000,
            status: 'Delivered',
            items: 50
          },
          {
            id: 'ORD-002',
            date: '2024-01-08',
            amount: 85000,
            status: 'Delivered',
            items: 35
          },
          {
            id: 'ORD-003',
            date: '2023-12-28',
            amount: 95000,
            status: 'Delivered',
            items: 40
          }
        ],
        paymentHistory: [
          {
            date: '2024-01-20',
            amount: 125000,
            method: 'Bank Transfer',
            status: 'Received'
          },
          {
            date: '2024-01-15',
            amount: 85000,
            method: 'Cheque',
            status: 'Cleared'
          }
        ],
        demographics: {
          businessType: 'Retail Chain',
          yearsInBusiness: 15,
          numberOfStores: 8,
          averageMonthlyFootfall: 2500,
          primaryLocation: 'Urban',
          targetCustomerAge: '25-55'
        },
        preferences: {
          communicationChannel: 'Email',
          orderFrequency: 'Monthly',
          paymentMethod: 'Bank Transfer',
          deliveryPreference: 'Express',
          catalogSubscription: true
        }
      },
      'CUST-002': {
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
        notes: 'Regular customer, bulk orders monthly',
        contactHistory: [
          {
            date: '2024-01-12',
            type: 'Order',
            description: 'Monthly bulk order',
            amount: 45000,
            status: 'Processing'
          }
        ],
        recentOrders: [
          {
            id: 'ORD-004',
            date: '2024-01-12',
            amount: 45000,
            status: 'Processing',
            items: 25
          }
        ],
        paymentHistory: [
          {
            date: '2024-01-05',
            amount: 42000,
            method: 'UPI',
            status: 'Received'
          }
        ],
        demographics: {
          businessType: 'Independent Store',
          yearsInBusiness: 8,
          numberOfStores: 1,
          averageMonthlyFootfall: 800,
          primaryLocation: 'Suburban',
          targetCustomerAge: '30-60'
        },
        preferences: {
          communicationChannel: 'WhatsApp',
          orderFrequency: 'Monthly',
          paymentMethod: 'UPI',
          deliveryPreference: 'Standard',
          catalogSubscription: false
        }
      }
    }

    const customer = customers[customerId as keyof typeof customers]

    if (!customer) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Customer not found',
          message: `Customer with ID ${customerId} does not exist`
        },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: customer,
      message: 'Customer details retrieved successfully'
    })

  } catch (error) {
    console.error('Error fetching customer:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch customer',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// PUT /api/customers/[id] - Update customer by ID
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: customerId } = await params
    const body = await request.json()

    // In real implementation, check if customer exists and update
    const updatedCustomer = {
      id: customerId,
      ...body,
      updatedAt: new Date().toISOString()
    }

    console.log('Updating customer:', customerId, updatedCustomer)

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

// DELETE /api/customers/[id] - Delete customer by ID
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: customerId } = await params

    // In real implementation, check if customer exists and delete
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
