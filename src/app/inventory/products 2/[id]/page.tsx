'use client';

import React from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Edit,
  Package,
  CheckCircle,
  AlertTriangle,
  Calendar,
  TrendingUp,
  TrendingDown,
  ArrowRightLeft,
  Eye,
  Clock,
  DollarSign,
  BarChart3,
  Settings,
  Download,
  Share
} from 'lucide-react';
import Link from 'next/link';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const productId = params.id;

  // Mock product data - in real app, fetch from API
  const product = {
    id: 'LAP001',
    name: 'Dell Laptop - Inspiron 15',
    description: 'High-performance laptop with Intel i7 processor',
    specifications: '16GB RAM, 512GB SSD, 15.6" Display',
    brand: 'Dell',
    model: 'Inspiron 15',
    barcode: '1234567890123',
    weight: '2.5 kg',
    dimensions: '35.8 x 24.7 x 1.9 cm',
    category: 'Electronics',
    price: '₹45,000',
    status: 'Active',
    image: '📷',
    currentStock: 25,
    minStock: 5,
    maxStock: 50,
    reorderLevel: 10
  };

  const stockMovements = [
    {
      id: 1,
      type: 'in',
      quantity: 5,
      date: 'Today, 10:30 AM',
      description: 'Stock in: +5 units',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'out',
      quantity: 2,
      date: 'Today, 09:15 AM',
      description: 'Stock out: -2 units',
      icon: TrendingDown,
      color: 'text-red-600'
    },
    {
      id: 3,
      type: 'transfer',
      quantity: 3,
      date: 'Yesterday, 16:20 PM',
      description: 'Stock transfer: -3 units to Store B',
      icon: ArrowRightLeft,
      color: 'text-purple-600'
    },
    {
      id: 4,
      type: 'in',
      quantity: 10,
      date: 'Yesterday, 14:30 PM',
      description: 'Stock in: +10 units',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      id: 5,
      type: 'out',
      quantity: 1,
      date: 'Yesterday, 12:45 PM',
      description: 'Stock out: -1 unit',
      icon: TrendingDown,
      color: 'text-red-600'
    }
  ];

  const getStockStatus = (current: number, min: number, max: number) => {
    if (current === 0) return { status: 'Out of Stock', color: 'text-red-600', bgColor: 'bg-red-50 dark:bg-red-900/20' };
    if (current <= min) return { status: 'Low Stock', color: 'text-orange-600', bgColor: 'bg-orange-50 dark:bg-orange-900/20' };
    if (current >= max) return { status: 'Overstocked', color: 'text-yellow-600', bgColor: 'bg-yellow-50 dark:bg-yellow-900/20' };
    return { status: 'In Stock', color: 'text-green-600', bgColor: 'bg-green-50 dark:bg-green-900/20' };
  };

  const stockStatus = getStockStatus(product.currentStock, product.minStock, product.maxStock);

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/inventory/products">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Products
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📦 Product Detail</h1>
              <p className="text-gray-600 dark:text-gray-400">Detailed view of {product.name}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Edit className="h-4 w-4 mr-2" />
              Edit Product
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline">
              <Share className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Product Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start space-x-6">
              {/* Product Image */}
              <div className="w-32 h-32 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                <span className="text-4xl">{product.image}</span>
              </div>
              
              {/* Product Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{product.name}</h2>
                    <div className="mt-2 space-y-1">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-medium">SKU:</span> {product.id}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-medium">Category:</span> {product.category}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-medium">Brand:</span> {product.brand}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-medium">Price:</span> {product.price}
                      </p>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge className={`${stockStatus.bgColor} ${stockStatus.color} border-0`}>
                          {product.status} ✅
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Product Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Package className="h-5 w-5 mr-2" />
              Product Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Product Name
                  </label>
                  <p className="text-gray-900 dark:text-white">{product.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Description
                  </label>
                  <p className="text-gray-900 dark:text-white">{product.description}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Specifications
                  </label>
                  <p className="text-gray-900 dark:text-white">{product.specifications}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Brand
                  </label>
                  <p className="text-gray-900 dark:text-white">{product.brand}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Model
                  </label>
                  <p className="text-gray-900 dark:text-white">{product.model}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Barcode
                  </label>
                  <p className="text-gray-900 dark:text-white font-mono">{product.barcode}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Weight
                  </label>
                  <p className="text-gray-900 dark:text-white">{product.weight}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Dimensions
                  </label>
                  <p className="text-gray-900 dark:text-white">{product.dimensions}</p>
                </div>
                <div className="pt-4">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Product Info
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stock Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Stock Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <Package className="h-6 w-6 text-blue-600" />
                </div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Current Stock</p>
                <p className="text-2xl font-bold text-blue-600">{product.currentStock}</p>
                <Button variant="ghost" size="sm" className="mt-2">View Details</Button>
              </div>
              <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <AlertTriangle className="h-6 w-6 text-orange-600" />
                </div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Min Stock</p>
                <p className="text-2xl font-bold text-orange-600">{product.minStock}</p>
                <Button variant="ghost" size="sm" className="mt-2">Edit</Button>
              </div>
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Max Stock</p>
                <p className="text-2xl font-bold text-green-600">{product.maxStock}</p>
                <Button variant="ghost" size="sm" className="mt-2">Edit</Button>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <Settings className="h-6 w-6 text-purple-600" />
                </div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Reorder Level</p>
                <p className="text-2xl font-bold text-purple-600">{product.reorderLevel}</p>
                <Button variant="ghost" size="sm" className="mt-2">Edit</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Stock Movements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Recent Stock Movements
              </div>
              <Button variant="outline" size="sm">
                View All Movements
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stockMovements.map((movement) => {
                const Icon = movement.icon;
                return (
                  <div key={movement.id} className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <div className={`p-2 rounded-full bg-white dark:bg-gray-700 shadow-sm`}>
                      <Icon className={`h-4 w-4 ${movement.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{movement.description}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {movement.date}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Stock Level Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Stock Level Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">Stock level chart for {product.name}</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">Integration with analytics service required</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
