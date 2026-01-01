import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

// GET /api/payroll/salary/preview - Get salary preview data
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId')
    const employeeCode = searchParams.get('employeeCode')
    const month = searchParams.get('month')
    const year = searchParams.get('year')

    // Try to fetch from real backend API first
    try {
        const params = new URLSearchParams()
        if (employeeId) params.append('employeeId', employeeId)
        if (employeeCode) params.append('employeeCode', employeeCode)
        if (month) params.append('month', month)
        if (year) params.append('year', year)

        const backendUrl = `${PAYROLL_API_URL}/salary/preview?${params.toString()}`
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
            message: data.message || 'Salary preview retrieved successfully'
          })
        }
      } catch (backendError) {
        console.error('Backend API error:', backendError)
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch salary preview',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching salary preview:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch salary preview' },
      { status: 500 }
    )
  }
}

// PUT /api/payroll/salary/preview - Update salary preview
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { employeeCode, month, year, ...updateData } = body

    // Try to update via backend API
    try {
        const backendUrl = `${PAYROLL_API_URL}/salary/preview`
        const response = await fetch(backendUrl, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify(body),
          credentials: 'include'
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || 'Salary preview updated successfully'
          })
        }
      } catch (backendError) {
        console.error('Backend API error:', backendError)
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update salary preview',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error updating salary preview:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update salary preview' },
      { status: 500 }
    )
  }
}

