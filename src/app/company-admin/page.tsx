'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Package, 
  Building2, 
  BarChart3,
  ShoppingCart,
  UserCheck,
  Store,
  Target,
  Activity,
  PieChart
} from 'lucide-react';

export default function CompanyAdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">🏢 COMPANY ADMIN DASHBOARD</h1>
          <p className="text-gray-600 mt-2">Company-wide management and business operations</p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Employee Management */}
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-800">👥 EMPLOYEES MANAGEMENT</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total: 150</span>
                  <span className="font-bold text-blue-600">150</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Active: 145</span>
                  <span className="font-bold text-green-600">145</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">New: 5</span>
                  <span className="font-bold text-green-600">+5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Attendance: 95%</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">95%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Revenue Management */}
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">💰 REVENUE MANAGEMENT</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Monthly: ₹5M</span>
                  <span className="font-bold text-green-600">₹5M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Growth: +15%</span>
                  <span className="font-bold text-green-600">+15%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Forecast: ₹6M</span>
                  <span className="font-bold text-blue-600">₹6M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Profit: ₹1.2M</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">₹1.2M</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sales Performance */}
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-800">📊 SALES PERFORMANCE</CardTitle>
              <TrendingUp className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Today: ₹50K</span>
                  <span className="font-bold text-purple-600">₹50K</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Target: ₹60K</span>
                  <span className="font-bold text-blue-600">₹60K</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Conversion: 85%</span>
                  <span className="font-bold text-green-600">85%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Customers: 200</span>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">200</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Inventory Status */}
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-800">📦 INVENTORY STATUS</CardTitle>
              <Package className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Stock: 500</span>
                  <span className="font-bold text-orange-600">500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Low: 25</span>
                  <span className="font-bold text-red-600">25</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Orders: 10</span>
                  <span className="font-bold text-blue-600">10</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Value: ₹2M</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">₹2M</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Business Analytics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">📈 BUSINESS ANALYTICS</CardTitle>
            <CardDescription>Comprehensive business performance insights</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <UserCheck className="h-4 w-4" />
                  Employee Analytics
                </h3>
                <div className="text-2xl font-bold text-blue-600">95%</div>
                <div className="text-sm text-green-600">Productivity Rate</div>
                <div className="text-sm text-gray-600">Attendance: 98%</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  Sales Analytics
                </h3>
                <div className="text-2xl font-bold text-green-600">₹2.5M</div>
                <div className="text-sm text-green-600">Monthly Revenue</div>
                <div className="text-sm text-gray-600">Growth: +12%</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-800 mb-2 flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  Financial Analytics
                </h3>
                <div className="text-2xl font-bold text-purple-600">₹1.8M</div>
                <div className="text-sm text-green-600">Net Profit</div>
                <div className="text-sm text-gray-600">Margin: 72%</div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="font-semibold text-orange-800 mb-2 flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Customer Analytics
                </h3>
                <div className="text-2xl font-bold text-orange-600">1,250</div>
                <div className="text-sm text-green-600">Active Customers</div>
                <div className="text-sm text-gray-600">Retention: 85%</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Store Management */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">🏪 STORE MANAGEMENT</CardTitle>
            <CardDescription>Manage all stores and their performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3 font-semibold">ID</th>
                    <th className="text-left p-3 font-semibold">Store Name</th>
                    <th className="text-left p-3 font-semibold">Employees</th>
                    <th className="text-left p-3 font-semibold">Sales</th>
                    <th className="text-left p-3 font-semibold">Status</th>
                    <th className="text-left p-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">001</td>
                    <td className="p-3 font-medium">Main Store</td>
                    <td className="p-3">50</td>
                    <td className="p-3 text-green-600 font-semibold">₹2M</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Active</Badge>
                    </td>
                    <td className="p-3">
                      <Button size="sm" variant="outline">Edit</Button>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">002</td>
                    <td className="p-3 font-medium">Branch A</td>
                    <td className="p-3">25</td>
                    <td className="p-3 text-green-600 font-semibold">₹1M</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Active</Badge>
                    </td>
                    <td className="p-3">
                      <Button size="sm" variant="outline">Edit</Button>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">003</td>
                    <td className="p-3 font-medium">Branch B</td>
                    <td className="p-3">30</td>
                    <td className="p-3 text-green-600 font-semibold">₹1.5M</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Active</Badge>
                    </td>
                    <td className="p-3">
                      <Button size="sm" variant="outline">Edit</Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex gap-2">
              <Button>Add New Store</Button>
              <Button variant="outline">Bulk Actions</Button>
              <Button variant="outline">Export Data</Button>
              <Button variant="outline">Advanced Filters</Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Users className="h-12 w-12 mx-auto text-blue-600 mb-2" />
              <CardTitle className="text-lg">HR Management</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">Manage Employees</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <ShoppingCart className="h-12 w-12 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-lg">Sales & POS</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">Sales Dashboard</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Package className="h-12 w-12 mx-auto text-purple-600 mb-2" />
              <CardTitle className="text-lg">Inventory</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">Manage Inventory</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <BarChart3 className="h-12 w-12 mx-auto text-orange-600 mb-2" />
              <CardTitle className="text-lg">Analytics</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">View Analytics</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
