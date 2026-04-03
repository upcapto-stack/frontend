/**
 * Employee Onboarding API Service
 * Uses environment variables for API configuration
 */

import { ApiResponse } from '../api-utils'
import { API_BASE_URL } from '../api-config'
import { transformOnboardingData } from '@etelios/shared/utils'
import { apiClient, getAuthToken, resolveTenantSafe } from '@etelios/shared'
import { getAccessToken } from '@etelios/shared/lib/auth/tokenManager'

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
  /** HR User: STORE_BOUND | BACKOFFICE | ROAMING */
  workMode?: string
  /** HR User: STRICT_GEOFENCE | NO_GEOFENCE | FLEXI_SHIFT */
  attendancePolicy?: string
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
 * @param data - BasicInfo with optional password, role, and work details
 * According to API spec, ALL required fields must be provided:
 * - employee_id, name, email, phone, password, role, department, designation, joining_date
 */
export async function registerEmployee(
  data: BasicInfo & { 
    password?: string
    role?: string
    department?: string
    designation?: string
    joining_date?: string
    stores?: string[]
    reporting_manager?: string
    emergency_contact?: {
      name?: string
      relationship?: string
      phone?: string
    }
  }
): Promise<ApiResponse> {
  // Use Next.js API route handler
  const url = '/api/auth/register'
  
  // Transform address object to match API spec (object format, not string)
  let addressObject: {
    street?: string
    city?: string
    state?: string
    country?: string
    pincode?: string
  } | undefined = undefined
  
  if (data.current_address) {
    const addr = data.current_address
    addressObject = {
      street: addr.address_line_1 || addr.address_line_2 ? `${addr.address_line_1 || ''} ${addr.address_line_2 || ''}`.trim() : undefined,
      city: addr.city,
      state: addr.state,
      country: addr.country || 'India',
      pincode: addr.pincode
    }
    // Remove undefined fields
    const ao = addressObject
    Object.keys(ao).forEach(key => {
      if (ao[key as keyof typeof ao] === undefined) {
        delete ao[key as keyof typeof ao]
      }
    })
  }
  
  // Backend only accepts 5 core roles: superadmin, admin, hr, manager, employee
  // Frontend dropdown now shows only these 5 roles - no mapping needed
  // Just normalize to lowercase and trim
  const normalizedRole = data.role ? data.role.toLowerCase().trim() : 'employee'
  
  // Validate role is one of the 5 core roles
  const validRoles = ['superadmin', 'admin', 'hr', 'manager', 'employee']
  if (!validRoles.includes(normalizedRole)) {
    return {
      success: false,
      error: 'Invalid role',
      message: `Role must be one of: ${validRoles.join(', ')}`
    }
  }
  
  // Validate required fields are not empty
  if (!data.department || data.department.trim() === '') {
    return {
      success: false,
      error: 'Missing required field',
      message: 'Department is required and cannot be empty'
    }
  }
  
  if (!data.designation || data.designation.trim() === '') {
    return {
      success: false,
      error: 'Missing required field',
      message: 'Designation is required and cannot be empty'
    }
  }
  
  if (!data.joining_date || data.joining_date.trim() === '') {
    return {
      success: false,
      error: 'Missing required field',
      message: 'Joining date is required and cannot be empty'
    }
  }
  
  // Validate password length (min 8 for HR service compatibility, but Auth Service accepts min 6)
  if (data.password && data.password.length < 8) {
    return {
      success: false,
      error: 'Invalid password',
      message: 'Password must be at least 8 characters long'
    }
  }

  const requestBody: any = {
    // Required fields - ensure they are not empty
    employee_id: data.employee_id?.toUpperCase() || data.employee_id,
    name: data.name?.trim(),
    email: data.email?.toLowerCase().trim(),
    phone: data.phone?.trim(),
    password: data.password || 'TempPassword123!',
    role: normalizedRole, // Direct role - one of 5 core roles (superadmin, admin, hr, manager, employee)
    department: data.department.trim(), // Required, non-empty
    designation: data.designation.trim(), // Required, non-empty
    joining_date: data.joining_date.trim(), // Required, non-empty (ISO 8601 format)
    
    // Optional fields - only include if they have values
    ...(data.date_of_birth && data.date_of_birth.trim() && { date_of_birth: data.date_of_birth.trim() }),
    ...(data.stores && Array.isArray(data.stores) && data.stores.length > 0 && { stores: data.stores }),
    ...(data.reporting_manager && data.reporting_manager.trim() && { reporting_manager: data.reporting_manager.trim() }),
    ...(addressObject && Object.keys(addressObject).length > 0 && { address: addressObject }),
    ...(data.emergency_contact && { emergency_contact: data.emergency_contact })
  }
  
  // Ensure auth token and tenant are sent so API route and backend get them (avoids 401 / "Authentication required to register users")
  const token = typeof window !== 'undefined' ? getAuthToken() : null
  const headers: Record<string, string> = {}
  if (token && token.length > 20 && !token.includes('mock') && !token.startsWith('mock-')) {
    headers.Authorization = `Bearer ${token}`
    const tenantInfo = resolveTenantSafe(token)
    if (tenantInfo?.tenantId) {
      headers['X-Tenant-Id'] = tenantInfo.tenantId
    }
  }

  console.log('🔐 [registerEmployee] Request:', {
    url,
    method: 'POST',
    hasAuth: !!headers.Authorization,
    hasTenant: !!headers['X-Tenant-Id'],
    body: {
      ...requestBody,
      password: '***HIDDEN***'
    }
  })
  
  try {
    const response = await apiClient.post(url, requestBody, {
      headers: Object.keys(headers).length ? headers : undefined
    })
    
    console.log('🔐 [registerEmployee] Response:', {
      success: true,
      hasData: !!response.data
    })
    
    return {
      success: true,
      data: response.data,
      message: response.data?.message
    }
  } catch (error: any) {
    console.error('❌ [registerEmployee] Exception:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    })
    return {
      success: false,
      error: error.response?.data?.error || error.response?.data?.message || error.message || 'Registration failed',
      message: error.response?.data?.message || `Registration exception: ${error.message || 'Unknown error'}`
    }
  }
}

/**
 * Create employee record (Step 2)
 * Uses field transformer to convert frontend field names to backend format
 */
export async function createEmployee(data: WorkDetails & { basic_info: BasicInfo; systemAccess?: SystemAccess }): Promise<ApiResponse> {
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
  
  // Transform address structure: lines → street, pincode → zip (backend format)
  const addressObj = transformedData.currentAddress || {
    lines: data.basic_info.current_address.address_line_1,
    city: data.basic_info.current_address.city,
    state: data.basic_info.current_address.state,
    pincode: data.basic_info.current_address.pincode,
    country: data.basic_info.current_address.country || 'India'
  }
  
  // Transform to backend expected format: { street, city, state, zip, country }
  const backendAddress = addressObj ? {
    street: addressObj.lines || addressObj.address_line_1 || addressObj.street || '',
    city: addressObj.city || '',
    state: addressObj.state || '',
    zip: addressObj.pincode || addressObj.zip || '',
    country: addressObj.country || 'India'
  } : undefined
  
  // Transform workLocation if available
  const workLocation = (data.work_location_city || data.work_location_state || transformedData.workLocation) ? {
    storeId: data.store_id || transformedData.storeId || '',
    storeName: (data as { store_name?: string }).store_name || transformedData.storeName || '',
    city: data.work_location_city || transformedData.workLocation?.city || '',
    state: data.work_location_state || transformedData.workLocation?.state || '',
    pincode: data.work_location_pincode || transformedData.workLocation?.pincode || ''
  } : undefined
  
  // Get password and role from systemAccess if available
  // Only include password and roleName if system account is being created
  const shouldCreateSystemAccount = data.systemAccess?.create_system_account === true
  const password = shouldCreateSystemAccount 
    ? (data.systemAccess?.default_password || transformedData.password || 'TempPassword123!')
    : undefined
  const roleName = shouldCreateSystemAccount
    ? (data.systemAccess?.role_name || transformedData.roleName || 'employee')
    : undefined
  
  // CRITICAL: Backend expects 'doj' not 'joining_date'
  // If name has only one word (like "sam"), lastName should be empty, not duplicate firstName
  // Transformer already handles name splitting correctly:
  // - Single word "sam" → firstName="sam", lastName=""
  // - Multiple words "sam kumar" → firstName="sam", lastName="kumar"
  // Don't duplicate firstName as lastName for single word names
  const finalLastName = transformedData.lastName || ''
  
  // CRITICAL: Transform address to backend format
  // Backend expects: currentAddress: { lines: [], city, state, pincode }
  // Frontend has: address: { street, city, state, zip, country }
  const backendCurrentAddress = backendAddress ? {
    lines: backendAddress.street ? [backendAddress.street] : [],
    city: backendAddress.city || '',
    state: backendAddress.state || '',
    pincode: backendAddress.zip || ''
  } : undefined
  
  // CRITICAL: Backend expects 'dob' not 'dateOfBirth', and it should be a date object
  // Also backend expects 'code' field (same as employeeId)
  // Backend expects 'roleFamily' (camelCase) not 'role_family' (snake_case)
  const employeeId = transformedData.employeeId || data.basic_info.employee_id
  
  // Helper to convert date string to ISO date string (backend will convert to MongoDB date)
  const formatDate = (dateStr: string | undefined): string | undefined => {
    if (!dateStr) return undefined
    // If already ISO format, return as is
    if (dateStr.includes('T') || dateStr.includes('Z')) return dateStr
    // If YYYY-MM-DD format, convert to ISO
    if (dateStr.match(/^\d{4}-\d{2}-\d{2}$/)) {
      return new Date(dateStr).toISOString()
    }
    return dateStr
  }
  
  const requestBody: any = {
    employeeId: employeeId,
    code: employeeId, // CRITICAL: Backend expects 'code' field (same as employeeId)
    firstName: transformedData.firstName || data.basic_info.name, // Use full name if firstName not available
    lastName: finalLastName, // Empty if single word name, otherwise use transformed lastName
    fullName: transformedData.fullName || data.basic_info.name,
    email: transformedData.email,
    phone: transformedData.phone,
    department: transformedData.department,
    jobTitle: transformedData.jobTitle,  // CRITICAL: Use jobTitle, not designation
    designation: data.designation || transformedData.jobTitle, // Backend also expects designation
    roleFamily: data.role_family || transformedData.roleFamily || '', // CRITICAL: Backend expects 'roleFamily' (camelCase)
    grade_band: data.grade_band || '', // Keep grade_band as is (might be snake_case in backend)
    doj: formatDate(transformedData.doj || data.joining_date), // CRITICAL: Backend expects 'doj' (date format)
    dob: formatDate(transformedData.dateOfBirth || data.basic_info.date_of_birth), // CRITICAL: Backend expects 'dob' (date format)
    currentAddress: backendCurrentAddress, // CRITICAL: Backend expects 'currentAddress' with 'lines' array, not 'address' with 'street'
    workLocation: workLocation, // FIXED: Add workLocation if available
    reportingManager: transformedData.reportingManager || data.reporting_manager_name || data.reporting_manager_id || '',
    // CRITICAL: Backend expects lowercase status values (active, inactive, on-leave, terminated)
    // Convert uppercase status to lowercase
    status: (() => {
      const statusValue = transformedData.status || data.employee_status || 'ACTIVE'
      // Convert to lowercase and handle special cases
      if (typeof statusValue === 'string') {
        const lowerStatus = statusValue.toLowerCase()
        // Map common variations to backend format
        if (lowerStatus === 'on_leave' || lowerStatus === 'on-leave') return 'on-leave'
        if (lowerStatus === 'active') return 'active'
        if (lowerStatus === 'inactive') return 'inactive'
        if (lowerStatus === 'terminated') return 'terminated'
        // Default to active if unknown
        return 'active'
      }
      return 'active'
    })(),
    ...(data.workMode != null && String(data.workMode).trim() !== ''
      ? { workMode: String(data.workMode).trim() }
      : {}),
    ...(data.attendancePolicy != null && String(data.attendancePolicy).trim() !== ''
      ? { attendancePolicy: String(data.attendancePolicy).trim() }
      : {})
  }
  
  // Remove undefined/null fields
  Object.keys(requestBody).forEach(key => {
    if (requestBody[key] === undefined || requestBody[key] === null || requestBody[key] === '') {
      // Keep empty strings for required fields, but remove undefined/null
      if (requestBody[key] === undefined || requestBody[key] === null) {
        delete requestBody[key]
      }
    }
  })
  
  // Only add password and roleName if system account is being created
  if (shouldCreateSystemAccount) {
    if (password) requestBody.password = password
    if (roleName) requestBody.roleName = roleName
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
    const response = await apiClient.post(url, requestBody)
    
    console.log('👤 [createEmployee] Response:', {
      success: true,
      hasData: !!response.data,
      dataKeys: response.data ? Object.keys(response.data) : []
    })
    
    return {
      success: true,
      data: response.data,
      message: response.data?.message
    }
  } catch (error: any) {
    const validationErrors = error.response?.data?.errors || error.response?.data?.validationErrors || error.response?.data?.details
    console.error('❌ [createEmployee] Failed:', {
      error: error.response?.data?.error || error.response?.data?.message || error.message,
      message: error.response?.data?.message || error.message,
      validationErrors: validationErrors,
      requestBody: {
        ...requestBody,
        password: '***HIDDEN***' // Hide password in logs
      }
    })
    
    return {
      success: false,
      error: error.response?.data?.error || error.response?.data?.message || error.message || 'Employee creation failed',
      message: error.response?.data?.message || error.message || 'Employee creation failed',
      _debug: { validationErrors }
    } as import('@/lib/api-utils').ApiResponse
  }
}

/**
 * Resolve EMP-* employee code to backend id (_id) when backend routes expect _id in path.
 * Calls GET /api/hr/employees?employee_id=... or ?search=... and returns first match's id/_id.
 */
export async function resolveEmployeeBackendId(employeeId: string): Promise<string> {
  if (!employeeId || typeof employeeId !== 'string') return employeeId
  const trimmed = employeeId.trim()
  // If it doesn't look like EMP-*, assume it's already a backend id (e.g. MongoDB ObjectId)
  if (!/^EMP-/i.test(trimmed)) return trimmed
  try {
    const params = new URLSearchParams()
    params.set('employee_id', trimmed)
    params.set('limit', '10')
    let url = `/api/hr/employees?${params.toString()}`
    let response = await apiClient.get(url)
    let data = response.data?.data ?? response.data
    let list = Array.isArray(data) ? data : (data?.employees ?? data?.list ?? data?.data ?? [])
    let first = Array.isArray(list) ? list[0] : null
    if (!first && trimmed) {
      params.delete('employee_id')
      params.set('search', trimmed)
      url = `/api/hr/employees?${params.toString()}`
      response = await apiClient.get(url)
      data = response.data?.data ?? response.data
      list = Array.isArray(data) ? data : (data?.employees ?? data?.list ?? data?.data ?? [])
    }
    const arr = Array.isArray(list) ? list : []
    const match = arr.find((e: any) => (e.employee_id || e.employeeId || '').toString().trim() === trimmed)
    first = match || (arr[0] ?? first)
    if (first && (first.id || first._id)) {
      const backendId = String(first.id ?? first._id)
      console.log('✅ [resolveEmployeeBackendId] Resolved', trimmed, '→', backendId)
      return backendId
    }
    const single = data && !Array.isArray(data) && (data.id || data._id) ? data : null
    if (single) return String(single.id ?? single._id)
  } catch (e) {
    console.warn('⚠️ [resolveEmployeeBackendId] Could not resolve', trimmed, e)
  }
  return trimmed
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
    const response = await apiClient.put(url, requestBody)
    
    console.log('📋 [updateStatutoryInfo] Response:', {
      success: true,
      hasData: !!response.data
    })
    
    console.log('✅ [updateStatutoryInfo] Success:', response.data)
    
    return {
      success: true,
      data: response.data,
      message: response.data?.message
    }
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
  
  const uploadToken = typeof window !== 'undefined' ? getAccessToken() || getAuthToken() : null
  const uploadHeaders: Record<string, string> = {}
  if (uploadToken) {
    uploadHeaders.Authorization = `Bearer ${uploadToken}`
    const tenantInfo = resolveTenantSafe(uploadToken)
    if (tenantInfo?.tenantId) {
      uploadHeaders['X-Tenant-Id'] = tenantInfo.tenantId
    }
  }

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: uploadHeaders,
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
    
    // Handle 404 specifically (endpoint not found)
    if (response.status === 404 || data.error === 'ROUTE_NOT_FOUND' || data.message?.includes('Route not found')) {
      return {
        success: false,
        error: 'ENDPOINT_NOT_FOUND',
        message: 'Document upload service is not available. Please contact administrator or skip document upload for now.',
        data: null
      }
    }
    
    // Handle 503 (Service Unavailable)
    if (response.status === 503 || data.error === 'SERVICE_UNAVAILABLE') {
      return {
        success: false,
        error: 'SERVICE_UNAVAILABLE',
        message: 'Document upload service is currently unavailable. You can skip document upload and continue with onboarding.',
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
    
    // Handle network errors, 404, and 503
    if (error.message?.includes('404') || error.message?.includes('not found')) {
      return {
        success: false,
        error: 'ENDPOINT_NOT_FOUND',
        message: 'Document upload service is not available. Please contact administrator or skip document upload for now.',
        data: null
      }
    }
    
    if (error.message?.includes('503') || error.message?.includes('Service Unavailable') || error.message?.includes('unavailable')) {
      return {
        success: false,
        error: 'SERVICE_UNAVAILABLE',
        message: 'Document upload service is currently unavailable. You can skip document upload and continue with onboarding.',
        data: null
      }
    }
    
    // Check if it's a JSON parse error
    if (error.message && error.message.includes('JSON')) {
      return {
        success: false,
        error: 'ENDPOINT_NOT_FOUND',
        message: 'Document upload service is not available. Please contact administrator or skip document upload for now.',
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
  
  // Frontend dropdown now shows only 5 core roles - no mapping needed
  // Just normalize to lowercase and trim
  const normalizedRole = roleName.toLowerCase().trim()
  
  // Validate role is one of the 5 core roles
  const validRoles = ['superadmin', 'admin', 'hr', 'manager', 'employee']
  if (!validRoles.includes(normalizedRole)) {
    return {
      success: false,
      error: 'Invalid role',
      message: `Role must be one of: ${validRoles.join(', ')}`
    }
  }
  
  const requestBody = { roleName: normalizedRole }
  
  console.log('🔑 [assignRole] Request:', {
    url,
    method: 'POST',
    employeeId,
    roleName: normalizedRole
  })
  
  try {
    const response = await apiClient.post(url, requestBody)
    
    console.log('🔑 [assignRole] Response:', {
      success: true,
      hasData: !!response.data
    })
    
    console.log('✅ [assignRole] Success:', response.data)
    
    return {
      success: true,
      data: response.data,
      message: response.data?.message
    }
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
  // CRITICAL: Backend expects lowercase status values (active, inactive, on-leave, terminated)
  // Convert uppercase status to lowercase
  const normalizedStatus = (() => {
    if (typeof status === 'string') {
      const lowerStatus = status.toLowerCase()
      // Map common variations to backend format
      if (lowerStatus === 'on_leave' || lowerStatus === 'on-leave') return 'on-leave'
      if (lowerStatus === 'active') return 'active'
      if (lowerStatus === 'inactive') return 'inactive'
      if (lowerStatus === 'terminated') return 'terminated'
      // Default to active if unknown
      return 'active'
    }
    return 'active'
  })()
  
  // Use standardized HR API endpoint: /api/hr/employees/{id}/status
  const url = `/api/hr/employees/${employeeId}/status`
  
  const requestBody = { status: normalizedStatus }
  
  console.log('✅ [updateEmployeeStatus] Request:', {
    url,
    method: 'PATCH',
    employeeId,
    status
  })
  
  try {
    const response = await apiClient.patch(url, requestBody)
    
    console.log('✅ [updateEmployeeStatus] Response:', {
      success: true,
      hasData: !!response.data
    })
    
    console.log('✅ [updateEmployeeStatus] Success:', response.data)
    
    return {
      success: true,
      data: response.data,
      message: response.data?.message
    }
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
  
  try {
    const response = await apiClient.post(url, { step, data })
    return {
      success: true,
      data: response.data,
      message: response.data?.message
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.response?.data?.error || error.response?.data?.message || error.message || 'Failed to save draft',
      message: error.response?.data?.message || error.message || 'Failed to save draft'
    }
  }
}

/**
 * Get draft
 */
export async function getDraft(): Promise<ApiResponse> {
  // API_BASE_URL already includes /api, so use it directly
  const url = process.env.NEXT_PUBLIC_ONBOARDING_API_URL
    ? `${process.env.NEXT_PUBLIC_ONBOARDING_API_URL}/draft`
    : `${API_BASE_URL}/hr/onboarding/draft`
  
  try {
    const response = await apiClient.get(url)
    return {
      success: true,
      data: response.data,
      message: response.data?.message
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.response?.data?.error || error.response?.data?.message || error.message || 'Failed to get draft',
      message: error.response?.data?.message || error.message || 'Failed to get draft'
    }
  }
}

/**
 * POST HR onboarding work-details (proxy: /api/hr/onboarding/work-details → backend /hr/onboarding/work-details).
 * Use when the HR service expects this path instead of (or in addition to) employee create.
 */
export async function postHrOnboardingWorkDetails(body: Record<string, unknown>): Promise<ApiResponse> {
  const url = '/api/hr/onboarding/work-details'
  try {
    const response = await apiClient.post(url, body)
    return {
      success: true,
      data: response.data?.data ?? response.data,
      message: response.data?.message
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.response?.data?.error || error.response?.data?.message || error.message || 'Work details request failed',
      message: error.response?.data?.message || error.message || 'Work details request failed'
    }
  }
}

