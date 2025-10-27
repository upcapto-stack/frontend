'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  ShoppingCart, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Package,
  BarChart3,
  Target,
  Calendar,
  Plus,
  Search,
  Filter,
  Download,
  Edit,
  Eye,
  Trash2
} from 'lucide-react';

export default function SalesManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isExporting, setIsExporting] = useState(false);

  const salesData = [
    {
      id: 'S001',
      customer: 'John Smith',
      product: 'Laptop Pro',
      quantity: 1,
      amount: 75000,
      status: 'Completed',
      date: '2024-01-10',
      salesperson: 'Mike Johnson'
    },
    {
      id: 'S002',
      customer: 'Sarah Wilson',
      product: 'Mouse Wireless',
      quantity: 2,
      amount: 2000,
      status: 'Processing',
      date: '2024-01-11',
      salesperson: 'Jane Doe'
    },
    {
      id: 'S003',
      customer: 'David Brown',
      product: 'Keyboard Mechanical',
      quantity: 1,
      amount: 3500,
      status: 'Pending',
      date: '2024-01-11',
      salesperson: 'Mike Johnson'
    }
  ];

  const filteredSales = salesData.filter(sale => {
    const matchesSearch = sale.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sale.product.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || sale.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Processing':
        return 'bg-blue-100 text-blue-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleNewSale = () => {
    window.location.href = '/sales/create';
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const exportData = {
        sales: filteredSales,
        exportDate: new Date().toISOString(),
        totalSales: filteredSales.length
      };
      
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sales-export-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleViewSale = (saleId: string) => {
    window.location.href = `/sales/${saleId}`;
  };

  const handleEditSale = (saleId: string) => {
    window.location.href = `/sales/${saleId}/edit`;
  };

  const handleDeleteSale = (saleId: string) => {
    if (confirm('Are you sure you want to delete this sale?')) {
      console.log('Deleting sale:', saleId);
      // Implement actual delete logic here
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">🛒 Sales Management</h1>
          <p className="text-gray-600 mt-2">Manage sales operations and performance</p>
        </div>

        {/* Sales Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-800">Total Sales</CardTitle>
              <DollarSign className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">₹2.5M</div>
              <p className="text-xs text-green-600">+12% from last month</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">Orders Today</CardTitle>
              <ShoppingCart className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">45</div>
              <p className="text-xs text-green-600">+8% from yesterday</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-800">Conversion Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">85%</div>
              <p className="text-xs text-green-600">+5% improvement</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-800">Active Customers</CardTitle>
              <Users className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">1,250</div>
              <p className="text-xs text-green-600">+25 new this week</p>
            </CardContent>
          </Card>
        </div>

        {/* Sales Analytics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">📊 Sales Analytics</CardTitle>
            <CardDescription>Performance insights and trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Daily Sales
                </h3>
                <div className="text-2xl font-bold text-blue-600">₹85K</div>
                <div className="text-sm text-green-600">Today's Revenue</div>
                <div className="text-sm text-gray-600">Target: ₹100K</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Monthly Target
                </h3>
                <div className="text-2xl font-bold text-green-600">75%</div>
                <div className="text-sm text-green-600">Progress</div>
                <div className="text-sm text-gray-600">₹1.8M / ₹2.4M</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-800 mb-2 flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Top Salesperson
                </h3>
                <div className="text-2xl font-bold text-purple-600">Mike J.</div>
                <div className="text-sm text-green-600">₹450K this month</div>
                <div className="text-sm text-gray-600">25% of total sales</div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="font-semibold text-orange-800 mb-2 flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Best Product
                </h3>
                <div className="text-2xl font-bold text-orange-600">Laptop</div>
                <div className="text-sm text-green-600">150 units sold</div>
                <div className="text-sm text-gray-600">₹1.2M revenue</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Search & Filter Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search sales by customer, product, or ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="completed">Completed</option>
                  <option value="processing">Processing</option>
                  <option value="pending">Pending</option>
                </select>
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sales Table */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Sales Transactions</CardTitle>
                <CardDescription>Recent sales and transactions</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button className="flex items-center gap-2" onClick={handleNewSale}>
                  <Plus className="h-4 w-4" />
                  New Sale
                </Button>
                <Button variant="outline" className="flex items-center gap-2" onClick={handleExport} disabled={isExporting}>
                  {isExporting ? (
                    <div className="h-4 w-4 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
                  ) : (
                    <Download className="h-4 w-4" />
                  )}
                  {isExporting ? 'Exporting...' : 'Export'}
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3 font-semibold">ID</th>
                    <th className="text-left p-3 font-semibold">Customer</th>
                    <th className="text-left p-3 font-semibold">Product</th>
                    <th className="text-left p-3 font-semibold">Quantity</th>
                    <th className="text-left p-3 font-semibold">Amount</th>
                    <th className="text-left p-3 font-semibold">Status</th>
                    <th className="text-left p-3 font-semibold">Date</th>
                    <th className="text-left p-3 font-semibold">Salesperson</th>
                    <th className="text-left p-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSales.map((sale) => (
                    <tr key={sale.id} className="border-b hover:bg-gray-50">
                      <td className="p-3 font-mono text-sm">{sale.id}</td>
                      <td className="p-3 font-medium">{sale.customer}</td>
                      <td className="p-3">{sale.product}</td>
                      <td className="p-3">{sale.quantity}</td>
                      <td className="p-3 text-green-600 font-semibold">₹{sale.amount.toLocaleString()}</td>
                      <td className="p-3">
                        <Badge variant="secondary" className={getStatusColor(sale.status)}>
                          {sale.status}
                        </Badge>
                      </td>
                      <td className="p-3 text-sm text-gray-600">{sale.date}</td>
                      <td className="p-3">{sale.salesperson}</td>
                      <td className="p-3">
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline" onClick={() => handleViewSale(sale.id)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleEditSale(sale.id)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700" onClick={() => handleDeleteSale(sale.id)}>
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

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <ShoppingCart className="h-12 w-12 mx-auto text-blue-600 mb-2" />
              <CardTitle className="text-lg">New Sale</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">Create Sale</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <BarChart3 className="h-12 w-12 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-lg">Sales Reports</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline">View Reports</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Users className="h-12 w-12 mx-auto text-purple-600 mb-2" />
              <CardTitle className="text-lg">Customer Management</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline">Manage Customers</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Target className="h-12 w-12 mx-auto text-orange-600 mb-2" />
              <CardTitle className="text-lg">Sales Targets</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline">Set Targets</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
