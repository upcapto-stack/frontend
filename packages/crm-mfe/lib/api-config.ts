/**
 * API Configuration with Environment Variables
 * Set these in your .env.local file or environment
 */

// Get API base URL from environment variables
// All services use the same base URL: NEXT_PUBLIC_API_BASE_URL
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''

/**
 * Construct CRM API URL from base URL
 * Format: {BASE_URL}/api/crm
 */
function getCRMAPIUrl(): string {
  if (!API_BASE_URL) return ''
  
  // If base already includes /api, use it directly
  if (API_BASE_URL.includes('/api')) {
    // If base ends with /api, append /crm
    if (API_BASE_URL.endsWith('/api')) {
      return `${API_BASE_URL}/crm`
    }
    // If base ends with /api/, append crm
    if (API_BASE_URL.endsWith('/api/')) {
      return `${API_BASE_URL}crm`
    }
    // Base has /api somewhere, append /crm
    return `${API_BASE_URL}/crm`
  }
  
  // If base doesn't have /api, add it
  return `${API_BASE_URL}/api/crm`
}

export const CRM_API_URL = getCRMAPIUrl()
export const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000', 10)
export const USE_MOCK_API = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

/**
 * API Endpoints for CRM Module
 */
export const CRM_ENDPOINTS = {
  // Customers
  customers: `${CRM_API_URL}/customers`,
  customer: (id: string) => `${CRM_API_URL}/customers/${id}`,
  customerStats: `${CRM_API_URL}/customers/stats`,
  
  // Leads
  leads: `${CRM_API_URL}/leads`,
  lead: (id: string) => `${CRM_API_URL}/leads/${id}`,
  hotLeads: `${CRM_API_URL}/leads/hot`,
  leadAnalytics: `${CRM_API_URL}/leads/analytics`,
  convertLead: (id: string) => `${CRM_API_URL}/leads/${id}/convert`,
  
  // Opportunities
  opportunities: `${CRM_API_URL}/opportunities`,
  opportunity: (id: string) => `${CRM_API_URL}/opportunities/${id}`,
  opportunityStats: `${CRM_API_URL}/opportunities/stats`,
  
  // Contacts
  contacts: `${CRM_API_URL}/contacts`,
  contact: (id: string) => `${CRM_API_URL}/contacts/${id}`,
  
  // Health Check
  health: `${API_BASE_URL}/api/health`,
}

/**
 * Helper to build full API URL
 */
export function getApiUrl(endpoint: string): string {
  // If endpoint already includes http, return as is
  if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
    return endpoint
  }
  // Otherwise, prepend base URL if needed
  if (endpoint.startsWith('/')) {
    return `${API_BASE_URL}${endpoint}`
  }
  return `${API_BASE_URL}/${endpoint}`
}







