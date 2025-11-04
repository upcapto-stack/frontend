import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // Mock training statistics data for Trainer Dashboard
    const stats = {
      assignedLessons: 125,
      activeTrainees: 450,
      avgCompletionRate: 68,
      certificatesIssued: 325
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error('Error fetching training statistics:', error)
    return NextResponse.json(
      { success: false, message: 'Error fetching training statistics' },
      { status: 500 }
    )
  }
}
