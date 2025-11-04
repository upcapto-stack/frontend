/**
 * Analytics Service
 * 
 * यह service automatically:
 * 1. Real API try करती है अगर env variable set है
 * 2. अगर API fail हो या available नहीं है, तो mock data return करती है
 * 
 * Usage:
 * import { getAnalyticsData } from '@/lib/services/analytics-service';
 * const data = await getAnalyticsData();
 */

import { apiRequest } from '@/lib/config/api-config';

export interface AnalyticsData {
  stockLevels: {
    inStock: number;
    lowStock: number;
    outOfStock: number;
    total: number;
  };
  categoryDistribution: Array<{
    category: string;
    count: number;
    percentage: number;
    value: number;
  }>;
  movementTrends: Array<{
    month: string;
    incoming: number;
    outgoing: number;
    net: number;
  }>;
  valueAnalysis: {
    totalValue: number;
    averageValue: number;
    topValueItems: number;
    valueGrowth: number;
  };
  locationAnalysis: Array<{
    location: string;
    items: number;
    value: number;
    utilization: number;
  }>;
  supplierPerformance: Array<{
    supplier: string;
    items: number;
    value: number;
    rating: number;
    lastDelivery: string;
  }>;
}

/**
 * Fetch analytics data
 * Automatically uses real API if available, otherwise falls back to mock data
 */
export async function getAnalyticsData(): Promise<AnalyticsData> {
  try {
    const data = await apiRequest<AnalyticsData>('/analytics');
    
    // Transform API response if needed
    return {
      stockLevels: data.stockLevels || {
        inStock: 0,
        lowStock: 0,
        outOfStock: 0,
        total: 0,
      },
      categoryDistribution: data.categoryDistribution || [],
      movementTrends: data.movementTrends || [],
      valueAnalysis: data.valueAnalysis || {
        totalValue: 0,
        averageValue: 0,
        topValueItems: 0,
        valueGrowth: 0,
      },
      locationAnalysis: data.locationAnalysis || [],
      supplierPerformance: data.supplierPerformance || [],
    };
  } catch (error) {
    console.error('Error fetching analytics data:', error);
    // Return default mock data on error
    return getDefaultMockData();
  }
}

/**
 * Default mock data fallback
 */
function getDefaultMockData(): AnalyticsData {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  
  return {
    stockLevels: { 
      inStock: 1250, 
      lowStock: 45, 
      outOfStock: 55, 
      total: 1350 
    },
    categoryDistribution: [
      { category: 'Electronics', count: 520, percentage: 38.5, value: 22500000 },
      { category: 'Furniture', count: 410, percentage: 30.4, value: 14500000 },
      { category: 'Accessories', count: 420, percentage: 31.1, value: 8200000 },
      { category: 'Office Supplies', count: 100, percentage: 7.4, value: 2000000 },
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
      { location: 'Warehouse A', items: 520, value: 18000000, utilization: 78 },
      { location: 'Warehouse B', items: 430, value: 15000000, utilization: 72 },
      { location: 'Warehouse C', items: 400, value: 12200000, utilization: 64 },
    ],
    supplierPerformance: [
      { 
        supplier: 'ABC Supplies', 
        items: 340, 
        value: 9200000, 
        rating: 4.6, 
        lastDelivery: new Date().toISOString() 
      },
      { 
        supplier: 'Global Traders', 
        items: 280, 
        value: 7400000, 
        rating: 4.2, 
        lastDelivery: new Date(Date.now()-86400000*3).toISOString() 
      },
      { 
        supplier: 'NextGen', 
        items: 220, 
        value: 6200000, 
        rating: 4.0, 
        lastDelivery: new Date(Date.now()-86400000*7).toISOString() 
      },
    ],
  };
}

