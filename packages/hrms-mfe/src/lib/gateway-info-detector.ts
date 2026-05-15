/**
 * Utility to detect if API response is Gateway info instead of actual data
 * This helps frontend fallback to mock data when backend proxy returns Gateway info
 */

export interface GatewayInfo {
  service?: string
  message?: string
  status?: string
  baseUrl?: string
  version?: string
}

/**
 * Check if response data is API Gateway info instead of actual service data
 */
export function isGatewayInfo(data: any): boolean {
  if (!data || typeof data !== 'object') return false
  
  // Check for Gateway info indicators
  const hasGatewayService = data.service === 'Etelios API Gateway - All Microservices'
  const hasWelcomeMessage = data.message === 'Welcome to Etelios HRMS & ERP API Gateway'
  const hasGatewayStructure = data.status === 'operational' && data.baseUrl && data.version
  
  // If it has Gateway structure but no actual data, it's Gateway info
  if (hasGatewayService || hasWelcomeMessage) {
    return true
  }
  
  // Check if it looks like Gateway info (has status, baseUrl, version but no data)
  if (hasGatewayStructure && !data.data && !Array.isArray(data)) {
    // Check if it doesn't have any actual data fields
    const dataFields = ['employees', 'items', 'results', 'records', 'attendance', 'leaves', 'payroll', 'transfers']
    const hasDataFields = dataFields.some(field => data[field] !== undefined)
    
    if (!hasDataFields) {
      return true
    }
  }
  
  return false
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
  if (data.employees || data.items || data.results || data.records) return true
  if (data.attendance || data.leaves || data.payroll || data.transfers) return true
  
  // If it has pagination or other data indicators, it's likely actual data
  if (data.pagination || data.total || data.count) return true
  
  return false
}

/**
 * Extract error message from Gateway info response
 */
export function getGatewayInfoMessage(data: any): string {
  if (isGatewayInfo(data)) {
    return 'Backend API Gateway returned info instead of data. Service proxy may not be forwarding requests correctly. Using mock data.'
  }
  return ''
}

