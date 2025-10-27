import { NextRequest, NextResponse } from 'next/server'

// Mock notifications data
const notifications = [
  {
    id: 1,
    employeeId: 'EMP001',
    type: 'achievement',
    title: 'Goal Achieved!',
    message: 'You have exceeded your daily sales target by 25%',
    timestamp: '2024-01-15T10:30:00Z',
    read: false,
    priority: 'high',
    category: 'performance'
  },
  {
    id: 2,
    employeeId: 'EMP001',
    type: 'incentive',
    title: 'Incentive Earned',
    message: 'You have earned ₹2,500 in incentives today',
    timestamp: '2024-01-15T11:00:00Z',
    read: false,
    priority: 'medium',
    category: 'reward'
  },
  {
    id: 3,
    employeeId: 'EMP001',
    type: 'reminder',
    title: 'Review Due',
    message: 'Your monthly performance review is due in 3 days',
    timestamp: '2024-01-15T09:00:00Z',
    read: true,
    priority: 'low',
    category: 'review'
  },
  {
    id: 4,
    employeeId: 'EMP001',
    type: 'alert',
    title: 'Goal Alert',
    message: 'You are 20% away from your monthly target',
    timestamp: '2024-01-15T08:00:00Z',
    read: false,
    priority: 'medium',
    category: 'goal'
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId')
    const type = searchParams.get('type')
    const read = searchParams.get('read')
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')

    let filteredNotifications = notifications

    // Filter by employee
    if (employeeId) {
      filteredNotifications = filteredNotifications.filter(n => n.employeeId === employeeId)
    }

    // Filter by type
    if (type) {
      filteredNotifications = filteredNotifications.filter(n => n.type === type)
    }

    // Filter by read status
    if (read !== null) {
      const isRead = read === 'true'
      filteredNotifications = filteredNotifications.filter(n => n.read === isRead)
    }

    // Pagination
    const paginatedNotifications = filteredNotifications.slice(offset, offset + limit)
    const total = filteredNotifications.length

    return NextResponse.json({
      success: true,
      data: {
        notifications: paginatedNotifications,
        pagination: {
          total,
          limit,
          offset,
          hasMore: offset + limit < total
        }
      },
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch notifications' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { employeeId, type, title, message, priority = 'medium', category = 'general' } = body

    if (!employeeId || !type || !title || !message) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const newNotification = {
      id: Date.now(),
      employeeId,
      type,
      title,
      message,
      timestamp: new Date().toISOString(),
      read: false,
      priority,
      category
    }

    // Here you would typically:
    // 1. Save to database
    // 2. Send push notification
    // 3. Send real-time update via WebSocket

    return NextResponse.json({
      success: true,
      data: newNotification,
      message: 'Notification created successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create notification' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, read, ...updateData } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Notification ID is required' },
        { status: 400 }
      )
    }

    // Simulate notification update
    const updatedNotification = {
      id,
      read: read !== undefined ? read : false,
      ...updateData,
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: updatedNotification,
      message: 'Notification updated successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update notification' },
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
        { success: false, error: 'Notification ID is required' },
        { status: 400 }
      )
    }

    // Simulate notification deletion
    return NextResponse.json({
      success: true,
      message: 'Notification deleted successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete notification' },
      { status: 500 }
    )
  }
}
