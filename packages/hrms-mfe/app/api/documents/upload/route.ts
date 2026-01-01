import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only
import { getBackendApiUrl } from '@/lib/api-config-helper'

// API Configuration - Uses environment variables ONLY (no hardcoded URLs)
export async function POST(request: NextRequest) {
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
        
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            ...(authHeader ? { 'Authorization': authHeader } : {})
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
          if (contentType?.includes('application/json')) {
            try {
              const errorData = await response.json()
              errorMessage = errorData.error || errorData.message || errorMessage
            } catch {
              // Ignore JSON parse errors
            }
          }
          console.error(`❌ Backend upload failed: ${errorMessage}`)
          throw new Error(errorMessage)
        }
      } catch (backendError: any) {
        console.error('⚠️ Backend API call failed:', backendError?.message || backendError)
        // Backend API unavailable, return error
        return NextResponse.json(
          {
            success: false,
            error: 'Failed to upload document',
            message: 'Backend API is unavailable. Please try again later.'
          },
          { status: 503 }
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

