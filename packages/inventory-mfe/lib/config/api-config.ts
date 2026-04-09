import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'

/**
 * Centralized API Configuration
 * 
 * यह file सभी API URLs को manage करती है
 * बस .env file में NEXT_PUBLIC_INVENTORY_API_URL update करो और सब जगह automatically apply हो जाएगा
 * 
 * Usage:
 * - Environment variable set होने पर real API use होगी
 * - Environment variable नहीं होने पर automatically mock data use होगा
 */

/**
 * Construct Inventory API URL from base URL
 * All services use the same base URL: NEXT_PUBLIC_API_BASE_URL
 */
function getInventoryAPIUrl(): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
  if (!baseUrl) return ''
  
  // If base already includes /api, use it directly
  if (baseUrl.includes('/api')) {
    // If base ends with /api, append /inventory
    if (baseUrl.endsWith('/api')) {
      return `${baseUrl}/inventory`
    }
    // If base ends with /api/, append inventory
    if (baseUrl.endsWith('/api/')) {
      return `${baseUrl}inventory`
    }
    // Base has /api somewhere, append /inventory
    return `${baseUrl}/inventory`
  }
  
  // If base doesn't have /api, add it
  return `${baseUrl}/api/inventory`
}

// API Base URL - Environment variable से लो, नहीं तो mock mode
export const API_CONFIG = {
  // Main Inventory API URL - constructed from base URL
  INVENTORY_API_BASE_URL: getInventoryAPIUrl(),
  
  // Internal Next.js API routes (for mock data)
  INTERNAL_API_BASE_URL: '/api/inventory',
  
  // API Timeout
  TIMEOUT: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000', 10),
  
  // Whether to use real API or mock data
  USE_REAL_API: !!(process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL),
  
  // Check if API is available
  isApiAvailable(): boolean {
    return this.USE_REAL_API && !!this.INVENTORY_API_BASE_URL;
  },
  
  // Get the appropriate base URL
  getBaseUrl(): string {
    return this.isApiAvailable() 
      ? this.INVENTORY_API_BASE_URL 
      : this.INTERNAL_API_BASE_URL;
  }
};

// Helper function to check API health
export async function checkApiHealth(): Promise<boolean> {
  if (!API_CONFIG.isApiAvailable()) {
    return false;
  }
  
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
    
    const response = await fetchWithBrowserAuth(`${API_CONFIG.INVENTORY_API_BASE_URL}/health`, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    clearTimeout(timeoutId);
    return response.ok;
  } catch (error) {
    return false;
  }
}

// API Request wrapper with automatic fallback to mock data
export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const baseUrl = API_CONFIG.getBaseUrl();
  const url = `${baseUrl}${endpoint}`;
  const isDelete = options.method === 'DELETE';
  const isPost = options.method === 'POST';
  const isPut = options.method === 'PUT' || options.method === 'PATCH';
  
  try {
    // Try real API first if available
    if (API_CONFIG.isApiAvailable()) {
      try {
        // Add timeout handling for fetch
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
        
        const response = await fetchWithBrowserAuth(url, {
          ...options,
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            ...options.headers,
          },
        });
        
        clearTimeout(timeoutId);
        
        // For DELETE, return success even if no content
        if (response.ok || (isDelete && response.status === 204)) {
          if (isDelete || response.status === 204) {
            return { success: true } as T;
          }
          return await response.json();
        }
        
        // If API returns error status, fallback to mock
        // API error, falling back to mock data
      } catch (fetchError: unknown) {
        // Handle network errors, timeouts, and other fetch failures
        if (fetchError instanceof Error && fetchError.name === 'AbortError') {
          // Request aborted
        } else if (fetchError instanceof Error && (fetchError.message?.includes('Failed to fetch') || fetchError.name === 'TypeError')) {
          // Network error for ${endpoint}, falling back to mock data
        } else {
          }
        // Continue to fallback logic below
      }
    }
    
    // Fallback to internal mock API
    const internalUrl = `${API_CONFIG.INTERNAL_API_BASE_URL}${endpoint}`;
    
    // For DELETE/PUT/POST, just return success for mock
    if (isDelete || isPost || isPut) {
      return { success: true, message: 'Operation completed (mock mode)' } as T;
    }
    
    const response = await fetchWithBrowserAuth(internalUrl, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch from ${internalUrl}`);
    }
    
    return await response.json();
  } catch (error: any) {
    // Only log non-network errors to avoid spam
    if (!error?.message?.includes('Failed to fetch') && error?.name !== 'TypeError') {
      console.error(`Error in apiRequest for ${endpoint}:`, error);
    }
    
    // For DELETE/PUT/POST operations, return success
    if (isDelete || isPost || isPut) {
      return { success: true } as T;
    }
    
    // Final fallback - return mock data directly
    return getMockData(endpoint) as T;
  }
}

// Mock data for different endpoints
function getMockData(endpoint: string): any {
  if (endpoint.includes('/analytics')) {
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return {
      stockLevels: { inStock: 1250, lowStock: 45, outOfStock: 55, total: 1350 },
      categoryDistribution: [
        { category: 'Electronics', count: 520, percentage: 38.5, value: 2250000 },
        { category: 'Furniture', count: 410, percentage: 30.4, value: 1450000 },
        { category: 'Accessories', count: 420, percentage: 31.1, value: 820000 },
      ],
      movementTrends: months.map((m, i) => ({ 
        month: m, 
        incoming: 200 + (i*7)%60, 
        outgoing: 180 + (i*9)%50, 
        net: 20 + (i%5) 
      })),
      valueAnalysis: { 
        totalValue: 45200000, 
        averageValue: 33500, 
        topValueItems: 42, 
        valueGrowth: 12.4 
      },
      locationAnalysis: [
        { location: 'Warehouse A', items: 520, value: 1800000, utilization: 78 },
        { location: 'Warehouse B', items: 430, value: 1500000, utilization: 72 },
        { location: 'Warehouse C', items: 400, value: 1220000, utilization: 64 },
      ],
      supplierPerformance: [
        { 
          supplier: 'ABC Supplies', 
          items: 340, 
          value: 920000, 
          rating: 4.6, 
          lastDelivery: new Date().toISOString() 
        },
        { 
          supplier: 'Global Traders', 
          items: 280, 
          value: 740000, 
          rating: 4.2, 
          lastDelivery: new Date(Date.now()-86400000*3).toISOString() 
        },
        { 
          supplier: 'NextGen', 
          items: 220, 
          value: 620000, 
          rating: 4.0, 
          lastDelivery: new Date(Date.now()-86400000*7).toISOString() 
        },
      ],
    };
  }
  
  // Handle individual item endpoint (e.g., /items/INV-1001)
  if (endpoint.match(/\/items\/[^\/]+$/)) {
    const itemIdMatch = endpoint.match(/\/items\/(.+)$/);
    const itemId = itemIdMatch ? itemIdMatch[1] : null;
    
    // Extract index from item ID if it follows the pattern INV-XXXX
    let itemIndex = 0;
    if (itemId) {
      const idMatch = itemId.match(/INV-(\d+)/);
      if (idMatch) {
        itemIndex = parseInt(idMatch[1]) - 1000;
      } else {
        // If ID doesn't match pattern, use a hash or random index
        itemIndex = Math.abs(itemId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % 50;
      }
    }
    
    return {
      id: itemId || `INV-${1000 + itemIndex}`,
      sku: `SKU-${1000 + itemIndex}`,
      name: `Product ${itemIndex + 1}`,
      description: 'High quality item',
      category: ['Electronics', 'Furniture', 'Accessories'][itemIndex % 3],
      subcategory: ['Laptops', 'Chairs', 'Cables'][itemIndex % 3],
      brand: ['Dell', 'Ikea', 'Belkin'][itemIndex % 3],
      model: `M-${itemIndex + 1}`,
      productType: ['Finished', 'Component'][itemIndex % 2],
      variant: ['Red', 'Blue', 'Green'][itemIndex % 3],
      currentStock: Math.floor(Math.random() * 200),
      minStock: 25,
      maxStock: 300,
      reorderLevel: 30,
      reorderQty: 50,
      unit: 'pcs',
      location: ['WH-A', 'WH-B', 'WH-C'][itemIndex % 3],
      bin: `B-${(itemIndex % 20) + 1}`,
      unitPrice: 1500 + itemIndex * 10,
      costPrice: 1200 + itemIndex * 8,
      taxRate: 18,
      currency: 'INR',
      supplier: ['ABC Supplies', 'Global Traders', 'NextGen'][itemIndex % 3],
      status: ((): 'active' | 'inactive' | 'discontinued' => 
        (itemIndex % 15 === 0 ? 'inactive' : itemIndex % 22 === 0 ? 'discontinued' : 'active'))(),
      lastUpdated: new Date().toISOString(),
      createdBy: 'demo.user'
    };
  }
  
  // Handle list of items endpoint
  if (endpoint.includes('/items')) {
    return Array.from({ length: 50 }).map((_, i) => ({
      id: `INV-${1000 + i}`,
      sku: `SKU-${1000 + i}`,
      name: `Product ${i + 1}`,
      description: 'High quality item',
      category: ['Electronics', 'Furniture', 'Accessories'][i % 3],
      subcategory: ['Laptops', 'Chairs', 'Cables'][i % 3],
      brand: ['Dell', 'Ikea', 'Belkin'][i % 3],
      model: `M-${i + 1}`,
      productType: ['Finished', 'Component'][i % 2],
      variant: ['Red', 'Blue', 'Green'][i % 3],
      currentStock: Math.floor(Math.random() * 200),
      minStock: 25,
      maxStock: 300,
      reorderLevel: 30,
      reorderQty: 50,
      unit: 'pcs',
      location: ['WH-A', 'WH-B', 'WH-C'][i % 3],
      bin: `B-${(i % 20) + 1}`,
      unitPrice: 1500 + i * 10,
      costPrice: 1200 + i * 8,
      taxRate: 18,
      currency: 'INR',
      supplier: ['ABC Supplies', 'Global Traders', 'NextGen'][i % 3],
      status: ((): 'active' | 'inactive' | 'discontinued' => 
        (i % 15 === 0 ? 'inactive' : i % 22 === 0 ? 'discontinued' : 'active'))(),
      lastUpdated: new Date().toISOString(),
      createdBy: 'demo.user'
    }));
  }
  
  // Default empty response
  return {};
}

export default API_CONFIG;

