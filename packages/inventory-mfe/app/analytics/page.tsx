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

  const [analyticsData] = useState<AnalyticsData>({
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
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="stock">Stock</TabsTrigger>
          <TabsTrigger value="value">Value</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Items</CardTitle>
                <Package className="h-4 w-4 text-gray-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analyticsData.stockLevels.total}</div>
                <p className="text-xs text-gray-500">Across all categories</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">In Stock</CardTitle>
                <TrendingUp className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analyticsData.stockLevels.inStock}</div>
                <p className="text-xs text-gray-500">{getStockLevelPercentage(analyticsData.stockLevels.inStock)}% of total</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
                <Tag className="h-4 w-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analyticsData.stockLevels.lowStock}</div>
                <p className="text-xs text-gray-500">{getStockLevelPercentage(analyticsData.stockLevels.lowStock)}% of total</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
                <Clock className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analyticsData.stockLevels.outOfStock}</div>
                <p className="text-xs text-gray-500">{getStockLevelPercentage(analyticsData.stockLevels.outOfStock)}% of total</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="stock">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-4 w-4 mr-2" /> Stock Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-gray-600">Detailed stock analytics would appear here.</div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="value">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <DollarSign className="h-4 w-4 mr-2" /> Inventory Value
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(analyticsData.valueAnalysis.totalValue)}</div>
              <p className="text-sm text-gray-600">Average price: {formatCurrency(analyticsData.valueAnalysis.averagePrice)}</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-6 flex gap-2">
        <Button variant="secondary" className="flex items-center">
          <RefreshCw className="h-4 w-4 mr-2" /> Refresh
        </Button>
        <Button className="flex items-center">
          <Download className="h-4 w-4 mr-2" /> Export
        </Button>
      </div>
    </div>
  );
}










