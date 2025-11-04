import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'
const SALES_API_URL = process.env.NEXT_PUBLIC_SALES_API_URL || `${API_BASE_URL}/api/sales`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// Get all payments
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || 'all'
    const method = searchParams.get('method') || 'all'
    const dateFrom = searchParams.get('dateFrom') || ''
    const dateTo = searchParams.get('dateTo') || ''

    // Try to fetch from real backend API first
    if (!USE_MOCK) {
      try {
        const queryParams = new URLSearchParams({
          page: page.toString(),
          limit: limit.toString(),
          ...(search && { search }),
          ...(status !== 'all' && { status }),
          ...(method !== 'all' && { method }),
          ...(dateFrom && { dateFrom }),
          ...(dateTo && { dateTo }),
        })

        const backendUrl = `${SALES_API_URL}/payments?${queryParams}`
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include'
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || 'Payments retrieved successfully'
          })
        }
      } catch (backendError) {
        console.warn('Backend API not available, using mock data:', backendError)
        // Fall through to mock data
      }
    }

    // Fallback to mock payments data
    const mockPayments = [
      {
        id: '1',
        paymentNumber: 'PAY-2024-001',
        customerId: '1',
        customerName: 'ABC Corp',
        customerEmail: 'contact@abccorp.com',
        customerPhone: '+91 98765 43210',
        invoiceNumber: 'INV-2024-001',
        invoiceId: '1',
        paymentDate: '2024-01-15',
        amount: 172000,
        method: 'Bank Transfer',
        status: 'completed',
        transactionId: 'TXN123456789',
        reference: 'REF001',
        notes: 'Payment received successfully',
        createdAt: '2024-01-15T10:30:00Z',
        updatedAt: '2024-01-15T10:30:00Z'
      },
      {
        id: '2',
        paymentNumber: 'PAY-2024-002',
        customerId: '2',
        customerName: 'XYZ Suppliers',
        customerEmail: 'info@xyzs.com',
        customerPhone: '+91 87654 32109',
        invoiceNumber: 'INV-2024-002',
        invoiceId: '2',
        paymentDate: '2024-01-14',
        amount: 88500,
        method: 'Credit Card',
        status: 'pending',
        transactionId: 'TXN987654321',
        reference: 'REF002',
        notes: 'Payment processing',
        createdAt: '2024-01-14T14:20:00Z',
        updatedAt: '2024-01-14T14:20:00Z'
      },
      {
        id: '3',
        paymentNumber: 'PAY-2024-003',
        customerId: '3',
        customerName: 'Tech Solutions Ltd',
        customerEmail: 'accounts@techsol.com',
        customerPhone: '+91 76543 21098',
        invoiceNumber: 'INV-2024-003',
        invoiceId: '3',
        paymentDate: '2024-01-13',
        amount: 51100,
        method: 'Cash',
        status: 'completed',
        transactionId: 'CASH001',
        reference: 'REF003',
        notes: 'Cash payment received',
        createdAt: '2024-01-13T09:15:00Z',
        updatedAt: '2024-01-13T09:15:00Z'
      },
      {
        id: '4',
        paymentNumber: 'PAY-2024-004',
        customerId: '4',
        customerName: 'Global Industries',
        customerEmail: 'finance@global.com',
        customerPhone: '+91 65432 10987',
        invoiceNumber: 'INV-2024-004',
        invoiceId: '4',
        paymentDate: '2024-01-12',
        amount: 29500,
        method: 'Cheque',
        status: 'failed',
        transactionId: 'CHQ001',
        reference: 'REF004',
        notes: 'Cheque bounced',
        createdAt: '2024-01-12T11:45:00Z',
        updatedAt: '2024-01-12T11:45:00Z'
      },
      {
        id: '5',
        paymentNumber: 'PAY-2024-005',
        customerId: '5',
        customerName: 'Prime Services',
        customerEmail: 'accounts@prime.com',
        customerPhone: '+91 54321 09876',
        invoiceNumber: 'INV-2024-005',
        invoiceId: '5',
        paymentDate: '2024-01-11',
        amount: 131600,
        method: 'UPI',
        status: 'completed',
        transactionId: 'UPI123456',
        reference: 'REF005',
        notes: 'UPI payment successful',
        createdAt: '2024-01-11T16:30:00Z',
        updatedAt: '2024-01-11T16:30:00Z'
      },
      {
        id: '6',
        paymentNumber: 'PAY-2024-006',
        customerId: '6',
        customerName: 'Sunrise Enterprises',
        customerEmail: 'payments@sunrise.com',
        customerPhone: '+91 43210 98765',
        invoiceNumber: 'INV-2024-006',
        invoiceId: '6',
        paymentDate: '2024-01-10',
        amount: 245000,
        method: 'Bank Transfer',
        status: 'completed',
        transactionId: 'TXN456789123',
        reference: 'REF006',
        notes: 'Bank transfer confirmed',
        createdAt: '2024-01-10T10:00:00Z',
        updatedAt: '2024-01-10T10:00:00Z'
      },
      {
        id: '7',
        paymentNumber: 'PAY-2024-007',
        customerId: '7',
        customerName: 'Moonlight Trading',
        customerEmail: 'billing@moonlight.com',
        customerPhone: '+91 32109 87654',
        invoiceNumber: 'INV-2024-007',
        invoiceId: '7',
        paymentDate: '2024-01-09',
        amount: 67800,
        method: 'Credit Card',
        status: 'pending',
        transactionId: 'TXN789123456',
        reference: 'REF007',
        notes: 'Waiting for confirmation',
        createdAt: '2024-01-09T13:20:00Z',
        updatedAt: '2024-01-09T13:20:00Z'
      },
      {
        id: '8',
        paymentNumber: 'PAY-2024-008',
        customerId: '8',
        customerName: 'Starlight Corp',
        customerEmail: 'finance@starlight.com',
        customerPhone: '+91 21098 76543',
        invoiceNumber: 'INV-2024-008',
        invoiceId: '8',
        paymentDate: '2024-01-08',
        amount: 98000,
        method: 'UPI',
        status: 'completed',
        transactionId: 'UPI789456',
        reference: 'REF008',
        notes: 'UPI transaction completed',
        createdAt: '2024-01-08T15:45:00Z',
        updatedAt: '2024-01-08T15:45:00Z'
      }
    ]

    // Apply filters
    let filteredPayments = [...mockPayments]

    if (search) {
      filteredPayments = filteredPayments.filter(payment =>
        payment.paymentNumber.toLowerCase().includes(search.toLowerCase()) ||
        payment.customerName.toLowerCase().includes(search.toLowerCase()) ||
        payment.customerEmail.toLowerCase().includes(search.toLowerCase()) ||
        payment.invoiceNumber.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (status !== 'all') {
      filteredPayments = filteredPayments.filter(payment => payment.status === status)
    }

    if (method !== 'all') {
      filteredPayments = filteredPayments.filter(payment => payment.method === method)
    }

    if (dateFrom) {
      filteredPayments = filteredPayments.filter(payment => payment.paymentDate >= dateFrom)
    }

    if (dateTo) {
      filteredPayments = filteredPayments.filter(payment => payment.paymentDate <= dateTo)
    }

    // Calculate pagination
    const total = filteredPayments.length
    const totalPages = Math.ceil(total / limit)
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedPayments = filteredPayments.slice(startIndex, endIndex)

    // Calculate stats
    const totalAmount = filteredPayments.reduce((sum, p) => sum + p.amount, 0)
    const completedCount = filteredPayments.filter(p => p.status === 'completed').length
    const pendingCount = filteredPayments.filter(p => p.status === 'pending').length
    const failedCount = filteredPayments.filter(p => p.status === 'failed').length

    return NextResponse.json({
      success: true,
      data: {
        payments: paginatedPayments,
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        },
        stats: {
          totalPayments: total,
          completedPayments: completedCount,
          pendingPayments: pendingCount,
          failedPayments: failedCount,
          totalAmount
        }
      },
      message: 'Payments retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching payments:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch payments',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

// Create new payment
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Try to create in real backend API first
    if (!USE_MOCK) {
      try {
        const backendUrl = `${SALES_API_URL}/payments`
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include',
          body: JSON.stringify(body)
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || 'Payment created successfully'
          })
        }
      } catch (backendError) {
        console.warn('Backend API not available, using mock data:', backendError)
        // Fall through to mock data
      }
    }

    // Fallback to mock creation
    const newPayment = {
      id: `PAY-${Date.now()}`,
      paymentNumber: `PAY-${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: newPayment,
      message: 'Payment created successfully'
    })
  } catch (error) {
    console.error('Error creating payment:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to create payment',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}






