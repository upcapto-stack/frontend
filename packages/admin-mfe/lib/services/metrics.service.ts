/**
 * Metrics Service
 * 
 * Service layer for platform metrics operations.
 * All operations are READ-ONLY.
 */

import { apiClient } from '../api'

export interface PlatformMetrics {
  totalRevenue: number
  totalUsers: number
  activeTenants: number
  systemUptime: number
  apiCalls: number
  storageUsed: number
  securityIncidents: number
  performanceScore: number
}

export interface SystemHealth {
  status: 'healthy' | 'degraded' | 'down'
  services: Array<{
    name: string
    status: 'up' | 'down' | 'degraded'
    responseTime?: number
  }>
  lastChecked: string
}

class MetricsService {
  private getAuthHeader(): string {
    let token: string | null = null
    if (typeof window !== 'undefined') {
      try {
        const { getAccessToken } = require('@etelios/shared/lib/auth/tokenManager')
        token = getAccessToken()
      } catch {
        token = localStorage.getItem('auth-token') || localStorage.getItem('access_token')
      }
    }
    return token ? `Bearer ${token}` : ''
  }
  /**
   * Get platform-wide metrics
   * READ-ONLY operation
   */
  async getPlatformMetrics(): Promise<PlatformMetrics> {
    try {
      const response = await apiClient.getPlatformMetrics()
      return response.data || response
    } catch (error) {
      console.error('Error fetching platform metrics:', error)
      throw error
    }
  }

  /**
   * Get system health status
   * READ-ONLY operation
   */
  async getSystemHealth(): Promise<SystemHealth> {
    try {
      // TODO: Implement API call when backend endpoint is available
      // For now, return mock data structure
      return {
        status: 'healthy',
        services: [],
        lastChecked: new Date().toISOString()
      }
    } catch (error) {
      console.error('Error fetching system health:', error)
      throw error
    }
  }

  /**
   * Get system alerts
   * READ-ONLY operation
   */
  async getSystemAlerts(): Promise<any[]> {
    try {
      // Use API client to fetch alerts
      const response = await fetch('/api/system/alerts', {
        headers: {
          'Authorization': this.getAuthHeader()
        }
      })
      if (response.ok) {
        const data = await response.json()
        return data.data || []
      }
      return []
    } catch (error) {
      console.error('Error fetching system alerts:', error)
      return []
    }
  }

  /**
   * Get recent activities
   * READ-ONLY operation
   */
  async getRecentActivities(limit: number = 10): Promise<any[]> {
    try {
      // Use API client to fetch activities
      const response = await fetch('/api/activities', {
        headers: {
          'Authorization': this.getAuthHeader()
        }
      })
      if (response.ok) {
        const data = await response.json()
        return (data.data || []).slice(0, limit)
      }
      return []
    } catch (error) {
      console.error('Error fetching recent activities:', error)
      return []
    }
  }
}

export const metricsService = new MetricsService()
