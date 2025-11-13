'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Tag, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
  TrendingUp,
  TrendingDown,
  Star,
  BarChart3,
  Package
} from 'lucide-react';

export default function InventoryBrands() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const brands = [
    {
      id: 1,
      name: 'Dell',
      category: 'Electronics',
      logo: '/brands/dell.png',
      products: 45,
      totalValue: 15000000,
      status: 'active',
      rating: 4.5,
      establishedYear: 1984,
      country: 'USA',
      description: 'Leading computer technology company',
      lastUpdated: '2024-01-15'
    },
    {
      id: 2,
      name: 'Herman Miller',
      category: 'Furniture',
      logo: '/brands/herman-miller.png',
      products: 12,
      totalValue: 8500000,
      status: 'active',
      rating: 4.8,
      establishedYear: 1905,
      country: 'USA',
      description: 'Premium office furniture manufacturer',
      lastUpdated: '2024-01-14'
    },
    {
      id: 3,
      name: 'Logitech',
      category: 'Electronics',
      logo: '/brands/logitech.png',
      products: 78,
      totalValue: 3200000,
      status: 'active',
      rating: 4.3,
      establishedYear: 1981,
      country: 'Switzerland',
      description: 'Computer peripherals and accessories',
      lastUpdated: '2024-01-13'
    },
    {
      id: 4,
      name: 'IKEA',
      category: 'Furniture',
      logo: '/brands/ikea.png',
      products: 156,
      totalValue: 12000000,
      status: 'active',
      rating: 4.2,
      establishedYear: 1943,
      country: 'Sweden',
      description: 'Affordable home and office furniture',
      lastUpdated: '2024-01-12'
    },
    {
      id: 5,
      name: 'Samsung',
      category: 'Electronics',
      logo: '/brands/samsung.png',
      products: 89,
      totalValue: 25000000,
      status: 'active',
      rating: 4.6,
      establishedYear: 1938,
      country: 'South Korea',
      description: 'Global electronics and technology company',
      lastUpdated: '2024-01-11'
    },
    {
      id: 6,
      name: 'Apple',
      category: 'Electronics',
      logo: '/brands/apple.png',
      products: 23,
      totalValue: 45000000,
      status: 'inactive',
      rating: 4.9,
      establishedYear: 1976,
      country: 'USA',
      description: 'Technology and consumer electronics',
      lastUpdated: '2024-01-10'
    }
  ];

  const filteredBrands = brands.filter(brand => {
    const matchesSearch = brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         brand.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         brand.country.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || brand.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || brand.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'inactive':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Inactive</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const stats = [
    { title: 'Total Brands', value: '156', color: 'text-blue-600' },
    { title: 'Active Brands', value: '142', color: 'text-green-600' },
    { title: 'Total Products', value: '1,245', color: 'text-purple-600' },
    { title: 'Total Brand Value', value: '₹2,45,00,000', color: 'text-orange-600' }
  ];

  const categories = ['all', 'Electronics', 'Furniture', 'Office Supplies', 'Software', 'Hardware'];
  const statuses = ['all', 'active', 'inactive', 'pending'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Brand Management</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage product brands and their information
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
              Add Brand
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
                <Tag className="h-8 w-8 text-gray-400" />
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
                  placeholder="Search brands..."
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

        {/* Brands */}
        <div className="space-y-4">
          {filteredBrands.map((brand) => (
            <Card key={brand.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                    <Tag className="h-8 w-8 text-gray-500" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{brand.name}</h3>
                      {getStatusBadge(brand.status)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{brand.description}</p>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                      <span>Category: {brand.category}</span>
                      <span>Country: {brand.country}</span>
                      <span>Est: {brand.establishedYear}</span>
                    </div>
                    <div className="flex items-center space-x-1 mt-1">
                      {getRatingStars(brand.rating)}
                      <span className="text-sm text-gray-500 ml-1">({brand.rating})</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Products</p>
                    <p className="text-lg font-bold">{brand.products}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Total Value</p>
                    <p className="text-lg font-bold">₹{brand.totalValue.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Rating</p>
                    <p className="text-lg font-bold">{brand.rating}/5</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Last Updated</p>
                    <p className="text-sm font-medium">{brand.lastUpdated}</p>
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
            </Card>
          ))}
        </div>

        {/* Brand Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Top Performing Brands</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded flex items-center justify-center">
                    <Tag className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Apple</p>
                    <p className="text-xs text-gray-500">Electronics</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">₹4,50,00,000</p>
                  <p className="text-xs text-green-600">+25%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded flex items-center justify-center">
                    <Tag className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Samsung</p>
                    <p className="text-xs text-gray-500">Electronics</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">₹2,50,00,000</p>
                  <p className="text-xs text-green-600">+18%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded flex items-center justify-center">
                    <Tag className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Dell</p>
                    <p className="text-xs text-gray-500">Electronics</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">₹1,50,00,000</p>
                  <p className="text-xs text-green-600">+12%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded flex items-center justify-center">
                    <Tag className="h-4 w-4 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">IKEA</p>
                    <p className="text-xs text-gray-500">Furniture</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">₹1,20,00,000</p>
                  <p className="text-xs text-green-600">+8%</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Brand Categories</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">Electronics</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">89 brands</p>
                  <p className="text-xs text-gray-500">57.1%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Furniture</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">34 brands</p>
                  <p className="text-xs text-gray-500">21.8%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-sm">Office Supplies</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">23 brands</p>
                  <p className="text-xs text-gray-500">14.7%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-sm">Software</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">10 brands</p>
                  <p className="text-xs text-gray-500">6.4%</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Brand Performance */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Brand Performance Metrics</h3>
            <Button variant="outline" size="sm">View Full Report</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-8 w-8 text-green-500" />
                <div>
                  <p className="font-medium">Revenue Growth</p>
                  <p className="text-sm text-gray-500">+15.2% this quarter</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Package className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="font-medium">Product Count</p>
                  <p className="text-sm text-gray-500">1,245 active products</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <BarChart3 className="h-8 w-8 text-purple-500" />
                <div>
                  <p className="font-medium">Market Share</p>
                  <p className="text-sm text-gray-500">23.5% of total inventory</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}