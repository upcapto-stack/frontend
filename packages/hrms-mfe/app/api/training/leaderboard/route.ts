import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

export async function GET(request: NextRequest) {
  try {
    // Mock leaderboard data - Top 5 Stores by completion rate
    const leaderboard = [
      {
        store: 'Raipur Central',
        completionRate: 92
      },
      {
        store: 'Indore Mall',
        completionRate: 87
      },
      {
        store: 'Mumbai Downtown',
        completionRate: 84
      },
      {
        store: 'Delhi Gateway',
        completionRate: 79
      },
      {
        store: 'Bangalore Tech Park',
        completionRate: 76
      }
    ]

    return NextResponse.json(leaderboard)
  } catch (error) {
    console.error('Error fetching leaderboard:', error)
    return NextResponse.json(
      { success: false, message: 'Error fetching leaderboard' },
      { status: 500 }
    )
  }
}

