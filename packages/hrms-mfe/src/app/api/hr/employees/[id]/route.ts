import { NextRequest, NextResponse } from 'next/server'
import { getHrApiUrl } from '@/lib/api-config-helper'
import { createFetchOptions, validateTenantHeader } from '@/lib/api-route-helpers'

/**
 * GET /api/hr/employees/[id] - Get employee by ID
 * PUT /api/hr/employees/[id] - Update employee
 * Proxies to backend API (tenant from X-Tenant-Id or JWT — same as list route)
 */

function extractEmployeeRows(payload: unknown): Record<string, unknown>[] {
  if (!payload) return []
  if (Array.isArray(payload)) return payload as Record<string, unknown>[]
  if (typeof payload === 'object') {
    const p = payload as Record<string, unknown>
    if (Array.isArray(p.data)) return p.data as Record<string, unknown>[]
    if (Array.isArray(p.employees)) return p.employees as Record<string, unknown>[]
  }
  return []
}

function employeeRowMatchesId(row: Record<string, unknown>, id: string): boolean {
  for (const k of ['id', '_id', 'employeeId', 'employee_id']) {
    const v = row[k]
    if (v != null && String(v) === id) return true
  }
  return false
}

/** When GET /employees/:id returns 404, try the same list API the UI uses (search / employeeId). */
async function tryFetchEmployeeViaList(
  request: NextRequest,
  HR_API_URL: string,
  id: string
): Promise<unknown | null> {
  const searchQs = new URLSearchParams({
    search: id,
    limit: '100',
    page: '1',
  })
  const urls = [
    `${HR_API_URL}/employees?${searchQs.toString()}`,
    `${HR_API_URL}/employees?employeeId=${encodeURIComponent(id)}&limit=50&page=1`,
  ]
  for (const url of urls) {
    try {
      const r = await fetch(url, createFetchOptions(request))
      if (!r.ok) continue
      const ct = r.headers.get('content-type')
      if (!ct?.includes('application/json')) continue
      const json = (await r.json()) as Record<string, unknown>
      const inner = (json.data ?? json) as unknown
      const rows = extractEmployeeRows(inner)
      const found = rows.find(row => employeeRowMatchesId(row, id))
      if (found) return found
    } catch {
      continue
    }
  }
  return null
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const tenantError = validateTenantHeader(request)
  if (tenantError) return tenantError

  try {
    const { id } = await params
    const HR_API_URL = getHrApiUrl()
    console.log(`[API Proxy] GET ${HR_API_URL}/employees/${id}`)

    const response = await fetch(`${HR_API_URL}/employees/${encodeURIComponent(id)}`, createFetchOptions(request))

    const contentType = response.headers.get('content-type')
    const isJson = contentType?.includes('application/json')

    if (!isJson) {
      const text = await response.text()
      console.error(`[API Proxy] Non-JSON response from backend:`, {
        status: response.status,
        contentType,
        textPreview: text.substring(0, 200),
      })

      return NextResponse.json(
        {
          success: false,
          error: 'Backend returned non-JSON response',
          message: `Server returned ${contentType || 'unknown content type'}. Backend may be unavailable or misconfigured.`,
        },
        { status: response.status || 500 }
      )
    }

    const data = await response.json()

    if (response.status === 404) {
      const viaList = await tryFetchEmployeeViaList(request, HR_API_URL, id)
      if (viaList) {
        console.log(`[API Proxy] GET employee ${id} recovered via employees list search`)
        return NextResponse.json(
          {
            success: true,
            data: viaList,
            message: 'Employee retrieved successfully',
          },
          { status: 200 }
        )
      }
    }

    let errorMessage = data.error || data.message
    if (response.status === 404) {
      errorMessage = 'Employee not found in backend'
    } else if (response.status >= 500) {
      errorMessage = 'An internal server error occurred'
    }

    return NextResponse.json(
      {
        success: response.ok,
        data: data.data || data,
        message: data.message,
        error: response.ok ? undefined : errorMessage,
      },
      { status: response.status }
    )
  } catch (error: any) {
    console.error('[API Proxy] Error fetching employee:', {
      error: error.message,
      stack: error.stack,
      name: error.name,
    })

    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return NextResponse.json(
        {
          success: false,
          error: 'Backend API is unavailable',
          message: 'Unable to connect to backend server. Please check if the backend is running.',
        },
        { status: 503 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch employee',
        message: error.message || 'An internal server error occurred',
      },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const tenantError = validateTenantHeader(request)
  if (tenantError) return tenantError

  try {
    const { id } = await params
    const body = await request.json()
    const HR_API_URL = getHrApiUrl()
    console.log(`[API Proxy] PUT ${HR_API_URL}/employees/${id}`)
    console.log(`[API Proxy] Request body:`, JSON.stringify(body, null, 2))

    const response = await fetch(
      `${HR_API_URL}/employees/${encodeURIComponent(id)}`,
      createFetchOptions(request, {
        method: 'PUT',
        body: JSON.stringify(body),
      })
    )

    console.log(`[API Proxy] Response status:`, response.status)
    console.log(`[API Proxy] Response headers:`, Object.fromEntries(response.headers.entries()))

    const contentType = response.headers.get('content-type')
    const isJson = contentType?.includes('application/json')

    if (!isJson) {
      const text = await response.text()
      console.error(`[API Proxy] Non-JSON response from backend:`, {
        status: response.status,
        contentType,
        textPreview: text.substring(0, 200),
      })

      return NextResponse.json(
        {
          success: false,
          error: 'Backend returned non-JSON response',
          message: `Server returned ${contentType || 'unknown content type'}. Backend may be unavailable or misconfigured.`,
        },
        { status: response.status || 500 }
      )
    }

    const data = await response.json()

    if (!response.ok) {
      console.error(`[API Proxy] Backend error response (PUT):`, {
        status: response.status,
        data: JSON.stringify(data, null, 2),
      })
    }

    let errorMessage = data.error || data.message || data.errorMessage
    if (response.status === 404) {
      errorMessage = 'Employee not found in backend'
    } else if (response.status >= 500) {
      errorMessage = data.error || data.message || 'An internal server error occurred in backend'
    }

    return NextResponse.json(
      {
        success: response.ok,
        data: data.data || data,
        message: data.message,
        error: response.ok ? undefined : errorMessage,
      },
      { status: response.status }
    )
  } catch (error: any) {
    console.error('[API Proxy] Error updating employee:', {
      error: error.message,
      stack: error.stack,
      name: error.name,
    })

    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return NextResponse.json(
        {
          success: false,
          error: 'Backend API is unavailable',
          message: 'Unable to connect to backend server. Please check if the backend is running.',
        },
        { status: 503 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update employee',
        message: error.message || 'An internal server error occurred',
      },
      { status: 500 }
    )
  }
}
