import { NextRequest, NextResponse } from 'next/server'

// Mock data for development
const mockAssignments = [
  {
    id: 'ASG001',
    assetId: 'AST001',
    employeeId: 'EMP001',
    employeeName: 'John Doe',
    department: 'IT Department',
    assignmentDate: '2024-01-20',
    expectedReturn: '2024-04-20',
    purpose: 'Business Use',
    notes: 'For software development work and client meetings',
    status: 'active',
    createdAt: '2024-01-20T10:00:00Z'
  },
  {
    id: 'ASG002',
    assetId: 'AST002',
    employeeId: 'EMP002',
    employeeName: 'Jane Smith',
    department: 'HR Department',
    assignmentDate: '2024-01-15',
    expectedReturn: '2024-03-15',
    purpose: 'Development Work',
    notes: 'For HR management tasks',
    status: 'active',
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'ASG003',
    assetId: 'AST003',
    employeeId: 'EMP003',
    employeeName: 'Mike Wilson',
    department: 'Finance Department',
    assignmentDate: '2023-12-01',
    expectedReturn: '2024-02-01',
    purpose: 'Business Use',
    notes: 'For financial reporting',
    status: 'returned',
    returnedDate: '2024-01-10',
    createdAt: '2023-12-01T10:00:00Z'
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const assetId = searchParams.get('assetId')
    
    let assignments = [...mockAssignments]
    
    if (assetId) {
      assignments = assignments.filter(a => a.assetId === assetId)
    }

    return NextResponse.json(assignments)
  } catch (error) {
    console.error('Error fetching assignments:', error)
    return NextResponse.json(
      { error: 'Failed to fetch assignments' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.assetId || !body.employeeId || !body.assignmentDate) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create new assignment
    const newAssignment = {
      id: `ASG${String(mockAssignments.length + 1).padStart(3, '0')}`,
      ...body,
      status: 'active',
      createdAt: new Date().toISOString()
    }

    // In a real application, you would save to database here
    mockAssignments.push(newAssignment)

    return NextResponse.json(newAssignment, { status: 201 })
  } catch (error) {
    console.error('Error creating assignment:', error)
    return NextResponse.json(
      { error: 'Failed to create assignment' },
      { status: 500 }
    )
  }
}
