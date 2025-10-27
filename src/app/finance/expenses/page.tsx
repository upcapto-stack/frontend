'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  DollarSign,
  Receipt,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  User,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Settings,
  BarChart3,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Banknote,
  Wallet,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText
} from 'lucide-react';

export default function ExpensesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedStatus, setSelectedStatus] = useState('All Status');

  const expenses = [
    {
      id: 'EXP001',
      description: 'Office Supplies',
      category: 'Office',
      amount: 245.50,
      currency: 'USD',
      status: 'Approved',
      date: '2024-01-15',
      employee: 'John Smith',
      department: 'HR',
      paymentMethod: 'Credit Card',
      receipt: 'receipt_001.pdf',
      notes: 'Monthly office supplies purchase'
    },
    {
      id: 'EXP002',
      description: 'Business Travel',
      category: 'Travel',
      amount: 1250.00,
      currency: 'USD',
      status: 'Pending',
      date: '2024-01-14',
      employee: 'Sarah Johnson',
      department: 'Sales',
      paymentMethod: 'Corporate Card',
      receipt: 'receipt_002.pdf',
      notes: 'Client meeting in New York'
    },
    {
      id: 'EXP003',
      description: 'Software License',
      category: 'Technology',
      amount: 500.00,
      currency: 'USD',
      status: 'Approved',
      date: '2024-01-13',
      employee: 'Mike Wilson',
      department: 'IT',
      paymentMethod: 'Bank Transfer',
      receipt: 'receipt_003.pdf',
      notes: 'Annual software subscription'
    },
    {
      id: 'EXP004',
      description: 'Marketing Materials',
      category: 'Marketing',
      amount: 750.00,
      currency: 'USD',
      status: 'Rejected',
      date: '2024-01-12',
      employee: 'David Lee',
      department: 'Marketing',
      paymentMethod: 'Credit Card',
      receipt: 'receipt_004.pdf',
      notes: 'Brochures and promotional materials'
    },
    {
      id: 'EXP005',
      description: 'Equipment Maintenance',
      category: 'Maintenance',
      amount: 320.00,
      currency: 'USD',
      status: 'Approved',
      date: '2024-01-11',
      employee: 'Lisa Brown',
      department: 'Operations',
      paymentMethod: 'Cash',
      receipt: 'receipt_005.pdf',
      notes: 'Printer maintenance and repair'
    }
  ];

  const expenseStats = [
    {
      title: 'Total Expenses',
      value: '$3,065.50',
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Pending Approval',
      value: '$1,250.00',
      change: '+8.2%',
      changeType: 'positive',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      title: 'Approved This Month',
      value: '$1,065.50',
      change: '+15.3%',
      changeType: 'positive',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Rejected Expenses',
      value: '$750.00',
      change: '-5.1%',
      changeType: 'positive',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    }
  ];

  const categories = [
    'Office',
    'Travel',
    'Technology',
    'Marketing',
    'Maintenance',
    'Training',
    'Meals',
    'Transportation',
    'Other'
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">✅ Approved</Badge>;
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">⏳ Pending</Badge>;
      case 'Rejected':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">❌ Rejected</Badge>;
      case 'Draft':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400">📝 Draft</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'Office':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">🏢 Office</Badge>;
      case 'Travel':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">✈️ Travel</Badge>;
      case 'Technology':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400">💻 Technology</Badge>;
      case 'Marketing':
        return <Badge className="bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-400">📢 Marketing</Badge>;
      case 'Maintenance':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400">🔧 Maintenance</Badge>;
      default:
        return <Badge variant="secondary">{category}</Badge>;
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'Credit Card':
        return <CreditCard className="h-4 w-4 text-blue-600" />;
      case 'Corporate Card':
        return <CreditCard className="h-4 w-4 text-green-600" />;
      case 'Bank Transfer':
        return <Banknote className="h-4 w-4 text-purple-600" />;
      case 'Cash':
        return <Wallet className="h-4 w-4 text-orange-600" />;
      default:
        return <DollarSign className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">💰 Expenses</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage and track business expenses</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Reports
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add Expense
            </Button>
          </div>
        </div>

        {/* Expense Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expenseStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-3 rounded-full ${stat.bgColor}`}>
                        <Icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-xs font-medium ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.change}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Search & Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search expenses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              <div>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>All Status</option>
                  <option>Approved</option>
                  <option>Pending</option>
                  <option>Rejected</option>
                  <option>Draft</option>
                </select>
              </div>
              <div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Apply Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expenses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expenses.map((expense) => (
            <Card key={expense.id} className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <Receipt className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{expense.description}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">ID: {expense.id}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Amount</span>
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      ${expense.amount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Category</span>
                    {getCategoryBadge(expense.category)}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Status</span>
                    {getStatusBadge(expense.status)}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Date</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{expense.date}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Employee</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{expense.employee}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Department</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{expense.department}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Payment</span>
                    <div className="flex items-center space-x-1">
                      {getPaymentMethodIcon(expense.paymentMethod)}
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{expense.paymentMethod}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
                    <FileText className="h-4 w-4" />
                    <span>Receipt: {expense.receipt}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{expense.notes}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Expenses List View */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Receipt className="h-5 w-5 mr-2" />
              All Expenses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Description</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Category</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Amount</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Employee</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Date</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.map((expense) => (
                    <tr key={expense.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <Receipt className="h-5 w-5 text-blue-600" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{expense.description}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">ID: {expense.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">{getCategoryBadge(expense.category)}</td>
                      <td className="p-4">
                        <span className="font-medium text-gray-900 dark:text-white">
                          ${expense.amount.toLocaleString()}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-gray-500" />
                          <span className="text-gray-900 dark:text-white">{expense.employee}</span>
                        </div>
                      </td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{expense.date}</td>
                      <td className="p-4">{getStatusBadge(expense.status)}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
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

        {/* Pagination */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing 1-5 of 5 expenses
              </p>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <div className="flex space-x-1">
                  <Button variant="outline" size="sm" className="bg-blue-600 text-white">1</Button>
                </div>
                <Button variant="outline" size="sm">
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
