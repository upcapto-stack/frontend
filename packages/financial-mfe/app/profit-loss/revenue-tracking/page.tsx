"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign,
  ShoppingCart,
  Wrench,
  BarChart3,
  Download
} from 'lucide-react';

interface RevenueMetrics {
  grossSales: number;
  discounts: number;
  returns: number;
  netRevenue: number;
  productSales: number;
  serviceRevenue: number;
}

const RevenueTracking = () => {
  const [metrics, setMetrics] = useState<RevenueMetrics>({
    grossSales: 18500000,
    discounts: 1200000,
    returns: 450000,
    netRevenue: 16850000,
    productSales: 14500000,
    serviceRevenue: 2350000
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">💰 Revenue Tracking</h1>
          <p className="text-gray-600">Track revenue streams and sales performance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <DollarSign className="h-4 w-4 mr-2 text-green-500" />
                Gross Sales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.grossSales)}
              </div>
              <div className="flex items-center text-xs text-green-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                +12.5% from last period
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <ShoppingCart className="h-4 w-4 mr-2 text-blue-500" />
                Product Sales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.productSales)}
              </div>
              <div className="text-xs text-gray-500">78.4% of gross sales</div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Wrench className="h-4 w-4 mr-2 text-purple-500" />
                Service Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.serviceRevenue)}
              </div>
              <div className="text-xs text-gray-500">12.7% of gross sales</div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Discounts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600 mb-2">
                {formatCurrency(metrics.discounts)}
              </div>
              <div className="text-xs text-gray-500">6.5% of gross sales</div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Returns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600 mb-2">
                {formatCurrency(metrics.returns)}
              </div>
              <div className="text-xs text-gray-500">2.4% of gross sales</div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <BarChart3 className="h-4 w-4 mr-2 text-green-500" />
                Net Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2">
                {formatCurrency(metrics.netRevenue)}
              </div>
              <div className="flex items-center text-xs text-green-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                +15.2% from last period
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Revenue Breakdown</CardTitle>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-semibold text-gray-900">Gross Sales</div>
                  <div className="text-sm text-gray-500">Total sales before deductions</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">{formatCurrency(metrics.grossSales)}</div>
                  <div className="text-sm text-gray-500">100.0%</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                <div>
                  <div className="font-semibold text-red-900">Less: Discounts</div>
                  <div className="text-sm text-red-500">Customer discounts applied</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-red-600">{formatCurrency(metrics.discounts)}</div>
                  <div className="text-sm text-red-500">-6.5%</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                <div>
                  <div className="font-semibold text-red-900">Less: Returns</div>
                  <div className="text-sm text-red-500">Product/service returns</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-red-600">{formatCurrency(metrics.returns)}</div>
                  <div className="text-sm text-red-500">-2.4%</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border-2 border-green-500">
                <div>
                  <div className="font-bold text-green-900">Net Revenue</div>
                  <div className="text-sm text-green-700">Total revenue after deductions</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-green-600 text-xl">{formatCurrency(metrics.netRevenue)}</div>
                  <div className="text-sm text-green-700">91.1%</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RevenueTracking;





