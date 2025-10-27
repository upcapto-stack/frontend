'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  MapPin, 
  Clock, 
  Tag, 
  Package,
  Download,
  RefreshCw,
  Filter
} from 'lucide-react';

interface AnalyticsData {
  stockLevels: {
    inStock: number;
    lowStock: number;
    outOfStock: number;
    total: number;
  };
  categoryDistribution: {
    name: string;
    count: number;
    percentage: number;
    value: number;
  }[];
  movementTrends: {
    date: string;
    in: number;
    out: number;
    net: number;
  }[];
  valueAnalysis: {
    totalValue: number;
    averagePrice: number;
    topCategories: string[];
  };
}

export default function InventoryAnalytics() {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('30days');

  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    stockLevels: {
      inStock: 1250,
      lowStock: 45,
      outOfStock: 55,
      total: 1350
    },
    categoryDistribution: [
      { name: 'Electronics', count: 650, percentage: 48, value: 25000000 },
      { name: 'Furniture', count: 400, percentage: 30, value: 12000000 },
      { name: 'Stationery', count: 200, percentage: 15, value: 500000 },
      { name: 'Office Supplies', count: 100, percentage: 7, value: 200000 }
    ],
    movementTrends: [
      { date: '2024-01-01', in: 150, out: 120, net: 30 },
      { date: '2024-01-02', in: 200, out: 180, net: 20 },
      { date: '2024-01-03', in: 100, out: 150, net: -50 },
      { date: '2024-01-04', in: 300, out: 200, net: 100 },
      { date: '2024-01-05', in: 250, out: 220, net: 30 }
    ],
    valueAnalysis: {
      totalValue: 45200000,
      averagePrice: 33500,
      topCategories: ['Electronics', 'Furniture', 'IT Equipment']
    }
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStockLevelPercentage = (level: number) => {
    return ((level / analyticsData.stockLevels.total) * 100).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📈 Inventory Analytics</h1>
            <p className="text-gray-600 mt-2">Comprehensive analytics and insights for inventory management</p>
          </div>
          <div className="flex items-center space-x-4">
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="1year">Last Year</option>
            </select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Analytics Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>Analytics Dashboard</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="stock-levels">Stock Levels</TabsTrigger>
              <TabsTrigger value="movement-trends">Movement Trends</TabsTrigger>
              <TabsTrigger value="value-analysis">Value Analysis</TabsTrigger>
              <TabsTrigger value="category-analysis">Category Analysis</TabsTrigger>
              <TabsTrigger value="supplier-performance">Supplier Performance</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <div className="space-y-8">
                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Total Items</p>
                          <p className="text-2xl font-bold text-gray-900">{analyticsData.stockLevels.total.toLocaleString()}</p>
                        </div>
                        <Package className="h-8 w-8 text-blue-600" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Total Value</p>
                          <p className="text-2xl font-bold text-green-600">{formatCurrency(analyticsData.valueAnalysis.totalValue)}</p>
                        </div>
                        <DollarSign className="h-8 w-8 text-green-600" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Average Price</p>
                          <p className="text-2xl font-bold text-purple-600">{formatCurrency(analyticsData.valueAnalysis.averagePrice)}</p>
                        </div>
                        <TrendingUp className="h-8 w-8 text-purple-600" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Categories</p>
                          <p className="text-2xl font-bold text-orange-600">{analyticsData.categoryDistribution.length}</p>
                        </div>
                        <Tag className="h-8 w-8 text-orange-600" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Stock Level Overview */}
                <Card>
                  <CardHeader>
                    <CardTitle>Stock Level Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600 mb-2">
                          {analyticsData.stockLevels.inStock.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">In Stock</div>
                        <div className="text-xs text-gray-500">{getStockLevelPercentage(analyticsData.stockLevels.inStock)}%</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-yellow-600 mb-2">
                          {analyticsData.stockLevels.lowStock.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Low Stock</div>
                        <div className="text-xs text-gray-500">{getStockLevelPercentage(analyticsData.stockLevels.lowStock)}%</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-red-600 mb-2">
                          {analyticsData.stockLevels.outOfStock.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Out of Stock</div>
                        <div className="text-xs text-gray-500">{getStockLevelPercentage(analyticsData.stockLevels.outOfStock)}%</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Category Distribution */}
                <Card>
                  <CardHeader>
                    <CardTitle>Category Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {analyticsData.categoryDistribution.map((category, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-4 h-4 rounded-full bg-blue-600"></div>
                            <span className="font-medium">{category.name}</span>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className="text-sm text-gray-600">{category.count} items</span>
                            <span className="text-sm font-medium">{category.percentage}%</span>
                            <span className="text-sm font-medium text-green-600">{formatCurrency(category.value)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="stock-levels" className="mt-6">
              <div className="text-center py-12">
                <BarChart3 className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Stock Level Analysis</h3>
                <p className="text-gray-600">Detailed stock level charts and trends</p>
              </div>
            </TabsContent>

            <TabsContent value="movement-trends" className="mt-6">
              <div className="text-center py-12">
                <TrendingUp className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Movement Trends</h3>
                <p className="text-gray-600">Track inventory movement patterns over time</p>
              </div>
            </TabsContent>

            <TabsContent value="value-analysis" className="mt-6">
              <div className="text-center py-12">
                <DollarSign className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Value Analysis</h3>
                <p className="text-gray-600">Comprehensive financial analysis of inventory value</p>
              </div>
            </TabsContent>

            <TabsContent value="category-analysis" className="mt-6">
              <div className="text-center py-12">
                <Tag className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Category Analysis</h3>
                <p className="text-gray-600">Detailed breakdown by product categories</p>
              </div>
            </TabsContent>

            <TabsContent value="supplier-performance" className="mt-6">
              <div className="text-center py-12">
                <Package className="h-12 w-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Supplier Performance</h3>
                <p className="text-gray-600">Analyze supplier performance and delivery metrics</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Generate Report</h3>
                <p className="text-sm text-gray-600">Create detailed analytics reports</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Download className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Export Data</h3>
                <p className="text-sm text-gray-600">Export analytics data to Excel/PDF</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Schedule Reports</h3>
                <p className="text-sm text-gray-600">Set up automated report generation</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
