import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Try HRMS-specific backend URL first, then fallback to generic
const HRMS_BACKEND_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
const HRMS_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/api/hrms`)
const PAYROLL_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_PAYROLL_API_URL || `${API_BASE_URL}/api/payroll`)
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/payroll/approvals - Get pending payroll approvals
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const month = searchParams.get('month')
    const year = searchParams.get('year')
    const status = searchParams.get('status') || 'pending'
    const department = searchParams.get('department') || ''
    const search = searchParams.get('search') || ''

    // Try to fetch from real backend API first
    if (!USE_MOCK) {
      try {
        const params = new URLSearchParams()
        if (month) params.append('month', month)
        if (year) params.append('year', year)
        if (status) params.append('status', status)
        if (department) params.append('department', department)
        if (search) params.append('search', search)

        const backendUrl = `${PAYROLL_API_URL}/approvals?${params.toString()}`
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
            message: data.message || 'Payroll approvals retrieved successfully'
          })
        }
      } catch (backendError) {
        // Fall through to mock data
      }
    }

    // Fallback to mock pending approvals data
    const mockApprovals = [
      {
        id: '1',
        employeeId: 'EMP001',
        employeeCode: 'SALES-001',
        employeeName: 'Rajesh Kumar',
        department: 'Sales',
        store: 'Mumbai Central',
        month: 12,
        year: 2023,
        period: 'December 2023',
        grossSalary: 42097,
        netSalary: 39781,
        deductions: 2316,
        status: 'PENDING',
        submittedAt: '2023-12-28T10:30:00Z',
        submittedBy: 'Payroll Processor',
        remarks: 'Salary revision pending approval'
      },
      {
        id: '2',
        employeeId: 'EMP002',
        employeeCode: 'OPT-001',
        employeeName: 'Priya Sharma',
        department: 'Optometry',
        store: 'Andheri',
        month: 12,
        year: 2023,
        period: 'December 2023',
        grossSalary: 35000,
        netSalary: 33250,
        deductions: 1750,
        status: 'PENDING',
        submittedAt: '2023-12-28T11:15:00Z',
        submittedBy: 'Payroll Processor',
        remarks: 'Overtime hours adjustment'
      },
      {
        id: '3',
        employeeId: 'EMP003',
        employeeCode: 'SALES-002',
        employeeName: 'Vikram Singh',
        department: 'Sales',
        store: 'Thane',
        month: 12,
        year: 2023,
        period: 'December 2023',
        grossSalary: 32000,
        netSalary: 30400,
        deductions: 1600,
        status: 'PENDING',
        submittedAt: '2023-12-28T12:00:00Z',
        submittedBy: 'Payroll Processor',
        remarks: 'Incentive calculation review'
      },
      {
        id: '4',
        employeeId: 'EMP004',
        employeeCode: 'LAB-001',
        employeeName: 'Anjali Patel',
        department: 'Lab',
        store: 'Powai',
        month: 12,
        year: 2023,
        period: 'December 2023',
        grossSalary: 28000,
        netSalary: 26600,
        deductions: 1400,
        status: 'PENDING',
        submittedAt: '2023-12-28T13:30:00Z',
        submittedBy: 'Payroll Processor',
        remarks: 'Attendance regularization'
      },
      {
        id: '5',
        employeeId: 'EMP005',
        employeeCode: 'HR-001',
        employeeName: 'Meera Reddy',
        department: 'HR',
        store: 'Mumbai Central',
        month: 12,
        year: 2023,
        period: 'December 2023',
        grossSalary: 38000,
        netSalary: 36100,
        deductions: 1900,
        status: 'PENDING',
        submittedAt: '2023-12-28T14:00:00Z',
        submittedBy: 'Payroll Processor',
        remarks: 'Bonus payment approval'
      },
      {
        id: '6',
        employeeId: 'EMP006',
        employeeCode: 'SALES-003',
        employeeName: 'Rahul Mehta',
        department: 'Sales',
        store: 'Andheri',
        month: 12,
        year: 2023,
        period: 'December 2023',
        grossSalary: 42000,
        netSalary: 39900,
        deductions: 2100,
        status: 'PENDING',
        submittedAt: '2023-12-28T15:00:00Z',
        submittedBy: 'Payroll Processor',
        remarks: 'Commission calculation'
      }
    ]

    // Filter by status if provided
    let filteredApprovals = mockApprovals
    if (status && status !== 'all') {
      filteredApprovals = mockApprovals.filter(a => a.status.toLowerCase() === status.toLowerCase())
    }

    // Filter by department if provided
    if (department && department !== 'All') {
      filteredApprovals = filteredApprovals.filter(a => a.department === department)
    }

    // Filter by search term if provided
    if (search) {
      const searchLower = search.toLowerCase()
      filteredApprovals = filteredApprovals.filter(a =>
        a.employeeName.toLowerCase().includes(searchLower) ||
        a.employeeCode.toLowerCase().includes(searchLower) ||
        a.department.toLowerCase().includes(searchLower)
      )
    }

    return NextResponse.json({
      success: true,
      data: filteredApprovals,
      message: 'Payroll approvals retrieved successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching payroll approvals:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch payroll approvals' },
      { status: 500 }
    )
  }
}

// POST /api/payroll/approvals - Approve or reject payroll
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { employeeCode, month, year, action, remarks, approvedBy } = body

    // Validate required fields
    if (!employeeCode || !month || !year || !action) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Try to process via backend API first
    if (!USE_MOCK) {
      try {
        const backendUrl = action === 'approve' 
          ? `${PAYROLL_API_URL}/approve`
          : `${PAYROLL_API_URL}/reject`
        
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify({
            employee_code: employeeCode,
            month: parseInt(month),
            year: parseInt(year),
            remarks,
            approved_by: approvedBy
          }),
          credentials: 'include'
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || `Payroll ${action}d successfully`
          })
        }
      } catch (backendError) {
        // Fall through to mock data
      }
    }

    // Fallback to mock response
    return NextResponse.json({
      success: true,
      data: {
        employeeCode,
        month: parseInt(month),
        year: parseInt(year),
        status: action === 'approve' ? 'APPROVED' : 'REJECTED',
        action,
        remarks,
        approvedBy: approvedBy || 'Admin User',
        approvedAt: new Date().toISOString()
      },
      message: `Payroll ${action}d successfully (mock)`
    })
  } catch (error) {
    console.error('Error processing payroll approval:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process payroll approval' },
      { status: 500 }
    )
  }
}

