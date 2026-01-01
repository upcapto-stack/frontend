import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration - Uses environment variables
// POST /api/payroll/process/individual - Process individual employee payroll
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`
    const body = await request.json()
    const { employee_code, month, year, attendance_days, overtime_hours, bonus, deductions, adjustments } = body

    // Validate required fields
    if (!employee_code || !month || !year) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: employee_code, month, year' },
        { status: 400 }
      )
    }

    // Try to process via backend API first
    try {
        const backendUrl = `${PAYROLL_API_URL}/employee/${employee_code}`
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify({
            employee_code,
            month: parseInt(month),
            year: parseInt(year),
            attendance_days: attendance_days || 28,
            overtime_hours: overtime_hours || 0,
            bonus: bonus || 0,
            deductions: deductions || [],
            adjustments: adjustments || []
          }),
          credentials: 'include'
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || `Payroll processed successfully for employee ${employee_code}`
          })
        }
      } catch (backendError) {
        console.error('Backend API error:', backendError)
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process individual payroll',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error processing individual payroll:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process individual employee payroll' },
      { status: 500 }
    )
  }
}


