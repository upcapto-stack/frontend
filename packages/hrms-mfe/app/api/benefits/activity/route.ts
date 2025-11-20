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
        const backendUrl = `${HRMS_API_URL}/benefits/activity`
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
            message: data.message || 'Benefits activity retrieved successfully'
          })
        }
      } catch (backendError) {
        // Fall through to mock data
        console.warn('Backend API call failed, using mock data:', backendError)
      }
    }

    // Fallback to mock benefits activity data
    const activityData = [
      {
        id: 1,
        activity: '5 employees enrolled in Health Insurance',
        time: '2 hours ago',
        type: 'success',
        employeeCount: 5,
        benefitName: 'Health Insurance'
      },
      {
        id: 2,
        activity: 'Benefits cost updated for January 2024',
        time: '1 day ago',
        type: 'info',
        month: 'January 2024'
      },
      {
        id: 3,
        activity: 'New benefit "Gym Membership" added',
        time: '3 days ago',
        type: 'success',
        benefitName: 'Gym Membership'
      },
      {
        id: 4,
        activity: 'Benefits utilization report generated',
        time: '1 week ago',
        type: 'info',
        reportType: 'utilization'
      },
      {
        id: 5,
        activity: '3 employees enrolled in Meal Vouchers',
        time: '2 days ago',
        type: 'success',
        employeeCount: 3,
        benefitName: 'Meal Vouchers'
      },
      {
        id: 6,
        activity: 'Transport Allowance eligibility updated',
        time: '4 days ago',
        type: 'info',
        benefitName: 'Transport Allowance'
      }
    ]

    return NextResponse.json({
      success: true,
      data: activityData,
      message: 'Benefits activity retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching benefits activity:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch benefits activity' },
      { status: 500 }
    )
  }
}

