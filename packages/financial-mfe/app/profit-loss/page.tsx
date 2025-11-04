"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import BackButton from '@/components/ui/back-button';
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Header */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <BackButton href="/financial" label="Back to Financial" />
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2 sm:gap-3">
                  📊 P&L Dashboard
                </h1>
              </div>
            </div>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
            Profit & Loss Overview with Revenue Tracking, COGS Calculation & Margin Analysis
          </p>
        </div>

        {/* P&L Overview Cards */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg mb-4 sm:mb-6 md:mb-8">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">PROFIT & LOSS OVERVIEW</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              <Card className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-600">
                <CardHeader className="pb-3">
                  <CardTitle className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center">
                    <DollarSign className="h-4 w-4 mr-2 text-blue-500 dark:text-blue-400" />
                    Total Revenue
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {formatCurrency(metrics.totalRevenue)}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-500 dark:border-indigo-600">
                <CardHeader className="pb-3">
                  <CardTitle className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center">
                    <Calculator className="h-4 w-4 mr-2 text-indigo-500 dark:text-indigo-400" />
                    Net Profit
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {formatCurrency(metrics.netProfit)}
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600">
                    <Eye className="h-4 w-4 mr-2" />
                    <span className="text-xs sm:text-sm">View Details</span>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Margin Cards */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg mb-4 sm:mb-6 md:mb-8">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">MARGIN ANALYSIS</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              <Card className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 dark:border-green-600">
                <CardHeader className="pb-3">
                  <CardTitle className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Gross Margin</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                    {formatPercentage(metrics.grossMargin)}
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    <span className="text-xs sm:text-sm">View Chart</span>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 dark:border-purple-600">
                <CardHeader className="pb-3">
                  <CardTitle className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Operating Margin</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                    {formatPercentage(metrics.operatingMargin)}
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    <span className="text-xs sm:text-sm">View Chart</span>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-500 dark:border-indigo-600">
                <CardHeader className="pb-3">
                  <CardTitle className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Net Margin</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                    {formatPercentage(metrics.netMargin)}
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    <span className="text-xs sm:text-sm">View Chart</span>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-600">
                <CardHeader className="pb-3">
                  <CardTitle className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Revenue Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2 flex items-center">
                    <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 mr-1" />
                    +{formatPercentage(metrics.revenueGrowth)}
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    <span className="text-xs sm:text-sm">View Trend</span>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg mb-4 sm:mb-6 md:mb-8">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">QUICK ACTIONS</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <Button className="h-10 sm:h-12 bg-blue-600 hover:bg-blue-700 text-white shadow-lg text-xs sm:text-sm">
                <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                📊 Generate P&L
              </Button>
              <Button className="h-10 sm:h-12 bg-green-600 hover:bg-green-700 text-white shadow-lg text-xs sm:text-sm">
                <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                💰 Revenue Analysis
              </Button>
              <Button className="h-10 sm:h-12 bg-purple-600 hover:bg-purple-700 text-white shadow-lg text-xs sm:text-sm">
                <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                📈 Margin Analysis
              </Button>
              <Button className="h-10 sm:h-12 bg-gray-600 hover:bg-gray-700 text-white shadow-lg text-xs sm:text-sm">
                <Settings className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                ⚙️ Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent P&L Updates */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">RECENT P&L UPDATES</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 sm:space-y-4">
              {recentUpdates.map((update) => (
                <div key={update.id} className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border-l-4 border-blue-500 dark:border-blue-600">
                  <div className="flex items-center space-x-2 sm:space-x-3 flex-1">
                    {getUpdateIcon(update.type)}
                    <div className="flex-1 min-w-0">
                      <div className={`text-xs sm:text-sm font-medium ${getUpdateColor(update.type)} dark:text-gray-300 break-words`}>
                        📅 {update.timestamp} - {update.type.charAt(0).toUpperCase() + update.type.slice(1)} Entry: {formatCurrency(update.amount)} ({update.description})
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="pt-3 sm:pt-4">
                <Button variant="outline" className="w-full bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-700 text-xs sm:text-sm">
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
