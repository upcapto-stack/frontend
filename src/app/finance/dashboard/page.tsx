'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  CreditCard, 
  Banknote,
  PieChart,
  BarChart3,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Eye,
  Download,
  Filter
} from 'lucide-react';

export default function FinanceDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const financialStats = [
    {
      title: 'Total Revenue',
      value: '₹2,450,000',
      change: '+12.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      title: 'Total Expenses',
      value: '₹1,890,000',
      change: '+8.2%',
      trend: 'up',
      icon: TrendingDown,
      color: 'text-red-600'
    },
    {
      title: 'Net Profit',
      value: '₹560,000',
      change: '+18.3%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-blue-600'
    },
    {
      title: 'Cash Flow',
      value: '₹320,000',
      change: '-5.1%',
      trend: 'down',
      icon: Banknote,
      color: 'text-purple-600'
    }
  ];

  const recentTransactions = [
    {
      id: 1,
      type: 'income',
      description: 'Payment from Client ABC',
      amount: 150000,
      date: '2024-01-15',
      status: 'completed',
      category: 'Sales'
    },
    {
      id: 2,
      type: 'expense',
      description: 'Office Rent Payment',
      amount: 50000,
      date: '2024-01-14',
      status: 'completed',
      category: 'Rent'
    },
    {
      id: 3,
      type: 'income',
      description: 'Product Sales Revenue',
      amount: 75000,
      date: '2024-01-13',
      status: 'completed',
      category: 'Sales'
    },
    {
      id: 4,
      type: 'expense',
      description: 'Employee Salaries',
      amount: 200000,
      date: '2024-01-12',
      status: 'completed',
      category: 'Payroll'
    }
  ];

  const budgetOverview = [
    { category: 'Sales', budgeted: 300000, spent: 225000, percentage: 75 },
    { category: 'Marketing', budgeted: 100000, spent: 75000, percentage: 75 },
    { category: 'Operations', budgeted: 150000, spent: 120000, percentage: 80 },
    { category: 'Administration', budgeted: 80000, spent: 65000, percentage: 81 }
  ];

  const upcomingPayments = [
    {
      id: 1,
      description: 'Vendor Payment - Tech Solutions',
      amount: 25000,
      dueDate: '2024-01-20',
      priority: 'high'
    },
    {
      id: 2,
      description: 'Electricity Bill',
      amount: 15000,
      dueDate: '2024-01-22',
      priority: 'medium'
    },
    {
      id: 3,
      description: 'Insurance Premium',
      amount: 30000,
      dueDate: '2024-01-25',
      priority: 'high'
    }
  ];

  const getTransactionIcon = (type: string) => {
    return type === 'income' ? TrendingUp : TrendingDown;
  };

  const getTransactionColor = (type: string) => {
    return type === 'income' ? 'text-green-600' : 'text-red-600';
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">High</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Medium</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Low</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Finance Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Financial overview and key metrics
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Financial Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {financialStats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <div className="flex items-center mt-1">
                    <stat.icon className={`h-4 w-4 mr-1 ${
                      stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                    }`} />
                    <span className={`text-sm ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <stat.icon className={`h-12 w-12 ${stat.color}`} />
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Transactions */}
          <Card className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Transactions</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      {React.createElement(getTransactionIcon(transaction.type), {
                        className: `h-5 w-5 ${getTransactionColor(transaction.type)}`
                      })}
                    </div>
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      <p className="text-sm text-gray-500">{transaction.category} • {transaction.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${getTransactionColor(transaction.type)}`}>
                      {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                    </p>
                    <div className="flex items-center space-x-1">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-xs text-gray-500">Completed</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Upcoming Payments */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Upcoming Payments</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              {upcomingPayments.map((payment) => (
                <div key={payment.id} className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium">{payment.description}</p>
                      <p className="text-xs text-gray-500">Due: {payment.dueDate}</p>
                    </div>
                    {getPriorityBadge(payment.priority)}
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-lg font-bold">₹{payment.amount.toLocaleString()}</span>
                    <Button variant="outline" size="sm">Pay Now</Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Budget Overview */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Budget Overview</h3>
            <Button variant="outline" size="sm">View Details</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {budgetOverview.map((budget, index) => (
              <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{budget.category}</h4>
                  <span className="text-sm text-gray-500">{budget.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    className={`h-2 rounded-full ${
                      budget.percentage > 90 ? 'bg-red-500' :
                      budget.percentage > 75 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${budget.percentage}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>₹{budget.spent.toLocaleString()}</span>
                  <span>₹{budget.budgeted.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Financial Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Revenue vs Expenses</h3>
              <Button variant="outline" size="sm">View Chart</Button>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
              <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Revenue vs Expenses Chart</p>
              <p className="text-sm text-gray-400 mt-2">Interactive chart showing financial trends</p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Expense Categories</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
              <PieChart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Expense Distribution</p>
              <p className="text-sm text-gray-400 mt-2">Pie chart showing expense breakdown</p>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <CreditCard className="h-6 w-6" />
              <span className="text-sm">Record Payment</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Banknote className="h-6 w-6" />
              <span className="text-sm">Create Invoice</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Calendar className="h-6 w-6" />
              <span className="text-sm">Schedule Payment</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Eye className="h-6 w-6" />
              <span className="text-sm">View Reports</span>
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
