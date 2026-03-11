import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiUrl } from '@/lib/backend-api-config'

const EMPTY_STATS = {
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
} as const

/** Fetch total employees and departments count from HR API when dashboard/stats does not provide them. */
async function fetchHrCountsFallback(
  request: NextRequest,
  apiBase: string
): Promise<{ totalEmployees: number; activeEmployees: number; departments: number }> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(request.headers.get('authorization') && { Authorization: request.headers.get('authorization')! })
  }
  const tenantId = request.headers.get('x-tenant-id')
  if (tenantId) headers['x-tenant-id'] = tenantId

  let totalEmployees = 0
  let departments = 0

  try {
    const [empRes, deptRes] = await Promise.allSettled([
      fetch(`${apiBase}/hr/employees?limit=1&page=1`, {
        method: 'GET',
        headers,
        credentials: 'include',
        signal: AbortSignal.timeout(8000)
      }),
      fetch(`${apiBase}/hr/departments`, {
        method: 'GET',
        headers,
        credentials: 'include',
        signal: AbortSignal.timeout(8000)
      })
    ])

    if (empRes.status === 'fulfilled' && empRes.value.ok) {
      const empData = await empRes.value.json().catch(() => ({})) as Record<string, unknown>
      const pagination = (empData.pagination ?? (empData.data as Record<string, unknown>)?.pagination) as Record<string, unknown> | undefined
      const list = (Array.isArray(empData.data) ? empData.data : Array.isArray(empData) ? empData : (empData.data as Record<string, unknown>)?.data as unknown[] ?? []) as unknown[]
      const fromPagination = pagination && Number(pagination.totalRecords ?? pagination.total ?? pagination.count ?? pagination.totalCount)
      totalEmployees = Number(fromPagination ?? empData.total ?? list?.length ?? 0)
    }

    if (deptRes.status === 'fulfilled' && deptRes.value.ok) {
      const deptData = await deptRes.value.json().catch(() => ({})) as Record<string, unknown>
      const list = (Array.isArray(deptData.data) ? deptData.data : Array.isArray(deptData) ? deptData : (deptData.data as Record<string, unknown>)?.data ?? deptData.departments ?? []) as unknown[]
      departments = Array.isArray(list) ? list.length : 0
    }
  } catch (e) {
    if (process.env.NODE_ENV === 'development') {
      console.debug('Dashboard stats HR fallback failed:', e instanceof Error ? e.message : e)
    }
  }

  return { totalEmployees, activeEmployees: totalEmployees, departments }
}

// GET /api/dashboard/stats
export async function GET(request: NextRequest) {
  try {
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
    const apiBase = getBackendApiUrl()

    // Try to fetch from backend API
    const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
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
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const data = await response.json()
          const raw = (data.data || data) as Record<string, unknown>
          let totalEmployees = Number(raw.totalEmployees ?? raw.total_employees ?? 0)
          let activeEmployees = Number(raw.activeEmployees ?? raw.active_employees ?? 0)
          let departments = Number(raw.departments ?? 0)
          if ((totalEmployees === 0 || departments === 0) && apiBase.startsWith('http')) {
            const hr = await fetchHrCountsFallback(request, apiBase)
            if (totalEmployees === 0) {
              totalEmployees = hr.totalEmployees
              activeEmployees = hr.activeEmployees
            }
            if (departments === 0) departments = hr.departments
          }
          const stats = {
            totalEmployees,
            activeEmployees,
            departments,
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

        if (response.status === 404) {
          if (apiBase.startsWith('http')) {
            const hr = await fetchHrCountsFallback(request, apiBase)
            return NextResponse.json({
              ...EMPTY_STATS,
              totalEmployees: hr.totalEmployees,
              activeEmployees: hr.activeEmployees,
              departments: hr.departments
            })
          }
          return NextResponse.json(EMPTY_STATS)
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

    if (response?.status === 404 || !response) {
      if (apiBase.startsWith('http')) {
        const hr = await fetchHrCountsFallback(request, apiBase)
        return NextResponse.json({
          ...EMPTY_STATS,
          totalEmployees: hr.totalEmployees,
          activeEmployees: hr.activeEmployees,
          departments: hr.departments
        })
      }
      return NextResponse.json(EMPTY_STATS)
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

    console.warn(`Dashboard stats: backend unavailable, returning stats with HR fallback. Last error:`, lastError?.message)
    if (apiBase.startsWith('http')) {
      const hr = await fetchHrCountsFallback(request, apiBase)
      return NextResponse.json({
        ...EMPTY_STATS,
        totalEmployees: hr.totalEmployees,
        activeEmployees: hr.activeEmployees,
        departments: hr.departments
      })
    }
    return NextResponse.json(EMPTY_STATS)

  } catch (error) {
    console.error('Error in dashboard stats API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch dashboard stats', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

