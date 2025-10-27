'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  Search, 
  Filter,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Eye,
  Edit,
  Download,
  RefreshCw
} from 'lucide-react';

export default function InventoryStock() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLocation, setFilterLocation] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const stockData = [
    {
      id: 1,
      productName: 'Laptop Dell XPS 13',
      sku: 'PROD001',
      location: 'Main Warehouse',
      currentStock: 25,
      reservedStock: 5,
      availableStock: 20,
      minStock: 10,
      maxStock: 100,
      reorderPoint: 15,
      status: 'in_stock',
      lastUpdated: '2024-01-15',
      value: 2375000
    },
    {
      id: 2,
      productName: 'Office Chair Ergonomic',
      sku: 'PROD002',
      location: 'Main Warehouse',
      currentStock: 8,
      reservedStock: 2,
      availableStock: 6,
      minStock: 5,
      maxStock: 50,
      reorderPoint: 8,
      status: 'low_stock',
      lastUpdated: '2024-01-14',
      value: 256000
    },
    {
      id: 3,
      productName: 'Wireless Mouse',
      sku: 'PROD003',
      location: 'Branch Office - Mumbai',
      currentStock: 0,
      reservedStock: 0,
      availableStock: 0,
      minStock: 20,
      maxStock: 200,
      reorderPoint: 25,
      status: 'out_of_stock',
      lastUpdated: '2024-01-13',
      value: 0
    },
    {
      id: 4,
      productName: 'Desk Lamp LED',
      sku: 'PROD004',
      location: 'Main Warehouse',
      currentStock: 45,
      reservedStock: 10,
      availableStock: 35,
      minStock: 15,
      maxStock: 100,
      reorderPoint: 20,
      status: 'in_stock',
      lastUpdated: '2024-01-12',
      value: 99000
    },
    {
      id: 5,
      productName: 'Monitor 24" 4K',
      sku: 'PROD005',
      location: 'Branch Office - Delhi',
      currentStock: 12,
      reservedStock: 3,
      availableStock: 9,
      minStock: 8,
      maxStock: 50,
      reorderPoint: 10,
      status: 'in_stock',
      lastUpdated: '2024-01-11',
      value: 216000
    }
  ];

  const filteredData = stockData.filter(item => {
    const matchesSearch = item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = filterLocation === 'all' || item.location === filterLocation;
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    return matchesSearch && matchesLocation && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in_stock':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">In Stock</Badge>;
      case 'low_stock':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Low Stock</Badge>;
      case 'out_of_stock':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Out of Stock</Badge>;
      case 'overstock':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Overstock</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'in_stock':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'low_stock':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'out_of_stock':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'overstock':
        return <TrendingUp className="h-5 w-5 text-blue-500" />;
      default:
        return <Package className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStockLevel = (current: number, min: number, max: number) => {
    if (current === 0) return { level: 0, color: 'bg-red-500' };
    if (current <= min) return { level: (current / min) * 100, color: 'bg-yellow-500' };
    if (current >= max * 0.9) return { level: 100, color: 'bg-blue-500' };
    return { level: (current / max) * 100, color: 'bg-green-500' };
  };

  const stats = [
    { title: 'Total Products', value: '1,245', color: 'text-blue-600' },
    { title: 'Total Stock Value', value: '₹2,45,00,000', color: 'text-green-600' },
    { title: 'Low Stock Items', value: '45', color: 'text-yellow-600' },
    { title: 'Out of Stock', value: '20', color: 'text-red-600' }
  ];

  const locations = ['all', 'Main Warehouse', 'Branch Office - Mumbai', 'Branch Office - Delhi', 'Branch Office - Bangalore'];
  const statuses = ['all', 'in_stock', 'low_stock', 'out_of_stock', 'overstock'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Stock Monitoring</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Monitor stock levels across all locations
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <BarChart3 className="mr-2 h-4 w-4" />
              Stock Report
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
                <Package className="h-8 w-8 text-gray-400" />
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
                  placeholder="Search products or locations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location === 'all' ? 'All Locations' : location}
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
                    {status === 'all' ? 'All Status' : status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Stock Data */}
        <div className="space-y-4">
          {filteredData.map((item) => {
            const stockLevel = getStockLevel(item.currentStock, item.minStock, item.maxStock);
            return (
              <Card key={item.id} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      {getStatusIcon(item.status)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold">{item.productName}</h3>
                        {getStatusBadge(item.status)}
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        SKU: {item.sku} • Location: {item.location}
                      </p>
                      <p className="text-sm text-gray-500">
                        Last Updated: {item.lastUpdated}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Current Stock</p>
                      <p className="text-lg font-bold">{item.currentStock}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Available</p>
                      <p className="text-lg font-bold">{item.availableStock}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Reserved</p>
                      <p className="text-lg font-bold">{item.reservedStock}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Stock Value</p>
                      <p className="text-lg font-bold">₹{item.value.toLocaleString()}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500">Stock Range</p>
                      <p className="text-sm">{item.minStock} - {item.maxStock}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Reorder Point</p>
                      <p className="text-sm">{item.reorderPoint}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Stock Level</p>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div
                          className={`h-2 rounded-full ${stockLevel.color}`}
                          style={{ width: `${Math.min(stockLevel.level, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <TrendingUp className="h-4 w-4 mr-1" />
                        Reorder
                      </Button>
                      <Button variant="outline" size="sm">
                        <BarChart3 className="h-4 w-4 mr-1" />
                        Analyze
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Stock Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Stock Alerts</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-800 dark:text-red-200">
                    Wireless Mouse - Out of Stock
                  </p>
                  <p className="text-xs text-red-600 dark:text-red-300">
                    Branch Office - Mumbai • 0 units available
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                    Office Chair - Low Stock
                  </p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-300">
                    Main Warehouse • 8 units (min: 5)
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                    Monitor 24" 4K - Near Reorder Point
                  </p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-300">
                    Branch Office - Delhi • 12 units (reorder: 10)
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Top Stock Locations</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded flex items-center justify-center">
                    <Package className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Main Warehouse</p>
                    <p className="text-xs text-gray-500">Primary location</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">1,156 items</p>
                  <p className="text-xs text-green-600">₹2,15,00,000</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded flex items-center justify-center">
                    <Package className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Branch Office - Mumbai</p>
                    <p className="text-xs text-gray-500">Secondary location</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">45 items</p>
                  <p className="text-xs text-green-600">₹15,00,000</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded flex items-center justify-center">
                    <Package className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Branch Office - Delhi</p>
                    <p className="text-xs text-gray-500">Secondary location</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">32 items</p>
                  <p className="text-xs text-green-600">₹12,00,000</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded flex items-center justify-center">
                    <Package className="h-4 w-4 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Branch Office - Bangalore</p>
                    <p className="text-xs text-gray-500">Secondary location</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">12 items</p>
                  <p className="text-xs text-green-600">₹3,00,000</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}