'use client';

import React from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Download, 
  Calendar,
  Filter,
  Search,
  Plus,
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  Package,
  Eye,
  Clock
} from 'lucide-react';
import Link from 'next/link';

export default function ReportsPage() {
  const reportCategories = [
    {
      title: 'Sales Reports',
      description: 'Revenue, orders, and sales performance reports',
      icon: TrendingUp,
      color: 'text-green-600',
      reports: [
        { name: 'Daily Sales Report', lastGenerated: '2 hours ago' },
        { name: 'Monthly Revenue Report', lastGenerated: '1 day ago' },
        { name: 'Product Performance Report', lastGenerated: '3 days ago' },
        { name: 'Customer Sales Analysis', lastGenerated: '1 week ago' }
      ]
    },
    {
      title: 'Financial Reports',
      description: 'P&L, cash flow, and financial performance reports',
      icon: DollarSign,
      color: 'text-blue-600',
      reports: [
        { name: 'Profit & Loss Statement', lastGenerated: '1 day ago' },
        { name: 'Cash Flow Report', lastGenerated: '2 days ago' },
        { name: 'Expense Analysis Report', lastGenerated: '3 days ago' },
        { name: 'Budget Variance Report', lastGenerated: '1 week ago' }
      ]
    },
    {
      title: 'Customer Reports',
      description: 'Customer analytics, loyalty, and engagement reports',
      icon: Users,
      color: 'text-purple-600',
      reports: [
        { name: 'Customer Segmentation Report', lastGenerated: '1 day ago' },
        { name: 'Loyalty Program Report', lastGenerated: '2 days ago' },
        { name: 'Customer Lifetime Value', lastGenerated: '1 week ago' },
        { name: 'Customer Retention Report', lastGenerated: '2 weeks ago' }
      ]
    },
    {
      title: 'Inventory Reports',
      description: 'Stock levels, movements, and inventory analysis',
      icon: Package,
      color: 'text-orange-600',
      reports: [
        { name: 'Stock Level Report', lastGenerated: '1 hour ago' },
        { name: 'Inventory Turnover Report', lastGenerated: '1 day ago' },
        { name: 'Aging Inventory Report', lastGenerated: '2 days ago' },
        { name: 'Stock Transfer Report', lastGenerated: '3 days ago' }
      ]
    },
    {
      title: 'HR Reports',
      description: 'Employee performance, attendance, and workforce reports',
      icon: Users,
      color: 'text-cyan-600',
      reports: [
        { name: 'Employee Attendance Report', lastGenerated: '1 day ago' },
        { name: 'Payroll Report', lastGenerated: '1 week ago' },
        { name: 'Performance Review Report', lastGenerated: '2 weeks ago' },
        { name: 'Training Completion Report', lastGenerated: '1 month ago' }
      ]
    },
    {
      title: 'Operational Reports',
      description: 'Store performance, operations, and efficiency reports',
      icon: BarChart3,
      color: 'text-red-600',
      reports: [
        { name: 'Store Performance Report', lastGenerated: '1 day ago' },
        { name: 'Operational Efficiency Report', lastGenerated: '3 days ago' },
        { name: 'Appointment Analytics Report', lastGenerated: '1 week ago' },
        { name: 'Prescription Analysis Report', lastGenerated: '2 weeks ago' }
      ]
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Reports</h1>
            <p className="text-muted-foreground">Generate and manage business reports</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Create Report
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Reports</p>
                  <p className="text-2xl font-bold">156</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Download className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Downloads Today</p>
                  <p className="text-2xl font-bold">23</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Scheduled Reports</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Auto-Generated</p>
                  <p className="text-2xl font-bold">8</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Report Categories */}
        <div className="space-y-6">
          {reportCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Icon className={`h-6 w-6 ${category.color}`} />
                    <div>
                      <CardTitle className="text-lg">{category.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.reports.map((report, reportIndex) => (
                      <div key={reportIndex} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{report.name}</p>
                            <p className="text-sm text-muted-foreground">Last generated: {report.lastGenerated}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Calendar className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button variant="outline" className="w-full justify-start">
                <TrendingUp className="h-4 w-4 mr-2" />
                Sales Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <DollarSign className="h-4 w-4 mr-2" />
                Financial Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="h-4 w-4 mr-2" />
                Customer Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Package className="h-4 w-4 mr-2" />
                Inventory Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
