'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Plus, 
  Search, 
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  Calendar,
  BarChart3,
  PieChart,
  TrendingUp,
  Users,
  DollarSign,
  Package
} from 'lucide-react';

export default function AnalyticsReports() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const reports = [
    {
      id: 1,
      reportName: 'Monthly Sales Report',
      category: 'Sales',
      description: 'Comprehensive sales performance analysis for the month',
      status: 'generated',
      lastGenerated: '2024-01-15',
      nextScheduled: '2024-02-15',
      format: 'PDF',
      size: '2.5 MB',
      views: 45,
      downloads: 12,
      createdBy: 'Sarah Johnson'
    },
    {
      id: 2,
      reportName: 'Employee Performance Report',
      category: 'HR',
      description: 'Employee productivity and performance metrics',
      status: 'scheduled',
      lastGenerated: '2024-01-10',
      nextScheduled: '2024-01-20',
      format: 'Excel',
      size: '1.8 MB',
      views: 23,
      downloads: 8,
      createdBy: 'Mike Chen'
    },
    {
      id: 3,
      reportName: 'Financial Summary Report',
      category: 'Finance',
      description: 'Revenue, expenses, and profit analysis',
      status: 'generated',
      lastGenerated: '2024-01-14',
      nextScheduled: '2024-02-14',
      format: 'PDF',
      size: '3.2 MB',
      views: 67,
      downloads: 15,
      createdBy: 'Emily Davis'
    },
    {
      id: 4,
      reportName: 'Inventory Stock Report',
      category: 'Inventory',
      description: 'Current stock levels and inventory analysis',
      status: 'generating',
      lastGenerated: '2024-01-12',
      nextScheduled: '2024-01-22',
      format: 'Excel',
      size: '1.2 MB',
      views: 34,
      downloads: 6,
      createdBy: 'David Wilson'
    },
    {
      id: 5,
      reportName: 'Customer Analytics Report',
      category: 'CRM',
      description: 'Customer behavior and engagement analysis',
      status: 'failed',
      lastGenerated: '2024-01-08',
      nextScheduled: '2024-01-18',
      format: 'PDF',
      size: '2.1 MB',
      views: 12,
      downloads: 3,
      createdBy: 'Lisa Brown'
    }
  ];

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.reportName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || report.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'generated':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Generated</Badge>;
      case 'generating':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Generating</Badge>;
      case 'scheduled':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Scheduled</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Sales':
        return <TrendingUp className="h-5 w-5 text-green-500" />;
      case 'HR':
        return <Users className="h-5 w-5 text-blue-500" />;
      case 'Finance':
        return <DollarSign className="h-5 w-5 text-purple-500" />;
      case 'Inventory':
        return <Package className="h-5 w-5 text-orange-500" />;
      case 'CRM':
        return <Users className="h-5 w-5 text-cyan-500" />;
      default:
        return <FileText className="h-5 w-5 text-gray-500" />;
    }
  };

  const stats = [
    { title: 'Total Reports', value: '156', color: 'text-blue-600' },
    { title: 'Generated Today', value: '12', color: 'text-green-600' },
    { title: 'Scheduled Reports', value: '23', color: 'text-yellow-600' },
    { title: 'Total Downloads', value: '1,245', color: 'text-purple-600' }
  ];

  const categories = ['all', 'Sales', 'HR', 'Finance', 'Inventory', 'CRM'];
  const statuses = ['all', 'generated', 'generating', 'scheduled', 'failed'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Analytics Reports</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Generate and manage business intelligence reports
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Bulk Download
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Report
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <FileText className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search reports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Reports */}
        <div className="space-y-4">
          {filteredReports.map((report) => (
            <Card key={report.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getCategoryIcon(report.category)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{report.reportName}</h3>
                      {getStatusBadge(report.status)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{report.description}</p>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                      <span>Category: {report.category}</span>
                      <span>Format: {report.format}</span>
                      <span>Size: {report.size}</span>
                      <span>Created by: {report.createdBy}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Views</p>
                    <p className="text-lg font-bold">{report.views}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Downloads</p>
                    <p className="text-lg font-bold">{report.downloads}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Last Generated</p>
                    <p className="text-sm font-medium">{report.lastGenerated}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Next Scheduled</p>
                    <p className="text-sm font-medium">{report.nextScheduled}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Report Templates */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Report Templates</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-8 w-8 text-green-500" />
                <div>
                  <p className="font-medium">Sales Performance</p>
                  <p className="text-sm text-gray-500">Revenue and sales metrics</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Users className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="font-medium">Employee Analytics</p>
                  <p className="text-sm text-gray-500">HR and performance data</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <DollarSign className="h-8 w-8 text-purple-500" />
                <div>
                  <p className="font-medium">Financial Summary</p>
                  <p className="text-sm text-gray-500">Revenue and expense analysis</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Package className="h-8 w-8 text-orange-500" />
                <div>
                  <p className="font-medium">Inventory Report</p>
                  <p className="text-sm text-gray-500">Stock and inventory analysis</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <BarChart3 className="h-8 w-8 text-cyan-500" />
                <div>
                  <p className="font-medium">Custom Dashboard</p>
                  <p className="text-sm text-gray-500">Custom analytics dashboard</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <PieChart className="h-8 w-8 text-pink-500" />
                <div>
                  <p className="font-medium">Data Visualization</p>
                  <p className="text-sm text-gray-500">Charts and visual reports</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
