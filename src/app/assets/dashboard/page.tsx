'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  LayoutDashboard, 
  TrendingUp, 
  TrendingDown,
  Building,
  DollarSign,
  Calendar,
  Eye,
  Download,
  Filter,
  Target,
  CheckCircle,
  AlertTriangle,
  Clock,
  Users,
  Star,
  Package,
  Wrench,
  Shield,
  Archive
} from 'lucide-react';

export default function AssetDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const keyMetrics = [
    {
      title: 'Total Assets',
      value: '2,500',
      change: '+5%',
      description: 'Compared to last month',
      icon: Package,
      color: 'text-blue-600'
    },
    {
      title: 'Asset Value',
      value: '₹25.5M',
      change: '+12%',
      description: 'Total asset value',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Maintenance Due',
      value: '45',
      change: '-8%',
      description: 'Assets requiring maintenance',
      icon: Wrench,
      color: 'text-yellow-600'
    },
    {
      title: 'Asset Utilization',
      value: '85%',
      change: '+3%',
      description: 'Average utilization rate',
      icon: Target,
      color: 'text-purple-600'
    }
  ];

  const recentAssets = [
    {
      id: 'AST-001',
      name: 'Dell Laptop - XPS 13',
      category: 'IT Equipment',
      status: 'Active',
      location: 'IT Department',
      value: 75000,
      lastMaintenance: '2024-01-10',
      nextMaintenance: '2024-04-10'
    },
    {
      id: 'AST-002',
      name: 'Office Chair - Ergonomic',
      category: 'Furniture',
      status: 'Active',
      location: 'HR Department',
      value: 15000,
      lastMaintenance: '2024-01-05',
      nextMaintenance: '2024-07-05'
    },
    {
      id: 'AST-003',
      name: 'Printer - HP LaserJet',
      category: 'Office Equipment',
      status: 'Maintenance',
      location: 'Finance Department',
      value: 25000,
      lastMaintenance: '2024-01-15',
      nextMaintenance: '2024-02-15'
    },
    {
      id: 'AST-004',
      name: 'Server - Dell PowerEdge',
      category: 'IT Equipment',
      status: 'Active',
      location: 'Server Room',
      value: 150000,
      lastMaintenance: '2024-01-12',
      nextMaintenance: '2024-04-12'
    },
    {
      id: 'AST-005',
      name: 'Desk - Executive',
      category: 'Furniture',
      status: 'Active',
      location: 'CEO Office',
      value: 35000,
      lastMaintenance: '2024-01-08',
      nextMaintenance: '2024-07-08'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'Maintenance':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Maintenance</Badge>;
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>;
    }
  };

  const getChangeIcon = (change: string) => {
    return change.startsWith('+') ? (
      <TrendingUp className="h-4 w-4 text-green-500" />
    ) : (
      <TrendingDown className="h-4 w-4 text-red-500" />
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Asset Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Overview of asset statistics and quick actions
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {keyMetrics.map((metric, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {metric.title}
                  </p>
                  <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{metric.description}</p>
                </div>
                <div className="flex items-center space-x-2">
                  {getChangeIcon(metric.change)}
                  <metric.icon className="h-8 w-8 text-gray-400" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Asset Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Package className="h-5 w-5 text-blue-500" />
              <h3 className="text-lg font-semibold">Asset Categories</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Building className="h-5 w-5 text-blue-500" />
                  <span className="font-medium">IT Equipment</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">1,200</p>
                  <p className="text-sm text-gray-500">48% of total</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Package className="h-5 w-5 text-green-500" />
                  <span className="font-medium">Furniture</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">800</p>
                  <p className="text-sm text-gray-500">32% of total</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Wrench className="h-5 w-5 text-yellow-500" />
                  <span className="font-medium">Office Equipment</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-yellow-600">500</p>
                  <p className="text-sm text-gray-500">20% of total</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="h-5 w-5 text-green-500" />
              <h3 className="text-lg font-semibold">Asset Trends</h3>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
              <div className="mb-4">
                <h4 className="text-lg font-medium mb-2">Asset Trends Chart</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Visual representation of asset trends over time
                </p>
              </div>
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span>Total Assets</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span>Asset Value</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                  <span>Maintenance</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Assets */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Package className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Recent Assets</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium">Asset</th>
                  <th className="text-left py-3 px-4 font-medium">Category</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Location</th>
                  <th className="text-left py-3 px-4 font-medium">Value</th>
                  <th className="text-left py-3 px-4 font-medium">Next Maintenance</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentAssets.map((asset) => (
                  <tr key={asset.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Package className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="font-medium">{asset.name}</p>
                          <p className="text-sm text-gray-500">{asset.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm">{asset.category}</span>
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(asset.status)}
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm">{asset.location}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-4 w-4 text-gray-400" />
                        <span>₹{asset.value.toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm">{asset.nextMaintenance}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Target className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Package className="h-6 w-6" />
              <span>Add Asset</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Wrench className="h-6 w-6" />
              <span>Schedule Maintenance</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <TrendingUp className="h-6 w-6" />
              <span>Transfer Asset</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <FileText className="h-6 w-6" />
              <span>Generate Report</span>
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
