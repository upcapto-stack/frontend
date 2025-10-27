import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // Mock enrollment data
    const enrollmentData = {
      totalEmployees: 150,
      enrolled: 120,
      pending: 25,
      notEligible: 5,
      benefits: [
        {
          id: '1',
          name: 'Health Insurance',
          category: 'Medical',
          cost: 500,
          enrolled: 120,
          available: true,
          type: 'Mandatory'
        },
        {
          id: '2',
          name: 'Life Insurance',
          category: 'Insurance',
          cost: 200,
          enrolled: 115,
          available: true,
          type: 'Mandatory'
        },
        {
          id: '3',
          name: 'Provident Fund',
          category: 'Retirement',
          cost: 1800,
          enrolled: 150,
          available: true,
          type: 'Mandatory'
        },
        {
          id: '4',
          name: 'ESIC',
          category: 'Medical',
          cost: 394,
          enrolled: 120,
          available: true,
          type: 'Mandatory'
        },
        {
          id: '5',
          name: 'Gym Membership',
          category: 'Wellness',
          cost: 1000,
          enrolled: 45,
          available: true,
          type: 'Optional'
        },
        {
          id: '6',
          name: 'Meal Vouchers',
          category: 'Food',
          cost: 800,
          enrolled: 80,
          available: true,
          type: 'Optional'
        },
        {
          id: '7',
          name: 'Transport Allowance',
          category: 'Transport',
          cost: 2000,
          enrolled: 60,
          available: true,
          type: 'Optional'
        },
        {
          id: '8',
          name: 'Mobile Reimbursement',
          category: 'Telecom',
          cost: 500,
          enrolled: 90,
          available: true,
          type: 'Optional'
        }
      ]
    }

    return NextResponse.json({
      success: true,
      data: enrollmentData,
      message: 'Enrollment data retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching enrollment data:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch enrollment data' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Mock enroll employee in benefits
    const enrollment = {
      id: Date.now().toString(),
      employeeId: body.employeeId,
      benefits: body.benefits,
      enrollmentDate: new Date().toISOString(),
      status: 'Pending',
      createdAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: enrollment,
      message: 'Employee enrolled successfully'
    })
  } catch (error) {
    console.error('Error enrolling employee:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to enroll employee' },
      { status: 500 }
    )
  }
}
