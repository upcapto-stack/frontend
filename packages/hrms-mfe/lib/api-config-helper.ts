/**
 * API Configuration Helper
 * NO HARDCODED URLs - Only uses environment variables
 * Throws error if environment variable is not set
 */

/**
 * Get API Base URL from environment variable
 * Throws error if not set (no fallback)
 */
export function getApiBaseUrl(): string {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL
  
  if (!apiBaseUrl) {
    throw new Error(
      'NEXT_PUBLIC_API_BASE_URL is not set. ' +
      'Please set it in your .env.local file: NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87'
    )
  }
  
  return apiBaseUrl
}

/**
 * Get Backend API URL (with /api suffix)
 */
export function getBackendApiUrl(): string {
  const baseUrl = getApiBaseUrl()
  
  // If base already includes /api, use it directly
  if (baseUrl.endsWith('/api') || baseUrl.endsWith('/api/')) {
    return baseUrl.replace(/\/+$/, '') // Remove trailing slashes
  }
  
  // Otherwise, add /api
  return `${baseUrl.replace(/\/+$/, '')}/api`
}

/**
 * Get HR API URL
 */
export function getHrApiUrl(): string {
  return `${getBackendApiUrl()}/hr`
}

/**
 * Get Attendance API URL
 */
export function getAttendanceApiUrl(): string {
  return `${getBackendApiUrl()}/attendance`
}

/**
 * Get Auth API URL
 */
export function getAuthApiUrl(): string {
  return `${getBackendApiUrl()}/auth`
}
