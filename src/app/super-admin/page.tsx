'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Building2, 
  Users, 
  TrendingUp, 
  Activity, 
  DollarSign, 
  BarChart3, 
  Settings, 
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  Globe
} from 'lucide-react';

export default function SuperAdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">🎯 SUPER ADMIN DASHBOARD</h1>
          <p className="text-gray-600 mt-2">Platform-wide management and monitoring</p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Platform Overview */}
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-800">📊 PLATFORM OVERVIEW</CardTitle>
              <BarChart3 className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Revenue</span>
                  <span className="font-bold text-green-600">₹2.5M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Growth Rate</span>
                  <span className="font-bold text-green-600">+15.2%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">User Growth</span>
                  <span className="font-bold text-blue-600">+25%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Performance</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">Excellent</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Companies Management */}
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-800">🏢 COMPANIES MANAGEMENT</CardTitle>
              <Building2 className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Active Companies</span>
                  <span className="font-bold text-purple-600">25</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">New Signups</span>
                  <span className="font-bold text-green-600">+3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Revenue</span>
                  <span className="font-bold text-green-600">₹2.1M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Analytics</span>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">Active</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Users Management */}
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">👥 USERS MANAGEMENT</CardTitle>
              <Users className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Users</span>
                  <span className="font-bold text-green-600">1,250</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">New Users</span>
                  <span className="font-bold text-green-600">+45</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Active Users</span>
                  <span className="font-bold text-blue-600">1,180</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">User Roles</span>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-800">5 Roles</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* System Monitor */}
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-800">🔍 SYSTEM MONITOR</CardTitle>
              <Activity className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">System Health</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">Healthy</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Uptime</span>
                  <span className="font-bold text-green-600">99.9%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Alerts</span>
                  <span className="font-bold text-orange-600">2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Performance</span>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">Optimal</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Revenue Analytics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">📈 REVENUE ANALYTICS</CardTitle>
            <CardDescription>Platform revenue breakdown and growth metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">Monthly Revenue</h3>
                <div className="text-2xl font-bold text-blue-600">₹850K</div>
                <div className="text-sm text-green-600">+12% from last month</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-800 mb-2">Company Revenue</h3>
                <div className="text-2xl font-bold text-purple-600">₹2.1M</div>
                <div className="text-sm text-green-600">+8% growth</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2">User Growth</h3>
                <div className="text-2xl font-bold text-green-600">+25%</div>
                <div className="text-sm text-gray-600">New registrations</div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="font-semibold text-orange-800 mb-2">System Metrics</h3>
                <div className="text-2xl font-bold text-orange-600">99.9%</div>
                <div className="text-sm text-gray-600">Uptime</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Company Management */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">🏢 COMPANY MANAGEMENT</CardTitle>
            <CardDescription>Manage all companies and their settings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 font-semibold">ID</th>
                    <th className="text-left p-3 font-semibold">Company</th>
                    <th className="text-left p-3 font-semibold">Users</th>
                    <th className="text-left p-3 font-semibold">Revenue</th>
                    <th className="text-left p-3 font-semibold">Status</th>
                    <th className="text-left p-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">001</td>
                    <td className="p-3 font-medium">TechCorp</td>
                    <td className="p-3">150</td>
                    <td className="p-3 text-green-600 font-semibold">₹50M</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Active</Badge>
                    </td>
                    <td className="p-3">
                      <Button size="sm" variant="outline">Edit</Button>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">002</td>
                    <td className="p-3 font-medium">RetailCo</td>
                    <td className="p-3">75</td>
                    <td className="p-3 text-green-600 font-semibold">₹25M</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Active</Badge>
                    </td>
                    <td className="p-3">
                      <Button size="sm" variant="outline">Edit</Button>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">003</td>
                    <td className="p-3 font-medium">ServiceLtd</td>
                    <td className="p-3">200</td>
                    <td className="p-3 text-green-600 font-semibold">₹75M</td>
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
              <Button>Add New Company</Button>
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
              <Building2 className="h-12 w-12 mx-auto text-blue-600 mb-2" />
              <CardTitle className="text-lg">Company Management</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">Manage Companies</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Users className="h-12 w-12 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-lg">User Management</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">Manage Users</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Activity className="h-12 w-12 mx-auto text-orange-600 mb-2" />
              <CardTitle className="text-lg">System Monitoring</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">Monitor System</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Settings className="h-12 w-12 mx-auto text-purple-600 mb-2" />
              <CardTitle className="text-lg">Platform Settings</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">Configure</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
