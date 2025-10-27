'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Building2,
  Plus,
  CheckCircle,
  AlertTriangle,
  Wrench,
  DollarSign,
  TrendingDown,
  Package,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  Search,
  Filter,
  Calendar,
  User,
  Settings
} from 'lucide-react';
import Link from 'next/link';

export default function AssetManagementPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedStatus, setSelectedStatus] = useState('All Status');

  const assetStats = [
    {
      title: 'Total Assets',
      count: 450,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      icon: Package,
      href: '/inventory/assets?filter=all'
    },
    {
      title: 'Active Assets',
      count: 400,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      icon: CheckCircle,
      href: '/inventory/assets?filter=active'
    },
    {
      title: 'Assigned Assets',
      count: 350,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      icon: User,
      href: '/inventory/assets?filter=assigned'
    },
    {
      title: 'Unassigned',
      count: 50,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      icon: AlertTriangle,
      href: '/inventory/assets?filter=unassigned'
    },
    {
      title: 'Total Value',
      count: '₹15,200,000',
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
      icon: DollarSign,
      href: '/inventory/assets?filter=value'
    },
    {
      title: 'Depreciation',
      count: '₹2,500,000',
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      icon: TrendingDown,
      href: '/inventory/assets?filter=depreciation'
    },
    {
      title: 'Maintenance Due',
      count: 25,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
      icon: Wrench,
      href: '/inventory/assets?filter=maintenance'
    },
    {
      title: 'Under Warranty',
      count: 200,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      icon: CheckCircle,
      href: '/inventory/assets?filter=warranty'
    }
  ];

  const assets = [
    {
      id: 'AST-001',
      name: 'Laptop',
      category: 'IT',
      type: 'Computer',
      assignedTo: 'John Doe',
      status: 'active',
      value: '₹45,000',
      purchaseDate: '2023-01-15',
      warranty: '2025-01-15'
    },
    {
      id: 'AST-002',
      name: 'Desk',
      category: 'Furniture',
      type: 'Office',
      assignedTo: 'Jane Smith',
      status: 'active',
      value: '₹15,000',
      purchaseDate: '2023-03-20',
      warranty: 'N/A'
    },
    {
      id: 'AST-003',
      name: 'Phone',
      category: 'IT',
      type: 'Mobile',
      assignedTo: 'Bob Wilson',
      status: 'maintenance',
      value: '₹25,000',
      purchaseDate: '2023-06-10',
      warranty: '2024-06-10'
    },
    {
      id: 'AST-004',
      name: 'Chair',
      category: 'Furniture',
      type: 'Office',
      assignedTo: 'Alice Brown',
      status: 'active',
      value: '₹8,000',
      purchaseDate: '2023-02-28',
      warranty: 'N/A'
    },
    {
      id: 'AST-005',
      name: 'Monitor',
      category: 'IT',
      type: 'Display',
      assignedTo: 'Mike Davis',
      status: 'active',
      value: '₹12,000',
      purchaseDate: '2023-04-12',
      warranty: '2025-04-12'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">✅ Active</Badge>;
      case 'maintenance':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">🔧 Maintenance</Badge>;
      case 'inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400">⏸️ Inactive</Badge>;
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🏢 Asset Management</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage company assets, assignments, and maintenance</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add Asset
            </Button>
          </div>
        </div>

        {/* Asset Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {assetStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-3 rounded-full ${stat.bgColor}`}>
                        <Icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.count}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Link href={stat.href}>
                      <Button variant="ghost" size="sm" className="w-full text-left justify-start p-0 h-auto">
                        <span className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                          View Report
                        </span>
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Add New Asset Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Plus className="h-5 w-5 mr-2" />
              Add New Asset
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="assetName">Asset Name</Label>
                <Input
                  id="assetName"
                  placeholder="Enter asset name"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="assetCategory">Asset Category</Label>
                <select
                  id="assetCategory"
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white mt-1"
                >
                  <option value="">Select category</option>
                  <option value="IT">IT</option>
                  <option value="Furniture">Furniture</option>
                  <option value="Vehicle">Vehicle</option>
                  <option value="Equipment">Equipment</option>
                </select>
              </div>
              <div>
                <Label htmlFor="assetType">Asset Type</Label>
                <select
                  id="assetType"
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white mt-1"
                >
                  <option value="">Select asset type</option>
                  <option value="Computer">Computer</option>
                  <option value="Office">Office</option>
                  <option value="Mobile">Mobile</option>
                  <option value="Display">Display</option>
                </select>
              </div>
              <div>
                <Label htmlFor="purchaseDate">Purchase Date</Label>
                <Input
                  id="purchaseDate"
                  type="date"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="purchaseValue">Purchase Value</Label>
                <Input
                  id="purchaseValue"
                  type="number"
                  placeholder="Enter purchase value"
                  className="mt-1"
                />
              </div>
              <div className="flex items-end">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white w-full">
                  Add Asset
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Search & Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search assets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>All Categories</option>
                  <option>IT</option>
                  <option>Furniture</option>
                  <option>Vehicle</option>
                  <option>Equipment</option>
                </select>
              </div>
              <div>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Maintenance</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Assets Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <Package className="h-5 w-5 mr-2" />
                Assets Table
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Import
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Asset ID</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Name</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Category</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Type</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Assigned To</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Value</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {assets.map((asset) => (
                    <tr key={asset.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="p-4 font-mono text-sm text-gray-900 dark:text-white">{asset.id}</td>
                      <td className="p-4 font-medium text-gray-900 dark:text-white">{asset.name}</td>
                      <td className="p-4">
                        <Badge variant="outline">{asset.category}</Badge>
                      </td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{asset.type}</td>
                      <td className="p-4 text-gray-900 dark:text-white">{asset.assignedTo}</td>
                      <td className="p-4">{getStatusBadge(asset.status)}</td>
                      <td className="p-4 font-medium text-gray-900 dark:text-white">{asset.value}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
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

        {/* Asset Maintenance Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Wrench className="h-5 w-5 mr-2" />
              Maintenance Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Wrench className="h-6 w-6 text-yellow-600" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Maintenance Due</p>
                      <p className="text-2xl font-bold text-yellow-600">25 assets</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Under Warranty</p>
                      <p className="text-2xl font-bold text-green-600">200 assets</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-6 w-6 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Next Service</p>
                      <p className="text-2xl font-bold text-blue-600">Jan 25</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
