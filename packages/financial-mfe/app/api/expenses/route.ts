import { NextRequest, NextResponse } from 'next/server'

// GET /api/expenses - Get all expenses
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const category = searchParams.get('category') || 'all'
    const status = searchParams.get('status') || 'all'
    const employeeId = searchParams.get('employeeId') || 'all'
    const dateFrom = searchParams.get('dateFrom') || ''
    const dateTo = searchParams.get('dateTo') || ''

    // Mock expense data - in real implementation, this would come from database
    const expenses = [
      {
        id: 'EXP-001',
        employeeId: 'EMP-001',
        employeeName: 'Rajesh Kumar',
        department: 'Sales',
        category: 'Travel',
        subcategory: 'Flight',
        description: 'Business trip to Delhi for client meeting',
        amount: 15000,
        currency: 'INR',
        expenseDate: '2024-01-15',
        submissionDate: '2024-01-16',
        status: 'Approved',
        approvedBy: 'Priya Sharma',
        approvedDate: '2024-01-17',
        reimbursementStatus: 'Paid',
        paymentDate: '2024-01-20',
        paymentMethod: 'Bank Transfer',
        receiptUrl: '/receipts/exp-001-receipt.pdf',
        vendor: 'IndiGo Airlines',
        project: 'Client Acquisition',
        billable: true,
        taxAmount: 2700,
        taxRate: 18,
        netAmount: 12300,
        notes: 'Client meeting for new contract negotiation',
        mileage: null,
        location: 'Delhi',
        attendees: ['Rajesh Kumar', 'Client Representative'],
        businessPurpose: 'Contract negotiation and relationship building',
        createdAt: '2024-01-16',
        updatedAt: '2024-01-20'
      },
      {
        id: 'EXP-002',
        employeeId: 'EMP-002',
        employeeName: 'Priya Sharma',
        department: 'Marketing',
        category: 'Meals',
        subcategory: 'Client Entertainment',
        description: 'Lunch meeting with potential client',
        amount: 3500,
        currency: 'INR',
        expenseDate: '2024-01-14',
        submissionDate: '2024-01-15',
        status: 'Pending',
        approvedBy: null,
        approvedDate: null,
        reimbursementStatus: 'Pending',
        paymentDate: null,
        paymentMethod: null,
        receiptUrl: '/receipts/exp-002-receipt.pdf',
        vendor: 'The Taj Restaurant',
        project: 'Lead Generation',
        billable: true,
        taxAmount: 630,
        taxRate: 18,
        netAmount: 2870,
        notes: 'Business lunch to discuss partnership opportunities',
        mileage: null,
        location: 'Mumbai',
        attendees: ['Priya Sharma', 'Potential Client'],
        businessPurpose: 'Partnership discussion and lead qualification',
        createdAt: '2024-01-15',
        updatedAt: '2024-01-15'
      },
      {
        id: 'EXP-003',
        employeeId: 'EMP-003',
        employeeName: 'Amit Singh',
        department: 'Operations',
        category: 'Transportation',
        subcategory: 'Taxi/Uber',
        description: 'Taxi fare for vendor meeting',
        amount: 850,
        currency: 'INR',
        expenseDate: '2024-01-13',
        submissionDate: '2024-01-14',
        status: 'Rejected',
        approvedBy: 'Finance Manager',
        approvedDate: '2024-01-15',
        reimbursementStatus: 'Not Applicable',
        paymentDate: null,
        paymentMethod: null,
        receiptUrl: '/receipts/exp-003-receipt.pdf',
        vendor: 'Uber',
        project: 'Vendor Management',
        billable: false,
        taxAmount: 153,
        taxRate: 18,
        netAmount: 697,
        notes: 'Insufficient business justification provided',
        mileage: null,
        location: 'Pune',
        attendees: ['Amit Singh'],
        businessPurpose: 'Vendor meeting for supply chain optimization',
        createdAt: '2024-01-14',
        updatedAt: '2024-01-15'
      },
      {
        id: 'EXP-004',
        employeeId: 'EMP-004',
        employeeName: 'Neha Gupta',
        department: 'HR',
        category: 'Office Supplies',
        subcategory: 'Stationery',
        description: 'Office supplies for training program',
        amount: 2500,
        currency: 'INR',
        expenseDate: '2024-01-12',
        submissionDate: '2024-01-13',
        status: 'Approved',
        approvedBy: 'HR Manager',
        approvedDate: '2024-01-14',
        reimbursementStatus: 'Processing',
        paymentDate: null,
        paymentMethod: 'Petty Cash',
        receiptUrl: '/receipts/exp-004-receipt.pdf',
        vendor: 'Office Depot',
        project: 'Employee Training',
        billable: false,
        taxAmount: 450,
        taxRate: 18,
        netAmount: 2050,
        notes: 'Training materials for new employee orientation',
        mileage: null,
        location: 'Mumbai',
        attendees: null,
        businessPurpose: 'Employee training and development',
        createdAt: '2024-01-13',
        updatedAt: '2024-01-14'
      },
      {
        id: 'EXP-005',
        employeeId: 'EMP-005',
        employeeName: 'Rohit Sharma',
        department: 'IT',
        category: 'Technology',
        subcategory: 'Software',
        description: 'Software license for development tools',
        amount: 12000,
        currency: 'INR',
        expenseDate: '2024-01-11',
        submissionDate: '2024-01-12',
        status: 'Approved',
        approvedBy: 'IT Manager',
        approvedDate: '2024-01-13',
        reimbursementStatus: 'Paid',
        paymentDate: '2024-01-18',
        paymentMethod: 'Company Card',
        receiptUrl: '/receipts/exp-005-receipt.pdf',
        vendor: 'Microsoft',
        project: 'Product Development',
        billable: true,
        taxAmount: 2160,
        taxRate: 18,
        netAmount: 9840,
        notes: 'Annual license for Visual Studio Professional',
        mileage: null,
        location: 'Bangalore',
        attendees: null,
        businessPurpose: 'Software development and productivity enhancement',
        createdAt: '2024-01-12',
        updatedAt: '2024-01-18'
      }
    ]

    // Apply filters
    let filteredExpenses = expenses
    
    if (search) {
      filteredExpenses = filteredExpenses.filter(expense =>
        expense.description.toLowerCase().includes(search.toLowerCase()) ||
        expense.employeeName.toLowerCase().includes(search.toLowerCase()) ||
        expense.vendor.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (category !== 'all') {
      filteredExpenses = filteredExpenses.filter(expense => 
        expense.category.toLowerCase() === category.toLowerCase()
      )
    }

    if (status !== 'all') {
      filteredExpenses = filteredExpenses.filter(expense => 
        expense.status.toLowerCase() === status.toLowerCase()
      )
    }

    if (employeeId !== 'all') {
      filteredExpenses = filteredExpenses.filter(expense => 
        expense.employeeId === employeeId
      )
    }

    if (dateFrom) {
      filteredExpenses = filteredExpenses.filter(expense => 
        expense.expenseDate >= dateFrom
      )
    }

    if (dateTo) {
      filteredExpenses = filteredExpenses.filter(expense => 
        expense.expenseDate <= dateTo
      )
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedExpenses = filteredExpenses.slice(startIndex, endIndex)

    // Calculate stats
    const stats = {
      total: filteredExpenses.length,
      totalAmount: filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0),
      totalTaxAmount: filteredExpenses.reduce((sum, exp) => sum + exp.taxAmount, 0),
      totalNetAmount: filteredExpenses.reduce((sum, exp) => sum + exp.netAmount, 0),
      avgAmount: filteredExpenses.length > 0 
        ? filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0) / filteredExpenses.length
        : 0,
      byStatus: {
        pending: filteredExpenses.filter(e => e.status === 'Pending').length,
        approved: filteredExpenses.filter(e => e.status === 'Approved').length,
        rejected: filteredExpenses.filter(e => e.status === 'Rejected').length
      },
      byCategory: {
        travel: filteredExpenses.filter(e => e.category === 'Travel').length,
        meals: filteredExpenses.filter(e => e.category === 'Meals').length,
        transportation: filteredExpenses.filter(e => e.category === 'Transportation').length,
        office: filteredExpenses.filter(e => e.category === 'Office Supplies').length,
        technology: filteredExpenses.filter(e => e.category === 'Technology').length
      },
      byReimbursementStatus: {
        pending: filteredExpenses.filter(e => e.reimbursementStatus === 'Pending').length,
        processing: filteredExpenses.filter(e => e.reimbursementStatus === 'Processing').length,
        paid: filteredExpenses.filter(e => e.reimbursementStatus === 'Paid').length,
        notApplicable: filteredExpenses.filter(e => e.reimbursementStatus === 'Not Applicable').length
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        expenses: paginatedExpenses,
        pagination: {
          page,
          limit,
          total: filteredExpenses.length,
          pages: Math.ceil(filteredExpenses.length / limit),
          hasNext: endIndex < filteredExpenses.length,
          hasPrev: page > 1
        },
        stats
      },
      message: 'Expenses retrieved successfully'
    })

  } catch (error) {
    console.error('Error fetching expenses:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch expenses',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/expenses - Create new expense
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ['employeeId', 'category', 'description', 'amount', 'expenseDate']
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

    // Generate expense ID
    const expenseId = `EXP-${Date.now().toString().slice(-6)}`

    // Calculate tax amount
    const taxRate = body.taxRate || 18
    const netAmount = body.amount
    const taxAmount = Math.round((netAmount * taxRate) / 100)
    const totalAmount = netAmount + taxAmount

    // Create expense object
    const newExpense = {
      id: expenseId,
      employeeId: body.employeeId,
      employeeName: body.employeeName || 'Unknown Employee',
      department: body.department || 'Unknown',
      category: body.category,
      subcategory: body.subcategory || '',
      description: body.description,
      amount: totalAmount,
      currency: body.currency || 'INR',
      expenseDate: body.expenseDate,
      submissionDate: new Date().toISOString().split('T')[0],
      status: 'Pending',
      approvedBy: null,
      approvedDate: null,
      reimbursementStatus: 'Pending',
      paymentDate: null,
      paymentMethod: null,
      receiptUrl: body.receiptUrl || null,
      vendor: body.vendor || '',
      project: body.project || '',
      billable: body.billable || false,
      taxAmount: taxAmount,
      taxRate: taxRate,
      netAmount: netAmount,
      notes: body.notes || '',
      mileage: body.mileage || null,
      location: body.location || '',
      attendees: body.attendees || null,
      businessPurpose: body.businessPurpose || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // In real implementation, save to database
    console.log('Creating expense:', newExpense)

    return NextResponse.json({
      success: true,
      data: newExpense,
      message: 'Expense created successfully'
    }, { status: 201 })

  } catch (error) {
    console.error('Error creating expense:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create expense',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// PUT /api/expenses - Update expense
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    
    if (!body.id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Expense ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // In real implementation, update in database
    const updatedExpense = {
      ...body,
      updatedAt: new Date().toISOString()
    }

    console.log('Updating expense:', updatedExpense)

    return NextResponse.json({
      success: true,
      data: updatedExpense,
      message: 'Expense updated successfully'
    })

  } catch (error) {
    console.error('Error updating expense:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update expense',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// DELETE /api/expenses - Delete expense
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const expenseId = searchParams.get('id')
    
    if (!expenseId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Expense ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // In real implementation, delete from database
    console.log('Deleting expense:', expenseId)

    return NextResponse.json({
      success: true,
      message: 'Expense deleted successfully'
    })

  } catch (error) {
    console.error('Error deleting expense:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete expense',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
