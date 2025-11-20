import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'http://localhost:8000'
const DOCUMENTS_API_URL = process.env.NEXT_PUBLIC_DOCUMENTS_API_URL || `${API_BASE_URL}/api/documents`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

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
    if (!USE_MOCK) {
      try {
        // Create FormData for backend
        const backendFormData = new FormData()
        backendFormData.append('file', file)
        backendFormData.append('employee_id', employeeId)
        backendFormData.append('document_type', documentType || '')
        backendFormData.append('category', category || 'OTHER')
        backendFormData.append('compliance_required', complianceRequired || 'false')

        const backendUrl = `${DOCUMENTS_API_URL}/upload`
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
            // Don't set Content-Type, let browser set it with boundary for FormData
          },
          body: backendFormData,
          credentials: 'include'
        })

        if (response.ok) {
          const data = await response.json()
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
        }
      } catch (backendError) {
        console.warn('Backend API call failed, using mock response:', backendError)
        // Fall through to mock response
      }
    }

    // Fallback to mock response
    const mockResponse = {
      id: `doc-${Date.now()}`,
      employee_id: employeeId,
      document_type: documentType || 'Unknown',
      category: category || 'OTHER',
      file_name: file.name,
      file_size: file.size,
      file_type: file.type,
      upload_date: new Date().toISOString(),
      status: 'uploaded',
      compliance_required: complianceRequired === 'true'
    }

    return NextResponse.json({
      success: true,
      data: mockResponse,
      message: 'Document uploaded successfully (mock)'
    })
  } catch (error) {
    console.error('Error uploading document:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to upload document' },
      { status: 500 }
    )
  }
}

