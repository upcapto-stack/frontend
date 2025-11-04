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
              <div className="flex items-center text-xs">
                {getTrendIcon(metrics.marginTrend)}
                <span className="ml-1">{formatPercentage(Math.abs(metrics.marginTrend))} trend</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Operating Margin</CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold mb-2 ${getMarginColor(metrics.operatingMargin, metrics.targetMargin)}`}>
                {formatPercentage(metrics.operatingMargin)}
              </div>
              <div className="text-sm text-gray-600 mb-2">
                {formatCurrency(metrics.operatingProfit)}
              </div>
              <div className="flex items-center">
                {getMarginIcon(metrics.operatingMargin, metrics.targetMargin)}
                <span className="ml-2 text-xs text-gray-500">Target: {formatPercentage(metrics.targetMargin)}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Net Margin</CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold mb-2 ${getMarginColor(metrics.netMargin, metrics.targetMargin)}`}>
                {formatPercentage(metrics.netMargin)}
              </div>
              <div className="text-sm text-gray-600 mb-2">
                {formatCurrency(metrics.netProfit)}
              </div>
              <div className="flex items-center">
                {getMarginIcon(metrics.netMargin, metrics.targetMargin)}
                <span className="ml-2 text-xs text-gray-500">Industry: {formatPercentage(metrics.industryAverage)}</span>
              </div>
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
              <div className="text-xs text-gray-500">
                Variance: {formatPercentage(metrics.marginVariance)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Margin Calculation Table */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle>Margin Calculation Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {marginCalculation.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="font-semibold text-gray-900">{item.item}</div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">{formatCurrency(item.amount)}</div>
                      <div className="text-sm text-gray-500">{formatPercentage(item.percentage)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Margin Trends */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle>Margin Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {marginTrends.map((trend, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="font-semibold text-gray-900">{trend.period}</div>
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-xs text-gray-500">Gross</div>
                      <div className="font-semibold">{formatPercentage(trend.grossMargin)}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-gray-500">Operating</div>
                      <div className="font-semibold">{formatPercentage(trend.operatingMargin)}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-gray-500">Net</div>
                      <div className="font-semibold">{formatPercentage(trend.netMargin)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MarginCalculations;