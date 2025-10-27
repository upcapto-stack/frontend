'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Clock, 
  DollarSign, 
  CheckSquare, 
  TrendingUp, 
  User, 
  FileText,
  Bell,
  Settings,
  Calendar,
  Award,
  Target,
  Activity
} from 'lucide-react';

export default function EmployeeDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">👤 EMPLOYEE DASHBOARD</h1>
          <p className="text-gray-600 mt-2">Personal dashboard and work management</p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Attendance Status */}
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-800">⏰ ATTENDANCE STATUS</CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Status: In</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">In</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Time: 9:30 AM</span>
                  <span className="font-bold text-blue-600">9:30 AM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Hours: 8.5</span>
                  <span className="font-bold text-green-600">8.5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Overtime: 0.5</span>
                  <Badge variant="secondary" className="bg-orange-100 text-orange-800">0.5</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payroll Information */}
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">💰 PAYROLL INFORMATION</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Salary: ₹50K</span>
                  <span className="font-bold text-green-600">₹50K</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Deductions: ₹5K</span>
                  <span className="font-bold text-red-600">₹5K</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Net: ₹45K</span>
                  <span className="font-bold text-green-600">₹45K</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Next Pay: 15th</span>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">15th</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tasks Management */}
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-800">📋 TASKS MANAGEMENT</CardTitle>
              <CheckSquare className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Pending: 5</span>
                  <span className="font-bold text-orange-600">5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Completed: 20</span>
                  <span className="font-bold text-green-600">20</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Overdue: 1</span>
                  <span className="font-bold text-red-600">1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Due Today: 3</span>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">3</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Tracking */}
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-800">📊 PERFORMANCE TRACKING</CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Rating: A</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">A</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Goals: 8/10</span>
                  <span className="font-bold text-green-600">8/10</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Reviews: 2</span>
                  <span className="font-bold text-blue-600">2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Training: 1</span>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-800">1</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Attendance Management */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">⏰ ATTENDANCE MANAGEMENT</CardTitle>
            <CardDescription>Track your daily attendance and working hours</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <h3 className="font-semibold text-blue-800 mb-2">Check In</h3>
                <div className="text-2xl font-bold text-blue-600 mb-1">9:00 AM</div>
                <div className="text-sm text-green-600 mb-2">✅ Done</div>
                <Button size="sm" className="w-full">Check In</Button>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <h3 className="font-semibold text-green-800 mb-2">Check Out</h3>
                <div className="text-2xl font-bold text-green-600 mb-1">6:00 PM</div>
                <div className="text-sm text-orange-600 mb-2">⏰ Pending</div>
                <Button size="sm" variant="outline" className="w-full">Check Out</Button>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <h3 className="font-semibold text-purple-800 mb-2">Break Time</h3>
                <div className="text-2xl font-bold text-purple-600 mb-1">1:00 PM</div>
                <div className="text-sm text-blue-600 mb-2">30 min</div>
                <Button size="sm" variant="outline" className="w-full">Break</Button>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg text-center">
                <h3 className="font-semibold text-orange-800 mb-2">Total Hours</h3>
                <div className="text-2xl font-bold text-orange-600 mb-1">8.5</div>
                <div className="text-sm text-green-600 mb-2">Today</div>
                <Button size="sm" variant="outline" className="w-full">View History</Button>
              </div>
            </div>
            <div className="mt-6 flex gap-2">
              <Button>Check In</Button>
              <Button variant="outline">Check Out</Button>
              <Button variant="outline">Break</Button>
              <Button variant="outline">View History</Button>
              <Button variant="outline">Request Leave</Button>
            </div>
          </CardContent>
        </Card>

        {/* Payroll Information */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">💰 PAYROLL INFORMATION</CardTitle>
            <CardDescription>Your salary details and payment information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3 font-semibold">Component</th>
                    <th className="text-left p-3 font-semibold">Amount</th>
                    <th className="text-left p-3 font-semibold">Type</th>
                    <th className="text-left p-3 font-semibold">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3 font-medium">Basic Salary</td>
                    <td className="p-3 text-green-600 font-semibold">₹40,000</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Earning</Badge>
                    </td>
                    <td className="p-3 text-gray-600">Base salary component</td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3 font-medium">Allowances</td>
                    <td className="p-3 text-green-600 font-semibold">₹10,000</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Earning</Badge>
                    </td>
                    <td className="p-3 text-gray-600">HRA, Transport, etc.</td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3 font-medium">Deductions</td>
                    <td className="p-3 text-red-600 font-semibold">₹5,000</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-red-100 text-red-800">Deduction</Badge>
                    </td>
                    <td className="p-3 text-gray-600">Tax, PF, etc.</td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3 font-medium">Net Pay</td>
                    <td className="p-3 text-blue-600 font-bold">₹45,000</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Net</Badge>
                    </td>
                    <td className="p-3 text-gray-600">Take home salary</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex gap-2">
              <Button>View Payslip</Button>
              <Button variant="outline">Download PDF</Button>
              <Button variant="outline">Tax Information</Button>
              <Button variant="outline">Benefits</Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <User className="h-12 w-12 mx-auto text-blue-600 mb-2" />
              <CardTitle className="text-lg">Profile Management</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">Manage Profile</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <CheckSquare className="h-12 w-12 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-lg">Task Management</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">My Tasks</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Award className="h-12 w-12 mx-auto text-purple-600 mb-2" />
              <CardTitle className="text-lg">Performance</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline">View Performance</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Bell className="h-12 w-12 mx-auto text-orange-600 mb-2" />
              <CardTitle className="text-lg">Notifications</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline">View Notifications</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
