"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3,
  PieChart,
  Target,
  Download
} from 'lucide-react';

interface AnalyticsMetrics {
  revenueTrend: number;
  profitTrend: number;
  marginTrend: number;
  growthRate: number;
}

const PLAnalytics = () => {
  const [metrics, setMetrics] = useState<AnalyticsMetrics>({
    revenueTrend: 12.5,
    profitTrend: 15.8,
    marginTrend: 2.1,
    growthRate: 25.0
  });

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

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📈 P&L Analytics</h1>
          <p className="text-gray-600">Comprehensive profit & loss analytics and insights</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <TrendingUp className="h-4 w-4 mr-2 text-green-500" />
                Revenue Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2">
                {formatPercentage(metrics.revenueTrend)}
              </div>
              <div className="text-xs text-gray-500">Quarter over quarter</div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Target className="h-4 w-4 mr-2 text-blue-500" />
                Profit Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600 mb-2">
                {formatPercentage(metrics.profitTrend)}
              </div>
              <div className="text-xs text-gray-500">Profit growth rate</div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <BarChart3 className="h-4 w-4 mr-2 text-purple-500" />
                Margin Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600 mb-2">
                {formatPercentage(metrics.marginTrend)}
              </div>
              <div className="text-xs text-gray-500">Margin improvement</div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <PieChart className="h-4 w-4 mr-2 text-orange-500" />
                Growth Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600 mb-2">
                {formatPercentage(metrics.growthRate)}
              </div>
              <div className="text-xs text-gray-500">Year over year</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader>
              <CardTitle>Revenue Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">Total Revenue</span>
                    <span className="font-bold text-green-600">{formatCurrency(18500000)}</span>
                  </div>
                  <div className="flex items-center text-xs text-green-600">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +{formatPercentage(metrics.revenueTrend)} growth
                  </div>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">Gross Profit</span>
                    <span className="font-bold text-blue-600">{formatCurrency(12200000)}</span>
                  </div>
                  <div className="text-xs text-gray-500">65.9% margin</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader>
              <CardTitle>Profit Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">Operating Profit</span>
                    <span className="font-bold text-blue-600">{formatCurrency(8500000)}</span>
                  </div>
                  <div className="text-xs text-gray-500">45.9% margin</div>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">Net Profit</span>
                    <span className="font-bold text-purple-600">{formatCurrency(6800000)}</span>
                  </div>
                  <div className="flex items-center text-xs text-purple-600">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +{formatPercentage(metrics.profitTrend)} growth
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PLAnalytics;





