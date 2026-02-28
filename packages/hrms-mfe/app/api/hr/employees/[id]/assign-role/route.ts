import { NextRequest, NextResponse } from 'next/server'
import { getHrApiUrl } from '@/lib/api-config-helper'
import { getAuthHeader, validateTenantHeader } from '@/lib/api-route-helpers'

/**
 * POST /api/hr/employees/[id]/assign-role - Assign role to employee
 * Proxies to backend API (requires X-Tenant-Id from client)
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const tenantError = validateTenantHeader(request)
  if (tenantError) return tenantError

  try {
    const { id } = await params
    const body = await request.json()
    const authHeader = getAuthHeader(request)
    const tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || ''
    
    const HR_API_URL = getHrApiUrl()
    const backendUrl = `${HR_API_URL}/employees/${id}/assign-role`
    
    console.log('🔄 Proxying to backend:', backendUrl)
    console.log('🔄 Request body:', JSON.stringify(body, null, 2))
    console.log('🔄 Auth header:', authHeader ? 'Present' : 'Missing')
    console.log('🔄 X-Tenant-Id:', tenantId ? 'Present' : 'Missing')
    
    const response = await fetch(backendUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { 'Authorization': authHeader } : {}),
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      },
      body: JSON.stringify(body),
    })
    
    console.log('🔄 Response status:', response.status)
    console.log('🔄 Response headers:', Object.fromEntries(response.headers.entries()))

    // Handle non-JSON responses
    let data: any
    const contentType = response.headers.get('content-type')
    
    if (contentType?.includes('application/json')) {
      data = await response.json()
    } else {
      const text = await response.text()
      console.error('❌ Backend returned non-JSON:', text.substring(0, 200))
      return NextResponse.json({
        success: false,
        error: 'Backend returned invalid response',
        message: `Backend returned ${response.status}: ${text.substring(0, 100)}`
      }, { status: response.status || 500 })
    }
    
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
    console.error('[API Proxy] Error assigning role:', {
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
      error: 'Failed to assign role',
      message: error.message || 'An internal server error occurred'
    }, { status: 500 })
  }
}

