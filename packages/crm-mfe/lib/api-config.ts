/**
 * API Configuration with Environment Variables
 * Set these in your .env.local file or environment
 */

// Get API base URL from environment variables
// API_BASE_URL should be the backend base URL (e.g., https://backend.azurewebsites.net/api)
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api'

// CRM API URL - if explicitly set, use it; otherwise construct from API_BASE_URL
// Handle both cases: API_BASE_URL with /api suffix and without
function getCRMAPIUrl(): string {
  // If CRM_API_URL is explicitly set, use it
  if (process.env.NEXT_PUBLIC_CRM_API_URL) {
    return process.env.NEXT_PUBLIC_CRM_API_URL
  }
  
  // Otherwise, construct from API_BASE_URL
  const baseUrl = API_BASE_URL.trim()
  
  // If API_BASE_URL already ends with /api, just append /crm
  if (baseUrl.endsWith('/api')) {
    return `${baseUrl}/crm`
  }
  
  // If API_BASE_URL ends with /api/, append crm
  if (baseUrl.endsWith('/api/')) {
    return `${baseUrl}crm`
  }
  
  // Otherwise, append /api/crm
  return `${baseUrl}/api/crm`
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







