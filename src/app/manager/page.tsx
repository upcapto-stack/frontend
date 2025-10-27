'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Store, 
  DollarSign, 
  TrendingUp, 
  Target, 
  BarChart3,
  ShoppingCart,
  UserCheck,
  Building2,
  Activity,
  PieChart,
  Clock,
  Award
} from 'lucide-react';

export default function ManagerDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">👨‍💼 MANAGER DASHBOARD</h1>
          <p className="text-gray-600 mt-2">Team and store management operations</p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Team Management */}
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-800">👥 TEAM MANAGEMENT</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Team Size: 15</span>
                  <span className="font-bold text-blue-600">15</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Active: 14</span>
                  <span className="font-bold text-green-600">14</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">On Leave: 1</span>
                  <span className="font-bold text-orange-600">1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Performance: A</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">A</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Store Operations */}
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">🏪 STORE OPERATIONS</CardTitle>
              <Store className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Store: Main</span>
                  <span className="font-bold text-green-600">Main</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Status: Open</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">Open</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Hours: 9-6</span>
                  <span className="font-bold text-blue-600">9-6</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Capacity: 80%</span>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">80%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sales Management */}
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-800">💰 SALES MANAGEMENT</CardTitle>
              <DollarSign className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Today: ₹25K</span>
                  <span className="font-bold text-purple-600">₹25K</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Target: ₹30K</span>
                  <span className="font-bold text-blue-600">₹30K</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Growth: +10%</span>
                  <span className="font-bold text-green-600">+10%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Conversion: 75%</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">75%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-800">📊 PERFORMANCE METRICS</CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Team: 95%</span>
                  <span className="font-bold text-green-600">95%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Sales: 85%</span>
                  <span className="font-bold text-blue-600">85%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Customer: 90%</span>
                  <span className="font-bold text-green-600">90%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Overall: 88%</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">88%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Team Management */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">👥 TEAM MANAGEMENT</CardTitle>
            <CardDescription>Manage your team members and their performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3 font-semibold">ID</th>
                    <th className="text-left p-3 font-semibold">Name</th>
                    <th className="text-left p-3 font-semibold">Role</th>
                    <th className="text-left p-3 font-semibold">Performance</th>
                    <th className="text-left p-3 font-semibold">Attendance</th>
                    <th className="text-left p-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">001</td>
                    <td className="p-3 font-medium">John Doe</td>
                    <td className="p-3">Sales Rep</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">A+</Badge>
                    </td>
                    <td className="p-3 text-green-600 font-semibold">98%</td>
                    <td className="p-3">
                      <Button size="sm" variant="outline">Edit</Button>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">002</td>
                    <td className="p-3 font-medium">Jane Smith</td>
                    <td className="p-3">Cashier</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">A</Badge>
                    </td>
                    <td className="p-3 text-green-600 font-semibold">95%</td>
                    <td className="p-3">
                      <Button size="sm" variant="outline">Edit</Button>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">003</td>
                    <td className="p-3 font-medium">Mike Johnson</td>
                    <td className="p-3">Manager</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">A+</Badge>
                    </td>
                    <td className="p-3 text-green-600 font-semibold">100%</td>
                    <td className="p-3">
                      <Button size="sm" variant="outline">Edit</Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex gap-2">
              <Button>Add Team Member</Button>
              <Button variant="outline">Bulk Actions</Button>
              <Button variant="outline">Export Data</Button>
              <Button variant="outline">Performance Reports</Button>
            </div>
          </CardContent>
        </Card>

        {/* Store Operations */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">🏪 STORE OPERATIONS</CardTitle>
            <CardDescription>Daily store operations and management</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Daily Tasks
                </h3>
                <div className="text-2xl font-bold text-blue-600">12</div>
                <div className="text-sm text-green-600">Completed: 10</div>
                <div className="text-sm text-gray-600">Pending: 2</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Inventory Status
                </h3>
                <div className="text-2xl font-bold text-green-600">85%</div>
                <div className="text-sm text-green-600">Stock Level</div>
                <div className="text-sm text-gray-600">Low Stock: 5 items</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-800 mb-2 flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Customer Service
                </h3>
                <div className="text-2xl font-bold text-purple-600">4.8/5</div>
                <div className="text-sm text-green-600">Rating</div>
                <div className="text-sm text-gray-600">Today: 25 customers</div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="font-semibold text-orange-800 mb-2 flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  Sales Reports
                </h3>
                <div className="text-2xl font-bold text-orange-600">₹25K</div>
                <div className="text-sm text-green-600">Today's Sales</div>
                <div className="text-sm text-gray-600">Target: ₹30K</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Users className="h-12 w-12 mx-auto text-blue-600 mb-2" />
              <CardTitle className="text-lg">Team Management</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">Manage Team</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Store className="h-12 w-12 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-lg">Store Operations</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">Store Dashboard</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <ShoppingCart className="h-12 w-12 mx-auto text-purple-600 mb-2" />
              <CardTitle className="text-lg">Sales Management</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">Sales Dashboard</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <BarChart3 className="h-12 w-12 mx-auto text-orange-600 mb-2" />
              <CardTitle className="text-lg">Performance Reports</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline">View Reports</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
