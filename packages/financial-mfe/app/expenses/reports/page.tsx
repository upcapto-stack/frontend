'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import BackButton from '@/components/ui/back-button';
import { 
  Download,
  Filter,
  Calendar,
  BarChart3,
  TrendingUp,
  FileText,
  Eye,
  RefreshCw,
  Settings,
  DollarSign,
  Building2,
  Users,
  Wrench,
  Car,
  Phone,
  Heart,
  BookOpen,
  Utensils,
  Target,
  Home,
  Package
} from 'lucide-react';

interface ExpenseReport {
  id: string;
  name: string;
  type: string;
  period: string;
  amount: string;
  status: 'ready' | 'generating' | 'error';
  generatedAt: string;
  description: string;
}

interface ReportStats {
  totalReports: number;
  readyReports: number;
  generatingReports: number;
  totalAmount: string;
}

interface CategoryBreakdown {
  category: string;
  amount: number;
  percentage: number;
  icon: React.ReactNode;
  color: string;
}

export default function ExpenseReports() {
  const [stats] = useState<ReportStats>({
    totalReports: 24,
    readyReports: 20,
    generatingReports: 4,
    totalAmount: '₹2.5L'
  });

  const [reports] = useState<ExpenseReport[]>([
    {
      id: '1',
      name: 'Monthly Expense Summary',
      type: 'Monthly',
      period: 'January 2024',
      amount: '₹45,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Comprehensive monthly expense breakdown'
    },
    {
      id: '2',
      name: 'Quarterly Analysis',
      type: 'Quarterly',
      period: 'Q4 2023',
      amount: '₹1,35,000',
      status: 'ready',
      generatedAt: '2024-01-15',
      description: 'Quarterly expense trends and analysis'
    },
    {
      id: '3',
      name: 'Annual Summary',
      type: 'Annual',
      period: 'FY 2023-24',
      amount: '₹5,40,000',
      status: 'generating',
      generatedAt: '2024-03-31',
      description: 'Annual expense summary and insights'
    },
    {
      id: '4',
      name: 'Department-wise Report',
      type: 'Department',
      period: 'January 2024',
      amount: '₹45,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Expense breakdown by department'
    },
    {
      id: '5',
      name: 'Vendor-wise Report',
      type: 'Vendor',
      period: 'January 2024',
      amount: '₹45,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Expense analysis by vendor'
    },
    {
      id: '6',
      name: 'Category Analysis',
      type: 'Category',
      period: 'January 2024',
      amount: '₹45,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Expense breakdown by category'
    },
    {
      id: '7',
      name: 'Tax Report',
      type: 'Tax',
      period: 'January 2024',
      amount: '₹8,100',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'GST and tax calculations'
    },
    {
      id: '8',
      name: 'Trend Analysis',
      type: 'Trend',
      period: 'Last 12 Months',
      amount: '₹2,50,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Expense trends over time'
    },
    {
      id: '9',
      name: 'Budget vs Actual',
      type: 'Budget',
      period: 'January 2024',
      amount: '₹45,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Budget variance analysis'
    },
    {
      id: '10',
      name: 'Audit Report',
      type: 'Audit',
      period: 'January 2024',
      amount: '₹45,000',
      status: 'ready',
      generatedAt: '2024-02-01',
      description: 'Audit trail and compliance'
    }
  ]);

  const [categoryBreakdown] = useState<CategoryBreakdown[]>([
    { category: 'Salaries', amount: 120000, percentage: 48, icon: <Users className="h-4 w-4" />, color: 'bg-blue-500' },
    { category: 'Office Rent', amount: 45000, percentage: 18, icon: <Building2 className="h-4 w-4" />, color: 'bg-green-500' },
    { category: 'Marketing', amount: 18000, percentage: 7, icon: <Target className="h-4 w-4" />, color: 'bg-purple-500' },
    { category: 'Equipment', amount: 15000, percentage: 6, icon: <Wrench className="h-4 w-4" />, color: 'bg-yellow-500' },
    { category: 'Utilities', amount: 12000, percentage: 5, icon: <FileText className="h-4 w-4" />, color: 'bg-red-500' },
    { category: 'Medical', amount: 12000, percentage: 5, icon: <Heart className="h-4 w-4" />, color: 'bg-pink-500' },
    { category: 'Training', amount: 8000, percentage: 3, icon: <BookOpen className="h-4 w-4" />, color: 'bg-indigo-500' },
    { category: 'Travel', amount: 8500, percentage: 3, icon: <Car className="h-4 w-4" />, color: 'bg-orange-500' },
    { category: 'Meals', amount: 6000, percentage: 2, icon: <Utensils className="h-4 w-4" />, color: 'bg-teal-500' },
    { category: 'Communication', amount: 5000, percentage: 2, icon: <Phone className="h-4 w-4" />, color: 'bg-cyan-500' },
    { category: 'Maintenance', amount: 4500, percentage: 2, icon: <Home className="h-4 w-4" />, color: 'bg-gray-500' },
    { category: 'Supplies', amount: 3000, percentage: 1, icon: <Package className="h-4 w-4" />, color: 'bg-slate-500' }
  ]);

  const [selectedPeriod, setSelectedPeriod] = useState('12months');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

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

  const filteredReports = reports.filter(report => {
    const matchesType = selectedType === 'All' || report.type === selectedType;
    const matchesStatus = selectedStatus === 'All' || report.status === selectedStatus;
    return matchesType && matchesStatus;
  });

  const handleGenerateReport = () => {
    alert('Generating new report...');
  };

  const handleDownloadReport = (reportId: string) => {
    console.log('Downloading report:', reportId);
    alert('Report download started!');
  };

  const handleViewReport = (reportId: string) => {
    console.log('Viewing report:', reportId);
    alert('Opening report...');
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
                  <FileText className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-blue-600 dark:text-blue-400" />
                  Expense Reports
                </h1>
              </div>
            </div>
            <Button 
              onClick={handleGenerateReport}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white"
            >
              <FileText className="h-4 w-4 mr-2" />
              <span className="text-sm sm:text-base">Generate Report</span>
            </Button>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
            Generate and view expense reports
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Reports</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.totalReports}</p>
                </div>
                <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Ready</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-green-600 dark:text-green-400">{stats.readyReports}</p>
                </div>
                <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 dark:text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Generating</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.generatingReports}</p>
                </div>
                <RefreshCw className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-600 dark:text-yellow-400 animate-spin" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Amount</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.totalAmount}</p>
                </div>
                <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg mb-4 sm:mb-6 md:mb-8">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
              >
                <option value="12months">Last 12 Months</option>
                <option value="6months">Last 6 Months</option>
                <option value="3months">Last 3 Months</option>
                <option value="custom">Custom Range</option>
              </select>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
              >
                <option value="All">All Types</option>
                <option value="Monthly">Monthly</option>
                <option value="Quarterly">Quarterly</option>
                <option value="Annual">Annual</option>
                <option value="Department">Department</option>
                <option value="Vendor">Vendor</option>
                <option value="Category">Category</option>
              </select>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
              >
                <option value="All">All Status</option>
                <option value="ready">Ready</option>
                <option value="generating">Generating</option>
                <option value="error">Error</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {filteredReports.map((report) => (
            <Card key={report.id} className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white mb-1">
                      {report.name}
                    </CardTitle>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {report.description}
                    </p>
                  </div>
                  <Badge className={getStatusColor(report.status)}>
                    <span className="flex items-center gap-1">
                      {getStatusIcon(report.status)}
                      <span className="text-xs capitalize">{report.status}</span>
                    </span>
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Period:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{report.period}</span>
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Amount:</span>
                  <span className="font-semibold text-green-600 dark:text-green-400">{report.amount}</span>
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Generated:</span>
                  <span className="text-gray-900 dark:text-white">{report.generatedAt}</span>
                </div>
                <div className="flex gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewReport(report.id)}
                    className="flex-1 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    <Eye className="h-4 w-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">View</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadReport(report.id)}
                    className="flex-1 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    <Download className="h-4 w-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Download</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Category Breakdown */}
        {categoryBreakdown.length > 0 && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg mt-4 sm:mt-6">
            <CardHeader>
              <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Category Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {categoryBreakdown.slice(0, 6).map((item, idx) => (
                  <div key={idx} className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="text-gray-600 dark:text-gray-400">{item.icon}</div>
                        <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{item.category}</span>
                      </div>
                      <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{item.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div
                        className={`${item.color} h-2 rounded-full`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}