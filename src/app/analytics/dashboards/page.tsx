'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  LayoutDashboard, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
  Eye,
  Share,
  Settings,
  BarChart3,
  PieChart,
  LineChart,
  TrendingUp,
  Users,
  DollarSign,
  Package,
  Calendar,
  Star
} from 'lucide-react';

export default function AnalyticsDashboards() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const dashboards = [
    {
      id: 1,
      name: 'Executive Dashboard',
      description: 'High-level overview of business performance and KPIs',
      category: 'Executive',
      status: 'active',
      widgets: 12,
      lastUpdated: '2024-01-15',
      views: 145,
      shared: 8,
      createdBy: 'Sarah Johnson',
      isPublic: true,
      isStarred: true
    },
    {
      id: 2,
      name: 'Sales Performance',
      description: 'Sales metrics, revenue trends, and performance analytics',
      category: 'Sales',
      status: 'active',
      widgets: 8,
      lastUpdated: '2024-01-14',
      views: 89,
      shared: 5,
      createdBy: 'Mike Chen',
      isPublic: false,
      isStarred: false
    },
    {
      id: 3,
      name: 'HR Analytics',
      description: 'Employee metrics, productivity, and HR performance',
      category: 'HR',
      status: 'draft',
      widgets: 6,
      lastUpdated: '2024-01-13',
      views: 23,
      shared: 2,
      createdBy: 'Emily Davis',
      isPublic: false,
      isStarred: true
    },
    {
      id: 4,
      name: 'Financial Overview',
      description: 'Revenue, expenses, profit margins, and financial health',
      category: 'Finance',
      status: 'active',
      widgets: 10,
      lastUpdated: '2024-01-12',
      views: 67,
      shared: 3,
      createdBy: 'David Wilson',
      isPublic: true,
      isStarred: false
    },
    {
      id: 5,
      name: 'Inventory Management',
      description: 'Stock levels, turnover rates, and inventory analytics',
      category: 'Inventory',
      status: 'archived',
      widgets: 7,
      lastUpdated: '2024-01-10',
      views: 34,
      shared: 1,
      createdBy: 'Lisa Brown',
      isPublic: false,
      isStarred: false
    }
  ];

  const filteredDashboards = dashboards.filter(dashboard => {
    const matchesSearch = dashboard.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dashboard.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dashboard.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || dashboard.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || dashboard.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'draft':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Draft</Badge>;
      case 'archived':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Archived</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Executive':
        return <LayoutDashboard className="h-5 w-5 text-blue-500" />;
      case 'Sales':
        return <TrendingUp className="h-5 w-5 text-green-500" />;
      case 'HR':
        return <Users className="h-5 w-5 text-purple-500" />;
      case 'Finance':
        return <DollarSign className="h-5 w-5 text-orange-500" />;
      case 'Inventory':
        return <Package className="h-5 w-5 text-cyan-500" />;
      default:
        return <LayoutDashboard className="h-5 w-5 text-gray-500" />;
    }
  };

  const stats = [
    { title: 'Total Dashboards', value: '24', color: 'text-blue-600' },
    { title: 'Active Dashboards', value: '18', color: 'text-green-600' },
    { title: 'Total Views', value: '1,245', color: 'text-purple-600' },
    { title: 'Shared Dashboards', value: '12', color: 'text-orange-600' }
  ];

  const categories = ['all', 'Executive', 'Sales', 'HR', 'Finance', 'Inventory'];
  const statuses = ['all', 'active', 'draft', 'archived'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Analytics Dashboards</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Create and manage custom analytics dashboards
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline">
              <Share className="mr-2 h-4 w-4" />
              Share
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Dashboard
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
                <LayoutDashboard className="h-8 w-8 text-gray-400" />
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
                  placeholder="Search dashboards..."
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

        {/* Dashboards */}
        <div className="space-y-4">
          {filteredDashboards.map((dashboard) => (
            <Card key={dashboard.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getCategoryIcon(dashboard.category)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{dashboard.name}</h3>
                      {getStatusBadge(dashboard.status)}
                      {dashboard.isPublic && (
                        <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Public</Badge>
                      )}
                      {dashboard.isStarred && (
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      )}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{dashboard.description}</p>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                      <span>Category: {dashboard.category}</span>
                      <span>Widgets: {dashboard.widgets}</span>
                      <span>Created by: {dashboard.createdBy}</span>
                      <span>Last updated: {dashboard.lastUpdated}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Views</p>
                    <p className="text-lg font-bold">{dashboard.views}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Shared</p>
                    <p className="text-lg font-bold">{dashboard.shared}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Widgets</p>
                    <p className="text-lg font-bold">{dashboard.widgets}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Settings className="h-4 w-4" />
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

        {/* Dashboard Templates */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Dashboard Templates</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <LayoutDashboard className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="font-medium">Executive Dashboard</p>
                  <p className="text-sm text-gray-500">High-level business overview</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-8 w-8 text-green-500" />
                <div>
                  <p className="font-medium">Sales Dashboard</p>
                  <p className="text-sm text-gray-500">Sales performance metrics</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Users className="h-8 w-8 text-purple-500" />
                <div>
                  <p className="font-medium">HR Dashboard</p>
                  <p className="text-sm text-gray-500">Employee analytics</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <DollarSign className="h-8 w-8 text-orange-500" />
                <div>
                  <p className="font-medium">Financial Dashboard</p>
                  <p className="text-sm text-gray-500">Financial performance</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Package className="h-8 w-8 text-cyan-500" />
                <div>
                  <p className="font-medium">Inventory Dashboard</p>
                  <p className="text-sm text-gray-500">Stock and inventory metrics</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <BarChart3 className="h-8 w-8 text-pink-500" />
                <div>
                  <p className="font-medium">Custom Dashboard</p>
                  <p className="text-sm text-gray-500">Build from scratch</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Widget Library */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Widget Library</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <BarChart3 className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <p className="font-medium">Bar Charts</p>
              <p className="text-sm text-gray-500">12 widgets</p>
            </div>
            <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <PieChart className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <p className="font-medium">Pie Charts</p>
              <p className="text-sm text-gray-500">8 widgets</p>
            </div>
            <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <LineChart className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <p className="font-medium">Line Charts</p>
              <p className="text-sm text-gray-500">15 widgets</p>
            </div>
            <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <TrendingUp className="h-8 w-8 text-orange-500 mx-auto mb-2" />
              <p className="font-medium">KPI Cards</p>
              <p className="text-sm text-gray-500">20 widgets</p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
