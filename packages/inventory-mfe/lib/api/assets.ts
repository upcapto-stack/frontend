// Asset Management API Service
import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'

export interface Asset {
  id: string
  name: string
  description?: string
  category: string
  condition: 'Excellent' | 'Good' | 'Fair' | 'Poor'
  status: 'Available' | 'Assigned' | 'Maintenance' | 'Retired'
  assignedTo?: string
  location: string
  department: string
  purchaseDate: string
  purchasePrice: number
  serialNumber: string
  warrantyUntil?: string
  supplier?: string
  brand?: string
  model?: string
  color?: string
  material?: string
  createdAt: string
  updatedAt: string
}

export interface AssetAssignment {
  id: string
  assetId: string
  employeeId: string
  employeeName: string
  department: string
  assignmentDate: string
  expectedReturn?: string
  purpose: string
  notes?: string
  status: 'active' | 'returned' | 'overdue'
  returnedDate?: string
  createdAt: string
}

export interface MaintenanceRecord {
  id: string
  assetId: string
  assetName: string
  type: string
  description: string
  scheduledDate: string
  completedDate?: string
  cost: number
  status: 'scheduled' | 'in-progress' | 'completed' | 'overdue'
  priority: 'low' | 'medium' | 'high' | 'critical'
  technician?: string
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface AssetReport {
  totalAssets: number
  availableAssets: number
  assignedAssets: number
  maintenanceAssets: number
  retiredAssets: number
  totalValue: number
  averageAge: number
  utilizationRate: number
  categoryBreakdown: Array<{
    category: string
    count: number
    value: number
  }>
  locationBreakdown: Array<{
    location: string
    count: number
    value: number
  }>
  statusBreakdown: Array<{
    status: string
    count: number
    percentage: number
  }>
  monthlyTrends: Array<{
    month: string
    assets: number
    value: number
  }>
}

class AssetsAPI {
  private baseUrl: string

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api'
  }

  // Asset CRUD Operations
  async getAssets(params?: {
    page?: number
    limit?: number
    search?: string
    category?: string
    status?: string
    condition?: string
    location?: string
    brand?: string
    assignedTo?: string
    dateFrom?: string
    dateTo?: string
    priceFrom?: number
    priceTo?: number
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
  }): Promise<{ assets: Asset[]; total: number; page: number; limit: number }> {
    const queryParams = new URLSearchParams()
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value.toString())
        }
      })
    }

    const response = await fetchWithBrowserAuth(`${this.baseUrl}/assets?${queryParams}`)
    if (!response.ok) {
      throw new Error(`Failed to fetch assets: ${response.statusText}`)
    }
    return response.json()
  }

  async getAsset(id: string): Promise<Asset> {
    const response = await fetchWithBrowserAuth(`${this.baseUrl}/assets/${id}`)
    if (!response.ok) {
      throw new Error(`Failed to fetch asset: ${response.statusText}`)
    }
    return response.json()
  }

  async createAsset(asset: Omit<Asset, 'id' | 'createdAt' | 'updatedAt'>): Promise<Asset> {
    const response = await fetchWithBrowserAuth(`${this.baseUrl}/assets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(asset),
    })
    if (!response.ok) {
      throw new Error(`Failed to create asset: ${response.statusText}`)
    }
    return response.json()
  }

  async updateAsset(id: string, asset: Partial<Asset>): Promise<Asset> {
    const response = await fetchWithBrowserAuth(`${this.baseUrl}/assets/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(asset),
    })
    if (!response.ok) {
      throw new Error(`Failed to update asset: ${response.statusText}`)
    }
    return response.json()
  }

  async deleteAsset(id: string): Promise<void> {
    const response = await fetchWithBrowserAuth(`${this.baseUrl}/assets/${id}`, {
      method: 'DELETE',
    })
    if (!response.ok) {
      throw new Error(`Failed to delete asset: ${response.statusText}`)
    }
  }

  // Asset Assignment Operations
  async getAssetAssignments(assetId?: string): Promise<AssetAssignment[]> {
    const url = assetId 
      ? `${this.baseUrl}/assets/${assetId}/assignments`
      : `${this.baseUrl}/asset-assignments`
    
    const response = await fetchWithBrowserAuth(url)
    if (!response.ok) {
      throw new Error(`Failed to fetch assignments: ${response.statusText}`)
    }
    return response.json()
  }

  async assignAsset(assignment: Omit<AssetAssignment, 'id' | 'createdAt'>): Promise<AssetAssignment> {
    const response = await fetchWithBrowserAuth(`${this.baseUrl}/asset-assignments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(assignment),
    })
    if (!response.ok) {
      throw new Error(`Failed to assign asset: ${response.statusText}`)
    }
    return response.json()
  }

  async returnAsset(assignmentId: string, returnedDate: string, notes?: string): Promise<AssetAssignment> {
    const response = await fetchWithBrowserAuth(`${this.baseUrl}/asset-assignments/${assignmentId}/return`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ returnedDate, notes }),
    })
    if (!response.ok) {
      throw new Error(`Failed to return asset: ${response.statusText}`)
    }
    return response.json()
  }

  // Maintenance Operations
  async getMaintenanceRecords(assetId?: string): Promise<MaintenanceRecord[]> {
    const url = assetId 
      ? `${this.baseUrl}/assets/${assetId}/maintenance`
      : `${this.baseUrl}/maintenance-records`
    
    const response = await fetchWithBrowserAuth(url)
    if (!response.ok) {
      throw new Error(`Failed to fetch maintenance records: ${response.statusText}`)
    }
    return response.json()
  }

  async createMaintenanceRecord(record: Omit<MaintenanceRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<MaintenanceRecord> {
    const response = await fetchWithBrowserAuth(`${this.baseUrl}/maintenance-records`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(record),
    })
    if (!response.ok) {
      throw new Error(`Failed to create maintenance record: ${response.statusText}`)
    }
    return response.json()
  }

  async updateMaintenanceRecord(id: string, record: Partial<MaintenanceRecord>): Promise<MaintenanceRecord> {
    const response = await fetchWithBrowserAuth(`${this.baseUrl}/maintenance-records/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(record),
    })
    if (!response.ok) {
      throw new Error(`Failed to update maintenance record: ${response.statusText}`)
    }
    return response.json()
  }

  async deleteMaintenanceRecord(id: string): Promise<void> {
    const response = await fetchWithBrowserAuth(`${this.baseUrl}/maintenance-records/${id}`, {
      method: 'DELETE',
    })
    if (!response.ok) {
      throw new Error(`Failed to delete maintenance record: ${response.statusText}`)
    }
  }

  // Reporting Operations
  async getAssetReport(params?: {
    reportType?: string
    period?: string
    dateFrom?: string
    dateTo?: string
  }): Promise<AssetReport> {
    const queryParams = new URLSearchParams()
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value.toString())
        }
      })
    }

    const response = await fetchWithBrowserAuth(`${this.baseUrl}/assets/reports?${queryParams}`)
    if (!response.ok) {
      throw new Error(`Failed to fetch asset report: ${response.statusText}`)
    }
    return response.json()
  }

  async exportAssets(format: 'pdf' | 'excel' | 'csv', params?: any): Promise<Blob> {
    const queryParams = new URLSearchParams()
    queryParams.append('format', format)
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value.toString())
        }
      })
    }

    const response = await fetchWithBrowserAuth(`${this.baseUrl}/assets/export?${queryParams}`)
    if (!response.ok) {
      throw new Error(`Failed to export assets: ${response.statusText}`)
    }
    return response.blob()
  }

  // Utility Methods
  async getCategories(): Promise<string[]> {
    const response = await fetchWithBrowserAuth(`${this.baseUrl}/assets/categories`)
    if (!response.ok) {
      throw new Error(`Failed to fetch categories: ${response.statusText}`)
    }
    return response.json()
  }

  async getLocations(): Promise<string[]> {
    const response = await fetchWithBrowserAuth(`${this.baseUrl}/assets/locations`)
    if (!response.ok) {
      throw new Error(`Failed to fetch locations: ${response.statusText}`)
    }
    return response.json()
  }

  async getBrands(): Promise<string[]> {
    const response = await fetchWithBrowserAuth(`${this.baseUrl}/assets/brands`)
    if (!response.ok) {
      throw new Error(`Failed to fetch brands: ${response.statusText}`)
    }
    return response.json()
  }

  async getEmployees(): Promise<Array<{ id: string; name: string; department: string; currentAssets: number; assetLimit: number }>> {
    const response = await fetchWithBrowserAuth(`${this.baseUrl}/employees`)
    if (!response.ok) {
      throw new Error(`Failed to fetch employees: ${response.statusText}`)
    }
    return response.json()
  }

  async getTechnicians(): Promise<Array<{ id: string; name: string; specialization: string }>> {
    const response = await fetchWithBrowserAuth(`${this.baseUrl}/technicians`)
    if (!response.ok) {
      throw new Error(`Failed to fetch technicians: ${response.statusText}`)
    }
    return response.json()
  }
}

// Export singleton instance
export const assetsAPI = new AssetsAPI()
