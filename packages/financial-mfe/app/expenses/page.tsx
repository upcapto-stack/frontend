'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  DollarSign,
  Building2,
  Zap,
  Users,
  Wrench,
  Car,
  Phone,
  Heart,
  BookOpen,
  Utensils,
  Target,
  Home,
  Package,
  BarChart3,
  FileText,
  Settings,
  CreditCard,
  Banknote,
  Receipt
} from 'lucide-react';

interface ExpenseStats {
  totalExpenses: number;
  pendingApprovals: number;
  approvedThisMonth: number;
  totalAmount: string;
}

interface RecentActivity {
  id: string;
  description: string;
  amount: string;
  status: 'approved' | 'pending' | 'rejected';
  timestamp: string;
}

interface CategoryBreakdown {
  category: string;
  amount: number;
  percentage: number;
  icon: React.ReactNode;
}

const ExpenseDashboard = () => {
  const [stats, setStats] = useState<ExpenseStats>({
    totalExpenses: 245,
    pendingApprovals: 12,
    approvedThisMonth: 89,
    totalAmount: '₹2.5L'
  });

  const [recentActivity] = useState<RecentActivity[]>([
    {
      id: '1',
      description: 'Office supplies expense approved',
      amount: '₹15,000',
      status: 'approved',
      timestamp: '2 hours ago'
    },
    {
      id: '2',
      description: 'Travel expense submitted by John Doe',
      amount: '₹8,500',
      status: 'pending',
      timestamp: '4 hours ago'
    },
    {
      id: '3',
      description: 'Vendor payment processed',
      amount: '₹25,000',
      status: 'approved',
      timestamp: '1 day ago'
    },
    {
      id: '4',
      description: 'Monthly expense report generated',
      amount: '',
      status: 'approved',
      timestamp: '3 days ago'
    }
  ]);

  const [categoryBreakdown] = useState<CategoryBreakdown[]>([
    { category: 'Office Rent', amount: 45000, percentage: 18, icon: <Building2 className="h-4 w-4" /> },
    { category: 'Utilities', amount: 12000, percentage: 5, icon: <Zap className="h-4 w-4" /> },
    { category: 'Salaries', amount: 120000, percentage: 48, icon: <Users className="h-4 w-4" /> },
    { category: 'Equipment', amount: 15000, percentage: 6, icon: <Wrench className="h-4 w-4" /> },
    { category: 'Travel', amount: 8500, percentage: 3, icon: <Car className="h-4 w-4" /> },
    { category: 'Communication', amount: 5000, percentage: 2, icon: <Phone className="h-4 w-4" /> },
    { category: 'Medical', amount: 12000, percentage: 5, icon: <Heart className="h-4 w-4" /> },
    { category: 'Training', amount: 8000, percentage: 3, icon: <BookOpen className="h-4 w-4" /> },
    { category: 'Meals', amount: 6000, percentage: 2, icon: <Utensils className="h-4 w-4" /> },
    { category: 'Marketing', amount: 18000, percentage: 7, icon: <Target className="h-4 w-4" /> },
    { category: 'Maintenance', amount: 4500, percentage: 2, icon: <Home className="h-4 w-4" /> },
    { category: 'Supplies', amount: 3000, percentage: 1, icon: <Package className="h-4 w-4" /> }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'rejected': return <X className="h-4 w-4 text-red-600" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">💰 Expense Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage and track all company expenses</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-semibold">FM</span>
              </div>
              <span className="text-gray-700 font-medium">Finance Manager</span>
            </div>
          </div>
        </div>
      </div>

      {/* Expense Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Expenses</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalExpenses}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Approvals</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingApprovals}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Approved This Month</p>
                <p className="text-2xl font-bold text-green-600">{stats.approvedThisMonth}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAmount}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="mb-8 bg-white shadow-sm border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">🚀 Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button className="h-12 bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              New Expense
            </Button>
            <Button variant="outline" className="h-12">
              <BarChart3 className="h-4 w-4 mr-2" />
              View Reports
            </Button>
            <Button variant="outline" className="h-12">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button variant="outline" className="h-12">
              <Search className="h-4 w-4 mr-2" />
              Search Expenses
            </Button>
            <Button variant="outline" className="h-12">
              <FileText className="h-4 w-4 mr-2" />
              Bulk Upload
            </Button>
            <Button variant="outline" className="h-12">
              <TrendingUp className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline" className="h-12">
              <CreditCard className="h-4 w-4 mr-2" />
              Payment
            </Button>
            <Button variant="outline" className="h-12">
              <Building2 className="h-4 w-4 mr-2" />
              Vendor Management
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📈 Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0">
                    {getStatusIcon(activity.status)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                      {activity.amount && <span className="font-semibold">{activity.amount}</span>} {activity.description}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
                  </div>
                  <Badge className={getStatusColor(activity.status)}>
                    {activity.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Expense Breakdown by Category */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📊 Expense Breakdown by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categoryBreakdown.map((category, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-gray-600">
                      {category.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{category.category}</p>
                      <p className="text-xs text-gray-500">₹{category.amount.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${category.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-8">{category.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ExpenseDashboard;
