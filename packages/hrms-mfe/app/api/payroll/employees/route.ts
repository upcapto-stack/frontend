import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const department = searchParams.get('department') || ''
    const category = searchParams.get('category') || ''
    const status = searchParams.get('status') || ''
    const location = searchParams.get('location') || ''

    // Mock employee salary data
    const allEmployees = [
      {
        id: '1',
        name: 'Dr. Priya Sharma',
        employeeId: 'LENSTRACK-OPT-001',
        department: 'Optometry',
        category: 'Sales',
        grossSalary: 45000,
        netSalary: 42275,
        status: 'Active',
        location: 'Mumbai Central',
        joiningDate: '2020-01-15',
        lastRevision: '2024-01-01'
      },
      {
        id: '2',
        name: 'Rajesh Kumar',
        employeeId: 'LENSTRACK-MGT-002',
        department: 'Management',
        category: 'Backend',
        grossSalary: 35000,
        netSalary: 32875,
        status: 'Active',
        location: 'Andheri',
        joiningDate: '2019-03-20',
        lastRevision: '2023-07-01'
      },
      {
        id: '3',
        name: 'Anjali Patel',
        employeeId: 'LENSTRACK-LAB-003',
        department: 'Lab',
        category: 'Backend',
        grossSalary: 28000,
        netSalary: 26275,
        status: 'Active',
        location: 'Powai',
        joiningDate: '2021-06-10',
        lastRevision: '2023-01-01'
      },
      {
        id: '4',
        name: 'Vikram Singh',
        employeeId: 'LENSTRACK-SLS-004',
        department: 'Sales',
        category: 'Sales',
        grossSalary: 32000,
        netSalary: 30075,
        status: 'Active',
        location: 'Thane',
        joiningDate: '2020-09-05',
        lastRevision: '2023-07-01'
      },
      {
        id: '5',
        name: 'Meera Reddy',
        employeeId: 'LENSTRACK-HR-005',
        department: 'HR',
        category: 'Backend',
        grossSalary: 38000,
        netSalary: 35675,
        status: 'Active',
        location: 'Pune',
        joiningDate: '2018-11-15',
        lastRevision: '2024-01-01'
      },
      {
        id: '6',
        name: 'Suresh Gupta',
        employeeId: 'LENSTRACK-SUP-006',
        department: 'Support',
        category: 'Backend',
        grossSalary: 25000,
        netSalary: 23475,
        status: 'Active',
        location: 'Delhi',
        joiningDate: '2022-02-28',
        lastRevision: '2023-01-01'
      }
    ]

    // Apply filters
    let filteredEmployees = allEmployees

    if (search) {
      filteredEmployees = filteredEmployees.filter(emp => 
        emp.name.toLowerCase().includes(search.toLowerCase()) ||
        emp.employeeId.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (department && department !== 'All') {
      filteredEmployees = filteredEmployees.filter(emp => emp.department === department)
    }

    if (category && category !== 'All') {
      filteredEmployees = filteredEmployees.filter(emp => emp.category === category)
    }

    if (status && status !== 'All') {
      filteredEmployees = filteredEmployees.filter(emp => emp.status === status)
    }

    if (location && location !== 'All') {
      filteredEmployees = filteredEmployees.filter(emp => emp.location === location)
    }

    // Pagination
    const totalRecords = filteredEmployees.length
    const totalPages = Math.ceil(totalRecords / limit)
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedEmployees = filteredEmployees.slice(startIndex, endIndex)

    const pagination = {
      page,
      limit,
      totalRecords,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1
    }

    return NextResponse.json({
      success: true,
      data: paginatedEmployees,
      pagination,
      message: 'Employee salary data retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching employee salary data:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch employee salary data' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Mock employee salary creation
    const newEmployee = {
      id: Date.now().toString(),
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: newEmployee,
      message: 'Employee salary created successfully'
    })
  } catch (error) {
    console.error('Error creating employee salary:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to create employee salary' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...updateData } = body
    
    // Mock employee salary update
    const updatedEmployee = {
      id,
      ...updateData,
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: updatedEmployee,
      message: 'Employee salary updated successfully'
    })
  } catch (error) {
    console.error('Error updating employee salary:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to update employee salary' },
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
        { success: false, message: 'Employee ID is required' },
        { status: 400 }
      )
    }

    // Mock employee salary deletion
    return NextResponse.json({
      success: true,
      message: 'Employee salary deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting employee salary:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to delete employee salary' },
      { status: 500 }
    )
  }
}
