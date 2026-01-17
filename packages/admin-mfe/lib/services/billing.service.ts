/**
 * Billing Service
 * 
 * Service layer for platform billing operations.
 * Platform Admin can only VIEW billing data (READ-ONLY).
 * Billing management is tenant-operational.
 */

import { apiClient } from '../api'

export interface BillingOverview {
  totalRevenue: number
  totalCompanies: number
  activeSubscriptions: number
  monthlyRecurringRevenue: number
  averageRevenuePerCompany: number
}

export interface CompanyBillingData {
  companyId: string
  currentPlan: {
    name: string
    price: number
    currency: string
    billingCycle: 'monthly' | 'yearly'
    nextBillingDate: string
  }
  paymentMethod: {
    type: string
    last4: string
    expiryDate: string
  }
  invoices: Array<{
    id: string
    date: string
    amount: number
    status: 'paid' | 'pending' | 'overdue'
    description: string
  }>
  totalRevenue: number
  lifetimeValue: number
}

class BillingService {
  /**
   * Get platform-wide billing overview
   * READ-ONLY operation
   */
  async getBillingOverview(): Promise<BillingOverview> {
    try {
      // TODO: Implement API call when backend endpoint is available
      // For now, return mock data structure
      return {
        totalRevenue: 0,
        totalCompanies: 0,
        activeSubscriptions: 0,
        monthlyRecurringRevenue: 0,
        averageRevenuePerCompany: 0
      }
    } catch (error) {
      console.error('Error fetching billing overview:', error)
      throw error
    }
  }

  /**
   * Get billing data for a specific company
   * READ-ONLY operation
   */
  async getCompanyBilling(companyId: string): Promise<CompanyBillingData> {
    try {
      // TODO: Implement API call when backend endpoint is available
      // For now, return mock data structure
      return {
        companyId,
        currentPlan: {
          name: '',
          price: 0,
          currency: 'INR',
          billingCycle: 'monthly',
          nextBillingDate: ''
        },
        paymentMethod: {
          type: '',
          last4: '',
          expiryDate: ''
        },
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

export const billingService = new BillingService()
