/**
 * API Configuration with Environment Variables
 * Set these in your .env.local file or environment
 */

// Get API base URL from environment variables
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api'
export const SALES_API_URL = process.env.NEXT_PUBLIC_SALES_API_URL || `${API_BASE_URL}/api/sales`
export const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000', 10)
export const USE_MOCK_API = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

/**
 * API Endpoints for Sales Module
 */
export const SALES_ENDPOINTS = {
  // Orders
  orders: `${SALES_API_URL}/orders`,
  order: (id: string) => `${SALES_API_URL}/orders/${id}`,
  orderStats: `${SALES_API_URL}/orders/stats`,
  
  // Invoices
  invoices: `${SALES_API_URL}/invoices`,
  invoice: (id: string) => `${SALES_API_URL}/invoices/${id}`,
  invoiceStats: `${SALES_API_URL}/invoices/stats`,
  
  // Quotations
  quotations: `${SALES_API_URL}/quotations`,
  quotation: (id: string) => `${SALES_API_URL}/quotations/${id}`,
  
  // POS
  pos: `${SALES_API_URL}/pos`,
  posTransactions: `${SALES_API_URL}/pos/transactions`,
  posStats: `${SALES_API_URL}/pos/stats`,
  
  // Payments
  payments: `${SALES_API_URL}/payments`,
  payment: (id: string) => `${SALES_API_URL}/payments/${id}`,
  paymentStats: `${SALES_API_URL}/payments/stats`,
  
  // Leads
  leads: `${SALES_API_URL}/leads`,
  lead: (id: string) => `${SALES_API_URL}/leads/${id}`,
  leadStats: `${SALES_API_URL}/leads/stats`,
  hotLeads: `${SALES_API_URL}/leads/hot`,
  convertLead: (id: string) => `${SALES_API_URL}/leads/${id}/convert`,
  
  // Contracts
  contracts: `${SALES_API_URL}/contracts`,
  contract: (id: string) => `${SALES_API_URL}/contracts/${id}`,
  contractStats: `${SALES_API_URL}/contracts/stats`,
  
  // Territories
  territories: `${SALES_API_URL}/territories`,
  territory: (id: string) => `${SALES_API_URL}/territories/${id}`,
  territoryStats: `${SALES_API_URL}/territories/stats`,
  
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


