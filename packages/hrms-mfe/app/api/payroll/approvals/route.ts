import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

// GET /api/payroll/approvals - Get pending payroll approvals
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`
    const { searchParams } = new URL(request.url)
    const month = searchParams.get('month')
    const year = searchParams.get('year')
    const status = searchParams.get('status') || 'pending'
    const department = searchParams.get('department') || ''
    const search = searchParams.get('search') || ''

    // Try to fetch from real backend API first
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
        console.error('Backend API error:', backendError)
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch payroll approvals',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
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
    const BACKEND_API_URL = getBackendApiUrl()
    const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`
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
        console.error('Backend API error:', backendError)
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: `Failed to ${action} payroll`,
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error processing payroll approval:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process payroll approval' },
      { status: 500 }
    )
  }
}

