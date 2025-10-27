import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const program = searchParams.get('program') || ''
    const employee = searchParams.get('employee') || ''
    const status = searchParams.get('status') || ''

    // Mock training progress data
    const allProgress = [
      {
        id: 'TP-001',
        employeeId: 'EMP-001',
        employeeName: 'John Doe',
        programId: 'TR-001',
        programName: 'Sales Excellence',
        status: 'In Progress',
        progress: 75,
        score: 85,
        dueDate: '2024-02-15',
        lastActivity: '2024-01-20',
        timeSpent: '6 hours',
        completionDate: null
      },
      {
        id: 'TP-002',
        employeeId: 'EMP-002',
        employeeName: 'Jane Smith',
        programId: 'TR-002',
        programName: 'Customer Service',
        status: 'In Progress',
        progress: 60,
        score: 78,
        dueDate: '2024-02-20',
        lastActivity: '2024-01-18',
        timeSpent: '4 hours',
        completionDate: null
      },
      {
        id: 'TP-003',
        employeeId: 'EMP-003',
        employeeName: 'Bob Wilson',
        programId: 'TR-003',
        programName: 'Leadership Skills',
        status: 'Completed',
        progress: 100,
        score: 92,
        dueDate: '2024-01-30',
        lastActivity: '2024-01-30',
        timeSpent: '12 hours',
        completionDate: '2024-01-30'
      },
      {
        id: 'TP-004',
        employeeId: 'EMP-004',
        employeeName: 'Alice M.',
        programId: 'TR-004',
        programName: 'Safety Training',
        status: 'In Progress',
        progress: 40,
        score: 65,
        dueDate: '2024-03-01',
        lastActivity: '2024-01-15',
        timeSpent: '2 hours',
        completionDate: null
      },
      {
        id: 'TP-005',
        employeeId: 'EMP-005',
        employeeName: 'Mike R.',
        programId: 'TR-005',
        programName: 'Technical Skills',
        status: 'In Progress',
        progress: 80,
        score: 88,
        dueDate: '2024-02-25',
        lastActivity: '2024-01-22',
        timeSpent: '8 hours',
        completionDate: null
      }
    ]

    // Filter progress records
    let filteredProgress = allProgress

    if (program && program !== 'All Programs') {
      filteredProgress = filteredProgress.filter(record => record.programName === program)
    }

    if (employee && employee !== 'All Employees') {
      filteredProgress = filteredProgress.filter(record => record.employeeName === employee)
    }

    if (status && status !== 'All') {
      filteredProgress = filteredProgress.filter(record => record.status === status)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedProgress = filteredProgress.slice(startIndex, endIndex)

    const pagination = {
      page,
      limit,
      totalRecords: filteredProgress.length,
      totalPages: Math.ceil(filteredProgress.length / limit),
      hasNext: endIndex < filteredProgress.length,
      hasPrev: page > 1
    }

    return NextResponse.json({
      success: true,
      data: paginatedProgress,
      pagination,
      message: 'Training progress retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching training progress:', error)
    return NextResponse.json(
      { success: false, message: 'Error fetching training progress' },
      { status: 500 }
    )
  }
}
