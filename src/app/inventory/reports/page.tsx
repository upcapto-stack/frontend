'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3,
  Download,
  FileText,
  TrendingUp,
  TrendingDown,
  Package,
  AlertTriangle,
  Calendar,
  DollarSign,
  Eye,
  Trash2,
  Mail,
  Printer,
  Filter,
  Search,
  RefreshCw,
  Settings
} from 'lucide-react';
import Link from 'next/link';

export default function InventoryReportsPage() {
  const [selectedReportType, setSelectedReportType] = useState('');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedStore, setSelectedStore] = useState('All Stores');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [reportFormat, setReportFormat] = useState('PDF');

  const reportTypes = [
    {
      title: 'Stock Summary',
      description: 'Complete inventory overview',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Low Stock',
      description: 'Items below minimum threshold',
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      title: 'Expiry Report',
      description: 'Products nearing expiration',
      icon: Calendar,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      title: 'Value Report',
      description: 'Inventory valuation analysis',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Movement Report',
      description: 'Stock movement tracking',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Category Report',
      description: 'Analysis by product category',
      icon: BarChart3,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    },
    {
      title: 'Store Report',
      description: 'Store-wise inventory analysis',
      icon: Package,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    },
    {
      title: 'Custom Report',
      description: 'Create your own report',
      icon: Settings,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50 dark:bg-gray-900/20'
    }
  ];

  const recentReports = [
    {
      id: 1,
      name: 'Stock Summary Jan 2024',
      type: 'Summary',
      date: '2024-02-01',
      size: '4.2MB',
      status: 'completed'
    },
    {
      id: 2,
      name: 'Low Stock Report Q4 2023',
      type: 'Low Stock',
      date: '2024-01-15',
      size: '2.1MB',
      status: 'completed'
    },
    {
      id: 3,
      name: 'Expiry Report Dec 2023',
      type: 'Expiry',
      date: '2024-01-01',
      size: '3.5MB',
      status: 'completed'
    },
    {
      id: 4,
      name: 'Value Report Nov 2023',
      type: 'Value',
      date: '2023-12-15',
      size: '5.8MB',
      status: 'completed'
    },
    {
      id: 5,
      name: 'Movement Report Oct 2023',
      type: 'Movement',
      date: '2023-11-01',
      size: '4.7MB',
      status: 'completed'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">✅ Completed</Badge>;
      case 'processing':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">⏳ Processing</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">❌ Failed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 Inventory Reports</h1>
            <p className="text-gray-600 dark:text-gray-400">Generate comprehensive inventory reports and analytics</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>

        {/* Report Types */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Report Types
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {reportTypes.map((report, index) => {
                const Icon = report.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className={`p-3 rounded-full ${report.bgColor}`}>
                          <Icon className={`h-6 w-6 ${report.color}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{report.title}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{report.description}</p>
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full"
                        onClick={() => setSelectedReportType(report.title)}
                      >
                        Generate
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Report Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Report Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="dateFrom">Date Range</Label>
                <div className="flex space-x-2 mt-1">
                  <Input
                    id="dateFrom"
                    type="date"
                    placeholder="From"
                    value={dateRange.from}
                    onChange={(e) => setDateRange(prev => ({ ...prev, from: e.target.value }))}
                  />
                  <Input
                    id="dateTo"
                    type="date"
                    placeholder="To"
                    value={dateRange.to}
                    onChange={(e) => setDateRange(prev => ({ ...prev, to: e.target.value }))}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white mt-1"
                >
                  <option>All Categories</option>
                  <option>Electronics</option>
                  <option>Healthcare</option>
                  <option>Food</option>
                  <option>Accessories</option>
                  <option>Furniture</option>
                </select>
              </div>
              <div>
                <Label htmlFor="store">Store</Label>
                <select
                  id="store"
                  value={selectedStore}
                  onChange={(e) => setSelectedStore(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white mt-1"
                >
                  <option>All Stores</option>
                  <option>Store A</option>
                  <option>Store B</option>
                  <option>Store C</option>
                </select>
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <select
                  id="status"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white mt-1"
                >
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Low Stock</option>
                  <option>Out of Stock</option>
                </select>
              </div>
              <div>
                <Label htmlFor="format">Report Format</Label>
                <select
                  id="format"
                  value={reportFormat}
                  onChange={(e) => setReportFormat(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white mt-1"
                >
                  <option>PDF</option>
                  <option>Excel</option>
                  <option>CSV</option>
                  <option>Email</option>
                  <option>Print</option>
                </select>
              </div>
              <div className="flex items-end">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white w-full">
                  Generate Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Inventory Trends Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Inventory Trends Chart
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">Inventory trends over time</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">Integration with analytics service required</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Recent Reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Report Name</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Type</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Date</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Size</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentReports.map((report) => (
                    <tr key={report.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="p-4 font-medium text-gray-900 dark:text-white">{report.name}</td>
                      <td className="p-4">
                        <Badge variant="outline">{report.type}</Badge>
                      </td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{report.date}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{report.size}</td>
                      <td className="p-4">{getStatusBadge(report.status)}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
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

        {/* Quick Report Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Report Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                <Package className="h-6 w-6" />
                <span>Stock Summary</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                <AlertTriangle className="h-6 w-6" />
                <span>Low Stock Alert</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                <Calendar className="h-6 w-6" />
                <span>Expiry Report</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                <DollarSign className="h-6 w-6" />
                <span>Value Analysis</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
