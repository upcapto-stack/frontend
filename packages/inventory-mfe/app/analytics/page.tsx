'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  MapPin,
  Clock,
  Tag,
  Package,
  Download,
  RefreshCw,
  Filter,
  AlertTriangle,
  CheckCircle,
  XCircle,
  PieChart,
  LineChart,
  Activity,
  ShoppingCart,
  Users,
  Building,
  Star,
  Warehouse,
  ArrowRight,
  Calendar
} from 'lucide-react';
import { getAnalyticsData, type AnalyticsData } from '@/lib/services/analytics-service';
import { API_CONFIG } from '@/lib/config/api-config';

export default function InventoryAnalytics() {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('30days');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [isUsingMockData, setIsUsingMockData] = useState(false);

  // Fetch analytics data using centralized service
  const fetchAnalyticsData = async () => {
    try {
      setIsRefreshing(true);
      
      // Use centralized analytics service which automatically handles API/mock fallback
      const data = await getAnalyticsData();
      
      setAnalyticsData(data);
      setIsUsingMockData(!API_CONFIG.isApiAvailable());
    } catch (error) {
      console.error('Error fetching analytics:', error);
      // Service already handles fallback, but just in case
      setAnalyticsData(null);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAnalyticsData();
  }, [timeRange]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-IN').format(num);
  };

  const getStockLevelPercentage = (level: number, total: number) => {
    return total > 0 ? ((level / total) * 100).toFixed(1) : '0';
  };

  // Export analytics data to CSV
  const handleExport = async () => {
    if (!analyticsData) {
      alert('No data available to export');
      return;
    }

    setIsExporting(true);
    
    try {
      // Create CSV content
      let csvContent = 'Inventory Analytics Report\n\n';
      
      // Stock Levels
      csvContent += 'Stock Levels\n';
      csvContent += 'In Stock,' + analyticsData.stockLevels.inStock + '\n';
      csvContent += 'Low Stock,' + analyticsData.stockLevels.lowStock + '\n';
      csvContent += 'Out of Stock,' + analyticsData.stockLevels.outOfStock + '\n';
      csvContent += 'Total,' + analyticsData.stockLevels.total + '\n\n';
      
      // Value Analysis
      csvContent += 'Value Analysis\n';
      csvContent += 'Total Value,' + formatCurrency(analyticsData.valueAnalysis.totalValue).replace(/[₹,]/g, '') + '\n';
      csvContent += 'Average Value,' + formatCurrency(analyticsData.valueAnalysis.averageValue).replace(/[₹,]/g, '') + '\n';
      csvContent += 'Top Value Items,' + analyticsData.valueAnalysis.topValueItems + '\n';
      csvContent += 'Value Growth %,' + analyticsData.valueAnalysis.valueGrowth + '\n\n';
      
      // Category Distribution
      csvContent += 'Category Distribution\n';
      csvContent += 'Category,Count,Percentage,Value\n';
      analyticsData.categoryDistribution.forEach(cat => {
        csvContent += `${cat.category},${cat.count},${cat.percentage}%,${formatCurrency(cat.value).replace(/[₹,]/g, '')}\n`;
      });
      csvContent += '\n';
      
      // Location Analysis
      csvContent += 'Location Analysis\n';
      csvContent += 'Location,Items,Value,Utilization %\n';
      analyticsData.locationAnalysis.forEach(loc => {
        csvContent += `${loc.location},${loc.items},${formatCurrency(loc.value).replace(/[₹,]/g, '')},${loc.utilization}\n`;
      });
      csvContent += '\n';
      
      // Supplier Performance
      csvContent += 'Supplier Performance\n';
      csvContent += 'Supplier,Items,Value,Rating,Last Delivery\n';
      analyticsData.supplierPerformance.forEach(supp => {
        csvContent += `${supp.supplier},${supp.items},${formatCurrency(supp.value).replace(/[₹,]/g, '')},${supp.rating},${new Date(supp.lastDelivery).toLocaleDateString()}\n`;
      });
      csvContent += '\n';
      
      // Movement Trends
      csvContent += 'Movement Trends\n';
      csvContent += 'Month,Incoming,Outgoing,Net\n';
      analyticsData.movementTrends.forEach(trend => {
        csvContent += `${trend.month},${trend.incoming},${trend.outgoing},${trend.net}\n`;
      });
      
      // Create and download file
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `inventory-analytics-${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Show success toast (you can replace with a toast library later)
      console.log('✅ Analytics data exported successfully!');
    } catch (error) {
      console.error('Error exporting data:', error);
      alert('Failed to export data. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-8 w-8 text-red-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Failed to load analytics data</p>
          <Button onClick={fetchAnalyticsData} className="mt-4">Retry</Button>
        </div>
      </div>
    );
  }

  // Calculate max values for charts
  const maxMovement = Math.max(
    ...analyticsData.movementTrends.map(m => Math.max(m.incoming, m.outgoing)),
    1
  );

  const maxCategoryValue = Math.max(
    ...analyticsData.categoryDistribution.map(c => c.value),
    1
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              📊 Inventory Analytics
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Comprehensive analytics and insights for inventory management
              {isUsingMockData && (
                <span className="ml-2 px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs rounded">
                  Using Mock Data (Set NEXT_PUBLIC_INVENTORY_API_URL in .env for real API)
                </span>
              )}
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="1year">Last Year</option>
            </select>
            <Button
              variant="outline"
              onClick={fetchAnalyticsData}
              disabled={isRefreshing || !analyticsData}
              className="flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? 'Refreshing...' : 'Refresh'}
            </Button>
            <Button 
              onClick={handleExport} 
              disabled={isExporting || !analyticsData}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className={`h-4 w-4 ${isExporting ? 'animate-pulse' : ''}`} />
              {isExporting ? 'Exporting...' : 'Export'}
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-2">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'overview', label: 'Overview', icon: Activity },
            { id: 'stock', label: 'Stock Levels', icon: Package },
            { id: 'movement', label: 'Movement Trends', icon: LineChart },
            { id: 'value', label: 'Value Analysis', icon: DollarSign },
            { id: 'categories', label: 'Categories', icon: Tag },
            { id: 'locations', label: 'Locations', icon: MapPin },
            { id: 'suppliers', label: 'Suppliers', icon: Building }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              disabled={isLoading || !analyticsData}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                activeTab === id
                  ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 active:scale-95'
              }`}
              aria-label={`View ${label} analytics`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Items</CardTitle>
                <Package className="h-5 w-5 opacity-80" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{formatNumber(analyticsData.stockLevels.total)}</div>
                <p className="text-xs opacity-90 mt-1">Across all categories</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Value</CardTitle>
                <DollarSign className="h-5 w-5 opacity-80" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{formatCurrency(analyticsData.valueAnalysis.totalValue)}</div>
                <p className="text-xs opacity-90 mt-1">Inventory worth</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white border-0 shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
                <AlertTriangle className="h-5 w-5 opacity-80" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{analyticsData.stockLevels.lowStock}</div>
                <p className="text-xs opacity-90 mt-1">
                  {getStockLevelPercentage(analyticsData.stockLevels.lowStock, analyticsData.stockLevels.total)}% of total
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Value Growth</CardTitle>
                <TrendingUp className="h-5 w-5 opacity-80" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">+{analyticsData.valueAnalysis.valueGrowth}%</div>
                <p className="text-xs opacity-90 mt-1">Compared to last period</p>
              </CardContent>
            </Card>
          </div>

          {/* Stock Level Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Stock Level Distribution</CardTitle>
                <CardDescription>Current stock status breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="font-medium">In Stock</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{analyticsData.stockLevels.inStock}</div>
                      <div className="text-sm text-gray-500">
                        {getStockLevelPercentage(analyticsData.stockLevels.inStock, analyticsData.stockLevels.total)}%
                      </div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-green-600 h-3 rounded-full transition-all"
                      style={{
                        width: `${getStockLevelPercentage(analyticsData.stockLevels.inStock, analyticsData.stockLevels.total)}%`
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      <span className="font-medium">Low Stock</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{analyticsData.stockLevels.lowStock}</div>
                      <div className="text-sm text-gray-500">
                        {getStockLevelPercentage(analyticsData.stockLevels.lowStock, analyticsData.stockLevels.total)}%
                      </div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-yellow-600 h-3 rounded-full transition-all"
                      style={{
                        width: `${getStockLevelPercentage(analyticsData.stockLevels.lowStock, analyticsData.stockLevels.total)}%`
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <XCircle className="h-5 w-5 text-red-600" />
                      <span className="font-medium">Out of Stock</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{analyticsData.stockLevels.outOfStock}</div>
                      <div className="text-sm text-gray-500">
                        {getStockLevelPercentage(analyticsData.stockLevels.outOfStock, analyticsData.stockLevels.total)}%
                      </div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-red-600 h-3 rounded-full transition-all"
                      style={{
                        width: `${getStockLevelPercentage(analyticsData.stockLevels.outOfStock, analyticsData.stockLevels.total)}%`
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Statistics</CardTitle>
                <CardDescription>Key performance indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Average Item Value</span>
                    <span className="font-bold">{formatCurrency(analyticsData.valueAnalysis.averageValue)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Top Value Items</span>
                    <span className="font-bold">{analyticsData.valueAnalysis.topValueItems}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Categories</span>
                    <span className="font-bold">{analyticsData.categoryDistribution.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Locations</span>
                    <span className="font-bold">{analyticsData.locationAnalysis.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Active Suppliers</span>
                    <span className="font-bold">{analyticsData.supplierPerformance.length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Top Categories by Value</CardTitle>
              <CardDescription>Category-wise inventory distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.categoryDistribution
                  .sort((a, b) => b.value - a.value)
                  .slice(0, 5)
                  .map((category, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium">{category.category}</span>
                          <span className="text-sm font-bold text-gray-900 dark:text-white">
                            {formatCurrency(category.value)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all"
                              style={{ width: `${category.percentage}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-500 w-16 text-right">
                            {category.count} items ({category.percentage}%)
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Stock Levels Tab */}
      {activeTab === 'stock' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Stock Level Analysis</CardTitle>
              <CardDescription>Detailed breakdown of inventory stock levels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {[
                  { label: 'In Stock', value: analyticsData.stockLevels.inStock, colorClass: 'text-green-600', icon: CheckCircle },
                  { label: 'Low Stock', value: analyticsData.stockLevels.lowStock, colorClass: 'text-yellow-600', icon: AlertTriangle },
                  { label: 'Out of Stock', value: analyticsData.stockLevels.outOfStock, colorClass: 'text-red-600', icon: XCircle }
                ].map(({ label, value, colorClass, icon: Icon }) => (
                  <div key={label} className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <Icon className={`h-12 w-12 mx-auto mb-3 ${colorClass}`} />
                    <div className="text-3xl font-bold mb-2">{value}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{label}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {getStockLevelPercentage(value, analyticsData.stockLevels.total)}% of total
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Movement Trends Tab */}
      {activeTab === 'movement' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Inventory Movement Trends</CardTitle>
              <CardDescription>Incoming vs outgoing inventory over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {analyticsData.movementTrends.map((trend, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{trend.month}</span>
                      <span className={`font-bold ${trend.net >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        Net: {trend.net >= 0 ? '+' : ''}{trend.net}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex justify-between text-xs text-gray-600 mb-1">
                          <span>Incoming</span>
                          <span>{trend.incoming}</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                          <div
                            className="bg-blue-600 h-4 rounded-full transition-all"
                            style={{ width: `${(trend.incoming / maxMovement) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-gray-600 mb-1">
                          <span>Outgoing</span>
                          <span>{trend.outgoing}</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                          <div
                            className="bg-red-600 h-4 rounded-full transition-all"
                            style={{ width: `${(trend.outgoing / maxMovement) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Value Analysis Tab */}
      {activeTab === 'value' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Value Summary</CardTitle>
                <CardDescription>Inventory valuation details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg">
                    <div className="text-sm text-gray-600 dark:text-gray-400">Total Inventory Value</div>
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                      {formatCurrency(analyticsData.valueAnalysis.totalValue)}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Average Value</div>
                      <div className="text-xl font-bold">{formatCurrency(analyticsData.valueAnalysis.averageValue)}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Value Growth</div>
                      <div className="text-xl font-bold text-green-600">
                        +{analyticsData.valueAnalysis.valueGrowth}%
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Value Categories</CardTitle>
                <CardDescription>Categories contributing most value</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analyticsData.categoryDistribution
                    .sort((a, b) => b.value - a.value)
                    .slice(0, 5)
                    .map((category, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full" />
                          <span className="text-sm font-medium">{category.category}</span>
                        </div>
                        <span className="text-sm font-bold">{formatCurrency(category.value)}</span>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Categories Tab */}
      {activeTab === 'categories' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Category Distribution</CardTitle>
              <CardDescription>Complete breakdown of inventory by category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.categoryDistribution
                  .sort((a, b) => b.value - a.value)
                  .map((category, index) => (
                    <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                            {category.category.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold">{category.category}</div>
                            <div className="text-sm text-gray-500">{category.count} items</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg">{formatCurrency(category.value)}</div>
                          <div className="text-sm text-gray-500">{category.percentage}% of total</div>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all"
                          style={{ width: `${category.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Locations Tab */}
      {activeTab === 'locations' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Location Analysis</CardTitle>
              <CardDescription>Inventory distribution across locations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Location
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Items
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Value
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Utilization
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                    {analyticsData.locationAnalysis.map((location, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-blue-600" />
                            <span className="font-medium">{location.location}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {formatNumber(location.items)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          {formatCurrency(location.value)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2 max-w-[100px]">
                              <div
                                className={`h-2 rounded-full ${
                                  location.utilization >= 80
                                    ? 'bg-green-600'
                                    : location.utilization >= 50
                                    ? 'bg-yellow-600'
                                    : 'bg-red-600'
                                }`}
                                style={{ width: `${location.utilization}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium">{location.utilization}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Suppliers Tab */}
      {activeTab === 'suppliers' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Supplier Performance</CardTitle>
              <CardDescription>Analysis of supplier relationships and performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Supplier
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Items
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Value
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Rating
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Last Delivery
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                    {analyticsData.supplierPerformance.map((supplier, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <Building className="h-4 w-4 text-indigo-600" />
                            <span className="font-medium">{supplier.supplier}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {formatNumber(supplier.items)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          {formatCurrency(supplier.value)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="font-medium">{supplier.rating}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {new Date(supplier.lastDelivery).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
      </div>
      )}
    </div>
  );
}