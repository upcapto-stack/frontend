import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function GET(request: NextRequest) {
  try {
    // Try to fetch from real backend API first
    if (!USE_MOCK) {
      try {
        const backendUrl = `${HRMS_API_URL}/benefits/pending-tasks`
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include'
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || 'Pending tasks retrieved successfully'
          })
        }
      } catch (backendError) {
        // Fall through to mock data
        console.warn('Backend API call failed, using mock data:', backendError)
      }
    }

    // Fallback to mock pending tasks data
    const pendingTasks = [
      {
        id: 1,
        task: 'Review Health Insurance enrollment applications',
        priority: 'high',
        dueDate: '2024-01-15',
        assignedTo: 'HR Manager',
        status: 'pending',
        count: 5
      },
      {
        id: 2,
        task: 'Update benefits cost for February 2024',
        priority: 'medium',
        dueDate: '2024-01-20',
        assignedTo: 'Finance Team',
        status: 'pending',
        count: 1
      },
      {
        id: 3,
        task: 'Process Gym Membership renewals',
        priority: 'low',
        dueDate: '2024-01-25',
        assignedTo: 'Benefits Admin',
        status: 'pending',
        count: 12
      },
      {
        id: 4,
        task: 'Verify ESIC eligibility for new employees',
        priority: 'high',
        dueDate: '2024-01-18',
        assignedTo: 'HR Team',
        status: 'pending',
        count: 8
      },
      {
        id: 5,
        task: 'Generate monthly benefits utilization report',
        priority: 'medium',
        dueDate: '2024-01-22',
        assignedTo: 'Analytics Team',
        status: 'pending',
        count: 1
      }
    ]

    return NextResponse.json({
      success: true,
      data: pendingTasks,
      message: 'Pending tasks retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching pending tasks:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch pending tasks' },
      { status: 500 }
    )
  }
}

