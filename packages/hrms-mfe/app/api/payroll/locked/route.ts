import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const PAYROLL_API_URL = process.env.NEXT_PUBLIC_PAYROLL_API_URL || `${API_BASE_URL}/api/payroll`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/payroll/locked - Get all locked payrolls
export async function GET(request: NextRequest) {
  try {
    // Try to fetch from real backend API first
    if (!USE_MOCK) {
      try {
        const backendUrl = `${PAYROLL_API_URL}/locked`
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
            message: data.message || 'Locked payrolls retrieved successfully'
          })
        }
      } catch (backendError) {
        // Fall through to mock data
      }
    }

    // Fallback to mock locked payrolls data
    const mockLockedPayrolls = [
      {
        id: '1',
        month: 12,
        year: 2023,
        period: 'December 2023',
        lockedBy: 'Admin User',
        lockedAt: '2023-12-31T18:00:00Z',
        totalEmployees: 150,
        totalGross: 4520000,
        totalNetPay: 3850000,
        totalDeductions: 670000,
        status: 'LOCKED',
        canUnlock: false
      },
      {
        id: '2',
        month: 11,
        year: 2023,
        period: 'November 2023',
        lockedBy: 'Admin User',
        lockedAt: '2023-11-30T18:00:00Z',
        totalEmployees: 148,
        totalGross: 4450000,
        totalNetPay: 3790000,
        totalDeductions: 660000,
        status: 'LOCKED',
        canUnlock: false
      },
      {
        id: '3',
        month: 10,
        year: 2023,
        period: 'October 2023',
        lockedBy: 'HR Manager',
        lockedAt: '2023-10-31T18:00:00Z',
        totalEmployees: 145,
        totalGross: 4380000,
        totalNetPay: 3720000,
        totalDeductions: 660000,
        status: 'LOCKED',
        canUnlock: false
      },
      {
        id: '4',
        month: 9,
        year: 2023,
        period: 'September 2023',
        lockedBy: 'Admin User',
        lockedAt: '2023-09-30T18:00:00Z',
        totalEmployees: 142,
        totalGross: 4300000,
        totalNetPay: 3655000,
        totalDeductions: 645000,
        status: 'LOCKED',
        canUnlock: false
      },
      {
        id: '5',
        month: 8,
        year: 2023,
        period: 'August 2023',
        lockedBy: 'HR Manager',
        lockedAt: '2023-08-31T18:00:00Z',
        totalEmployees: 140,
        totalGross: 4250000,
        totalNetPay: 3612500,
        totalDeductions: 637500,
        status: 'LOCKED',
        canUnlock: false
      },
      {
        id: '6',
        month: 7,
        year: 2023,
        period: 'July 2023',
        lockedBy: 'Admin User',
        lockedAt: '2023-07-31T18:00:00Z',
        totalEmployees: 138,
        totalGross: 4180000,
        totalNetPay: 3553000,
        totalDeductions: 627000,
        status: 'LOCKED',
        canUnlock: false
      },
      {
        id: '7',
        month: 6,
        year: 2023,
        period: 'June 2023',
        lockedBy: 'HR Manager',
        lockedAt: '2023-06-30T18:00:00Z',
        totalEmployees: 135,
        totalGross: 4100000,
        totalNetPay: 3485000,
        totalDeductions: 615000,
        status: 'LOCKED',
        canUnlock: false
      },
      {
        id: '8',
        month: 5,
        year: 2023,
        period: 'May 2023',
        lockedBy: 'Admin User',
        lockedAt: '2023-05-31T18:00:00Z',
        totalEmployees: 132,
        totalGross: 4020000,
        totalNetPay: 3417000,
        totalDeductions: 603000,
        status: 'LOCKED',
        canUnlock: false
      }
    ]

    return NextResponse.json({
      success: true,
      data: mockLockedPayrolls,
      message: 'Locked payrolls retrieved successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching locked payrolls:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch locked payrolls' },
      { status: 500 }
    )
  }
}

