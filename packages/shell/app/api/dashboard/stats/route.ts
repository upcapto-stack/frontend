import { NextRequest, NextResponse } from 'next/server'

// GET /api/dashboard/stats
export async function GET(request: NextRequest) {
  try {
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''

    // Try to fetch from backend API
    // Check if base URL already includes /api, adjust endpoints accordingly
    const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
    // Try multiple possible backend endpoints
    const possibleEndpoints = [
      `${API_BASE_URL}${apiPrefix}/dashboard/stats`,
      `${API_BASE_URL}${apiPrefix}/hr/dashboard/stats`,
      `${API_BASE_URL}/dashboard/stats`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const endpoint of possibleEndpoints) {
      try {
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
          ...(request.headers.get('authorization') && {
            'Authorization': request.headers.get('authorization')!
          })
        }
        const tenantId = request.headers.get('x-tenant-id')
        if (tenantId) headers['x-tenant-id'] = tenantId
        response = await fetch(endpoint, {
          method: 'GET',
          headers,
          credentials: 'include',
          signal: AbortSignal.timeout(10000) // 10 second timeout
        })

        if (response.ok) {
          const data = await response.json()
          const raw = (data.data || data) as Record<string, unknown>
          // Normalize so tenant-admin Total Employees card gets totalEmployees (backend may send total_employees)
          const stats = {
            totalEmployees: Number(raw.totalEmployees ?? raw.total_employees ?? 0),
            activeEmployees: Number(raw.activeEmployees ?? raw.active_employees ?? 0),
            departments: Number(raw.departments ?? 0),
            locations: Number(raw.locations ?? 0),
            monthlyRevenue: Number(raw.monthlyRevenue ?? raw.monthly_revenue ?? 0),
            monthlyExpenses: Number(raw.monthlyExpenses ?? raw.monthly_expenses ?? 0),
            profitMargin: Number(raw.profitMargin ?? raw.profit_margin ?? 0),
            growthRate: Number(raw.growthRate ?? raw.growth_rate ?? 0),
            totalCustomers: Number(raw.totalCustomers ?? raw.total_customers ?? 0),
            newCustomers: Number(raw.newCustomers ?? raw.new_customers ?? 0),
            totalStock: Number(raw.totalStock ?? raw.total_stock ?? 0),
            deadStock: Number(raw.deadStock ?? raw.dead_stock ?? 0),
            lowStock: Number(raw.lowStock ?? raw.low_stock ?? 0),
            totalSales: Number(raw.totalSales ?? raw.total_sales ?? 0),
            topSalesAmount: Number(raw.topSalesAmount ?? raw.top_sales_amount ?? 0)
          }
          return NextResponse.json(stats)
        }

        // Handle 404 - return empty stats (same shape as CompanyStats for tenant-admin card)
        if (response.status === 404) {
          return NextResponse.json({
            totalEmployees: 0,
            activeEmployees: 0,
            departments: 0,
            locations: 0,
            monthlyRevenue: 0,
            monthlyExpenses: 0,
            profitMargin: 0,
            growthRate: 0,
            totalCustomers: 0,
            newCustomers: 0,
            totalStock: 0,
            deadStock: 0,
            lowStock: 0,
            totalSales: 0,
            topSalesAmount: 0
          })
        }

        // Handle 429 - rate limit
        if (response.status === 429) {
          return NextResponse.json(
            {
              success: false,
              error: 'Rate limit exceeded',
              message: 'Too many requests. Please try again later.'
            },
            { status: 429 }
          )
        }

        // Handle 500 - server error
        if (response.status === 500) {
          console.error('Backend returned 500 error')
          continue // Try next endpoint
        }

        // Handle 502/503/504 - service unavailable
        if ([502, 503, 504].includes(response.status)) {
          console.warn(`Backend returned ${response.status}, trying next endpoint`)
          continue // Try next endpoint
        }

        // Other errors - log and continue
        console.warn(`Backend returned ${response.status}`)
        continue
      } catch (error) {
        lastError = error as Error
        console.warn(`Failed to fetch from ${endpoint}:`, error)
        continue
      }
    }

    // All backend endpoints failed - return empty stats so Total Employees card shows 0
    if (response?.status === 404 || !response) {
      return NextResponse.json({
        totalEmployees: 0,
        activeEmployees: 0,
        departments: 0,
        locations: 0,
        monthlyRevenue: 0,
        monthlyExpenses: 0,
        profitMargin: 0,
        growthRate: 0,
        totalCustomers: 0,
        newCustomers: 0,
        totalStock: 0,
        deadStock: 0,
        lowStock: 0,
        totalSales: 0,
        topSalesAmount: 0
      })
    }

    if (response?.status === 429) {
      return NextResponse.json(
        {
          success: false,
          error: 'Rate limit exceeded',
          message: 'Too many requests. Please try again later.'
        },
        { status: 429 }
      )
    }

    if (response?.status === 500) {
      return NextResponse.json(
        {
          success: false,
          error: 'Internal server error',
          message: 'Backend server error. Please try again later.'
        },
        { status: 500 }
      )
    }

    // Network error or service unavailable - return empty stats so tenant-admin cards show 0
    console.warn(`Dashboard stats: backend unavailable, returning empty stats. Last error:`, lastError?.message)
    return NextResponse.json({
      totalEmployees: 0,
      activeEmployees: 0,
      departments: 0,
      locations: 0,
      monthlyRevenue: 0,
      monthlyExpenses: 0,
      profitMargin: 0,
      growthRate: 0,
      totalCustomers: 0,
      newCustomers: 0,
      totalStock: 0,
      deadStock: 0,
      lowStock: 0,
      totalSales: 0,
      topSalesAmount: 0
    })

  } catch (error) {
    console.error('Error in dashboard stats API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch dashboard stats', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

