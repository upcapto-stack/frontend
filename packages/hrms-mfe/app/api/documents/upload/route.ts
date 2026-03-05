import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiUrl } from '@/lib/api-config-helper'
import { getTenantIdFromRequest, validateTenantHeader } from '@/lib/api-route-helpers'

// API Configuration - Uses environment variables ONLY (no hardcoded URLs)
// Document upload requires auth + tenant (same as other onboarding APIs)
export async function POST(request: NextRequest) {
  const tenantError = validateTenantHeader(request, { requireTenant: true, allowSuperAdminWithoutTenant: false })
  if (tenantError) return tenantError

  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const employeeId = formData.get('employee_id') as string
    const documentType = formData.get('document_type') as string
    const category = formData.get('category') as string
    const complianceRequired = formData.get('compliance_required') as string

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      )
    }

    if (!employeeId) {
      return NextResponse.json(
        { success: false, error: 'Employee ID is required' },
        { status: 400 }
      )
    }

    // Try to upload to real backend API first
    try {
        // Get backend API URL at runtime
        const BACKEND_API_URL = getBackendApiUrl()
        const DOCUMENTS_API_URL = process.env.NEXT_PUBLIC_DOCUMENTS_API_URL || `${BACKEND_API_URL}/documents`
        
        // Create FormData for backend
        const backendFormData = new FormData()
        backendFormData.append('file', file)
        backendFormData.append('employee_id', employeeId)
        backendFormData.append('document_type', documentType || '')
        backendFormData.append('category', category || 'OTHER')
        backendFormData.append('compliance_required', complianceRequired || 'false')

        const backendUrl = `${DOCUMENTS_API_URL}/upload`
        console.log('🔄 Uploading document to backend:', backendUrl)
        
        const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
        const tenantId = getTenantIdFromRequest(request)
        
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            ...(authHeader ? { 'Authorization': authHeader } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
            // Don't set Content-Type, let browser set it with boundary for FormData
          },
          body: backendFormData,
          credentials: 'include',
          signal: AbortSignal.timeout(30000) // 30 second timeout for file uploads
        })

        // Check if response is JSON before parsing
        const contentType = response.headers.get('content-type')
        
        if (response.ok) {
          if (contentType?.includes('application/json')) {
            const data = await response.json()
            console.log('✅ Document uploaded successfully to backend')
            return NextResponse.json({
              success: true,
              data: data.data || {
                id: data.id || `doc-${Date.now()}`,
                employee_id: employeeId,
                document_type: documentType,
                category: category,
                file_name: file.name,
                file_size: file.size,
                upload_date: new Date().toISOString(),
                status: 'uploaded'
              },
              message: data.message || 'Document uploaded successfully'
            })
          } else {
            // Backend returned non-JSON (likely HTML error page)
            const text = await response.text()
            console.error('❌ Backend returned non-JSON response:', text.substring(0, 200))
            throw new Error(`Backend returned ${response.status}: Invalid response format`)
          }
        } else {
          // Non-200 response
          let errorMessage = `Backend returned ${response.status}`
          let errorCode = 'UPLOAD_FAILED'
          
          if (contentType?.includes('application/json')) {
            try {
              const errorData = await response.json()
              errorMessage = errorData.error || errorData.message || errorMessage
              
              // Check for specific error types
              if (response.status === 404) {
                errorCode = 'ENDPOINT_NOT_FOUND'
              } else if (response.status === 503) {
                errorCode = 'SERVICE_UNAVAILABLE'
              }
            } catch {
              // Ignore JSON parse errors
            }
          } else {
            // Non-JSON response
            if (response.status === 404) {
              errorCode = 'ENDPOINT_NOT_FOUND'
              errorMessage = 'Document upload endpoint not found'
            } else if (response.status === 503) {
              errorCode = 'SERVICE_UNAVAILABLE'
              errorMessage = 'Document upload service unavailable'
            }
          }
          
          console.error(`❌ Backend upload failed: ${errorMessage} (${response.status})`)
          
          // Create error with code
          const error = new Error(errorMessage) as any
          error.code = errorCode
          error.status = response.status
          throw error
        }
      } catch (backendError: any) {
        console.error('⚠️ Backend API call failed:', backendError?.message || backendError)
        
        // Check error code from thrown error
        const errorCode = backendError?.code || backendError?.status
        
        // Check if it's a network error
        const isNetworkError = backendError?.message?.includes('fetch') || 
                               backendError?.message?.includes('ECONNREFUSED') ||
                               backendError?.message?.includes('timeout') ||
                               backendError?.message?.includes('NetworkError')
        
        // Check if backend returned 404 (endpoint not found)
        const is404 = errorCode === 404 || 
                     backendError?.status === 404 ||
                     backendError?.message?.includes('404') ||
                     backendError?.message?.includes('not found')
        
        // Check if backend returned 503
        const is503 = errorCode === 503 || 
                     backendError?.status === 503 ||
                     backendError?.message?.includes('503') ||
                     backendError?.message?.includes('Service Unavailable')
        
        // Determine final error code
        let finalErrorCode = 'UPLOAD_FAILED'
        let finalMessage = 'Backend API is unavailable. Please try again later.'
        let finalStatus = 503
        
        if (is404) {
          finalErrorCode = 'ENDPOINT_NOT_FOUND'
          finalMessage = 'Document upload service is not available. You can skip document upload and continue with onboarding.'
          finalStatus = 404
        } else if (is503 || isNetworkError) {
          finalErrorCode = 'SERVICE_UNAVAILABLE'
          finalMessage = 'Document upload service is currently unavailable. You can skip document upload and continue with onboarding.'
          finalStatus = 503
        }
        
        // Backend API unavailable, return specific error code
        return NextResponse.json(
          {
            success: false,
            error: finalErrorCode,
            message: finalMessage,
            _debug: {
              originalError: backendError?.message,
              errorCode: errorCode,
              isNetworkError,
              is404,
              is503
            }
          },
          { status: finalStatus }
        )
      }
  } catch (error) {
    console.error('Error uploading document:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to upload document' },
      { status: 500 }
    )
  }
}

