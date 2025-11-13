'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  Search, 
  Filter,
  Download,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Package,
  Calendar,
  DollarSign,
  BarChart3
} from 'lucide-react';

export default function InventoryAging() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterAging, setFilterAging] = useState('all');

  const agingData = [
    {
      id: 1,
      sku: 'PROD001',
      name: 'Laptop Dell XPS 13',
      category: 'Electronics',
      currentStock: 25,
      cost: 95000,
      totalValue: 2375000,
      daysInStock: 45,
      agingCategory: '30-60 days',
      lastMovement: '2024-01-15',
      supplier: 'Tech Solutions Ltd',
      status: 'normal'
    },
    {
      id: 2,
      sku: 'PROD002',
      name: 'Office Chair Ergonomic',
      category: 'Furniture',
      currentStock: 8,
      cost: 32000,
      totalValue: 256000,
      daysInStock: 75,
      agingCategory: '60-90 days',
      lastMovement: '2024-01-10',
      supplier: 'Furniture World',
      status: 'aging'
    },
    {
      id: 3,
      sku: 'PROD003',
      name: 'Wireless Mouse',
      category: 'Electronics',
      currentStock: 0,
      cost: 1800,
      totalValue: 0,
      daysInStock: 0,
      agingCategory: 'Out of Stock',
      lastMovement: '2024-01-13',
      supplier: 'ElectroMart',
      status: 'out_of_stock'
    },
    {
      id: 4,
      sku: 'PROD004',
      name: 'Desk Lamp LED',
      category: 'Furniture',
      currentStock: 45,
      cost: 2200,
      totalValue: 99000,
      daysInStock: 120,
      agingCategory: '90+ days',
      lastMovement: '2024-01-05',
      supplier: 'Lighting Solutions',
      status: 'stale'
    },
    {
      id: 5,
      sku: 'PROD005',
      name: 'Monitor 24" 4K',
      category: 'Electronics',
      currentStock: 12,
      cost: 18000,
      totalValue: 216000,
      daysInStock: 15,
      agingCategory: '0-30 days',
      lastMovement: '2024-01-20',
      supplier: 'Display Tech',
      status: 'fresh'
    }
  ];

  const filteredData = agingData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    const matchesAging = filterAging === 'all' || item.agingCategory === filterAging;
    return matchesSearch && matchesCategory && matchesAging;
  });

  const getAgingBadge = (category: string) => {
    switch (category) {
      case '0-30 days':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Fresh</Badge>;
      case '30-60 days':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Normal</Badge>;
      case '60-90 days':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Aging</Badge>;
      case '90+ days':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Stale</Badge>;
      case 'Out of Stock':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Out of Stock</Badge>;
      default:
        return <Badge variant="outline">{category}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'fresh':
        return <TrendingUp className="h-5 w-5 text-green-500" />;
      case 'normal':
        return <Clock className="h-5 w-5 text-blue-500" />;
      case 'aging':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'stale':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'out_of_stock':
        return <Package className="h-5 w-5 text-gray-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const stats = [
    { title: 'Total Inventory Value', value: '₹29,45,000', color: 'text-blue-600' },
    { title: 'Fresh Stock (0-30 days)', value: '₹2,16,000', color: 'text-green-600' },
    { title: 'Aging Stock (60+ days)', value: '₹3,45,000', color: 'text-yellow-600' },
    { title: 'Stale Stock (90+ days)', value: '₹99,000', color: 'text-red-600' }
  ];

  const categories = ['all', 'Electronics', 'Furniture', 'Office Supplies', 'Software', 'Hardware'];
  const agingCategories = ['all', '0-30 days', '30-60 days', '60-90 days', '90+ days', 'Out of Stock'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Inventory Aging Analysis</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Analyze stock aging and identify slow-moving inventory
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
            <Button>
              <BarChart3 className="mr-2 h-4 w-4" />
              Generate Analysis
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
                <Clock className="h-8 w-8 text-gray-400" />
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
                  placeholder="Search products..."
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
                value={filterAging}
                onChange={(e) => setFilterAging(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {agingCategories.map((aging) => (
                  <option key={aging} value={aging}>
                    {aging === 'all' ? 'All Aging' : aging}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Aging Analysis */}
        <div className="space-y-4">
          {filteredData.map((item) => (
            <Card key={item.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getStatusIcon(item.status)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{item.name}</h3>
                      {getAgingBadge(item.agingCategory)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      SKU: {item.sku} • Category: {item.category} • Supplier: {item.supplier}
                    </p>
                    <p className="text-sm text-gray-500">
                      Last Movement: {item.lastMovement} • Days in Stock: {item.daysInStock}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Current Stock</p>
                    <p className="text-lg font-bold">{item.currentStock}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Unit Cost</p>
                    <p className="text-lg font-bold">₹{item.cost.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Total Value</p>
                    <p className="text-lg font-bold">₹{item.totalValue.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Days in Stock</p>
                    <p className="text-lg font-bold">{item.daysInStock}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Aging Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Aging Distribution</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Fresh (0-30 days)</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">₹2,16,000</p>
                  <p className="text-xs text-gray-500">7.3%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">Normal (30-60 days)</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">₹23,75,000</p>
                  <p className="text-xs text-gray-500">80.6%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">Aging (60-90 days)</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">₹2,56,000</p>
                  <p className="text-xs text-gray-500">8.7%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Stale (90+ days)</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">₹99,000</p>
                  <p className="text-xs text-gray-500">3.4%</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recommendations</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-red-800 dark:text-red-200">
                      Consider discounting stale inventory
                    </p>
                    <p className="text-xs text-red-600 dark:text-red-300">
                      Desk Lamp LED has been in stock for 120+ days
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                      Review aging stock regularly
                    </p>
                    <p className="text-xs text-yellow-600 dark:text-yellow-300">
                      Office Chair approaching 90-day threshold
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-start space-x-3">
                  <TrendingUp className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-green-800 dark:text-green-200">
                      Fresh stock performing well
                    </p>
                    <p className="text-xs text-green-600 dark:text-green-300">
                      Monitor 24" 4K moving quickly
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Aging Chart */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Inventory Aging Trend</h3>
            <Button variant="outline" size="sm">View Chart</Button>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
            <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Inventory Aging Trend Chart</p>
            <p className="text-sm text-gray-400 mt-2">Visual representation of stock aging over time</p>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}