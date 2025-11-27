/**
 * Utility to handle API Gateway info responses
 * Detects when backend returns Gateway info instead of actual data
 * and helps frontend fallback to mock data
 */

/**
 * Check if response data is API Gateway info instead of actual service data
 */
export function isGatewayInfo(data: any): boolean {
  if (!data || typeof data !== 'object') return false
  
  // Check for Gateway info indicators
  return (
    data.service === 'Etelios API Gateway - All Microservices' ||
    data.message === 'Welcome to Etelios HRMS & ERP API Gateway' ||
    (data.status === 'operational' && data.baseUrl && data.version && !data.data && !Array.isArray(data))
  )
}

/**
 * Check if response has actual data (not Gateway info)
 */
export function hasActualData(data: any): boolean {
  if (!data || typeof data !== 'object') return false
  
  // If it's Gateway info, it doesn't have actual data
  if (isGatewayInfo(data)) return false
  
  // Check for common data structures
  if (Array.isArray(data)) return true
  if (data.data) return true
  
  // Check for common data fields
  const dataFields = [
    'employees', 'items', 'results', 'records', 'attendance', 
    'leaves', 'payroll', 'transfers', 'stores', 'benefits',
    'training', 'reports', 'payslips', 'claims', 'cases',
    'stats', 'total', 'count', 'pagination'
  ]
  if (dataFields.some(field => data[field] !== undefined)) return true
  
  // If it has pagination or other data indicators, it's likely actual data
  if (data.pagination || data.total || data.count || data.stats) return true
  
  return false
}

/**
 * Validate response and check if it's Gateway info
 * Returns true if response should be rejected (is Gateway info)
 */
export function shouldRejectGatewayInfo(data: any): boolean {
  return isGatewayInfo(data) && !hasActualData(data)
}

/**
 * Get error message for Gateway info response
 */
export function getGatewayInfoMessage(): string {
  return 'Backend API Gateway returned info instead of data. Service proxy may not be forwarding requests correctly. Falling back to mock data.'
}

/**
 * Validate API response and check if it should be rejected (Gateway info)
 * Use this in API routes to automatically detect and reject Gateway info
 * 
 * @param data - Response data from backend
 * @param backendUrl - Backend URL for logging
 * @returns true if response should be rejected (is Gateway info), false otherwise
 */
export function validateAndRejectGatewayInfo(data: any, backendUrl?: string): boolean {
  if (shouldRejectGatewayInfo(data)) {
    if (backendUrl) {
      console.warn(`⚠️  Gateway info received instead of data from backend endpoint - Backend proxy not forwarding correctly`)
    } else {
      console.warn('⚠️  Gateway info received instead of data - Backend proxy not forwarding correctly')
    }
    return true // Reject this response
  }
  return false // Accept this response
}

