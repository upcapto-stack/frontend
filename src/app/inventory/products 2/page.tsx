'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

export default function InventoryProducts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const products = [
    {
      id: 1,
      sku: 'PROD001',
      name: 'Laptop Dell XPS 13',
      category: 'Electronics',
      brand: 'Dell',
      price: 120000,
      cost: 95000,
      stock: 25,
      minStock: 10,
      maxStock: 100,
      status: 'active',
      supplier: 'Tech Solutions Ltd',
      lastUpdated: '2024-01-15',
      description: 'High-performance laptop for business use'
    },
    {
      id: 2,
      sku: 'PROD002',
      name: 'Office Chair Ergonomic',
      category: 'Furniture',
      brand: 'Herman Miller',
      price: 45000,
      cost: 32000,
      stock: 8,
      minStock: 5,
      maxStock: 50,
      status: 'low_stock',
      supplier: 'Furniture World',
      lastUpdated: '2024-01-14',
      description: 'Ergonomic office chair for comfort'
    },
    {
      id: 3,
      sku: 'PROD003',
      name: 'Wireless Mouse',
      category: 'Electronics',
      brand: 'Logitech',
      price: 2500,
      cost: 1800,
      stock: 0,
      minStock: 20,
      maxStock: 200,
      status: 'out_of_stock',
      supplier: 'ElectroMart',
      lastUpdated: '2024-01-13',
      description: 'Wireless optical mouse with USB receiver'
    },
    {
      id: 4,
      sku: 'PROD004',
      name: 'Desk Lamp LED',
      category: 'Furniture',
      brand: 'IKEA',
      price: 3500,
      cost: 2200,
      stock: 45,
      minStock: 15,
      maxStock: 100,
      status: 'active',
      supplier: 'Lighting Solutions',
      lastUpdated: '2024-01-12',
      description: 'LED desk lamp with adjustable brightness'
    },
    {
      id: 5,
      sku: 'PROD005',
      name: 'Monitor 24" 4K',
      category: 'Electronics',
      brand: 'Samsung',
      price: 25000,
      cost: 18000,
      stock: 12,
      minStock: 8,
      maxStock: 50,
      status: 'active',
      supplier: 'Display Tech',
      lastUpdated: '2024-01-11',
      description: '24-inch 4K UHD monitor for professional use'
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || product.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'low_stock':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Low Stock</Badge>;
      case 'out_of_stock':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Out of Stock</Badge>;
      case 'discontinued':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Discontinued</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getStockStatus = (stock: number, minStock: number) => {
    if (stock === 0) return { icon: AlertTriangle, color: 'text-red-500', text: 'Out of Stock' };
    if (stock <= minStock) return { icon: AlertTriangle, color: 'text-yellow-500', text: 'Low Stock' };
    return { icon: CheckCircle, color: 'text-green-500', text: 'In Stock' };
  };

  const stats = [
    { title: 'Total Products', value: '1,245', color: 'text-blue-600' },
    { title: 'Active Products', value: '1,180', color: 'text-green-600' },
    { title: 'Low Stock Items', value: '45', color: 'text-yellow-600' },
    { title: 'Out of Stock', value: '20', color: 'text-red-600' }
  ];

  const categories = ['all', 'Electronics', 'Furniture', 'Office Supplies', 'Software', 'Hardware'];
  const statuses = ['all', 'active', 'low_stock', 'out_of_stock', 'discontinued'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Product Management</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage inventory products and stock levels
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Import
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Product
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

        {/* Products */}
        <div className="space-y-4">
          {filteredProducts.map((product) => {
            const stockStatus = getStockStatus(product.stock, product.minStock);
            return (
              <Card key={product.id} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                      <Package className="h-8 w-8 text-gray-500" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold">{product.name}</h3>
                        {getStatusBadge(product.status)}
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        SKU: {product.sku} • Brand: {product.brand} • Category: {product.category}
                      </p>
                      <p className="text-sm text-gray-500">{product.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Stock</p>
                      <p className="text-lg font-bold">{product.stock}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Price</p>
                      <p className="text-lg font-bold">₹{product.price.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Cost</p>
                      <p className="text-lg font-bold">₹{product.cost.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Margin</p>
                      <p className="text-lg font-bold text-green-600">
                        {Math.round(((product.price - product.cost) / product.price) * 100)}%
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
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
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500">Stock Status</p>
                      <div className="flex items-center space-x-1">
                        <stockStatus.icon className={`h-4 w-4 ${stockStatus.color}`} />
                        <span className="text-sm">{stockStatus.text}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Supplier</p>
                      <p className="text-sm">{product.supplier}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Stock Range</p>
                      <p className="text-sm">{product.minStock} - {product.maxStock}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Last Updated</p>
                      <p className="text-sm">{product.lastUpdated}</p>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Product Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Top Selling Products</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded flex items-center justify-center">
                    <Package className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Laptop Dell XPS 13</p>
                    <p className="text-xs text-gray-500">Electronics</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">125 units</p>
                  <p className="text-xs text-green-600">+15%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded flex items-center justify-center">
                    <Package className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Office Chair Ergonomic</p>
                    <p className="text-xs text-gray-500">Furniture</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">89 units</p>
                  <p className="text-xs text-green-600">+8%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded flex items-center justify-center">
                    <Package className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Monitor 24" 4K</p>
                    <p className="text-xs text-gray-500">Electronics</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">67 units</p>
                  <p className="text-xs text-green-600">+12%</p>
                </div>
              </div>
            </div>
          </Card>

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
                    Current: 0, Minimum: 20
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
                    Current: 8, Minimum: 5
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                    Desk Lamp - Approaching Minimum
                  </p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-300">
                    Current: 45, Minimum: 15
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}