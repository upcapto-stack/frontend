'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  TrendingUp,
  BarChart3,
  PieChart,
  Download,
  Filter,
  Calendar,
  Building2,
  Users,
  DollarSign,
  Target,
  Zap,
  Wrench,
  Car,
  Phone,
  Heart,
  BookOpen,
  Utensils,
  Home,
  Package,
  FileText,
  Settings,
  Eye,
  RefreshCw
} from 'lucide-react';

interface ExpenseTrend {
  month: string;
  amount: number;
}

interface CategoryBreakdown {
  category: string;
  amount: number;
  percentage: number;
  icon: React.ReactNode;
  color: string;
}

interface DepartmentExpense {
  department: string;
  amount: number;
  percentage: number;
  color: string;
}

interface Report {
  id: string;
  name: string;
  type: string;
  period: string;
  generatedAt: string;
  status: 'ready' | 'generating' | 'error';
}

const ExpenseAnalytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('12months');
  const [selectedReport, setSelectedReport] = useState('');

  const [expenseTrends] = useState<ExpenseTrend[]>([
    { month: 'Jan', amount: 180000 },
    { month: 'Feb', amount: 220000 },
    { month: 'Mar', amount: 195000 },
    { month: 'Apr', amount: 250000 },
    { month: 'May', amount: 280000 },
    { month: 'Jun', amount: 240000 },
    { month: 'Jul', amount: 260000 },
    { month: 'Aug', amount: 290000 },
    { month: 'Sep', amount: 270000 },
    { month: 'Oct', amount: 300000 },
    { month: 'Nov', amount: 285000 },
    { month: 'Dec', amount: 320000 }
  ]);

  const [categoryBreakdown] = useState<CategoryBreakdown[]>([
    { category: 'Salaries', amount: 120000, percentage: 48, icon: <Users className="h-4 w-4" />, color: 'bg-blue-500' },
    { category: 'Office Rent', amount: 45000, percentage: 18, icon: <Building2 className="h-4 w-4" />, color: 'bg-green-500' },
    { category: 'Marketing', amount: 18000, percentage: 7, icon: <Target className="h-4 w-4" />, color: 'bg-purple-500' },
    { category: 'Equipment', amount: 15000, percentage: 6, icon: <Wrench className="h-4 w-4" />, color: 'bg-yellow-500' },
    { category: 'Utilities', amount: 12000, percentage: 5, icon: <Zap className="h-4 w-4" />, color: 'bg-red-500' },
    { category: 'Medical', amount: 12000, percentage: 5, icon: <Heart className="h-4 w-4" />, color: 'bg-pink-500' },
    { category: 'Training', amount: 8000, percentage: 3, icon: <BookOpen className="h-4 w-4" />, color: 'bg-indigo-500' },
    { category: 'Travel', amount: 8500, percentage: 3, icon: <Car className="h-4 w-4" />, color: 'bg-orange-500' },
    { category: 'Meals', amount: 6000, percentage: 2, icon: <Utensils className="h-4 w-4" />, color: 'bg-teal-500' },
    { category: 'Communication', amount: 5000, percentage: 2, icon: <Phone className="h-4 w-4" />, color: 'bg-cyan-500' },
    { category: 'Maintenance', amount: 4500, percentage: 2, icon: <Home className="h-4 w-4" />, color: 'bg-gray-500' },
    { category: 'Supplies', amount: 3000, percentage: 1, icon: <Package className="h-4 w-4" />, color: 'bg-slate-500' }
  ]);

  const [departmentExpenses] = useState<DepartmentExpense[]>([
    { department: 'IT Department', amount: 85000, percentage: 34, color: 'bg-blue-500' },
    { department: 'HR Department', amount: 45000, percentage: 18, color: 'bg-green-500' },
    { department: 'Sales Department', amount: 35000, percentage: 14, color: 'bg-purple-500' },
    { department: 'Admin Department', amount: 30000, percentage: 12, color: 'bg-yellow-500' },
    { department: 'Finance Department', amount: 25000, percentage: 10, color: 'bg-red-500' },
    { department: 'Marketing Department', amount: 20000, percentage: 8, color: 'bg-pink-500' },
    { department: 'Operations Department', amount: 10000, percentage: 4, color: 'bg-indigo-500' }
  ]);

  const [reports] = useState<Report[]>([
    {
      id: '1',
      name: 'Monthly Expense Report',
      type: 'Monthly',
      period: 'January 2024',
      generatedAt: '2024-02-01',
      status: 'ready'
    },
    {
      id: '2',
      name: 'Quarterly Analysis',
      type: 'Quarterly',
      period: 'Q4 2023',
      generatedAt: '2024-01-15',
      status: 'ready'
    },
    {
      id: '3',
      name: 'Annual Summary',
      type: 'Annual',
      period: 'FY 2023-24',
      generatedAt: '2024-03-31',
      status: 'generating'
    },
    {
      id: '4',
      name: 'Department-wise Report',
      type: 'Department',
      period: 'January 2024',
      generatedAt: '2024-02-01',
      status: 'ready'
    },
    {
      id: '5',
      name: 'Vendor-wise Report',
      type: 'Vendor',
      period: 'January 2024',
      generatedAt: '2024-02-01',
      status: 'ready'
    },
    {
      id: '6',
      name: 'Category Analysis',
      type: 'Category',
      period: 'January 2024',
      generatedAt: '2024-02-01',
      status: 'ready'
    },
    {
      id: '7',
      name: 'Tax Report',
      type: 'Tax',
      period: 'January 2024',
      generatedAt: '2024-02-01',
      status: 'ready'
    },
    {
      id: '8',
      name: 'Trend Analysis',
      type: 'Trend',
      period: 'Last 12 Months',
      generatedAt: '2024-02-01',
      status: 'ready'
    },
    {
      id: '9',
      name: 'Budget vs Actual',
      type: 'Budget',
      period: 'January 2024',
      generatedAt: '2024-02-01',
      status: 'ready'
    },
    {
      id: '10',
      name: 'Audit Report',
      type: 'Audit',
      period: 'January 2024',
      generatedAt: '2024-02-01',
      status: 'ready'
    }
  ]);

  const maxAmount = Math.max(...expenseTrends.map(trend => trend.amount));

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready':
        return 'bg-green-100 text-green-800';
      case 'generating':
        return 'bg-yellow-100 text-yellow-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready':
        return <FileText className="h-4 w-4 text-green-600" />;
      case 'generating':
        return <RefreshCw className="h-4 w-4 text-yellow-600 animate-spin" />;
      case 'error':
        return <FileText className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📊 Expense Analytics & Reporting</h1>
            <p className="text-gray-600 mt-2">Comprehensive analytics and reporting dashboard</p>
          </div>
        </div>
      </div>

      {/* Period Selector */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <label className="text-sm font-medium text-gray-700">Analysis Period:</label>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="3months">Last 3 Months</option>
                <option value="6months">Last 6 Months</option>
                <option value="12months">Last 12 Months</option>
                <option value="custom">Custom Range</option>
              </select>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Expense Trends Chart */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📈 Monthly Expense Trend (Last 12 Months)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="h-64 flex items-end justify-between space-x-1">
                {expenseTrends.map((trend, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2">
                    <div
                      className="w-8 bg-blue-600 rounded-t"
                      style={{ height: `${(trend.amount / maxAmount) * 200}px` }}
                    ></div>
                    <span className="text-xs text-gray-600">{trend.month}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>₹0</span>
                <span>₹{maxAmount.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🏷️ Category Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categoryBreakdown.map((category, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-gray-600">
                      {category.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{category.category}</p>
                      <p className="text-xs text-gray-500">₹{category.amount.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`${category.color} h-2 rounded-full`}
                        style={{ width: `${category.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-8">{category.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Department Expenses */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">📊 Department Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {departmentExpenses.map((dept, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: dept.color }}></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{dept.department}</p>
                    <p className="text-xs text-gray-500">₹{dept.amount.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full"
                      style={{ width: `${dept.percentage}%`, backgroundColor: dept.color }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-8">{dept.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Expense Reports */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Expense Reports</CardTitle>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reports.map((report) => (
              <div key={report.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(report.status)}
                    <h3 className="text-sm font-semibold text-gray-900">{report.name}</h3>
                  </div>
                  <Badge className={getStatusColor(report.status)}>
                    {report.status}
                  </Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-600">Type:</span>
                    <span className="text-xs font-medium text-gray-900">{report.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-600">Period:</span>
                    <span className="text-xs font-medium text-gray-900">{report.period}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-600">Generated:</span>
                    <span className="text-xs font-medium text-gray-900">{report.generatedAt}</span>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Download className="h-4 w-4 mr-1" />
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">🚀 Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button className="h-12 bg-blue-600 hover:bg-blue-700 text-white">
              <FileText className="h-4 w-4 mr-2" />
              Monthly Report
            </Button>
            <Button variant="outline" className="h-12">
              <TrendingUp className="h-4 w-4 mr-2" />
              Quarterly Analysis
            </Button>
            <Button variant="outline" className="h-12">
              <FileText className="h-4 w-4 mr-2" />
              Annual Summary
            </Button>
            <Button variant="outline" className="h-12">
              <Building2 className="h-4 w-4 mr-2" />
              Department Report
            </Button>
            <Button variant="outline" className="h-12">
              <Building2 className="h-4 w-4 mr-2" />
              Vendor Report
            </Button>
            <Button variant="outline" className="h-12">
              <BarChart3 className="h-4 w-4 mr-2" />
              Category Analysis
            </Button>
            <Button variant="outline" className="h-12">
              <FileText className="h-4 w-4 mr-2" />
              Tax Report
            </Button>
            <Button variant="outline" className="h-12">
              <TrendingUp className="h-4 w-4 mr-2" />
              Trend Analysis
            </Button>
            <Button variant="outline" className="h-12">
              <BarChart3 className="h-4 w-4 mr-2" />
              Budget vs Actual
            </Button>
            <Button variant="outline" className="h-12">
              <FileText className="h-4 w-4 mr-2" />
              Audit Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExpenseAnalytics;
