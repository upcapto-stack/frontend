"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign,
  Briefcase,
  Users,
  Building,
  Wifi,
  Download
} from 'lucide-react';

interface OperatingExpense {
  category: string;
  amount: number;
  percentage: number;
  trend: number;
  icon: any;
}

const OperatingExpenses = () => {
  const [expenses, setExpenses] = useState<OperatingExpense[]>([
    {
      category: 'Salaries & Wages',
      amount: 1800000,
      percentage: 48.6,
      trend: 5.2,
      icon: Users
    },
    {
      category: 'Rent & Utilities',
      amount: 450000,
      percentage: 12.2,
      trend: 2.1,
      icon: Building
    },
    {
      category: 'Marketing & Advertising',
      amount: 320000,
      percentage: 8.6,
      trend: -3.5,
      icon: Wifi
    },
    {
      category: 'Administrative Expenses',
      amount: 280000,
      percentage: 7.6,
      trend: 1.8,
      icon: Briefcase
    },
    {
      category: 'IT & Software',
      amount: 220000,
      percentage: 5.9,
      trend: 8.3,
      icon: Building
    },
    {
      category: 'Other Operating Expenses',
      amount: 270000,
      percentage: 7.3,
      trend: 0.5,
      icon: DollarSign
    }
  ]);

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📊 Operating Expenses</h1>
          <p className="text-gray-600">Track and analyze operating expenses</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Total Operating Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600 mb-2">
                {formatCurrency(totalExpenses)}
              </div>
              <div className="flex items-center text-xs text-gray-500">
                <DollarSign className="h-4 w-4 mr-1" />
                Total expenses this period
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Expense Ratio</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600 mb-2">
                {formatPercentage((totalExpenses / 18500000) * 100)}
              </div>
              <div className="text-xs text-gray-500">of total revenue</div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Average per Month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600 mb-2">
                {formatCurrency(totalExpenses / 12)}
              </div>
              <div className="text-xs text-gray-500">Monthly average</div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Expense Breakdown by Category</CardTitle>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {expenses.map((expense, index) => {
                const Icon = expense.icon;
                return (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <Icon className="h-6 w-6 text-blue-600" />
                      <div>
                        <div className="font-semibold text-gray-900">{expense.category}</div>
                        <div className="text-sm text-gray-500">{formatPercentage(expense.percentage)} of total</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900">{formatCurrency(expense.amount)}</div>
                      <div className="flex items-center text-xs">
                        {expense.trend > 0 ? (
                          <>
                            <TrendingUp className="h-3 w-3 text-red-500 mr-1" />
                            <span className="text-red-600">+{formatPercentage(expense.trend)}</span>
                          </>
                        ) : (
                          <>
                            <TrendingDown className="h-3 w-3 text-green-500 mr-1" />
                            <span className="text-green-600">{formatPercentage(expense.trend)}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border-2 border-red-500 mt-4">
                <div className="font-bold text-red-900">Total Operating Expenses</div>
                <div className="text-right">
                  <div className="font-bold text-red-600 text-xl">{formatCurrency(totalExpenses)}</div>
                  <div className="text-sm text-red-700">100.0%</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OperatingExpenses;





