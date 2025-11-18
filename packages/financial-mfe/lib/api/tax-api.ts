// Tax Management API Services
// Comprehensive API layer for GST rates, HSN codes, and state management

export interface GSTRate {
  id: string;
  rateName: string;
  ratePercentage: number;
  rateType: 'CGST' | 'SGST' | 'IGST' | 'CESS';
  description?: string;
  applicableFrom: string;
  applicableTo?: string;
  isActive: boolean;
  isDefault: boolean;
  roundingMethod: 'round' | 'floor' | 'ceil';
  calculationMethod: 'percentage' | 'fixed';
  reverseCharge: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface HSNCode {
  id: string;
  hsnCode: string;
  description: string;
  chapter: string;
  category: string;
  gstRate: number;
  cessRate: number;
  applicableFrom: string;
  applicableTo?: string;
  keywords: string[];
  isActive: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface State {
  id: string;
  stateCode: string;
  stateName: string;
  fullName: string;
  region: 'North' | 'South' | 'East' | 'West' | 'Central' | 'Northeast';
  country: string;
  gstStateCode: string;
  isUnionTerritory: boolean;
  specialCategory: boolean;
  capital: string;
  language: string[];
  applicableFrom: string;
  isActive: boolean;
  notes?: string;
  taxConfiguration?: {
    standardRate: {
      cgst: number;
      sgst: number;
      igst: number;
      cess: number;
    };
    reducedRates: Array<{
      name: string;
      cgst: number;
      sgst: number;
      igst: number;
      cess: number;
    }>;
    specialProvisions: {
      reverseCharge: boolean;
      compositionScheme: boolean;
      eWayBill: boolean;
      tcs: boolean;
    };
  };
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface TaxCalculation {
  baseAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  cess: number;
  totalTax: number;
  totalAmount: number;
  taxType: 'intrastate' | 'interstate';
}

export interface TaxReport {
  id: string;
  title: string;
  type: 'gst' | 'hsn' | 'state' | 'compliance';
  period: string;
  totalAmount: number;
  taxCollected: number;
  status: 'completed' | 'pending' | 'error';
  generatedAt: string;
  parameters?: Record<string, any>;
}

// API Base Configuration
// API Configuration - use environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_FINANCE_API_URL || process.env.NEXT_PUBLIC_FINANCIAL_API_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net';
const FINANCE_API_URL = process.env.NEXT_PUBLIC_FINANCE_API_URL || process.env.NEXT_PUBLIC_FINANCIAL_API_URL || `${API_BASE_URL}/api/finance`;

class TaxAPIService {
  private baseURL: string;

  constructor() {
    this.baseURL = FINANCE_API_URL;
  }

  // Generic API call method
  private async apiCall<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    const response = await fetch(url, { ...defaultOptions, ...options });
    
    if (!response.ok) {
      throw new Error(`API call failed: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  // GST Rate Management APIs
  async getGSTRates(params?: {
    search?: string;
    type?: string;
    status?: string;
    page?: number;
    limit?: number;
  }): Promise<{ data: GSTRate[]; total: number; page: number; limit: number }> {
    const queryParams = new URLSearchParams();
    if (params?.search) queryParams.append('search', params.search);
    if (params?.type) queryParams.append('type', params.type);
    if (params?.status) queryParams.append('status', params.status);
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const endpoint = `/gst-rates${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return this.apiCall(endpoint);
  }

  async getGSTRate(id: string): Promise<GSTRate> {
    return this.apiCall(`/gst-rates/${id}`);
  }

  async createGSTRate(data: Omit<GSTRate, 'id' | 'createdAt' | 'updatedAt'>): Promise<GSTRate> {
    return this.apiCall('/gst-rates', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateGSTRate(id: string, data: Partial<GSTRate>): Promise<GSTRate> {
    return this.apiCall(`/gst-rates/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteGSTRate(id: string): Promise<void> {
    return this.apiCall(`/gst-rates/${id}`, {
      method: 'DELETE',
    });
  }

  async getActiveGSTRates(): Promise<GSTRate[]> {
    return this.apiCall('/gst-rates/active');
  }

  async getGSTRatesByType(type: string): Promise<GSTRate[]> {
    return this.apiCall(`/gst-rates/by-type/${type}`);
  }

  // HSN Code Management APIs
  async getHSNCodes(params?: {
    search?: string;
    category?: string;
    gstRate?: number;
    chapter?: string;
    page?: number;
    limit?: number;
  }): Promise<{ data: HSNCode[]; total: number; page: number; limit: number }> {
    const queryParams = new URLSearchParams();
    if (params?.search) queryParams.append('search', params.search);
    if (params?.category) queryParams.append('category', params.category);
    if (params?.gstRate !== undefined) queryParams.append('gstRate', params.gstRate.toString());
    if (params?.chapter) queryParams.append('chapter', params.chapter);
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const endpoint = `/hsn-codes${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return this.apiCall(endpoint);
  }

  async getHSNCode(id: string): Promise<HSNCode> {
    return this.apiCall(`/hsn-codes/${id}`);
  }

  async createHSNCode(data: Omit<HSNCode, 'id' | 'createdAt' | 'updatedAt'>): Promise<HSNCode> {
    return this.apiCall('/hsn-codes', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateHSNCode(id: string, data: Partial<HSNCode>): Promise<HSNCode> {
    return this.apiCall(`/hsn-codes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteHSNCode(id: string): Promise<void> {
    return this.apiCall(`/hsn-codes/${id}`, {
      method: 'DELETE',
    });
  }

  async searchHSNCodes(query: string): Promise<HSNCode[]> {
    return this.apiCall(`/hsn-codes/search?q=${encodeURIComponent(query)}`);
  }

  async getHSNCodesByChapter(chapter: string): Promise<HSNCode[]> {
    return this.apiCall(`/hsn-codes/by-chapter/${chapter}`);
  }

  async getHSNCodesByGSTRate(rate: number): Promise<HSNCode[]> {
    return this.apiCall(`/hsn-codes/by-gst-rate/${rate}`);
  }

  async importHSNCodes(file: File): Promise<{ imported: number; errors: number; details: string[] }> {
    const formData = new FormData();
    formData.append('file', file);
    
    return this.apiCall('/hsn-codes/import', {
      method: 'POST',
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
    });
  }

  // State Management APIs
  async getStates(params?: {
    search?: string;
    region?: string;
    isUnionTerritory?: boolean;
    page?: number;
    limit?: number;
  }): Promise<{ data: State[]; total: number; page: number; limit: number }> {
    const queryParams = new URLSearchParams();
    if (params?.search) queryParams.append('search', params.search);
    if (params?.region) queryParams.append('region', params.region);
    if (params?.isUnionTerritory !== undefined) queryParams.append('isUnionTerritory', params.isUnionTerritory.toString());
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const endpoint = `/states${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return this.apiCall(endpoint);
  }

  async getState(id: string): Promise<State> {
    return this.apiCall(`/states/${id}`);
  }

  async createState(data: Omit<State, 'id' | 'createdAt' | 'updatedAt'>): Promise<State> {
    return this.apiCall('/states', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateState(id: string, data: Partial<State>): Promise<State> {
    return this.apiCall(`/states/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteState(id: string): Promise<void> {
    return this.apiCall(`/states/${id}`, {
      method: 'DELETE',
    });
  }

  async getStatesByRegion(region: string): Promise<State[]> {
    return this.apiCall(`/states/by-region/${region}`);
  }

  async getUnionTerritories(): Promise<State[]> {
    return this.apiCall('/states/union-territories');
  }

  async searchStates(query: string): Promise<State[]> {
    return this.apiCall(`/states/search?q=${encodeURIComponent(query)}`);
  }

  async getStateTaxConfiguration(id: string): Promise<State['taxConfiguration']> {
    return this.apiCall(`/states/tax-config/${id}`);
  }

  async updateStateTaxConfiguration(id: string, config: State['taxConfiguration']): Promise<State> {
    return this.apiCall(`/states/tax-config/${id}`, {
      method: 'PUT',
      body: JSON.stringify(config),
    });
  }

  // Tax Calculation APIs
  async calculateTax(params: {
    productId: string;
    stateId: string;
    quantity: number;
    baseAmount?: number;
  }): Promise<TaxCalculation> {
    return this.apiCall('/tax/calculate', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  async calculateTaxByHSN(params: {
    hsnCode: string;
    stateId: string;
    quantity: number;
    baseAmount: number;
  }): Promise<TaxCalculation> {
    return this.apiCall('/tax/calculate-by-hsn', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  // Tax Reports APIs
  async getTaxReports(params?: {
    type?: string;
    period?: string;
    status?: string;
    page?: number;
    limit?: number;
  }): Promise<{ data: TaxReport[]; total: number; page: number; limit: number }> {
    const queryParams = new URLSearchParams();
    if (params?.type) queryParams.append('type', params.type);
    if (params?.period) queryParams.append('period', params.period);
    if (params?.status) queryParams.append('status', params.status);
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const endpoint = `/tax-reports${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return this.apiCall(endpoint);
  }

  async generateTaxReport(params: {
    type: string;
    period: string;
    parameters?: Record<string, any>;
  }): Promise<TaxReport> {
    return this.apiCall('/tax-reports/generate', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  async downloadTaxReport(id: string, format: 'pdf' | 'excel' | 'csv' = 'pdf'): Promise<Blob> {
    const response = await fetch(`${this.baseURL}/tax-reports/${id}/download?format=${format}`);
    
    if (!response.ok) {
      throw new Error(`Download failed: ${response.status} ${response.statusText}`);
    }

    return response.blob();
  }

  // Tax Integration APIs
  async getProductTaxConfiguration(productId: string): Promise<{
    product: any;
    hsnCode: HSNCode;
    applicableRates: GSTRate[];
    stateConfig: State;
  }> {
    return this.apiCall(`/tax/integration/product/${productId}`);
  }

  async updateProductTaxConfiguration(productId: string, config: {
    hsnCodeId: string;
    gstRateId: string;
    stateId: string;
  }): Promise<any> {
    return this.apiCall(`/tax/integration/product/${productId}`, {
      method: 'PUT',
      body: JSON.stringify(config),
    });
  }

  // Bulk Operations APIs
  async bulkUpdateGSTRates(updates: Array<{ id: string; data: Partial<GSTRate> }>): Promise<GSTRate[]> {
    return this.apiCall('/gst-rates/bulk-update', {
      method: 'PUT',
      body: JSON.stringify({ updates }),
    });
  }

  async bulkUpdateHSNCodes(updates: Array<{ id: string; data: Partial<HSNCode> }>): Promise<HSNCode[]> {
    return this.apiCall('/hsn-codes/bulk-update', {
      method: 'PUT',
      body: JSON.stringify({ updates }),
    });
  }

  async bulkUpdateStates(updates: Array<{ id: string; data: Partial<State> }>): Promise<State[]> {
    return this.apiCall('/states/bulk-update', {
      method: 'PUT',
      body: JSON.stringify({ updates }),
    });
  }

  // Analytics APIs
  async getTaxAnalytics(params?: {
    period?: string;
    type?: string;
    groupBy?: 'month' | 'quarter' | 'year' | 'state' | 'category';
  }): Promise<{
    summary: {
      totalSales: number;
      totalTax: number;
      cgst: number;
      sgst: number;
      igst: number;
      cess: number;
    };
    trends: Array<{
      period: string;
      sales: number;
      tax: number;
    }>;
    breakdown: Array<{
      category: string;
      amount: number;
      tax: number;
    }>;
  }> {
    const queryParams = new URLSearchParams();
    if (params?.period) queryParams.append('period', params.period);
    if (params?.type) queryParams.append('type', params.type);
    if (params?.groupBy) queryParams.append('groupBy', params.groupBy);

    const endpoint = `/tax/analytics${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return this.apiCall(endpoint);
  }

  // Compliance APIs
  async getComplianceStatus(): Promise<{
    gstRegistration: {
      status: 'active' | 'inactive' | 'pending';
      expiryDate?: string;
    };
    lastFiling: {
      date: string;
      period: string;
      status: 'filed' | 'pending' | 'overdue';
    };
    nextDue: {
      date: string;
      type: string;
      daysRemaining: number;
    };
    returnsFiled: {
      total: number;
      pending: number;
      overdue: number;
    };
  }> {
    return this.apiCall('/tax/compliance/status');
  }

  async getComplianceAlerts(): Promise<Array<{
    id: string;
    type: 'warning' | 'error' | 'info';
    title: string;
    description: string;
    dueDate?: string;
    priority: 'high' | 'medium' | 'low';
  }>> {
    return this.apiCall('/tax/compliance/alerts');
  }
}

// Export singleton instance
export const taxAPI = new TaxAPIService();

// Export types for external use
export type {
  GSTRate,
  HSNCode,
  State,
  TaxCalculation,
  TaxReport,
};

// Utility functions
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

export const formatPercentage = (value: number): string => {
  return `${value.toFixed(2)}%`;
};

export const formatDate = (date: string | Date): string => {
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));
};

export const formatDateTime = (date: string | Date): string => {
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};
