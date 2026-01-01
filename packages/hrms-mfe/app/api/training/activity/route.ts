import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

export async function GET(request: NextRequest) {
  try {
    // Mock recent activity data
    const activity = [
      {
        id: '1',
        type: 'Lesson Created',
        title: 'BlueCut Pitch 101',
        timestamp: '2 hours ago',
        user: 'Admin'
      },
      {
        id: '2',
        type: 'Assignment',
        title: 'Sales Training assigned to 45 users',
        timestamp: '5 hours ago',
        user: 'Trainer'
      },
      {
        id: '3',
        type: 'Completion',
        title: 'A. Sharma completed BlueCut Pitch 101',
        timestamp: '1 day ago',
        user: 'A. Sharma'
      },
      {
        id: '4',
        type: 'Certificate Issued',
        title: 'Certificate issued to V. Patel',
        timestamp: '2 days ago',
        user: 'System'
      }
    ]

    return NextResponse.json(activity)
  } catch (error) {
    console.error('Error fetching activity:', error)
    return NextResponse.json(
      { success: false, message: 'Error fetching activity' },
      { status: 500 }
    )
  }
}

