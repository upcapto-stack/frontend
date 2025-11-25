'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Plus, 
  BarChart3, 
  Package, 
  AlertTriangle, 
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Warehouse,
  Filter,
  Download,
  RefreshCw,
  ArrowLeft
} from 'lucide-react';

interface InventoryStats {
  totalItems: number;
  inStock: number;
  lowStock: number;
  outOfStock: number;
  totalValue: number;
}

interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unitPrice: number;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
}

// Helper function to get shell URL with proper fallback
const getShellUrl = (): string => {
  if (typeof window === 'undefined') {
    // Production: require environment variable
    if (process.env.NODE_ENV === 'production') {
      if (!process.env.NEXT_PUBLIC_SHELL_URL) {
        console.error('❌ NEXT_PUBLIC_SHELL_URL is not set. This is required for production.')
      }
      return process.env.NEXT_PUBLIC_SHELL_URL || ''
    }
    // Development fallback
    return process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
  }

  // Check if env variable is set and valid (not a literal string like $(NEXT_PUBLIC_SHELL_URL))
  const envShellUrl = process.env.NEXT_PUBLIC_SHELL_URL
  if (envShellUrl && !envShellUrl.includes('$(') && !envShellUrl.includes('${')) {
    return envShellUrl
  }

  // Try to get shell URL from document.referrer if available
  if (document.referrer) {
    try {
      const referrerUrl = new URL(document.referrer)
      if (referrerUrl.hostname.includes('shell') || referrerUrl.pathname.includes('tenant-admin')) {
        return referrerUrl.origin
      }
    } catch {
      // Invalid referrer, continue
    }
  }

  // For Azure deployments, try to construct shell URL from current hostname
  const currentHost = window.location.hostname
  if (currentHost.includes('azurewebsites.net')) {
    const hostParts = currentHost.split('.')
    if (hostParts.length > 0) {
      const appServiceName = hostParts[0]
      const shellAppServiceName = appServiceName
        .replace(/inventory-mfe|inventory|crm-mfe|crm|financial-mfe|financial|hrms-mfe|hrms|sales-mfe|sales|admin-mfe|admin/, 'shell')
        .replace(/-mfe-appservice/, '-appservice')
        .replace(/-appservice-appservice/, '-appservice')
      
      if (shellAppServiceName !== appServiceName) {
        const region = hostParts.length > 1 ? hostParts[1] : 'centralindia-01'
        return `https://${shellAppServiceName}.${region}.azurewebsites.net`
      }
    }
  }

  if (currentHost.includes('localhost') || currentHost.includes('127.0.0.1')) {
    return window.location.origin.replace(/:\d+$/, ':3000')
  }

  return window.location.origin
}

export default function InventoryDashboard() {
  const [stats, setStats] = useState<InventoryStats>({
    totalItems: 1350,
    inStock: 1250,
    lowStock: 45,
    outOfStock: 55,
    totalValue: 45200000
  });

  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([
    {
      id: '1',
      sku: 'LAP001',
      name: 'Dell Laptop',
      category: 'Electronics',
      currentStock: 45,
      minStock: 10,
      maxStock: 100,
      unitPrice: 65000,
      status: 'in_stock'
    },
    {
      id: '2',
      sku: 'CHR001',
      name: 'Office Chair',
      category: 'Furniture',
      currentStock: 120,
      minStock: 20,
      maxStock: 200,
      unitPrice: 8000,
      status: 'in_stock'
    },
    {
      id: '3',
      sku: 'PRN001',
      name: 'HP Printer',
      category: 'Electronics',
      currentStock: 25,
      minStock: 5,
      maxStock: 50,
      unitPrice: 15000,
      status: 'in_stock'
    },
    {
      id: '4',
      sku: 'MON001',
      name: 'Samsung Monitor',
      category: 'Electronics',
      currentStock: 80,
      minStock: 15,
      maxStock: 150,
      unitPrice: 25000,
      status: 'in_stock'
    },
    {
      id: '5',
      sku: 'DES001',
      name: 'Wooden Desk',
      category: 'Furniture',
      currentStock: 200,
      minStock: 50,
      maxStock: 300,
      unitPrice: 12000,
      status: 'in_stock'
    },
    {
      id: '6',
      sku: 'KEY001',
      name: 'Keyboard',
      category: 'Electronics',
      currentStock: 0,
      minStock: 10,
      maxStock: 50,
      unitPrice: 2000,
      status: 'out_of_stock'
    },
    {
      id: '7',
      sku: 'MOU001',
      name: 'Mouse',
      category: 'Electronics',
      currentStock: 5,
      minStock: 20,
      maxStock: 100,
      unitPrice: 500,
      status: 'low_stock'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  // Button handlers
  const handleAddItem = () => {
    window.location.href = '/add-item';
  };

  const handleAnalytics = () => {
    window.location.href = '/analytics';
  };

  const handleFilter = () => {
    alert('Filter functionality will be implemented');
  };

  const handleExport = () => {
    alert('Export functionality will be implemented');
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleViewItem = (id: string) => {
    alert(`View item ${id} - functionality will be implemented`);
  };

  const handleEditItem = (id: string) => {
    alert(`Edit item ${id} - functionality will be implemented`);
  };

  const handleItemAnalytics = (id: string) => {
    alert(`Analytics for item ${id} - functionality will be implemented`);
  };

  const handlePagination = (page: number) => {
    alert(`Navigate to page ${page} - functionality will be implemented`);
  };

  const handlePreviousPage = () => {
    alert('Previous page - functionality will be implemented');
  };

  const handleNextPage = () => {
    alert('Next page - functionality will be implemented');
  };

  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'low-stock') return matchesSearch && item.status === 'low_stock';
    if (activeTab === 'out-of-stock') return matchesSearch && item.status === 'out_of_stock';
    
    return matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in_stock':
        return <Badge className="bg-green-100 text-green-800">🟢 In Stock</Badge>;
      case 'low_stock':
        return <Badge className="bg-yellow-100 text-yellow-800">🟡 Low Stock</Badge>;
      case 'out_of_stock':
        return <Badge className="bg-red-100 text-red-800">🔴 Out of Stock</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="mb-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => {
              // Check sessionStorage for stored referrer
              const storedReferrer = sessionStorage.getItem('inventory_referrer')
              if (storedReferrer) {
                sessionStorage.removeItem('inventory_referrer')
                window.location.href = storedReferrer
                return
              }
              
              // Check document.referrer
              if (document.referrer) {
                try {
                  const referrerUrl = new URL(document.referrer)
                  if (referrerUrl.hostname.includes('shell') || referrerUrl.pathname.includes('tenant-admin')) {
                    window.location.href = document.referrer
                    return
                  }
                } catch {
                  // Invalid referrer, continue
                }
              }
              
              // Fallback to tenant-admin dashboard
              try {
                const SHELL_URL = getShellUrl()
                if (SHELL_URL && !SHELL_URL.includes('$(') && !SHELL_URL.includes('${')) {
                  const shellUrlObj = new URL(SHELL_URL)
                  window.location.href = `${shellUrlObj.origin}/tenant-admin`
                  return
                }
              } catch (error) {
                console.error('Error constructing shell URL:', error)
              }

              // Last resort
              try {
                window.location.href = '/tenant-admin'
              } catch (error) {
                console.error('Error navigating back to dashboard:', error)
              }
            }}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Tenant Admin
          </Button>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
            <p className="text-gray-600 mt-2">Manage your inventory, track stock levels, and monitor product performance</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search inventory..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleAddItem}>
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </Button>
            <Button variant="outline" onClick={handleAnalytics}>
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Items</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalItems.toLocaleString()}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">In Stock</p>
                <p className="text-2xl font-bold text-green-600">{stats.inStock.toLocaleString()}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Low Stock</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.lowStock.toLocaleString()}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Out of Stock</p>
                <p className="text-2xl font-bold text-red-600">{stats.outOfStock.toLocaleString()}</p>
              </div>
              <ShoppingCart className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalValue)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-gray-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Inventory Items</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={handleFilter}>
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm" onClick={handleRefresh}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="all">All Items</TabsTrigger>
              <TabsTrigger value="low-stock">Low Stock</TabsTrigger>
              <TabsTrigger value="out-of-stock">Out of Stock</TabsTrigger>
              <TabsTrigger value="product-master">Product Master</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredItems.length} of {inventoryItems.length} items
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 135</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">SKU</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Stock</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Min</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Max</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Price</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredItems.map((item) => (
                        <tr key={item.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-mono text-sm">{item.sku}</td>
                          <td className="py-3 px-4 font-medium">{item.name}</td>
                          <td className="py-3 px-4 text-gray-600">{item.category}</td>
                          <td className="py-3 px-4 font-medium">{item.currentStock}</td>
                          <td className="py-3 px-4 text-gray-600">{item.minStock}</td>
                          <td className="py-3 px-4 text-gray-600">{item.maxStock}</td>
                          <td className="py-3 px-4 font-medium">{formatCurrency(item.unitPrice)}</td>
                          <td className="py-3 px-4">{getStatusBadge(item.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button variant="outline" size="sm" onClick={() => handleViewItem(item.id)}>👁️</Button>
                              <Button variant="outline" size="sm" onClick={() => handleEditItem(item.id)}>✏️</Button>
                              <Button variant="outline" size="sm" onClick={() => handleItemAnalytics(item.id)}>📊</Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled onClick={handlePreviousPage}>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" onClick={() => handlePagination(1)}>1</Button>
                    <Button variant="outline" size="sm" onClick={() => handlePagination(2)}>2</Button>
                    <Button variant="outline" size="sm" onClick={() => handlePagination(3)}>3</Button>
                    <Button variant="outline" size="sm" onClick={() => handlePagination(4)}>4</Button>
                    <Button variant="outline" size="sm" onClick={() => handlePagination(5)}>5</Button>
                  </div>
                  <Button variant="outline" onClick={handleNextPage}>
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="low-stock" className="mt-6">
              <div className="text-center py-12">
                <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Low Stock Items</h3>
                <p className="text-gray-600">Items that are running low on stock and need reordering</p>
              </div>
            </TabsContent>

            <TabsContent value="out-of-stock" className="mt-6">
              <div className="text-center py-12">
                <ShoppingCart className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Out of Stock Items</h3>
                <p className="text-gray-600">Items that are completely out of stock and need immediate attention</p>
              </div>
            </TabsContent>

            <TabsContent value="product-master" className="mt-6">
              <div className="text-center py-12">
                <Package className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Product Master</h3>
                <p className="text-gray-600">Manage product master data, categories, and specifications</p>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="mt-6">
              <div className="text-center py-12">
                <BarChart3 className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Analytics Dashboard</h3>
                <p className="text-gray-600">Comprehensive analytics and insights for inventory management</p>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="text-center py-12">
                <Warehouse className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Categories</h3>
                <p className="text-gray-600">Organize your inventory with hierarchical categories</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
