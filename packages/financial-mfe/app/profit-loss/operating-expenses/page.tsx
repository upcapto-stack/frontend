"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Plus,
  Eye,
  Edit,
  BarChart3,
  Building,
  Users,
  Megaphone,
  Settings,
  AlertTriangle
} from 'lucide-react';

interface ExpenseMetrics {
  totalExpenses: number;
  adminExpenses: number;
  salesExpenses: number;
  otherExpenses: number;
  expensesPercentage: number;
  expenseGrowth: number;
  expenseEfficiency: number;
  budgetVariance: number;
}

interface ExpenseEntry {
  id: string;
  category: 'admin' | 'sales' | 'marketing' | 'other';
  amount: number;
  description: string;
  date: string;
  vendor: string;
}

interface ExpenseBreakdown {
  category: string;
  amount: number;
  percentage: number;
  growth: number;
  budget: number;
  variance: number;
}

const OperatingExpenses = () => {
  const [metrics, setMetrics] = useState<ExpenseMetrics>({
    totalExpenses: 3700000,
    adminExpenses: 1800000,
    salesExpenses: 1200000,
    otherExpenses: 700000,
    expensesPercentage: 20.0,
    expenseGrowth: 8.5,
    expenseEfficiency: 85.2,
    budgetVariance: -5.2
  });

  const [expenseEntries, setExpenseEntries] = useState<ExpenseEntry[]>([]);
  const [expenseBreakdown, setExpenseBreakdown] = useState<ExpenseBreakdown[]>([
    { category: 'Admin Expenses', amount: 1800000, percentage: 48.6, growth: 10.2, budget: 1900000, variance: -100000 },
    { category: 'Sales Expenses', amount: 1200000, percentage: 32.4, growth: 6.8, budget: 1300000, variance: -100000 },
    { category: 'Marketing', amount: 500000, percentage: 13.5, growth: 15.5, budget: 450000, variance: 50000 },
    { category: 'Other', amount: 200000, percentage: 5.4, growth: 2.1, budget: 250000, variance: -50000 }
  ]);

  const [newEntry, setNewEntry] = useState({
    category: '',
    amount: '',
    description: '',
    date: '',
    vendor: ''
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

  const handleAddExpense = () => {
    if (newEntry.category && newEntry.amount && newEntry.description && newEntry.date) {
      const entry: ExpenseEntry = {
        id: Date.now().toString(),
        category: newEntry.category as 'admin' | 'sales' | 'marketing' | 'other',
        amount: parseFloat(newEntry.amount),
        description: newEntry.description,
        date: newEntry.date,
        vendor: newEntry.vendor
      };
      
      setExpenseEntries([entry, ...expenseEntries]);
      setNewEntry({ category: '', amount: '', description: '', date: '', vendor: '' });
    }
  };

  const getExpenseCategoryIcon = (category: string) => {
    switch (category) {
      case 'admin':
        return <Building className="h-4 w-4 text-blue-500" />;
      case 'sales':
        return <Users className="h-4 w-4 text-green-500" />;
      case 'marketing':
        return <Megaphone className="h-4 w-4 text-purple-500" />;
      case 'other':
        return <Settings className="h-4 w-4 text-orange-500" />;
      default:
        return <DollarSign className="h-4 w-4 text-gray-500" />;
    }
  };

  const getVarianceColor = (variance: number) => {
    if (variance > 0) return 'text-red-600';
    if (variance < 0) return 'text-green-600';
    return 'text-gray-600';
  };

  const getVarianceIcon = (variance: number) => {
    if (variance > 0) return <TrendingUp className="h-4 w-4 text-red-500" />;
    if (variance < 0) return <TrendingDown className="h-4 w-4 text-green-500" />;
    return <AlertTriangle className="h-4 w-4 text-gray-500" />;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">💸 Operating Expenses Breakdown</h1>
          <p className="text-gray-600">Track and categorize all operating expenses with budget analysis</p>
        </div>

        {/* Expenses Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <DollarSign className="h-4 w-4 mr-2 text-blue-500" />
                Total Expenses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.totalExpenses)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Building className="h-4 w-4 mr-2 text-green-500" />
                Admin Expenses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.adminExpenses)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Users className="h-4 w-4 mr-2 text-purple-500" />
                Sales Expenses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.salesExpenses)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Settings className="h-4 w-4 mr-2 text-orange-500" />
                Other Expenses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.otherExpenses)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Expenses Analysis Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Expenses % of Sales</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600 mb-2">
                {formatPercentage(metrics.expensesPercentage)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Chart
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Expense Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600 mb-2 flex items-center">
                <TrendingUp className="h-5 w-5 mr-1" />
                +{formatPercentage(metrics.expenseGrowth)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <TrendingUp className="h-4 w-4 mr-2" />
                View Trend
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Expense Efficiency</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2">
                {formatPercentage(metrics.expenseEfficiency)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Analysis
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Budget Variance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold mb-2 flex items-center ${getVarianceColor(metrics.budgetVariance)}`}>
                {getVarianceIcon(metrics.budgetVariance)}
                {formatPercentage(Math.abs(metrics.budgetVariance))}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Add Expense Entry Form */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Add Expense Entry</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="expense-category">Expense Category</Label>
                <Select value={newEntry.category} onValueChange={(value) => setNewEntry({...newEntry, category: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select expense category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter expense amount"
                  value={newEntry.amount}
                  onChange={(e) => setNewEntry({...newEntry, amount: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={newEntry.date}
                  onChange={(e) => setNewEntry({...newEntry, date: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Enter expense description"
                  value={newEntry.description}
                  onChange={(e) => setNewEntry({...newEntry, description: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vendor">Vendor</Label>
                <Select value={newEntry.vendor} onValueChange={(value) => setNewEntry({...newEntry, vendor: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select vendor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vendor1">Vendor A</SelectItem>
                    <SelectItem value="vendor2">Vendor B</SelectItem>
                    <SelectItem value="vendor3">Vendor C</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button onClick={handleAddExpense} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Expense
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expenses Breakdown Table */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Expenses Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Category</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Amount</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Percentage</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Growth</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Budget</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Variance</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {expenseBreakdown.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{item.category}</td>
                      <td className="py-3 px-4 text-gray-900">{formatCurrency(item.amount)}</td>
                      <td className="py-3 px-4 text-gray-900">{formatPercentage(item.percentage)}</td>
                      <td className="py-3 px-4 text-green-600 flex items-center">
                        <TrendingUp className="h-4 w-4 mr-1" />
                        +{formatPercentage(item.growth)}
                      </td>
                      <td className="py-3 px-4 text-gray-900">{formatCurrency(item.budget)}</td>
                      <td className={`py-3 px-4 flex items-center ${getVarianceColor(item.variance)}`}>
                        {getVarianceIcon(item.variance)}
                        {formatCurrency(Math.abs(item.variance))}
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

export default OperatingExpenses;
