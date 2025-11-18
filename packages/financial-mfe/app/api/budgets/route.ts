import { NextRequest, NextResponse } from 'next/server'

// GET /api/budgets - Get all budgets
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const department = searchParams.get('department') || 'all'
    const status = searchParams.get('status') || 'all'
    const year = parseInt(searchParams.get('year') || new Date().getFullYear().toString())
    const period = searchParams.get('period') || 'all' // monthly, quarterly, annual

    // Mock budget data - in real implementation, this would come from database
    const budgets = [
      {
        id: 'BUDGET-001',
        name: 'Sales Department - Q1 2024',
        department: 'Sales',
        category: 'Operational',
        period: 'Quarterly',
        year: 2024,
        quarter: 1,
        month: null,
        startDate: '2024-01-01',
        endDate: '2024-03-31',
        totalBudget: 5000000,
        allocatedAmount: 4500000,
        spentAmount: 3200000,
        remainingAmount: 1300000,
        utilizationPercent: 71.1,
        status: 'Active',
        approvedBy: 'Finance Director',
        approvedDate: '2023-12-15',
        createdBy: 'Sales Manager',
        createdAt: '2023-12-01',
        updatedAt: '2024-01-15',
        lineItems: [
          {
            id: 'LINE-001',
            category: 'Travel & Entertainment',
            budgetAmount: 1500000,
            spentAmount: 1200000,
            remainingAmount: 300000,
            utilizationPercent: 80.0
          },
          {
            id: 'LINE-002',
            category: 'Marketing Campaigns',
            budgetAmount: 2000000,
            spentAmount: 1500000,
            remainingAmount: 500000,
            utilizationPercent: 75.0
          },
          {
            id: 'LINE-003',
            category: 'Training & Development',
            budgetAmount: 800000,
            spentAmount: 500000,
            remainingAmount: 300000,
            utilizationPercent: 62.5
          },
          {
            id: 'LINE-004',
            category: 'Technology & Tools',
            budgetAmount: 700000,
            spentAmount: 0,
            remainingAmount: 700000,
            utilizationPercent: 0.0
          }
        ],
        variance: {
          amount: -300000,
          percent: -6.7,
          reason: 'Higher than expected travel costs due to increased client meetings'
        },
        notes: 'Budget includes expansion into new territories',
        tags: ['High Priority', 'Revenue Generating', 'Expansion']
      },
      {
        id: 'BUDGET-002',
        name: 'IT Department - Annual 2024',
        department: 'IT',
        category: 'Capital',
        period: 'Annual',
        year: 2024,
        quarter: null,
        month: null,
        startDate: '2024-01-01',
        endDate: '2024-12-31',
        totalBudget: 8000000,
        allocatedAmount: 7500000,
        spentAmount: 1200000,
        remainingAmount: 6300000,
        utilizationPercent: 16.0,
        status: 'Active',
        approvedBy: 'CEO',
        approvedDate: '2023-11-30',
        createdBy: 'IT Manager',
        createdAt: '2023-11-15',
        updatedAt: '2024-01-15',
        lineItems: [
          {
            id: 'LINE-005',
            category: 'Hardware Upgrades',
            budgetAmount: 3000000,
            spentAmount: 500000,
            remainingAmount: 2500000,
            utilizationPercent: 16.7
          },
          {
            id: 'LINE-006',
            category: 'Software Licenses',
            budgetAmount: 2500000,
            spentAmount: 400000,
            remainingAmount: 2100000,
            utilizationPercent: 16.0
          },
          {
            id: 'LINE-007',
            category: 'Cloud Infrastructure',
            budgetAmount: 1500000,
            spentAmount: 300000,
            remainingAmount: 1200000,
            utilizationPercent: 20.0
          },
          {
            id: 'LINE-008',
            category: 'Security & Compliance',
            budgetAmount: 1000000,
            spentAmount: 0,
            remainingAmount: 1000000,
            utilizationPercent: 0.0
          }
        ],
        variance: {
          amount: 500000,
          percent: 6.7,
          reason: 'Delayed procurement due to vendor negotiations'
        },
        notes: 'Major technology refresh planned for Q2-Q3',
        tags: ['Infrastructure', 'Security', 'Modernization']
      },
      {
        id: 'BUDGET-003',
        name: 'HR Department - Monthly Jan 2024',
        department: 'HR',
        category: 'Operational',
        period: 'Monthly',
        year: 2024,
        quarter: 1,
        month: 1,
        startDate: '2024-01-01',
        endDate: '2024-01-31',
        totalBudget: 800000,
        allocatedAmount: 800000,
        spentAmount: 750000,
        remainingAmount: 50000,
        utilizationPercent: 93.8,
        status: 'Completed',
        approvedBy: 'HR Director',
        approvedDate: '2023-12-20',
        createdBy: 'HR Manager',
        createdAt: '2023-12-15',
        updatedAt: '2024-02-01',
        lineItems: [
          {
            id: 'LINE-009',
            category: 'Recruitment',
            budgetAmount: 300000,
            spentAmount: 280000,
            remainingAmount: 20000,
            utilizationPercent: 93.3
          },
          {
            id: 'LINE-010',
            category: 'Training Programs',
            budgetAmount: 250000,
            spentAmount: 240000,
            remainingAmount: 10000,
            utilizationPercent: 96.0
          },
          {
            id: 'LINE-011',
            category: 'Employee Events',
            budgetAmount: 150000,
            spentAmount: 130000,
            remainingAmount: 20000,
            utilizationPercent: 86.7
          },
          {
            id: 'LINE-012',
            category: 'HR Technology',
            budgetAmount: 100000,
            spentAmount: 100000,
            remainingAmount: 0,
            utilizationPercent: 100.0
          }
        ],
        variance: {
          amount: -50000,
          percent: -6.3,
          reason: 'Efficient cost management and vendor negotiations'
        },
        notes: 'New employee onboarding program launched successfully',
        tags: ['People Development', 'Completed', 'Under Budget']
      },
      {
        id: 'BUDGET-004',
        name: 'Marketing Department - Q1 2024',
        department: 'Marketing',
        category: 'Operational',
        period: 'Quarterly',
        year: 2024,
        quarter: 1,
        month: null,
        startDate: '2024-01-01',
        endDate: '2024-03-31',
        totalBudget: 3500000,
        allocatedAmount: 3200000,
        spentAmount: 2800000,
        remainingAmount: 400000,
        utilizationPercent: 87.5,
        status: 'Active',
        approvedBy: 'Marketing Director',
        approvedDate: '2023-12-10',
        createdBy: 'Marketing Manager',
        createdAt: '2023-11-25',
        updatedAt: '2024-01-15',
        lineItems: [
          {
            id: 'LINE-013',
            category: 'Digital Advertising',
            budgetAmount: 1500000,
            spentAmount: 1400000,
            remainingAmount: 100000,
            utilizationPercent: 93.3
          },
          {
            id: 'LINE-014',
            category: 'Content Creation',
            budgetAmount: 800000,
            spentAmount: 700000,
            remainingAmount: 100000,
            utilizationPercent: 87.5
          },
          {
            id: 'LINE-015',
            category: 'Events & Sponsorships',
            budgetAmount: 600000,
            spentAmount: 500000,
            remainingAmount: 100000,
            utilizationPercent: 83.3
          },
          {
            id: 'LINE-016',
            category: 'Market Research',
            budgetAmount: 300000,
            spentAmount: 200000,
            remainingAmount: 100000,
            utilizationPercent: 66.7
          }
        ],
        variance: {
          amount: -400000,
          percent: -12.5,
          reason: 'Successful campaign optimization and better ROI'
        },
        notes: 'Strong performance in digital channels, considering budget reallocation',
        tags: ['Digital Focus', 'High ROI', 'Performance Driven']
      },
      {
        id: 'BUDGET-005',
        name: 'Operations Department - Q1 2024',
        department: 'Operations',
        category: 'Operational',
        period: 'Quarterly',
        year: 2024,
        quarter: 1,
        month: null,
        startDate: '2024-01-01',
        endDate: '2024-03-31',
        totalBudget: 6000000,
        allocatedAmount: 5800000,
        spentAmount: 6200000,
        remainingAmount: -400000,
        utilizationPercent: 106.9,
        status: 'Over Budget',
        approvedBy: 'Operations Director',
        approvedDate: '2023-12-05',
        createdBy: 'Operations Manager',
        createdAt: '2023-11-20',
        updatedAt: '2024-01-15',
        lineItems: [
          {
            id: 'LINE-017',
            category: 'Facility Costs',
            budgetAmount: 2500000,
            spentAmount: 2600000,
            remainingAmount: -100000,
            utilizationPercent: 104.0
          },
          {
            id: 'LINE-018',
            category: 'Equipment Maintenance',
            budgetAmount: 1500000,
            spentAmount: 1700000,
            remainingAmount: -200000,
            utilizationPercent: 113.3
          },
          {
            id: 'LINE-019',
            category: 'Utilities',
            budgetAmount: 1000000,
            spentAmount: 1100000,
            remainingAmount: -100000,
            utilizationPercent: 110.0
          },
          {
            id: 'LINE-020',
            category: 'Supplies & Materials',
            budgetAmount: 800000,
            spentAmount: 800000,
            remainingAmount: 0,
            utilizationPercent: 100.0
          }
        ],
        variance: {
          amount: 400000,
          percent: 6.9,
          reason: 'Unexpected equipment failures and higher utility costs'
        },
        notes: 'Budget revision required due to unforeseen maintenance costs',
        tags: ['Over Budget', 'Maintenance Issues', 'Revision Needed']
      }
    ]

    // Apply filters
    let filteredBudgets = budgets
    
    if (search) {
      filteredBudgets = filteredBudgets.filter(budget =>
        budget.name.toLowerCase().includes(search.toLowerCase()) ||
        budget.department.toLowerCase().includes(search.toLowerCase()) ||
        budget.category.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (department !== 'all') {
      filteredBudgets = filteredBudgets.filter(budget => 
        budget.department.toLowerCase() === department.toLowerCase()
      )
    }

    if (status !== 'all') {
      filteredBudgets = filteredBudgets.filter(budget => 
        budget.status.toLowerCase() === status.toLowerCase()
      )
    }

    if (year) {
      filteredBudgets = filteredBudgets.filter(budget => 
        budget.year === year
      )
    }

    if (period !== 'all') {
      filteredBudgets = filteredBudgets.filter(budget => 
        budget.period.toLowerCase() === period.toLowerCase()
      )
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedBudgets = filteredBudgets.slice(startIndex, endIndex)

    // Calculate stats
    const stats = {
      total: filteredBudgets.length,
      totalBudget: filteredBudgets.reduce((sum, b) => sum + b.totalBudget, 0),
      totalSpent: filteredBudgets.reduce((sum, b) => sum + b.spentAmount, 0),
      totalRemaining: filteredBudgets.reduce((sum, b) => sum + b.remainingAmount, 0),
      avgUtilization: filteredBudgets.length > 0 
        ? filteredBudgets.reduce((sum, b) => sum + b.utilizationPercent, 0) / filteredBudgets.length
        : 0,
      byStatus: {
        active: filteredBudgets.filter(b => b.status === 'Active').length,
        completed: filteredBudgets.filter(b => b.status === 'Completed').length,
        overBudget: filteredBudgets.filter(b => b.status === 'Over Budget').length,
        draft: filteredBudgets.filter(b => b.status === 'Draft').length
      },
      byPeriod: {
        monthly: filteredBudgets.filter(b => b.period === 'Monthly').length,
        quarterly: filteredBudgets.filter(b => b.period === 'Quarterly').length,
        annual: filteredBudgets.filter(b => b.period === 'Annual').length
      },
      byCategory: {
        operational: filteredBudgets.filter(b => b.category === 'Operational').length,
        capital: filteredBudgets.filter(b => b.category === 'Capital').length,
        project: filteredBudgets.filter(b => b.category === 'Project').length
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        budgets: paginatedBudgets,
        pagination: {
          page,
          limit,
          total: filteredBudgets.length,
          pages: Math.ceil(filteredBudgets.length / limit),
          hasNext: endIndex < filteredBudgets.length,
          hasPrev: page > 1
        },
        stats
      },
      message: 'Budgets retrieved successfully'
    })

  } catch (error) {
    console.error('Error fetching budgets:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch budgets',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/budgets - Create new budget
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ['name', 'department', 'category', 'period', 'totalBudget', 'startDate', 'endDate']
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

    // Generate budget ID
    const budgetId = `BUDGET-${Date.now().toString().slice(-6)}`

    // Create budget object
    const newBudget = {
      id: budgetId,
      name: body.name,
      department: body.department,
      category: body.category,
      period: body.period,
      year: body.year || new Date().getFullYear(),
      quarter: body.quarter || null,
      month: body.month || null,
      startDate: body.startDate,
      endDate: body.endDate,
      totalBudget: body.totalBudget,
      allocatedAmount: body.allocatedAmount || body.totalBudget,
      spentAmount: 0,
      remainingAmount: body.totalBudget,
      utilizationPercent: 0,
      status: 'Draft',
      approvedBy: null,
      approvedDate: null,
      createdBy: body.createdBy || 'System',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lineItems: body.lineItems || [],
      variance: {
        amount: 0,
        percent: 0,
        reason: ''
      },
      notes: body.notes || '',
      tags: body.tags || []
    }

    // In real implementation, save to database
    console.log('Creating budget:', newBudget)

    return NextResponse.json({
      success: true,
      data: newBudget,
      message: 'Budget created successfully'
    }, { status: 201 })

  } catch (error) {
    console.error('Error creating budget:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create budget',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// PUT /api/budgets - Update budget
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    
    if (!body.id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Budget ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // In real implementation, update in database
    const updatedBudget = {
      ...body,
      updatedAt: new Date().toISOString()
    }

    console.log('Updating budget:', updatedBudget)

    return NextResponse.json({
      success: true,
      data: updatedBudget,
      message: 'Budget updated successfully'
    })

  } catch (error) {
    console.error('Error updating budget:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update budget',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
