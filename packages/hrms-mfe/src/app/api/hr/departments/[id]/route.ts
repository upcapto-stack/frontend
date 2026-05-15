import { NextRequest, NextResponse } from 'next/server'
import { getHrApiUrl } from '@/lib/api-config-helper'
import { getAuthHeader, getTenantIdFromRequest } from '@/lib/api-route-helpers'

/** Get tenant from header (any common casing) or JWT; trims and returns empty string if none. */
function resolveTenant(request: NextRequest): string {
  const fromHeader =
    request.headers.get('x-tenant-id') ||
    request.headers.get('X-Tenant-Id') ||
    request.headers.get('X-TENANT-ID')
  if (fromHeader && typeof fromHeader === 'string') return fromHeader.trim()
  const fromHelper = getTenantIdFromRequest(request)
  if (fromHelper && typeof fromHelper === 'string') return fromHelper.trim()
  return ''
}

/**
 * GET /api/hr/departments/[id] - Get department by ID
 * Proxies to backend API - REAL DATA ONLY, NO MOCK
 * Tenant: from X-Tenant-Id header or from JWT. If missing, still proxies with Authorization so backend can enforce.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const HR_API_URL = getHrApiUrl()
    const { id } = await params
    const authHeader = getAuthHeader(request)
    const tenantId = resolveTenant(request)
    // Forward with tenant when available; otherwise still proxy with auth and let backend reject if needed
    if (!tenantId && process.env.NODE_ENV === 'production') {
      console.warn('[API Proxy] GET department: no tenant from header or JWT; forwarding with Authorization only')
    }

    const backendUrl = `${HR_API_URL}/departments/${id}`
    console.log(`[API Proxy] GET ${backendUrl}`)

    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { 'Authorization': authHeader } : {}),
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      },
      signal: AbortSignal.timeout(30000), // 30 second timeout
    })

    // Check if response is JSON before parsing
    const contentType = response.headers.get('content-type')
    const isJson = contentType?.includes('application/json')
    
    if (!isJson) {
      const text = await response.text()
      console.error(`[API Proxy] Non-JSON response from backend:`, {
        status: response.status,
        contentType,
        textPreview: text.substring(0, 200)
      })
      
      return NextResponse.json({
        success: false,
        error: 'Backend returned non-JSON response',
        message: `Server returned ${contentType || 'unknown content type'}. Backend may be unavailable or misconfigured.`
      }, { status: response.status || 500 })
    }

    const data = await response.json()
    
    // Log full backend response for debugging
    if (!response.ok) {
      console.error(`[API Proxy] Backend error response (GET):`, {
        status: response.status,
        data: JSON.stringify(data, null, 2)
      })
    }
    
    if (response.ok) {
      console.log('✅ Successfully fetched department from backend')
      return NextResponse.json({
        success: true,
        data: data.data || data,
        message: data.message || 'Department fetched successfully'
      })
    }
    
    // Extract better error message
    let errorMessage = data.error || data.message || data.errorMessage
    if (response.status === 404) {
      errorMessage = 'Department not found in backend'
    } else if (response.status >= 500) {
      errorMessage = data.error || data.message || 'An internal server error occurred in backend'
    }
    
    return NextResponse.json({
      success: false,
      data: data.data || data,
      error: errorMessage,
      message: data.message || `Backend returned ${response.status}`
    }, { status: response.status })
  } catch (error: any) {
    console.error('[API Proxy] Error fetching department:', {
      error: error.message,
      stack: error.stack,
      name: error.name
    })
    
    // Check if it's the helper function error
    if (error.message?.includes('NEXT_PUBLIC_API_BASE_URL is not set')) {
      return NextResponse.json({
        success: false,
        error: 'API configuration error',
        message: 'NEXT_PUBLIC_API_BASE_URL is not set. Please set it in .env.local'
      }, { status: 500 })
    }
    
    // Check if it's a network error (backend unreachable)
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return NextResponse.json({
        success: false,
        error: 'Backend API is unavailable',
        message: 'Unable to connect to backend server. Please check if the backend is running.'
      }, { status: 503 })
    }
    
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch department',
      message: error.message || 'Unknown error'
    }, { status: 500 })
  }
}

/**
 * PUT /api/hr/departments/[id] - Update department
 * Proxies to backend API - REAL DATA ONLY, NO MOCK
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const HR_API_URL = getHrApiUrl()
    const { id } = await params
    const body = await request.json()
    const authHeader = getAuthHeader(request)
    const tenantId = resolveTenant(request)

    const backendUrl = `${HR_API_URL}/departments/${id}`
    console.log(`[API Proxy] PUT ${backendUrl}`)
    console.log(`[API Proxy] Request body:`, JSON.stringify(body, null, 2))

    const response = await fetch(backendUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { 'Authorization': authHeader } : {}),
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(30000), // 30 second timeout
    })

    // Check if response is JSON before parsing
    const contentType = response.headers.get('content-type')
    const isJson = contentType?.includes('application/json')
    
    if (!isJson) {
      const text = await response.text()
      console.error(`[API Proxy] Non-JSON response from backend:`, {
        status: response.status,
        contentType,
        textPreview: text.substring(0, 200)
      })
      
      return NextResponse.json({
        success: false,
        error: 'Backend returned non-JSON response',
        message: `Server returned ${contentType || 'unknown content type'}. Backend may be unavailable or misconfigured.`
      }, { status: response.status || 500 })
    }

    const data = await response.json()
    
    // Log full backend response for debugging
    if (!response.ok) {
      console.error(`[API Proxy] Backend error response (PUT):`, {
        status: response.status,
        data: JSON.stringify(data, null, 2)
      })
    }

    if (response.ok) {
      console.log('✅ Successfully updated department at backend')
      return NextResponse.json({
        success: true,
        data: data.data || data,
        message: data.message || 'Department updated successfully'
      })
    }
    
    // Extract better error message
    let errorMessage = data.error || data.message || data.errorMessage
    if (response.status === 404) {
      errorMessage = 'Department not found in backend'
    } else if (response.status >= 500) {
      errorMessage = data.error || data.message || 'An internal server error occurred in backend'
    }
    
    return NextResponse.json({
      success: false,
      data: data.data || data,
      error: errorMessage,
      message: data.message || `Backend returned ${response.status}`
    }, { status: response.status })
  } catch (error: any) {
    console.error('[API Proxy] Error updating department:', {
      error: error.message,
      stack: error.stack,
      name: error.name
    })
    
    // Check if it's a network error (backend unreachable)
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return NextResponse.json({
        success: false,
        error: 'Backend API is unavailable',
        message: 'Unable to connect to backend server. Please check if the backend is running.'
      }, { status: 503 })
    }
    
    return NextResponse.json({
      success: false,
      error: 'Failed to update department',
      message: error.message || 'Unknown error'
    }, { status: 500 })
  }
}

/**
 * DELETE /api/hr/departments/[id] - Delete department
 * Proxies to backend API - REAL DATA ONLY, NO MOCK
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const HR_API_URL = getHrApiUrl()
    const { id } = await params
    const authHeader = getAuthHeader(request)
    const tenantId = resolveTenant(request)

    const backendUrl = `${HR_API_URL}/departments/${id}`
    console.log(`[API Proxy] DELETE ${backendUrl}`)

    const response = await fetch(backendUrl, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { 'Authorization': authHeader } : {}),
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      },
      signal: AbortSignal.timeout(30000), // 30 second timeout
    })

    // Check if response is JSON before parsing
    const contentType = response.headers.get('content-type')
    const isJson = contentType?.includes('application/json')
    
    if (!isJson) {
      const text = await response.text()
      console.error(`[API Proxy] Non-JSON response from backend:`, {
        status: response.status,
        contentType,
        textPreview: text.substring(0, 200)
      })
      
      return NextResponse.json({
        success: false,
        error: 'Backend returned non-JSON response',
        message: `Server returned ${contentType || 'unknown content type'}. Backend may be unavailable or misconfigured.`
      }, { status: response.status || 500 })
    }

    const data = await response.json()
    
    // Log full backend response for debugging
    if (!response.ok) {
      console.error(`[API Proxy] Backend error response (DELETE):`, {
        status: response.status,
        data: JSON.stringify(data, null, 2)
      })
    }

    if (response.ok) {
      console.log('✅ Successfully deleted department at backend')
      return NextResponse.json({
        success: true,
        data: data.data || data,
        message: data.message || 'Department deleted successfully'
      })
    }
    
    // Extract better error message
    let errorMessage = data.error || data.message || data.errorMessage
    if (response.status === 404) {
      errorMessage = 'Department not found in backend'
    } else if (response.status >= 500) {
      errorMessage = data.error || data.message || 'An internal server error occurred in backend'
    }
    
    return NextResponse.json({
      success: false,
      data: data.data || data,
      error: errorMessage,
      message: data.message || `Backend returned ${response.status}`
    }, { status: response.status })
  } catch (error: any) {
    console.error('[API Proxy] Error deleting department:', {
      error: error.message,
      stack: error.stack,
      name: error.name
    })
    
    // Check if it's a network error (backend unreachable)
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return NextResponse.json({
        success: false,
        error: 'Backend API is unavailable',
        message: 'Unable to connect to backend server. Please check if the backend is running.'
      }, { status: 503 })
    }
    
    return NextResponse.json({
      success: false,
      error: 'Failed to delete department',
      message: error.message || 'Unknown error'
    }, { status: 500 })
  }
}

