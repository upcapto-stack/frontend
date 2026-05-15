import { NextRequest, NextResponse } from 'next/server'

// Mock performance data
const performanceData = {
  daily: [
    {
      id: 1,
      employeeId: 'EMP001',
      employeeName: 'Rajesh Kumar',
      date: '2024-01-15',
      revenue: 15000,
      customers: 25,
      rating: 4.8,
      goals: [
        { id: 1, name: 'Daily Sales Target', target: 12000, achieved: 15000, status: 'completed' },
        { id: 2, name: 'Customer Satisfaction', target: 4.5, achieved: 4.8, status: 'exceeded' }
      ],
      incentives: 2500,
      notes: 'Excellent performance today'
    },
    {
      id: 2,
      employeeId: 'EMP002',
      employeeName: 'Priya Sharma',
      date: '2024-01-15',
      revenue: 12000,
      customers: 20,
      rating: 4.6,
      goals: [
        { id: 1, name: 'Daily Sales Target', target: 10000, achieved: 12000, status: 'exceeded' },
        { id: 2, name: 'Customer Satisfaction', target: 4.5, achieved: 4.6, status: 'completed' }
      ],
      incentives: 2000,
      notes: 'Good performance'
    }
  ],
  monthly: [
    {
      id: 1,
      employeeId: 'EMP001',
      employeeName: 'Rajesh Kumar',
      month: '2024-01',
      revenue: 350000,
      customers: 500,
      rating: 4.7,
      goals: [
        { id: 1, name: 'Monthly Sales Target', target: 300000, achieved: 350000, status: 'exceeded' },
        { id: 2, name: 'Customer Satisfaction', target: 4.5, achieved: 4.7, status: 'exceeded' }
      ],
      incentives: 50000,
      rank: 1
    },
    {
      id: 2,
      employeeId: 'EMP002',
      employeeName: 'Priya Sharma',
      month: '2024-01',
      revenue: 280000,
      customers: 400,
      rating: 4.5,
      goals: [
        { id: 1, name: 'Monthly Sales Target', target: 250000, achieved: 280000, status: 'exceeded' },
        { id: 2, name: 'Customer Satisfaction', target: 4.5, achieved: 4.5, status: 'completed' }
      ],
      incentives: 35000,
      rank: 2
    }
  ],
  goals: [
    {
      id: 1,
      employeeId: 'EMP001',
      name: 'Monthly Sales Target',
      description: 'Achieve monthly sales target of ₹3,00,000',
      target: 300000,
      achieved: 350000,
      status: 'exceeded',
      startDate: '2024-01-01',
      endDate: '2024-01-31',
      category: 'sales'
    },
    {
      id: 2,
      employeeId: 'EMP001',
      name: 'Customer Satisfaction',
      description: 'Maintain customer satisfaction rating above 4.5',
      target: 4.5,
      achieved: 4.7,
      status: 'exceeded',
      startDate: '2024-01-01',
      endDate: '2024-01-31',
      category: 'service'
    }
  ],
  reviews: [
    {
      id: 1,
      employeeId: 'EMP001',
      employeeName: 'Rajesh Kumar',
      reviewerId: 'MGR001',
      reviewerName: 'Manager Name',
      period: '2024-01',
      rating: 4.8,
      feedback: 'Excellent performance this month. Exceeded all targets.',
      goals: [
        { name: 'Sales Target', target: 300000, achieved: 350000, rating: 5 },
        { name: 'Customer Service', target: 4.5, achieved: 4.7, rating: 5 }
      ],
      strengths: ['Sales performance', 'Customer relations'],
      improvements: ['Time management'],
      status: 'completed',
      createdAt: '2024-01-31'
    }
  ],
  incentives: [
    {
      id: 1,
      employeeId: 'EMP001',
      employeeName: 'Rajesh Kumar',
      type: 'performance',
      amount: 50000,
      description: 'Monthly performance bonus',
      status: 'paid',
      date: '2024-01-31'
    },
    {
      id: 2,
      employeeId: 'EMP001',
      employeeName: 'Rajesh Kumar',
      type: 'achievement',
      amount: 10000,
      description: 'Top performer bonus',
      status: 'paid',
      date: '2024-01-31'
    }
  ],
  analytics: {
    trends: {
      revenue: [
        { month: '2023-10', value: 250000 },
        { month: '2023-11', value: 280000 },
        { month: '2023-12', value: 320000 },
        { month: '2024-01', value: 350000 }
      ],
      performance: [
        { month: '2023-10', value: 4.2 },
        { month: '2023-11', value: 4.3 },
        { month: '2023-12', value: 4.5 },
        { month: '2024-01', value: 4.7 }
      ]
    },
    rankings: [
      { employeeId: 'EMP001', employeeName: 'Rajesh Kumar', revenue: 350000, rank: 1 },
      { employeeId: 'EMP002', employeeName: 'Priya Sharma', revenue: 280000, rank: 2 },
      { employeeId: 'EMP003', employeeName: 'Amit Singh', revenue: 250000, rank: 3 }
    ]
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'all'
    const employeeId = searchParams.get('employeeId')
    const period = searchParams.get('period') || 'current'

    type Dataset = typeof performanceData
    let data: Dataset = performanceData

    // Filter by type
    if (type !== 'all') {
      data = { [type]: performanceData[type as keyof typeof performanceData] } as Dataset
    }

    // Filter by employee
    if (employeeId) {
      if (type === 'daily') {
        data = { daily: performanceData.daily.filter(item => item.employeeId === employeeId) } as Dataset
      } else if (type === 'monthly') {
        data = { monthly: performanceData.monthly.filter(item => item.employeeId === employeeId) } as Dataset
      } else if (type === 'all') {
        // Return all data filtered by employee
        data = {
          daily: performanceData.daily.filter(item => item.employeeId === employeeId),
          monthly: performanceData.monthly.filter(item => item.employeeId === employeeId),
          goals: performanceData.goals.filter(item => item.employeeId === employeeId),
          reviews: performanceData.reviews.filter(item => item.employeeId === employeeId),
          incentives: performanceData.incentives.filter(item => item.employeeId === employeeId),
          analytics: performanceData.analytics
        }
      }
    } else {
      // If no employeeId provided, return data for first employee (for testing)
      // In production, this should return empty or error
      if (type === 'all') {
        data = {
          daily: performanceData.daily.slice(0, 1),
          monthly: performanceData.monthly.slice(0, 1),
          goals: performanceData.goals.slice(0, 2),
          reviews: performanceData.reviews.slice(0, 1),
          incentives: performanceData.incentives.slice(0, 2),
          analytics: performanceData.analytics
        }
      }
    }

    return NextResponse.json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch performance data' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, data } = body

    // Simulate data creation
    const newRecord = {
      id: Date.now(),
      ...data,
      createdAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: newRecord,
      message: 'Performance data created successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create performance data' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, data } = body

    // Simulate data update
    const updatedRecord = {
      id,
      ...data,
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: updatedRecord,
      message: 'Performance data updated successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update performance data' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'ID is required' },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Performance data deleted successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete performance data' },
      { status: 500 }
    )
  }
}
