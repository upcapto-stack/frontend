import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    // Mock training assignments data
    const assignments = [
      {
        id: 'TA-001',
        programId: 'TR-001',
        programName: 'Sales Excellence',
        employeeId: 'EMP-001',
        employeeName: 'John Doe',
        department: 'Sales',
        assignmentDate: '2024-01-15',
        dueDate: '2024-02-15',
        status: 'In Progress',
        progress: 75,
        score: 85,
        priority: 'High'
      },
      {
        id: 'TA-002',
        programId: 'TR-002',
        programName: 'Customer Service',
        employeeId: 'EMP-002',
        employeeName: 'Jane Smith',
        department: 'Service',
        assignmentDate: '2024-01-20',
        dueDate: '2024-02-20',
        status: 'In Progress',
        progress: 60,
        score: 78,
        priority: 'Medium'
      },
      {
        id: 'TA-003',
        programId: 'TR-003',
        programName: 'Leadership Skills',
        employeeId: 'EMP-003',
        employeeName: 'Bob Wilson',
        department: 'Management',
        assignmentDate: '2024-01-10',
        dueDate: '2024-01-30',
        status: 'Completed',
        progress: 100,
        score: 92,
        priority: 'High'
      }
    ]

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedAssignments = assignments.slice(startIndex, endIndex)

    const pagination = {
      page,
      limit,
      totalRecords: assignments.length,
      totalPages: Math.ceil(assignments.length / limit),
      hasNext: endIndex < assignments.length,
      hasPrev: page > 1
    }

    return NextResponse.json({
      success: true,
      data: paginatedAssignments,
      pagination,
      message: 'Training assignments retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching training assignments:', error)
    return NextResponse.json(
      { success: false, message: 'Error fetching training assignments' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.program || !body.employees || body.employees.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Mock assignment creation
    const assignments = body.employees.map((employeeId: string, index: number) => ({
      id: `TA-${Date.now()}-${index}`,
      programId: body.program,
      employeeId,
      assignmentDate: body.assignmentDate,
      dueDate: body.dueDate,
      priority: body.priority,
      status: 'Assigned',
      progress: 0,
      score: null,
      createdAt: new Date().toISOString()
    }))

    // Mock notification sending
    if (body.notifications) {
      console.log('Sending notifications:', body.notifications)
    }

    return NextResponse.json({
      success: true,
      data: {
        assignments,
        successful: assignments.length,
        failed: 0
      },
      message: `Training assigned successfully to ${assignments.length} employees`
    })
  } catch (error) {
    console.error('Error assigning training:', error)
    return NextResponse.json(
      { success: false, message: 'Error assigning training' },
      { status: 500 }
    )
  }
}
