"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Calculator, 
  BarChart3, 
  Settings,
  Plus,
  Eye,
  Download,
  Mail,
  Printer
} from 'lucide-react';

interface PLMetrics {
  totalRevenue: number;
  grossProfit: number;
  operatingProfit: number;
  netProfit: number;
  grossMargin: number;
  operatingMargin: number;
  netMargin: number;
  revenueGrowth: number;
}

interface PLUpdate {
  id: string;
  type: 'revenue' | 'cogs' | 'expense';
  amount: number;
  description: string;
  timestamp: string;
}

const ProfitLossDashboard = () => {
  const [metrics, setMetrics] = useState<PLMetrics>({
    totalRevenue: 18500000,
    grossProfit: 12200000,
    operatingProfit: 8500000,
    netProfit: 6800000,
    grossMargin: 65.9,
    operatingMargin: 45.9,
    netMargin: 36.8,
    revenueGrowth: 12.5
  });

  const [recentUpdates, setRecentUpdates] = useState<PLUpdate[]>([
    {
      id: '1',
      type: 'revenue',
      amount: 50000,
      description: 'Product Sales',
      timestamp: 'Today, 10:30 AM'
    },
    {
      id: '2',
      type: 'cogs',
      amount: 30000,
      description: 'Raw Materials',
      timestamp: 'Today, 09:15 AM'
    },
    {
      id: '3',
      type: 'expense',
      amount: 5000,
      description: 'Office Supplies',
      timestamp: 'Today, 08:45 AM'
    },
    {
      id: '4',
      type: 'revenue',
      amount: 25000,
      description: 'Service Revenue',
      timestamp: 'Yesterday, 16:20 PM'
    },
    {
      id: '5',
      type: 'cogs',
      amount: 15000,
      description: 'Labor Costs',
      timestamp: 'Yesterday, 14:30 PM'
    }
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  const getUpdateIcon = (type: string) => {
    switch (type) {
      case 'revenue':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'cogs':
        return <Calculator className="h-4 w-4 text-red-500" />;
      case 'expense':
        return <DollarSign className="h-4 w-4 text-orange-500" />;
      default:
        return <BarChart3 className="h-4 w-4 text-blue-500" />;
    }
  };

  const getUpdateColor = (type: string) => {
    switch (type) {
      case 'revenue':
        return 'text-green-600';
      case 'cogs':
        return 'text-red-600';
      case 'expense':
        return 'text-orange-600';
      default:
        return 'text-blue-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📊 P&L Dashboard</h1>
          <p className="text-gray-600">Profit & Loss Overview with Revenue Tracking, COGS Calculation & Margin Analysis</p>
        </div>

        {/* P&L Overview Cards */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">PROFIT & LOSS OVERVIEW</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-blue-50 border-l-4 border-blue-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                    <DollarSign className="h-4 w-4 mr-2 text-blue-500" />
                    Total Revenue
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 mb-2">
                    {formatCurrency(metrics.totalRevenue)}
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-l-4 border-green-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                    <TrendingUp className="h-4 w-4 mr-2 text-green-500" />
                    Gross Profit
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 mb-2">
                    {formatCurrency(metrics.grossProfit)}
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-purple-50 border-l-4 border-purple-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                    <BarChart3 className="h-4 w-4 mr-2 text-purple-500" />
                    Operating Profit
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 mb-2">
                    {formatCurrency(metrics.operatingProfit)}
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-indigo-50 border-l-4 border-indigo-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                    <Calculator className="h-4 w-4 mr-2 text-indigo-500" />
                    Net Profit
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 mb-2">
                    {formatCurrency(metrics.netProfit)}
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Margin Cards */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">MARGIN ANALYSIS</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-green-50 border-l-4 border-green-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Gross Margin</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600 mb-2">
                    {formatPercentage(metrics.grossMargin)}
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Chart
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-purple-50 border-l-4 border-purple-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Operating Margin</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-600 mb-2">
                    {formatPercentage(metrics.operatingMargin)}
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Chart
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-indigo-50 border-l-4 border-indigo-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Net Margin</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-indigo-600 mb-2">
                    {formatPercentage(metrics.netMargin)}
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Chart
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-l-4 border-blue-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Revenue Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600 mb-2 flex items-center">
                    <TrendingUp className="h-5 w-5 mr-1" />
                    +{formatPercentage(metrics.revenueGrowth)}
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    View Trend
                  </Button>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">QUICK ACTIONS</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button className="h-12 bg-blue-600 hover:bg-blue-700 text-white shadow-lg">
                <BarChart3 className="h-5 w-5 mr-2" />
                📊 Generate P&L
              </Button>
              <Button className="h-12 bg-green-600 hover:bg-green-700 text-white shadow-lg">
                <DollarSign className="h-5 w-5 mr-2" />
                💰 Revenue Analysis
              </Button>
              <Button className="h-12 bg-purple-600 hover:bg-purple-700 text-white shadow-lg">
                <TrendingUp className="h-5 w-5 mr-2" />
                📈 Margin Analysis
              </Button>
              <Button className="h-12 bg-gray-600 hover:bg-gray-700 text-white shadow-lg">
                <Settings className="h-5 w-5 mr-2" />
                ⚙️ Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent P&L Updates */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">RECENT P&L UPDATES</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentUpdates.map((update) => (
                <div key={update.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                  <div className="flex items-center space-x-3">
                    {getUpdateIcon(update.type)}
                    <div>
                      <div className={`font-medium ${getUpdateColor(update.type)}`}>
                        📅 {update.timestamp} - {update.type.charAt(0).toUpperCase() + update.type.slice(1)} Entry: {formatCurrency(update.amount)} ({update.description})
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="pt-4">
                <Button variant="outline" className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200">
                  VIEW ALL UPDATES
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProfitLossDashboard;
