'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, 
  Search, 
  Download, 
  Mail, 
  RefreshCw, 
  ShoppingCart,
  Filter,
  Package,
  TrendingDown,
  Clock
} from 'lucide-react';

interface LowStockItem {
  id: string;
  sku: string;
  name: string;
  currentStock: number;
  minStock: number;
  difference: number;
  priority: 'high' | 'medium' | 'low';
  category: string;
  unitPrice: number;
  supplier: string;
  lastRestocked: string;
}

export default function LowStockAlerts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');

  const [alertStats, setAlertStats] = useState({
    lowStock: 45,
    critical: 12,
    outOfStock: 55,
    reorderRequired: 67,
    totalAlerts: 67
  });

  const [lowStockItems, setLowStockItems] = useState<LowStockItem[]>([
    {
      id: '1',
      sku: 'MOU001',
      name: 'Mouse',
      currentStock: 5,
      minStock: 20,
      difference: -15,
      priority: 'high',
      category: 'Electronics',
      unitPrice: 500,
      supplier: 'Tech Solutions Ltd',
      lastRestocked: '2024-01-15'
    },
    {
      id: '2',
      sku: 'KEY001',
      name: 'Keyboard',
      currentStock: 0,
      minStock: 10,
      difference: -10,
      priority: 'high',
      category: 'Electronics',
      unitPrice: 2000,
      supplier: 'Tech Solutions Ltd',
      lastRestocked: '2024-01-10'
    },
    {
      id: '3',
      sku: 'CAB001',
      name: 'USB Cable',
      currentStock: 8,
      minStock: 15,
      difference: -7,
      priority: 'medium',
      category: 'Electronics',
      unitPrice: 150,
      supplier: 'Cable World',
      lastRestocked: '2024-01-20'
    },
    {
      id: '4',
      sku: 'ADP001',
      name: 'Power Adapter',
      currentStock: 12,
      minStock: 20,
      difference: -8,
      priority: 'medium',
      category: 'Electronics',
      unitPrice: 800,
      supplier: 'Power Solutions',
      lastRestocked: '2024-01-18'
    },
    {
      id: '5',
      sku: 'HDD001',
      name: 'External HDD',
      currentStock: 3,
      minStock: 10,
      difference: -7,
      priority: 'high',
      category: 'Electronics',
      unitPrice: 5000,
      supplier: 'Storage Solutions',
      lastRestocked: '2024-01-12'
    },
    {
      id: '6',
      sku: 'PEN001',
      name: 'Ballpoint Pen',
      currentStock: 25,
      minStock: 50,
      difference: -25,
      priority: 'medium',
      category: 'Stationery',
      unitPrice: 10,
      supplier: 'Office Depot',
      lastRestocked: '2024-01-25'
    }
  ]);

  const filteredItems = lowStockItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'all' || item.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-red-100 text-red-800">🔴 High</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800">🟡 Medium</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800">🟢 Low</Badge>;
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

  const handleCreatePurchaseOrder = () => {
    console.log('Creating purchase order for low stock items');
    // Implement purchase order creation logic
  };

  const handleNotifySuppliers = () => {
    console.log('Notifying suppliers about low stock');
    // Implement supplier notification logic
  };

  const handleGenerateReport = () => {
    console.log('Generating low stock report');
    // Implement report generation logic
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🚨 Low Stock Alerts</h1>
            <p className="text-gray-600 mt-2">Monitor and manage items that are running low on stock</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Low Stock</p>
                <p className="text-2xl font-bold text-yellow-600">{alertStats.lowStock}</p>
                <p className="text-xs text-gray-500">Items</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Critical</p>
                <p className="text-2xl font-bold text-red-600">{alertStats.critical}</p>
                <p className="text-xs text-gray-500">Items</p>
              </div>
              <TrendingDown className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Out of Stock</p>
                <p className="text-2xl font-bold text-red-600">{alertStats.outOfStock}</p>
                <p className="text-xs text-gray-500">Items</p>
              </div>
              <ShoppingCart className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Reorder Required</p>
                <p className="text-2xl font-bold text-orange-600">{alertStats.reorderRequired}</p>
                <p className="text-xs text-gray-500">Items</p>
              </div>
              <Package className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Alerts</p>
                <p className="text-2xl font-bold text-gray-900">{alertStats.totalAlerts}</p>
                <p className="text-xs text-gray-500">Items</p>
              </div>
              <Clock className="h-8 w-8 text-gray-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <Button 
            onClick={handleCreatePurchaseOrder}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Create Purchase Order
          </Button>
          <Button 
            onClick={handleNotifySuppliers}
            variant="outline"
          >
            <Mail className="h-4 w-4 mr-2" />
            Notify Suppliers
          </Button>
          <Button 
            onClick={handleGenerateReport}
            variant="outline"
          >
            <Download className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
        
        <div className="flex items-center space-x-2">
          <select 
            value={filterPriority} 
            onChange={(e) => setFilterPriority(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="all">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
        </div>
      </div>

      {/* Low Stock Items Table */}
      <Card>
        <CardHeader>
          <CardTitle>Low Stock Items</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Showing {filteredItems.length} of {lowStockItems.length} items
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-900">SKU</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Item Name</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Current</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Min</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Difference</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Priority</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Price</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Supplier</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Last Restocked</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((item) => (
                    <tr key={item.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-mono text-sm">{item.sku}</td>
                      <td className="py-3 px-4 font-medium">{item.name}</td>
                      <td className="py-3 px-4">
                        <span className={`font-medium ${
                          item.currentStock === 0 ? 'text-red-600' : 
                          item.currentStock <= item.minStock ? 'text-yellow-600' : 
                          'text-green-600'
                        }`}>
                          {item.currentStock}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{item.minStock}</td>
                      <td className="py-3 px-4">
                        <span className={`font-medium ${
                          item.difference < 0 ? 'text-red-600' : 'text-green-600'
                        }`}>
                          {item.difference > 0 ? '+' : ''}{item.difference}
                        </span>
                      </td>
                      <td className="py-3 px-4">{getPriorityBadge(item.priority)}</td>
                      <td className="py-3 px-4 text-gray-600">{item.category}</td>
                      <td className="py-3 px-4 font-medium">{formatCurrency(item.unitPrice)}</td>
                      <td className="py-3 px-4 text-gray-600">{item.supplier}</td>
                      <td className="py-3 px-4 text-gray-600">{item.lastRestocked}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">📦</Button>
                          <Button variant="outline" size="sm">📧</Button>
                          <Button variant="outline" size="sm">📊</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredItems.length === 0 && (
              <div className="text-center py-12">
                <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <ShoppingCart className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Bulk Purchase Order</h3>
                <p className="text-sm text-gray-600">Create purchase orders for multiple items</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Mail className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Supplier Notifications</h3>
                <p className="text-sm text-gray-600">Send automated alerts to suppliers</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Download className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Generate Reports</h3>
                <p className="text-sm text-gray-600">Export detailed low stock reports</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
