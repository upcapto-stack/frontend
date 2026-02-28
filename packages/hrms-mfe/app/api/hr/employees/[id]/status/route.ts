import { NextRequest, NextResponse } from 'next/server'
import { getHrApiUrl } from '@/lib/api-config-helper'
import { getAuthHeader, validateTenantHeader } from '@/lib/api-route-helpers'

// API Configuration - Helper function called at runtime (not module level)

/**
 * PATCH /api/hr/employees/[id]/status - Update employee status
 * Proxies to backend API (requires X-Tenant-Id from client)
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const tenantError = validateTenantHeader(request)
  if (tenantError) return tenantError

  try {
    const { id } = await params
    const body = await request.json()
    
    const HR_API_URL = getHrApiUrl()
    const authHeader = getAuthHeader(request)
    const tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || ''
    
    console.log(`[API Proxy] PATCH ${HR_API_URL}/employees/${id}/status`)
    console.log(`[API Proxy] Request body:`, JSON.stringify(body, null, 2))
    console.log(`[API Proxy] Auth header:`, authHeader ? 'Present' : 'Missing')
    console.log(`[API Proxy] X-Tenant-Id:`, tenantId ? 'Present' : 'Missing')
    
    const response = await fetch(`${HR_API_URL}/employees/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { 'Authorization': authHeader } : {}),
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      },
      body: JSON.stringify(body),
    })
    
    console.log(`[API Proxy] Response status:`, response.status)
    console.log(`[API Proxy] Response headers:`, Object.fromEntries(response.headers.entries()))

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
      console.error(`[API Proxy] Backend error response:`, {
        status: response.status,
        data: JSON.stringify(data, null, 2)
      })
    }
    
    // Extract better error message
    let errorMessage = data.error || data.message || data.errorMessage
    if (response.status === 404) {
      errorMessage = 'Employee not found in backend'
    } else if (response.status >= 500) {
      errorMessage = data.error || data.message || 'An internal server error occurred in backend'
    }
    
    return NextResponse.json({
      success: response.ok,
      data: data.data || data,
      message: data.message,
      error: response.ok ? undefined : errorMessage
    }, { status: response.status })
  } catch (error: any) {
    console.error('[API Proxy] Error updating employee status:', {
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
      error: 'Failed to update employee status',
      message: error.message || 'An internal server error occurred'
    }, { status: 500 })
  }
}

