// ERP API Integration Service
import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'

export interface ERPSystem {
  id: string
  name: string
  type: 'SAP' | 'Oracle' | 'Microsoft' | 'Custom'
  status: 'active' | 'inactive' | 'error'
  lastSync: string
  connectionString: string
  credentials: {
    username: string
    password: string
    server: string
    port: number
  }
}

export interface ERPSyncStatus {
  id: string
  systemId: string
  status: 'running' | 'completed' | 'failed' | 'pending'
  progress: number
  startTime: string
  endTime?: string
  recordsProcessed: number
  recordsTotal: number
  errors: number
  warnings: number
}

export interface ERPAgingData {
  id: string
  productId: string
  productName: string
  category: string
  currentStock: number
  agingDays: number
  agingCategory: 'current' | '30-60' | '60-90' | '90+'
  lastMovement: string
  storeId: string
  storeName: string
}

export interface ERPAnalytics {
  totalProducts: number
  totalStores: number
  syncSuccessRate: number
  averageAgingDays: number
  topCategories: Array<{
    category: string
    count: number
    percentage: number
  }>
  storePerformance: Array<{
    storeId: string
    storeName: string
    syncStatus: string
    lastSync: string
    errorCount: number
  }>
}

export interface ERPConfiguration {
  id: string
  systemName: string
  connectionSettings: {
    server: string
    port: number
    database: string
    timeout: number
    retryAttempts: number
  }
  syncSettings: {
    frequency: 'real-time' | 'hourly' | 'daily' | 'weekly'
    batchSize: number
    enableAutoSync: boolean
    syncOnStartup: boolean
  }
  fieldMappings: Array<{
    inventoryField: string
    erpField: string
    dataType: string
    required: boolean
    transformation?: string
  }>
  transformationRules: Array<{
    name: string
    sourceField: string
    targetField: string
    transformation: string
    description: string
  }>
}

export interface ERPErrorLog {
  id: string
  timestamp: string
  level: 'error' | 'warning' | 'info' | 'success'
  module: string
  operation: string
  message: string
  details: string
  status: 'resolved' | 'pending' | 'investigating'
  user: string
  system: string
}

// ERP API Service Class
export class ERPApiService {
  private baseUrl: string

  constructor(baseUrl: string = '/api/erp') {
    this.baseUrl = baseUrl
  }

  // ERP System Management
  async getERPSystems(): Promise<ERPSystem[]> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/systems`)
      if (!response.ok) throw new Error('Failed to fetch ERP systems')
      return await response.json()
    } catch (error) {
      console.error('Error fetching ERP systems:', error)
      throw error
    }
  }

  async getERPSystem(id: string): Promise<ERPSystem> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/systems/${id}`)
      if (!response.ok) throw new Error('Failed to fetch ERP system')
      return await response.json()
    } catch (error) {
      console.error('Error fetching ERP system:', error)
      throw error
    }
  }

  async createERPSystem(system: Omit<ERPSystem, 'id'>): Promise<ERPSystem> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/systems`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(system)
      })
      if (!response.ok) throw new Error('Failed to create ERP system')
      return await response.json()
    } catch (error) {
      console.error('Error creating ERP system:', error)
      throw error
    }
  }

  async updateERPSystem(id: string, system: Partial<ERPSystem>): Promise<ERPSystem> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/systems/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(system)
      })
      if (!response.ok) throw new Error('Failed to update ERP system')
      return await response.json()
    } catch (error) {
      console.error('Error updating ERP system:', error)
      throw error
    }
  }

  async deleteERPSystem(id: string): Promise<void> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/systems/${id}`, {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Failed to delete ERP system')
    } catch (error) {
      console.error('Error deleting ERP system:', error)
      throw error
    }
  }

  // Sync Status Management
  async getSyncStatus(): Promise<ERPSyncStatus[]> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/sync/status`)
      if (!response.ok) throw new Error('Failed to fetch sync status')
      return await response.json()
    } catch (error) {
      console.error('Error fetching sync status:', error)
      throw error
    }
  }

  async startSync(systemId: string): Promise<ERPSyncStatus> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/sync/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ systemId })
      })
      if (!response.ok) throw new Error('Failed to start sync')
      return await response.json()
    } catch (error) {
      console.error('Error starting sync:', error)
      throw error
    }
  }

  async stopSync(syncId: string): Promise<void> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/sync/${syncId}/stop`, {
        method: 'POST'
      })
      if (!response.ok) throw new Error('Failed to stop sync')
    } catch (error) {
      console.error('Error stopping sync:', error)
      throw error
    }
  }

  // Aging Analysis
  async getAgingData(storeId?: string): Promise<ERPAgingData[]> {
    try {
      const url = storeId ? `${this.baseUrl}/aging?storeId=${storeId}` : `${this.baseUrl}/aging`
      const response = await fetchWithBrowserAuth(url)
      if (!response.ok) throw new Error('Failed to fetch aging data')
      return await response.json()
    } catch (error) {
      console.error('Error fetching aging data:', error)
      throw error
    }
  }

  async getAgingSummary(): Promise<{
    totalProducts: number
    currentStock: number
    agingCategories: Array<{
      category: string
      count: number
      percentage: number
    }>
  }> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/aging/summary`)
      if (!response.ok) throw new Error('Failed to fetch aging summary')
      return await response.json()
    } catch (error) {
      console.error('Error fetching aging summary:', error)
      throw error
    }
  }

  // Analytics
  async getAnalytics(): Promise<ERPAnalytics> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/analytics`)
      if (!response.ok) throw new Error('Failed to fetch analytics')
      return await response.json()
    } catch (error) {
      console.error('Error fetching analytics:', error)
      throw error
    }
  }

  // Configuration
  async getConfiguration(): Promise<ERPConfiguration> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/configuration`)
      if (!response.ok) throw new Error('Failed to fetch configuration')
      return await response.json()
    } catch (error) {
      console.error('Error fetching configuration:', error)
      throw error
    }
  }

  async updateConfiguration(config: Partial<ERPConfiguration>): Promise<ERPConfiguration> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/configuration`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      })
      if (!response.ok) throw new Error('Failed to update configuration')
      return await response.json()
    } catch (error) {
      console.error('Error updating configuration:', error)
      throw error
    }
  }

  // Field Mapping
  async getFieldMappings(): Promise<Array<{
    inventoryField: string
    erpField: string
    dataType: string
    required: boolean
    transformation?: string
  }>> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/mapping/fields`)
      if (!response.ok) throw new Error('Failed to fetch field mappings')
      return await response.json()
    } catch (error) {
      console.error('Error fetching field mappings:', error)
      throw error
    }
  }

  async updateFieldMappings(mappings: Array<{
    inventoryField: string
    erpField: string
    dataType: string
    required: boolean
    transformation?: string
  }>): Promise<void> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/mapping/fields`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mappings)
      })
      if (!response.ok) throw new Error('Failed to update field mappings')
    } catch (error) {
      console.error('Error updating field mappings:', error)
      throw error
    }
  }

  async testMapping(): Promise<{
    success: boolean
    message: string
    testResults: Array<{
      field: string
      status: 'success' | 'error'
      message: string
    }>
  }> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/mapping/test`, {
        method: 'POST'
      })
      if (!response.ok) throw new Error('Failed to test mapping')
      return await response.json()
    } catch (error) {
      console.error('Error testing mapping:', error)
      throw error
    }
  }

  // Error Logs
  async getErrorLogs(filters?: {
    level?: string
    status?: string
    module?: string
    startDate?: string
    endDate?: string
  }): Promise<ERPErrorLog[]> {
    try {
      const params = new URLSearchParams()
      if (filters?.level) params.append('level', filters.level)
      if (filters?.status) params.append('status', filters.status)
      if (filters?.module) params.append('module', filters.module)
      if (filters?.startDate) params.append('startDate', filters.startDate)
      if (filters?.endDate) params.append('endDate', filters.endDate)

      const response = await fetchWithBrowserAuth(`${this.baseUrl}/logs?${params.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch error logs')
      return await response.json()
    } catch (error) {
      console.error('Error fetching error logs:', error)
      throw error
    }
  }

  async resolveErrorLog(logId: string): Promise<void> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/logs/${logId}/resolve`, {
        method: 'POST'
      })
      if (!response.ok) throw new Error('Failed to resolve error log')
    } catch (error) {
      console.error('Error resolving error log:', error)
      throw error
    }
  }

  async deleteErrorLog(logId: string): Promise<void> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/logs/${logId}`, {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Failed to delete error log')
    } catch (error) {
      console.error('Error deleting error log:', error)
      throw error
    }
  }

  async clearAllLogs(): Promise<void> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/logs/clear`, {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Failed to clear logs')
    } catch (error) {
      console.error('Error clearing logs:', error)
      throw error
    }
  }

  // Reports
  async generateAgingReport(storeId?: string, format: 'pdf' | 'excel' = 'pdf'): Promise<Blob> {
    try {
      const url = storeId ? `${this.baseUrl}/reports/aging?storeId=${storeId}&format=${format}` : `${this.baseUrl}/reports/aging?format=${format}`
      const response = await fetchWithBrowserAuth(url)
      if (!response.ok) throw new Error('Failed to generate aging report')
      return await response.blob()
    } catch (error) {
      console.error('Error generating aging report:', error)
      throw error
    }
  }

  async generateSyncReport(systemId: string, format: 'pdf' | 'excel' = 'pdf'): Promise<Blob> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/reports/sync?systemId=${systemId}&format=${format}`)
      if (!response.ok) throw new Error('Failed to generate sync report')
      return await response.blob()
    } catch (error) {
      console.error('Error generating sync report:', error)
      throw error
    }
  }

  // Health Check
  async healthCheck(): Promise<{
    status: 'healthy' | 'unhealthy'
    systems: Array<{
      id: string
      name: string
      status: 'connected' | 'disconnected' | 'error'
      lastCheck: string
    }>
  }> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/health`)
      if (!response.ok) throw new Error('Failed to check health')
      return await response.json()
    } catch (error) {
      console.error('Error checking health:', error)
      throw error
    }
  }
}

// Export singleton instance
export const erpApiService = new ERPApiService()
