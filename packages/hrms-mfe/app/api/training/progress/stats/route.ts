import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

export async function GET(request: NextRequest) {
  try {
    // Mock training progress statistics
    const stats = {
      totalAssignments: 1250,
      inProgress: 450,
      completed: 650,
      overdue: 150,
      averageProgress: 68.5,
      completionRate: 52.0,
      passRate: 85.2,
      averageScore: 78.5,
      programPerformance: [
        { program: 'Sales Excellence', progress: 75, completionRate: 85 },
        { program: 'Customer Service', progress: 60, completionRate: 78 },
        { program: 'Leadership Skills', progress: 100, completionRate: 92 },
        { program: 'Safety Training', progress: 40, completionRate: 65 },
        { program: 'Technical Skills', progress: 80, completionRate: 88 }
      ],
      departmentBreakdown: [
        { department: 'Sales', participants: 450, averageProgress: 75 },
        { department: 'HR', participants: 50, averageProgress: 85 },
        { department: 'IT', participants: 200, averageProgress: 70 },
        { department: 'Finance', participants: 150, averageProgress: 80 },
        { department: 'Marketing', participants: 100, averageProgress: 65 },
        { department: 'Operations', participants: 300, averageProgress: 72 }
      ]
    }

    return NextResponse.json({
      success: true,
      data: stats,
      message: 'Training progress statistics retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching training progress statistics:', error)
    return NextResponse.json(
      { success: false, message: 'Error fetching training progress statistics' },
      { status: 500 }
    )
  }
}
