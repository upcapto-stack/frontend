/**
 * Employee Onboarding API Service
 * Uses environment variables for API configuration
 */

import { safeFetch, ApiResponse } from '../api-utils'
import { API_BASE_URL } from '../api-config'
import { transformOnboardingData } from '@etelios/shared/utils'

// API Base URL from environment - Use backend API URL, not frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`
const ONBOARDING_API_URL = process.env.NEXT_PUBLIC_ONBOARDING_API_URL || `${HR_API_URL}/employees`

export interface BasicInfo {
  employee_id?: string
  code?: string
  name: string
  father_name?: string
  date_of_birth: string
  email: string
  phone: string
  aadhar_number?: string
  current_address: {
    address_line_1: string
    address_line_2?: string
    city: string
    state: string
    pincode: string
    country?: string
  }
}

export interface WorkDetails {
  designation: string  // Frontend uses 'designation', will be transformed to 'jobTitle' for backend
  department: string
  role_family: string
  grade_band?: string
  joining_date: string
  confirmation_date?: string
  store_id: string
  work_location_city: string
  work_location_state: string
  work_location_pincode: string
  reporting_manager_id?: string
  reporting_manager_name?: string // For manual typing
  employee_status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE' | 'TERMINATED'
  category?: string
  base_salary?: number
  target_sales?: number
  pf_applicable?: boolean
  esic_applicable?: boolean
  pt_applicable?: boolean
  tds_applicable?: boolean
  pan_number?: string
  tax_state?: string
  leave_entitlements?: {
    casual_leave: number
    sick_leave: number
    privilege_leave: number
  }
  incentive_slabs?: Array<{
    name: string
    min_sales: number
    max_sales: number
    incentive_percentage: number
    active: boolean
  }>
}

export interface StatutoryInfo {
  uan?: string
  esi_number?: string  // Frontend uses 'esi_number', will be transformed to 'esiNo' for backend
  aadhar_masked?: string
  pan_number?: string  // Frontend uses 'pan_number', will be transformed to 'panNumber' for backend
  bank_account: {  // Frontend uses 'bank_account', will be transformed to 'bankAccount' for backend
    account_number: string
    ifsc_code: string
    bank_name: string
    branch_name?: string
    account_type: 'Savings' | 'Current' | 'Salary'
  }
  previous_employment?: {
    has_previous_employment: boolean
    employer_name?: string
    from_date?: string
    to_date?: string
    form_16_available?: boolean
  }
  declaration?: {
    information_true: boolean
    terms_accepted: boolean
  }
}

export interface DocumentUpload {
  document_type: string
  file: File
  category: 'IDENTITY' | 'EDUCATION' | 'EXPERIENCE' | 'STATUTORY' | 'OTHER'
  compliance_required: boolean
}

export interface SystemAccess {
  create_system_account: boolean
  role_name: string
  default_password: string
  password_options: {
    force_change_on_first_login: boolean
    send_via_email: boolean
    send_via_sms: boolean
  }
  notifications: {
    email_welcome: boolean
    email_credentials: boolean
    email_completion: boolean
    email_training: boolean
    email_policies: boolean
    sms_welcome: boolean
    sms_credentials: boolean
    sms_reminder: boolean
    notify_manager: boolean
    notify_hr: boolean
  }
}

export interface OnboardingData {
  basic_info: BasicInfo
  work_details: WorkDetails
  statutory_info: StatutoryInfo
  documents: DocumentUpload[]
  system_access: SystemAccess
}

/**
 * Register new employee (Step 1)
 */
export async function registerEmployee(data: BasicInfo): Promise<ApiResponse> {
  // Use Next.js API route handler
  const url = '/api/auth/register'
  
  const requestBody = {
    employee_id: data.employee_id,
    name: data.name,
    email: data.email,
    phone: data.phone,
    password: 'TempPassword123!', // Will be changed on first login
    role: 'employee',
    department: '', // Will be set in step 2
    jobTitle: '', // Changed from 'designation' to 'jobTitle' for backend
    joining_date: '', // Will be set in step 2
    stores: [], // Will be set in step 2
    reporting_manager: '', // Will be set in step 2
    date_of_birth: data.date_of_birth,
    address: data.current_address
  }
  
  console.log('🔐 [registerEmployee] Request:', {
    url,
    method: 'POST',
    body: {
      ...requestBody,
      password: '***HIDDEN***'
    }
  })
  
  try {
    const result = await safeFetch(url, {
      method: 'POST',
      body: JSON.stringify(requestBody)
    })
    
    console.log('🔐 [registerEmployee] Response:', {
      success: result.success,
      error: result.error,
      message: result.message,
      hasData: !!result.data
    })
    
    if (!result.success) {
      console.error('❌ [registerEmployee] Failed:', {
        error: result.error,
        message: result.message,
        fullResponse: result
      })
    }
    
    return result
  } catch (error: any) {
    console.error('❌ [registerEmployee] Exception:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    })
    return {
      success: false,
      error: error.message || 'Registration failed',
      message: `Registration exception: ${error.message || 'Unknown error'}`
    }
  }
}

/**
 * Create employee record (Step 2)
 * Uses field transformer to convert frontend field names to backend format
 */
export async function createEmployee(data: WorkDetails & { basic_info: BasicInfo }): Promise<ApiResponse> {
  // Use standardized HR API endpoint: /api/hr/employees
  const url = '/api/hr/employees'
  
  // Transform frontend data to backend format using field transformer
  const transformedData = transformOnboardingData.workDetails({
    ...data.basic_info,
    ...data,
    name: data.basic_info.name,
    employee_id: data.basic_info.employee_id,
    designation: data.designation,  // Will be transformed to jobTitle
    joining_date: data.joining_date,
    work_location_city: data.work_location_city,
    work_location_state: data.work_location_state,
    work_location_pincode: data.work_location_pincode,
    reporting_manager_name: data.reporting_manager_name,
    reporting_manager_id: data.reporting_manager_id,
    employee_status: data.employee_status
  })
  
  const requestBody = {
    fullName: transformedData.fullName || data.basic_info.name,
    firstName: transformedData.firstName,
    lastName: transformedData.lastName,
    email: transformedData.email,
    phone: transformedData.phone,
    jobTitle: transformedData.jobTitle,  // CRITICAL: Use jobTitle, not designation
    department: transformedData.department,
    employeeId: transformedData.employeeId || data.basic_info.employee_id,
    doj: transformedData.doj || data.joining_date,
    reportingManager: transformedData.reportingManager || data.reporting_manager_name || data.reporting_manager_id || '',
    workLocation: transformedData.workLocation || {
      storeId: data.store_id,
      storeName: data.work_location_city,
      city: data.work_location_city,
      state: data.work_location_state,
      pincode: data.work_location_pincode
    },
    currentAddress: transformedData.currentAddress || {
      lines: data.basic_info.current_address.address_line_1,
      city: data.basic_info.current_address.city,
      state: data.basic_info.current_address.state,
      pincode: data.basic_info.current_address.pincode,
      country: data.basic_info.current_address.country || 'India'
    },
    status: transformedData.status || data.employee_status || 'ACTIVE'
  }
  
  console.log('👤 [createEmployee] Request:', {
    url,
    method: 'POST',
    employeeId: requestBody.employeeId,
    email: requestBody.email,
    department: requestBody.department,
    jobTitle: requestBody.jobTitle,
    hasWorkLocation: !!requestBody.workLocation,
    hasCurrentAddress: !!requestBody.currentAddress
  })
  
  console.log('👤 [createEmployee] Full Request Body:', requestBody)
  
  try {
    const result = await safeFetch(url, {
      method: 'POST',
      body: JSON.stringify(requestBody)
    })
    
    console.log('👤 [createEmployee] Response:', {
      success: result.success,
      error: result.error,
      message: result.message,
      hasData: !!result.data,
      dataKeys: result.data ? Object.keys(result.data) : []
    })
    
    if (!result.success) {
      console.error('❌ [createEmployee] Failed:', {
        error: result.error,
        message: result.message,
        fullResponse: result,
        requestBody: requestBody
      })
    } else {
      console.log('✅ [createEmployee] Success:', result.data)
    }
    
    return result
  } catch (error: any) {
    console.error('❌ [createEmployee] Exception:', {
      message: error.message,
      stack: error.stack,
      name: error.name,
      requestBody: requestBody
    })
    return {
      success: false,
      error: error.message || 'Employee creation failed',
      message: `Employee creation exception: ${error.message || 'Unknown error'}`
    }
  }
}

/**
 * Update employee statutory info (Step 3)
 * Uses field transformer to convert frontend field names to backend format
 */
export async function updateStatutoryInfo(employeeId: string, data: StatutoryInfo): Promise<ApiResponse> {
  // Use standardized HR API endpoint: /api/hr/employees/{id}
  const url = `/api/hr/employees/${employeeId}`
  
  // Transform frontend data to backend format using field transformer
  const transformedData = transformOnboardingData.statutoryInfo(data)
  
  const requestBody = {
    uan: transformedData.uan,
    esiNo: transformedData.esiNo,  // CRITICAL: Use esiNo, not esi_number or esiNumber
    aadharMasked: transformedData.aadharMasked,
    panNumber: transformedData.panNumber,  // CRITICAL: Use panNumber, not pan_number
    bankAccount: transformedData.bankAccount,  // CRITICAL: Use bankAccount (camelCase), not bank_account
    previousEmployment: transformedData.previousEmployment || data.previous_employment
  }
  
  console.log('📋 [updateStatutoryInfo] Request:', {
    url,
    method: 'PUT',
    employeeId,
    hasPan: !!requestBody.panNumber,
    hasBankAccount: !!requestBody.bankAccount,
    hasUAN: !!requestBody.uan
  })
  
  console.log('📋 [updateStatutoryInfo] Full Request Body:', requestBody)
  
  try {
    const result = await safeFetch(url, {
      method: 'PUT',
      body: JSON.stringify(requestBody)
    })
    
    console.log('📋 [updateStatutoryInfo] Response:', {
      success: result.success,
      error: result.error,
      message: result.message,
      hasData: !!result.data
    })
    
    if (!result.success) {
      console.error('❌ [updateStatutoryInfo] Failed:', {
        error: result.error,
        message: result.message,
        fullResponse: result,
        employeeId,
        requestBody: requestBody
      })
    } else {
      console.log('✅ [updateStatutoryInfo] Success:', result.data)
    }
    
    return result
  } catch (error: any) {
    console.error('❌ [updateStatutoryInfo] Exception:', {
      message: error.message,
      stack: error.stack,
      name: error.name,
      employeeId,
      requestBody: requestBody
    })
    return {
      success: false,
      error: error.message || 'Statutory info update failed',
      message: `Statutory info update exception: ${error.message || 'Unknown error'}`
    }
  }
}

/**
 * Upload document (Step 4)
 */
export async function uploadDocument(employeeId: string, document: DocumentUpload): Promise<ApiResponse> {
  // Use Next.js API route handler (which will proxy to backend if available)
  const url = '/api/documents/upload'
  
  const formData = new FormData()
  formData.append('employee_id', employeeId)
  formData.append('document_type', document.document_type)
  formData.append('file', document.file)
  formData.append('category', document.category)
  // Fix: Check if compliance_required exists before calling toString()
  formData.append('compliance_required', (document.compliance_required ?? false).toString())
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        // Don't set Content-Type, let browser set it with boundary for FormData
        // Add auth token if available
        ...(typeof window !== 'undefined' && localStorage.getItem('access_token') && {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        })
      },
      body: formData,
      credentials: 'include'
    })

    // Check if response is JSON before parsing
    const contentType = response.headers.get('content-type')
    let data: any
    
    if (contentType && contentType.includes('application/json')) {
      data = await response.json()
    } else {
      // Response is not JSON (likely HTML error page)
      const text = await response.text()
      console.error('❌ Document upload returned non-JSON response:', text.substring(0, 200))
      
      return {
        success: false,
        error: `Server returned invalid response (${response.status}). Backend endpoint may not be available.`,
        data: null
      }
    }
    
    if (response.ok && data.success) {
      return {
        success: true,
        data: data.data,
        message: data.message || 'Document uploaded successfully'
      }
    } else {
      return {
        success: false,
        error: data.error || data.message || 'Failed to upload document',
        data: null
      }
    }
  } catch (error: any) {
    console.error('Error uploading document:', error)
    
    // Check if it's a JSON parse error
    if (error.message && error.message.includes('JSON')) {
      return {
        success: false,
        error: 'Server returned invalid response. Backend endpoint may not be available or returning HTML instead of JSON.',
        data: null
      }
    }
    
    return {
      success: false,
      error: error.message || 'Failed to upload document',
      data: null
    }
  }
}

/**
 * Assign role (Step 5)
 */
export async function assignRole(employeeId: string, roleName: string): Promise<ApiResponse> {
  // Use standardized HR API endpoint: /api/hr/employees/{id}/assign-role
  const url = `/api/hr/employees/${employeeId}/assign-role`
  
  const requestBody = { roleName }
  
  console.log('🔑 [assignRole] Request:', {
    url,
    method: 'POST',
    employeeId,
    roleName
  })
  
  try {
    const result = await safeFetch(url, {
      method: 'POST',
      body: JSON.stringify(requestBody)
    })
    
    console.log('🔑 [assignRole] Response:', {
      success: result.success,
      error: result.error,
      message: result.message,
      hasData: !!result.data
    })
    
    if (!result.success) {
      console.error('❌ [assignRole] Failed:', {
        error: result.error,
        message: result.message,
        fullResponse: result,
        employeeId,
        roleName
      })
    } else {
      console.log('✅ [assignRole] Success:', result.data)
    }
    
    return result
  } catch (error: any) {
    console.error('❌ [assignRole] Exception:', {
      message: error.message,
      stack: error.stack,
      name: error.name,
      employeeId,
      roleName
    })
    return {
      success: false,
      error: error.message || 'Role assignment failed',
      message: `Role assignment exception: ${error.message || 'Unknown error'}`
    }
  }
}

/**
 * Update employee status (Step 5)
 */
export async function updateEmployeeStatus(employeeId: string, status: string): Promise<ApiResponse> {
  // Use standardized HR API endpoint: /api/hr/employees/{id}/status
  const url = `/api/hr/employees/${employeeId}/status`
  
  const requestBody = { status }
  
  console.log('✅ [updateEmployeeStatus] Request:', {
    url,
    method: 'PATCH',
    employeeId,
    status
  })
  
  try {
    const result = await safeFetch(url, {
      method: 'PATCH',
      body: JSON.stringify(requestBody)
    })
    
    console.log('✅ [updateEmployeeStatus] Response:', {
      success: result.success,
      error: result.error,
      message: result.message,
      hasData: !!result.data
    })
    
    if (!result.success) {
      console.error('❌ [updateEmployeeStatus] Failed:', {
        error: result.error,
        message: result.message,
        fullResponse: result,
        employeeId,
        status
      })
    } else {
      console.log('✅ [updateEmployeeStatus] Success:', result.data)
    }
    
    return result
  } catch (error: any) {
    console.error('❌ [updateEmployeeStatus] Exception:', {
      message: error.message,
      stack: error.stack,
      name: error.name,
      employeeId,
      status
    })
    return {
      success: false,
      error: error.message || 'Status update failed',
      message: `Status update exception: ${error.message || 'Unknown error'}`
    }
  }
}

/**
 * Save draft
 */
export async function saveDraft(step: number, data: any): Promise<ApiResponse> {
  // API_BASE_URL already includes /api, so use it directly
  const url = process.env.NEXT_PUBLIC_ONBOARDING_API_URL
    ? `${process.env.NEXT_PUBLIC_ONBOARDING_API_URL}/draft`
    : `${API_BASE_URL}/hr/onboarding/draft`
  
  return safeFetch(url, {
    method: 'POST',
    body: JSON.stringify({
      step,
      data
    })
  })
}

/**
 * Get draft
 */
export async function getDraft(): Promise<ApiResponse> {
  // API_BASE_URL already includes /api, so use it directly
  const url = process.env.NEXT_PUBLIC_ONBOARDING_API_URL
    ? `${process.env.NEXT_PUBLIC_ONBOARDING_API_URL}/draft`
    : `${API_BASE_URL}/hr/onboarding/draft`
  
  return safeFetch(url, {
    method: 'GET'
  })
}

