'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Plus, 
  BarChart3, 
  Package, 
  AlertTriangle, 
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Filter,
  Menu,
  ChevronRight,
  Eye,
  Edit,
  MoreVertical
} from 'lucide-react';

interface MobileInventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
  lastUpdated: string;
}

export default function MobileInventoryDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showFilters, setShowFilters] = useState(false);

  const [stats, setStats] = useState({
    totalItems: 1350,
    inStock: 1250,
    lowStock: 45,
    outOfStock: 55,
    totalValue: 45200000
  });

  const [inventoryItems, setInventoryItems] = useState<MobileInventoryItem[]>([
    {
      id: '1',
      sku: 'LAP001',
      name: 'Dell Laptop',
      category: 'Electronics',
      stock: 45,
      price: 65000,
      status: 'in_stock',
      lastUpdated: '2 hours ago'
    },
    {
      id: '2',
      sku: 'CHR001',
      name: 'Office Chair',
      category: 'Furniture',
      stock: 120,
      price: 8000,
      status: 'in_stock',
      lastUpdated: '4 hours ago'
    },
    {
      id: '3',
      sku: 'KEY001',
      name: 'Keyboard',
      category: 'Electronics',
      stock: 0,
      price: 2000,
      status: 'out_of_stock',
      lastUpdated: '1 day ago'
    },
    {
      id: '4',
      sku: 'MOU001',
      name: 'Mouse',
      category: 'Electronics',
      stock: 5,
      price: 500,
      status: 'low_stock',
      lastUpdated: '6 hours ago'
    },
    {
      id: '5',
      sku: 'PRN001',
      name: 'HP Printer',
      category: 'Electronics',
      stock: 25,
      price: 15000,
      status: 'in_stock',
      lastUpdated: '3 hours ago'
    }
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in_stock':
        return <Badge className="bg-green-100 text-green-800 text-xs">🟢 In Stock</Badge>;
      case 'low_stock':
        return <Badge className="bg-yellow-100 text-yellow-800 text-xs">🟡 Low Stock</Badge>;
      case 'out_of_stock':
        return <Badge className="bg-red-100 text-red-800 text-xs">🔴 Out of Stock</Badge>;
      default:
        return <Badge className="text-xs">Unknown</Badge>;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_stock':
        return 'text-green-600';
      case 'low_stock':
        return 'text-yellow-600';
      case 'out_of_stock':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-gray-900">📊 Inventory</h1>
              <p className="text-xs text-gray-600">Manage your inventory</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button size="sm" variant="outline">
                <Search className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="outline">
                <Plus className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="outline">
                <BarChart3 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="flex overflow-x-auto">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 ${
              activeTab === 'dashboard'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('items')}
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 ${
              activeTab === 'items'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500'
            }`}
          >
            Items
          </button>
          <button
            onClick={() => setActiveTab('alerts')}
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 ${
              activeTab === 'alerts'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500'
            }`}
          >
            Alerts
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 ${
              activeTab === 'analytics'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500'
            }`}
          >
            Analytics
          </button>
        </div>
      </div>

      {/* Mobile Content */}
      <div className="p-4">
        {activeTab === 'dashboard' && (
          <div className="space-y-4">
            {/* Mobile Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-gray-600">Total Items</p>
                      <p className="text-lg font-bold text-gray-900">{stats.totalItems.toLocaleString()}</p>
                    </div>
                    <Package className="h-6 w-6 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-gray-600">In Stock</p>
                      <p className="text-lg font-bold text-green-600">{stats.inStock.toLocaleString()}</p>
                    </div>
                    <TrendingUp className="h-6 w-6 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-gray-600">Low Stock</p>
                      <p className="text-lg font-bold text-yellow-600">{stats.lowStock.toLocaleString()}</p>
                    </div>
                    <AlertTriangle className="h-6 w-6 text-yellow-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-gray-600">Out of Stock</p>
                      <p className="text-lg font-bold text-red-600">{stats.outOfStock.toLocaleString()}</p>
                    </div>
                    <ShoppingCart className="h-6 w-6 text-red-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Button className="h-12 flex flex-col items-center justify-center space-y-1">
                    <Plus className="h-5 w-5" />
                    <span className="text-xs">Add Item</span>
                  </Button>
                  <Button variant="outline" className="h-12 flex flex-col items-center justify-center space-y-1">
                    <AlertTriangle className="h-5 w-5" />
                    <span className="text-xs">Low Stock</span>
                  </Button>
                  <Button variant="outline" className="h-12 flex flex-col items-center justify-center space-y-1">
                    <BarChart3 className="h-5 w-5" />
                    <span className="text-xs">Analytics</span>
                  </Button>
                  <Button variant="outline" className="h-12 flex flex-col items-center justify-center space-y-1">
                    <Filter className="h-5 w-5" />
                    <span className="text-xs">Filter</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'items' && (
          <div className="space-y-4">
            {/* Search and Filter Bar */}
            <div className="flex items-center space-x-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search items..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <Button size="sm" variant="outline" onClick={() => setShowFilters(!showFilters)}>
                <Filter className="h-4 w-4" />
              </Button>
            </div>

            {/* Filter Panel */}
            {showFilters && (
              <Card>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-gray-600">Category</label>
                      <select className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm">
                        <option>All Categories</option>
                        <option>Electronics</option>
                        <option>Furniture</option>
                        <option>Stationery</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-600">Stock Level</label>
                      <select className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm">
                        <option>All Levels</option>
                        <option>In Stock</option>
                        <option>Low Stock</option>
                        <option>Out of Stock</option>
                      </select>
                    </div>
                    <Button size="sm" className="w-full">
                      Apply Filters
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Inventory Items List */}
            <div className="space-y-3">
              {inventoryItems.map((item) => (
                <Card key={item.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-medium text-gray-900 text-sm">{item.name}</h3>
                          {getStatusBadge(item.status)}
                        </div>
                        <div className="text-xs text-gray-600 mb-2">
                          {item.sku} • {item.category}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div>
                              <span className="text-xs text-gray-600">Stock:</span>
                              <span className={`text-sm font-medium ml-1 ${getStatusColor(item.status)}`}>
                                {item.stock}
                              </span>
                            </div>
                            <div>
                              <span className="text-xs text-gray-600">Price:</span>
                              <span className="text-sm font-medium ml-1">
                                {formatCurrency(item.price)}
                              </span>
                            </div>
                          </div>
                          <div className="text-xs text-gray-500">
                            {item.lastUpdated}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 ml-2">
                        <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                          <MoreVertical className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <Button variant="outline" className="w-full">
              Load More...
            </Button>
          </div>
        )}

        {activeTab === 'alerts' && (
          <div className="space-y-4">
            {/* Alert Summary */}
            <div className="grid grid-cols-2 gap-3">
              <Card>
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600 mb-1">45</div>
                    <div className="text-xs text-gray-600">Low Stock</div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600 mb-1">55</div>
                    <div className="text-xs text-gray-600">Out of Stock</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Alert Items */}
            <div className="space-y-3">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-gray-900 text-sm">Mouse</h3>
                      <p className="text-xs text-gray-600">MOU001 • Electronics</p>
                    </div>
                    <Badge className="bg-red-100 text-red-800 text-xs">🔴 High</Badge>
                  </div>
                  <div className="mt-2 text-xs text-gray-600">
                    Current: 5 • Min: 20 • Difference: -15
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-gray-900 text-sm">Keyboard</h3>
                      <p className="text-xs text-gray-600">KEY001 • Electronics</p>
                    </div>
                    <Badge className="bg-red-100 text-red-800 text-xs">🔴 High</Badge>
                  </div>
                  <div className="mt-2 text-xs text-gray-600">
                    Current: 0 • Min: 10 • Difference: -10
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-4">
            {/* Analytics Cards */}
            <div className="grid grid-cols-2 gap-3">
              <Card>
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 mb-1">₹45.2L</div>
                    <div className="text-xs text-gray-600">Total Value</div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 mb-1">₹33.5K</div>
                    <div className="text-xs text-gray-600">Avg Price</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Category Distribution */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Category Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">Electronics</span>
                    </div>
                    <div className="text-sm font-medium">650 items (48%)</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Furniture</span>
                    </div>
                    <div className="text-sm font-medium">400 items (30%)</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm">Stationery</span>
                    </div>
                    <div className="text-sm font-medium">200 items (15%)</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">Office Supplies</span>
                    </div>
                    <div className="text-sm font-medium">100 items (7%)</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="flex items-center justify-around py-2">
          <Button variant="ghost" size="sm" className="flex flex-col items-center space-y-1">
            <Package className="h-4 w-4" />
            <span className="text-xs">Items</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex flex-col items-center space-y-1">
            <AlertTriangle className="h-4 w-4" />
            <span className="text-xs">Alerts</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex flex-col items-center space-y-1">
            <BarChart3 className="h-4 w-4" />
            <span className="text-xs">Analytics</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex flex-col items-center space-y-1">
            <Menu className="h-4 w-4" />
            <span className="text-xs">More</span>
          </Button>
        </div>
      </div>

      {/* Bottom padding for fixed navigation */}
      <div className="h-16"></div>
    </div>
  );
}
