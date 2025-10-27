import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // Mock training statistics data
    const stats = {
      totalPrograms: 25,
      activePrograms: 15,
      completedPrograms: 8,
      pendingPrograms: 2,
      totalParticipants: 1250,
      inProgress: 450,
      completed: 650,
      overdue: 150,
      averageProgress: 68.5,
      completionRate: 52.0,
      passRate: 85.2,
      averageScore: 78.5
    }

    return NextResponse.json({
      success: true,
      data: stats,
      message: 'Training statistics retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching training statistics:', error)
    return NextResponse.json(
      { success: false, message: 'Error fetching training statistics' },
      { status: 500 }
    )
  }
}
