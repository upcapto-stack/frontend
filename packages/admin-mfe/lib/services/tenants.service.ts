/**
 * Tenants Service
 * 
 * Service layer for tenant (company) management operations.
 * Platform Admin can only:
 * - Create companies
 * - Suspend/delete companies
 * - View company data (READ-ONLY)
 * 
 * Tenant operational tasks (user management, settings, etc.) are NOT handled here.
 */

import { apiClient } from '../api'

export interface Tenant {
  id: string
  name: string
  domain: string
  email: string
  phone?: string
  status: 'active' | 'inactive' | 'suspended'
  plan: string
  users?: number
  createdAt: string
  lastActive?: string
  revenue?: number
  address?: {
    street?: string
    city?: string
    state?: string
    country?: string
    pincode?: string
  }
  modules?: string[]
  timezone?: string
  currency?: string
  language?: string
  dateFormat?: string
}

export interface CreateTenantPayload {
  name: string
  email: string
  subdomain?: string
  phone?: string
  plan: string
  modules?: string[]
  address?: {
    street?: string
    city?: string
    state?: string
    country?: string
    pincode?: string
  }
  timezone?: string
  currency?: string
  language?: string
  dateFormat?: string
  primaryContact?: string
}

export interface TenantsListParams {
  search?: string
  status?: string
  page?: number
  limit?: number
}

export interface TenantsListResponse {
  data: Tenant[]
  total: number
  page: number
  limit: number
  totalPages: number
}

class TenantsService {
  /**
   * Get list of all companies (tenants)
   * READ-ONLY operation
   */
  async getTenants(params?: TenantsListParams): Promise<TenantsListResponse> {
    try {
      const response = await apiClient.getTenants(params)
      return response
    } catch (error) {
      console.error('Error fetching tenants:', error)
      throw error
    }
  }

  /**
   * Get a single company by ID
   * READ-ONLY operation
   */
  async getTenantById(id: string): Promise<Tenant> {
    try {
      const response = await apiClient.getTenant(id)
      return response.data || response
    } catch (error) {
      console.error(`Error fetching tenant ${id}:`, error)
      throw error
    }
  }

  /**
   * Create a new company (tenant)
   * Platform Admin operation
   */
  async createTenant(payload: CreateTenantPayload): Promise<Tenant> {
    try {
      const response = await apiClient.createTenant(payload)
      return response.data || response
    } catch (error) {
      console.error('Error creating tenant:', error)
      throw error
    }
  }

  /**
   * Suspend a company
   * Platform Admin operation
   */
  async suspendTenant(id: string): Promise<void> {
    try {
      await apiClient.suspendTenant(id)
    } catch (error) {
      console.error(`Error suspending tenant ${id}:`, error)
      throw error
    }
  }

  /**
   * Delete a company
   * Platform Admin operation
   */
  async deleteTenant(id: string): Promise<void> {
    try {
      await apiClient.deleteTenant(id)
    } catch (error) {
      console.error(`Error deleting tenant ${id}:`, error)
      throw error
    }
  }

  /**
   * Get company usage data
   * READ-ONLY operation
   */
  async getTenantUsage(companyId: string): Promise<any> {
    try {
      // TODO: Implement API call when backend endpoint is available
      // For now, return mock data structure
      return {
        storage: { used: 0, limit: 0, unit: 'GB' },
        apiCalls: { current: 0, limit: 0, period: 'month' },
        users: { active: 0, total: 0, limit: 0 },
        documents: { count: 0, limit: 0 }
      }
    } catch (error) {
      console.error(`Error fetching usage for company ${companyId}:`, error)
      throw error
    }
  }

  /**
   * Get company resource limits
   * READ-ONLY operation
   */
  async getTenantLimits(companyId: string): Promise<any> {
    try {
      // TODO: Implement API call when backend endpoint is available
      // For now, return mock data structure
      return {
        storage: { limit: 0, unit: 'GB', plan: '' },
        users: { limit: 0, plan: '' },
        apiCalls: { limit: 0, period: 'month', plan: '' },
        documents: { limit: 0, plan: '' },
        modules: [],
        features: {}
      }
    } catch (error) {
      console.error(`Error fetching limits for company ${companyId}:`, error)
      throw error
    }
  }

  /**
   * Get company billing data
   * READ-ONLY operation
   */
  async getTenantBilling(companyId: string): Promise<any> {
    try {
      // TODO: Implement API call when backend endpoint is available
      // For now, return mock data structure
      return {
        currentPlan: { name: '', price: 0, currency: '', billingCycle: 'monthly', nextBillingDate: '' },
        paymentMethod: { type: '', last4: '', expiryDate: '' },
        invoices: [],
        totalRevenue: 0,
        lifetimeValue: 0
      }
    } catch (error) {
      console.error(`Error fetching billing for company ${companyId}:`, error)
      throw error
    }
  }
}

export const tenantsService = new TenantsService()
