/**
 * Helper function to get correct backend API URL
 * This ensures we use the actual backend API URL, not the frontend URL
 */

export function getBackendApiUrl(): string {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
  // Check if base URL already includes /api, if not add it
  return API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
}

export function getHrmsApiUrl(): string {
  const backendApiUrl = getBackendApiUrl()
  return `${backendApiUrl}/hrms`
}

export function getPayrollApiUrl(): string {
  const backendApiUrl = getBackendApiUrl()
  return `${backendApiUrl}/payroll`
}

export function getHrApiUrl(): string {
  const backendApiUrl = getBackendApiUrl()
  return `${backendApiUrl}/hr`
}

