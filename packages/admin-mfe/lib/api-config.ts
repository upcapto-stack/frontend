/**
 * API Configuration with Environment Variables
 * Set these in your .env.local file or environment
 */

// Get API base URL from environment variables
// Production fallback to Azure backend URL (same as used in API routes)
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
export const ADMIN_API_URL = process.env.NEXT_PUBLIC_ADMIN_API_URL || `${API_BASE_URL}/api/admin`
export const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000', 10)
export const USE_MOCK_API = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

/**
 * API Endpoints for Admin Module
 */
export const ADMIN_ENDPOINTS = {
  // Tenants
  tenants: `${ADMIN_API_URL}/tenants`,
  tenant: (id: string) => `${ADMIN_API_URL}/tenants/${id}`,
  tenantStats: `${ADMIN_API_URL}/tenants/stats`,
  
  // Users
  users: `${ADMIN_API_URL}/users`,
  user: (id: string) => `${ADMIN_API_URL}/users/${id}`,
  userStats: `${ADMIN_API_URL}/users/stats`,
  
  // Roles
  roles: `${ADMIN_API_URL}/roles`,
  role: (id: string) => `${ADMIN_API_URL}/roles/${id}`,
  
  // Organizations
  organizations: `${ADMIN_API_URL}/organizations`,
  organization: (id: string) => `${ADMIN_API_URL}/organizations/${id}`,
  
  // Settings
  settings: `${ADMIN_API_URL}/settings`,
  systemSettings: `${ADMIN_API_URL}/settings/system`,
  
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







