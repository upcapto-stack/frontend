/**
 * Employee Onboarding API Service
 * Uses environment variables for API configuration
 */

import { safeFetch, ApiResponse } from '../api-utils'
import { API_BASE_URL } from '../api-config'

// API Base URL from environment
const ONBOARDING_API_URL = process.env.NEXT_PUBLIC_ONBOARDING_API_URL || `${API_BASE_URL}/api/hr/employees`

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
  designation: string
  department: string
  role_family: string
  grade_band?: string
  joining_date: string
  confirmation_date?: string
  store_id: string
  work_location_city: string
  work_location_state: string
  work_location_pincode: string
  reporting_manager_id: string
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
  esi_number?: string
  aadhar_masked?: string
  pan_number?: string
  bank_account: {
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
  const url = process.env.NEXT_PUBLIC_AUTH_API_URL 
    ? `${process.env.NEXT_PUBLIC_AUTH_API_URL}/register`
    : `${API_BASE_URL}/api/auth/register`
  
  return safeFetch(url, {
    method: 'POST',
    body: JSON.stringify({
      employee_id: data.employee_id,
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: 'TempPassword123!', // Will be changed on first login
      role: 'employee',
      department: '', // Will be set in step 2
      designation: '', // Will be set in step 2
      joining_date: '', // Will be set in step 2
      stores: [], // Will be set in step 2
      reporting_manager: '', // Will be set in step 2
      date_of_birth: data.date_of_birth,
      address: data.current_address
    })
  })
}

/**
 * Create employee record (Step 2)
 */
export async function createEmployee(data: WorkDetails & { basic_info: BasicInfo }): Promise<ApiResponse> {
  const url = process.env.NEXT_PUBLIC_HR_API_URL
    ? `${process.env.NEXT_PUBLIC_HR_API_URL}/employees`
    : `${API_BASE_URL}/api/hr/employees`
  
  return safeFetch(url, {
    method: 'POST',
    body: JSON.stringify({
      employeeId: data.basic_info.employee_id,
      firstName: data.basic_info.name.split(' ')[0],
      lastName: data.basic_info.name.split(' ').slice(1).join(' ') || '',
      email: data.basic_info.email,
      password: 'TempPassword123!',
      roleName: 'Employee',
      phone: data.basic_info.phone,
      jobTitle: data.designation,
      department: data.department,
      storeId: data.store_id,
      dateOfBirth: data.basic_info.date_of_birth,
      address: {
        street: data.basic_info.current_address.address_line_1,
        city: data.basic_info.current_address.city,
        state: data.basic_info.current_address.state,
        zip: data.basic_info.current_address.pincode,
        country: data.basic_info.current_address.country || 'India'
      }
    })
  })
}

/**
 * Update employee statutory info (Step 3)
 */
export async function updateStatutoryInfo(employeeId: string, data: StatutoryInfo): Promise<ApiResponse> {
  const url = process.env.NEXT_PUBLIC_HR_API_URL
    ? `${process.env.NEXT_PUBLIC_HR_API_URL}/employees/${employeeId}`
    : `${API_BASE_URL}/api/hr/employees/${employeeId}`
  
  return safeFetch(url, {
    method: 'PATCH',
    body: JSON.stringify({
      uan: data.uan,
      esiNo: data.esi_number,
      aadharMasked: data.aadhar_masked,
      panNumber: data.pan_number,
      bankAccount: data.bank_account,
      previousEmployment: data.previous_employment
    })
  })
}

/**
 * Upload document (Step 4)
 */
export async function uploadDocument(employeeId: string, document: DocumentUpload): Promise<ApiResponse> {
  const url = process.env.NEXT_PUBLIC_DOCUMENTS_API_URL
    ? `${process.env.NEXT_PUBLIC_DOCUMENTS_API_URL}/upload`
    : `${API_BASE_URL}/api/documents/upload`
  
  const formData = new FormData()
  formData.append('employee_id', employeeId)
  formData.append('document_type', document.document_type)
  formData.append('file', document.file)
  formData.append('category', document.category)
  formData.append('compliance_required', document.compliance_required.toString())
  
  return safeFetch(url, {
    method: 'POST',
    headers: {}, // Let browser set Content-Type with boundary for FormData
    body: formData
  })
}

/**
 * Assign role (Step 5)
 */
export async function assignRole(employeeId: string, roleName: string): Promise<ApiResponse> {
  const url = process.env.NEXT_PUBLIC_HR_API_URL
    ? `${process.env.NEXT_PUBLIC_HR_API_URL}/employees/${employeeId}/assign-role`
    : `${API_BASE_URL}/api/hr/employees/${employeeId}/assign-role`
  
  return safeFetch(url, {
    method: 'POST',
    body: JSON.stringify({ roleName })
  })
}

/**
 * Update employee status (Step 5)
 */
export async function updateEmployeeStatus(employeeId: string, status: string): Promise<ApiResponse> {
  const url = process.env.NEXT_PUBLIC_HR_API_URL
    ? `${process.env.NEXT_PUBLIC_HR_API_URL}/employees/${employeeId}/status`
    : `${API_BASE_URL}/api/hr/employees/${employeeId}/status`
  
  return safeFetch(url, {
    method: 'PATCH',
    body: JSON.stringify({ status })
  })
}

/**
 * Save draft
 */
export async function saveDraft(step: number, data: any): Promise<ApiResponse> {
  const url = process.env.NEXT_PUBLIC_ONBOARDING_API_URL
    ? `${process.env.NEXT_PUBLIC_ONBOARDING_API_URL}/draft`
    : `${API_BASE_URL}/api/hr/onboarding/draft`
  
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
  const url = process.env.NEXT_PUBLIC_ONBOARDING_API_URL
    ? `${process.env.NEXT_PUBLIC_ONBOARDING_API_URL}/draft`
    : `${API_BASE_URL}/api/hr/onboarding/draft`
  
  return safeFetch(url, {
    method: 'GET'
  })
}

