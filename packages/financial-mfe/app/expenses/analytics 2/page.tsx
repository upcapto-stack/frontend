'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import BackButton from '@/components/ui/back-button';
import { 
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

export default function ExpenseAnalytics() {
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
    }
  ]);

  const maxAmount = Math.max(...expenseTrends.map(trend => trend.amount));

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'generating':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'error':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready':
        return <FileText className="h-4 w-4 text-green-600 dark:text-green-400" />;
      case 'generating':
        return <RefreshCw className="h-4 w-4 text-yellow-600 dark:text-yellow-400 animate-spin" />;
      case 'error':
        return <FileText className="h-4 w-4 text-red-600 dark:text-red-400" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Header */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <BackButton href="/expenses" label="Back to Expenses" />
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2 sm:gap-3">
                  <BarChart3 className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-purple-600 dark:text-purple-400" />
                  Expense Analytics
                </h1>
              </div>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <Button variant="outline" size="sm" className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600">
                <Download className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Export</span>
              </Button>
              <Button variant="outline" size="sm" className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600">
                <Filter className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Filter</span>
              </Button>
            </div>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
            Analyze expense trends and insights
          </p>
        </div>

        {/* Period Selector */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg mb-4 sm:mb-6">
          <CardContent className="p-3 sm:p-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Period:</label>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="w-full sm:w-auto px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
              >
                <option value="3months">Last 3 Months</option>
                <option value="6months">Last 6 Months</option>
                <option value="12months">Last 12 Months</option>
                <option value="custom">Custom Range</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Expense Trends Chart */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg mb-4 sm:mb-6">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Expense Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-end justify-between gap-1 sm:gap-2 h-48">
                {expenseTrends.map((trend, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1 sm:gap-2">
                    <div
                      className="w-full bg-blue-500 dark:bg-blue-600 rounded-t hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors cursor-pointer"
                      style={{ height: `${(trend.amount / maxAmount) * 100}%` }}
                      title={`${trend.month}: ₹${trend.amount.toLocaleString('en-IN')}`}
                    />
                    <span className="text-xs text-gray-600 dark:text-gray-400">{trend.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Category Breakdown */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
            <CardHeader>
              <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Category Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 sm:space-y-4">
                {categoryBreakdown.map((item, idx) => (
                  <div key={idx} className="space-y-1 sm:space-y-2">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <div className="flex items-center gap-2">
                        <div className="text-gray-600 dark:text-gray-400">{item.icon}</div>
                        <span className="font-medium text-gray-900 dark:text-white">{item.category}</span>
                      </div>
                      <span className="text-gray-600 dark:text-gray-400">{item.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 sm:h-3 overflow-hidden">
                      <div
                        className={`${item.color} h-full rounded-full flex items-center justify-end pr-1 sm:pr-2`}
                        style={{ width: `${item.percentage}%` }}
                      >
                        <span className="text-[8px] sm:text-[10px] text-white font-bold">
                          {item.percentage}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Department Expenses */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
            <CardHeader>
              <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Department Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 sm:space-y-4">
                {departmentExpenses.map((dept, idx) => (
                  <div key={idx} className="space-y-1 sm:space-y-2">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-medium text-gray-900 dark:text-white">{dept.department}</span>
                      <span className="text-gray-600 dark:text-gray-400">{dept.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 sm:h-3 overflow-hidden">
                      <div
                        className={`${dept.color} h-full rounded-full flex items-center justify-end pr-1 sm:pr-2`}
                        style={{ width: `${dept.percentage}%` }}
                      >
                        <span className="text-[8px] sm:text-[10px] text-white font-bold">
                          {dept.percentage}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reports */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg mt-4 sm:mt-6">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Available Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className="p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-sm sm:text-base font-medium text-gray-900 dark:text-white mb-1">
                        {report.name}
                      </h3>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{report.period}</p>
                    </div>
                    <Badge className={getStatusColor(report.status)}>
                      <span className="flex items-center gap-1">
                        {getStatusIcon(report.status)}
                        <span className="text-xs capitalize">{report.status}</span>
                      </span>
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Generated: {report.generatedAt}
                    </span>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Eye className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}