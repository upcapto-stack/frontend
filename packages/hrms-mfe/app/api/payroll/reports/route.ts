import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

// GET /api/payroll/reports - Generate payroll reports
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`
    const { searchParams } = new URL(request.url)
    const reportType = searchParams.get('reportType') || 'payroll-summary'
    const month = parseInt(searchParams.get('month') || '0')
    const year = parseInt(searchParams.get('year') || '0')
    const format = searchParams.get('format') || 'json'
    const department = searchParams.get('department') || ''
    const category = searchParams.get('category') || ''
    const store = searchParams.get('store') || ''
    const status = searchParams.get('status') || ''
    const dateFrom = searchParams.get('dateFrom') || ''
    const dateTo = searchParams.get('dateTo') || ''

    // Try to fetch from real backend API first
    try {
        const params = new URLSearchParams()
        if (reportType) params.append('reportType', reportType)
        if (month) params.append('month', month.toString())
        if (year) params.append('year', year.toString())
        if (department) params.append('department', department)
        if (category) params.append('category', category)
        if (store) params.append('store', store)
        if (status) params.append('status', status)
        if (dateFrom) params.append('dateFrom', dateFrom)
        if (dateTo) params.append('dateTo', dateTo)

        const backendUrl = `${PAYROLL_API_URL}/reports?${params.toString()}`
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
          if (format === 'pdf' || format === 'excel' || format === 'csv') {
            const data = await response.blob()
            const contentType = format === 'pdf' 
              ? 'application/pdf' 
              : format === 'excel' 
              ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
              : 'text/csv'
            const extension = format === 'pdf' ? 'pdf' : format === 'excel' ? 'xlsx' : 'csv'
            return new NextResponse(data, {
              headers: {
                'Content-Type': contentType,
                'Content-Disposition': `attachment; filename="payroll-report-${reportType}-${month}-${year}.${extension}"`
              }
            })
          } else {
            const data = await response.json()
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Payroll report generated successfully'
            })
          }
        }
      } catch (backendError) {
        console.error('Backend API error:', backendError)
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to generate payroll report',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error generating payroll report:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to generate payroll report' },
      { status: 500 }
    )
  }
}

// POST /api/payroll/reports - Email report
export async function POST(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`
    const body = await request.json()
    const { reportType, month, year, email, format = 'pdf' } = body

    // Try to send via backend API
    try {
        const backendUrl = `${PAYROLL_API_URL}/reports/email`
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify({ reportType, month, year, email, format }),
          credentials: 'include'
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            message: data.message || 'Report emailed successfully'
          })
        }
      } catch (backendError) {
        console.error('Backend API error:', backendError)
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to email payroll report',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error emailing payroll report:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to email payroll report' },
      { status: 500 }
    )
  }
}

// Helper function to convert data to CSV
function convertToCSV(data: any): string {
  if (Array.isArray(data)) {
    if (data.length === 0) return ''
    const headers = Object.keys(data[0]).join(',')
    const rows = data.map(row => Object.values(row).join(','))
    return [headers, ...rows].join('\n')
  } else if (typeof data === 'object') {
    // Flatten nested objects
    const rows: string[] = []
    for (const [key, value] of Object.entries(data)) {
      if (Array.isArray(value)) {
        if (value.length > 0) {
          const headers = Object.keys(value[0]).join(',')
          rows.push(headers)
          value.forEach(item => {
            rows.push(Object.values(item).join(','))
          })
        }
      } else if (typeof value === 'object') {
        rows.push(`${key},${JSON.stringify(value)}`)
      } else {
        rows.push(`${key},${value}`)
      }
    }
    return rows.join('\n')
  }
  return String(data)
}

