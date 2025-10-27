"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  Eye,
  BarChart3,
  Calculator,
  Target,
  AlertTriangle,
  CheckCircle,
  Edit
} from 'lucide-react';

interface MarginMetrics {
  grossMargin: number;
  operatingMargin: number;
  netMargin: number;
  ebitdaMargin: number;
  grossProfit: number;
  operatingProfit: number;
  netProfit: number;
  ebitda: number;
  marginTrend: number;
  industryAverage: number;
  targetMargin: number;
  marginVariance: number;
}

interface MarginCalculation {
  item: string;
  amount: number;
  percentage: number;
}

interface MarginTrend {
  period: string;
  grossMargin: number;
  operatingMargin: number;
  netMargin: number;
}

const MarginCalculations = () => {
  const [metrics, setMetrics] = useState<MarginMetrics>({
    grossMargin: 65.9,
    operatingMargin: 45.9,
    netMargin: 36.8,
    ebitdaMargin: 48.2,
    grossProfit: 12200000,
    operatingProfit: 8500000,
    netProfit: 6800000,
    ebitda: 8900000,
    marginTrend: 2.1,
    industryAverage: 58.5,
    targetMargin: 70.0,
    marginVariance: -4.1
  });

  const [marginCalculation, setMarginCalculation] = useState<MarginCalculation[]>([
    { item: 'Revenue', amount: 18500000, percentage: 100.0 },
    { item: 'Less: COGS', amount: 6300000, percentage: 34.1 },
    { item: '= Gross Profit', amount: 12200000, percentage: 65.9 },
    { item: 'Less: Operating Expenses', amount: 3700000, percentage: 20.0 },
    { item: '= Operating Profit', amount: 8500000, percentage: 45.9 },
    { item: 'Less: Interest', amount: 500000, percentage: 2.7 },
    { item: 'Less: Taxes', amount: 1200000, percentage: 6.5 },
    { item: '= Net Profit', amount: 6800000, percentage: 36.8 }
  ]);

  const [marginTrends, setMarginTrends] = useState<MarginTrend[]>([
    { period: 'Q4 2024', grossMargin: 65.9, operatingMargin: 45.9, netMargin: 36.8 },
    { period: 'Q3 2024', grossMargin: 64.2, operatingMargin: 44.1, netMargin: 35.2 },
    { period: 'Q2 2024', grossMargin: 63.8, operatingMargin: 43.5, netMargin: 34.8 },
    { period: 'Q1 2024', grossMargin: 62.1, operatingMargin: 42.8, netMargin: 33.9 }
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

  const getMarginColor = (margin: number, target: number) => {
    if (margin >= target) return 'text-green-600';
    if (margin >= target * 0.9) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getMarginIcon = (margin: number, target: number) => {
    if (margin >= target) return <CheckCircle className="h-4 w-4 text-green-500" />;
    if (margin >= target * 0.9) return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
    return <AlertTriangle className="h-4 w-4 text-red-500" />;
  };

  const getTrendIcon = (trend: number) => {
    if (trend > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (trend < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <AlertTriangle className="h-4 w-4 text-gray-500" />;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📈 Margin Calculations</h1>
          <p className="text-gray-600">Detailed margin analysis with trend tracking and industry comparison</p>
        </div>

        {/* Margin Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Gross Margin</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2">
                {formatPercentage(metrics.grossMargin)}
              </div>
              <div className="text-sm text-gray-600 mb-2">
                {formatCurrency(metrics.grossProfit)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Operating Margin</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600 mb-2">
                {formatPercentage(metrics.operatingMargin)}
              </div>
              <div className="text-sm text-gray-600 mb-2">
                {formatCurrency(metrics.operatingProfit)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Net Margin</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-indigo-600 mb-2">
                {formatPercentage(metrics.netMargin)}
              </div>
              <div className="text-sm text-gray-600 mb-2">
                {formatCurrency(metrics.netProfit)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">EBITDA Margin</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600 mb-2">
                {formatPercentage(metrics.ebitdaMargin)}
              </div>
              <div className="text-sm text-gray-600 mb-2">
                {formatCurrency(metrics.ebitda)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Margin Analysis Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Margin Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2 flex items-center">
                <TrendingUp className="h-5 w-5 mr-1" />
                +{formatPercentage(metrics.marginTrend)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Chart
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Industry Average</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-600 mb-2">
                {formatPercentage(metrics.industryAverage)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Target Margin</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600 mb-2">
                {formatPercentage(metrics.targetMargin)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Target className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Margin Variance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold mb-2 flex items-center ${getMarginColor(metrics.grossMargin, metrics.targetMargin)}`}>
                {getMarginIcon(metrics.grossMargin, metrics.targetMargin)}
                {formatPercentage(Math.abs(metrics.marginVariance))}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Analysis
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Margin Calculation Breakdown */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Margin Calculation Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {marginCalculation.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Calculator className="h-5 w-5 text-blue-500" />
                    <span className="font-medium text-gray-900">{item.item}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">
                      {formatCurrency(item.amount)}
                    </div>
                    <div className="text-sm text-gray-600">
                      {formatPercentage(item.percentage)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Margin Trends Table */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Margin Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Period</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Gross Margin</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Operating Margin</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Net Margin</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {marginTrends.map((trend, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{trend.period}</td>
                      <td className="py-3 px-4 text-green-600 font-medium">
                        {formatPercentage(trend.grossMargin)}
                      </td>
                      <td className="py-3 px-4 text-purple-600 font-medium">
                        {formatPercentage(trend.operatingMargin)}
                      </td>
                      <td className="py-3 px-4 text-indigo-600 font-medium">
                        {formatPercentage(trend.netMargin)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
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
    </div>
  );
};

export default MarginCalculations;
