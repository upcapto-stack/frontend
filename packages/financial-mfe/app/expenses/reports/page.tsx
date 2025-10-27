'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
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

const ExpenseReports = () => {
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

  const filteredReports = reports.filter(report => {
    const matchesType = selectedType === 'All' || report.type === selectedType;
    const matchesStatus = selectedStatus === 'All' || report.status === selectedStatus;
    return matchesType && matchesStatus;
  });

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
            <h1 className="text-3xl font-bold text-gray-900">📊 Expense Reports</h1>
            <p className="text-gray-600 mt-2">Generate and manage expense reports</p>
          </div>
        </div>
      </div>

      {/* Report Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Reports</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalReports}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Ready Reports</p>
                <p className="text-2xl font-bold text-green-600">{stats.readyReports}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <FileText className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Generating</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.generatingReports}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <RefreshCw className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All Types</option>
                <option value="Monthly">Monthly</option>
                <option value="Quarterly">Quarterly</option>
                <option value="Annual">Annual</option>
                <option value="Department">Department</option>
                <option value="Vendor">Vendor</option>
                <option value="Category">Category</option>
                <option value="Tax">Tax</option>
                <option value="Trend">Trend</option>
                <option value="Budget">Budget</option>
                <option value="Audit">Audit</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All Status</option>
                <option value="ready">Ready</option>
                <option value="generating">Generating</option>
                <option value="error">Error</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Period</label>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="12months">Last 12 Months</option>
                <option value="6months">Last 6 Months</option>
                <option value="3months">Last 3 Months</option>
                <option value="custom">Custom Range</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Category Breakdown */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📊 Category Breakdown</CardTitle>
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

        {/* Quick Actions */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🚀 Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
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
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reports List */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">📋 Available Reports</CardTitle>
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
            {filteredReports.map((report) => (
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
                    <span className="text-xs text-gray-600">Amount:</span>
                    <span className="text-xs font-medium text-gray-900">{report.amount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-600">Generated:</span>
                    <span className="text-xs font-medium text-gray-900">{report.generatedAt}</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">{report.description}</p>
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
    </div>
  );
};

export default ExpenseReports;
