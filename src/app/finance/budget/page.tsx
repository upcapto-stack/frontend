'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  Plus, 
  Search, 
  Filter,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

export default function BudgetManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterYear, setFilterYear] = useState('2024');
  const [filterDepartment, setFilterDepartment] = useState('all');

  const budgetCategories = [
    {
      id: 1,
      category: 'Marketing',
      department: 'Marketing',
      budgeted: 100000,
      spent: 75000,
      remaining: 25000,
      percentage: 75,
      status: 'on_track',
      period: 'Q1 2024'
    },
    {
      id: 2,
      category: 'Office Supplies',
      department: 'Administration',
      budgeted: 50000,
      spent: 45000,
      remaining: 5000,
      percentage: 90,
      status: 'warning',
      period: 'Q1 2024'
    },
    {
      id: 3,
      category: 'IT Infrastructure',
      department: 'IT',
      budgeted: 200000,
      spent: 180000,
      remaining: 20000,
      percentage: 90,
      status: 'warning',
      period: 'Q1 2024'
    },
    {
      id: 4,
      category: 'Employee Training',
      department: 'HR',
      budgeted: 75000,
      spent: 30000,
      remaining: 45000,
      percentage: 40,
      status: 'on_track',
      period: 'Q1 2024'
    },
    {
      id: 5,
      category: 'Travel & Entertainment',
      department: 'Sales',
      budgeted: 120000,
      spent: 130000,
      remaining: -10000,
      percentage: 108,
      status: 'over_budget',
      period: 'Q1 2024'
    }
  ];

  const filteredCategories = budgetCategories.filter(category => {
    const matchesSearch = category.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         category.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'all' || category.department === filterDepartment;
    return matchesSearch && matchesDepartment;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'on_track':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">On Track</Badge>;
      case 'warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>;
      case 'over_budget':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Over Budget</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'on_track':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'over_budget':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-gray-500" />;
    }
  };

  const stats = [
    { title: 'Total Budget', value: '₹5,45,000', color: 'text-blue-600' },
    { title: 'Total Spent', value: '₹4,60,000', color: 'text-orange-600' },
    { title: 'Remaining', value: '₹85,000', color: 'text-green-600' },
    { title: 'Utilization', value: '84.4%', color: 'text-purple-600' }
  ];

  const departments = ['all', 'Marketing', 'Administration', 'IT', 'HR', 'Sales'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Budget Management</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Plan, track, and manage departmental budgets
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <BarChart3 className="mr-2 h-4 w-4" />
              Budget Report
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Budget
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <Target className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by category or department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept === 'all' ? 'All Departments' : dept}
                  </option>
                ))}
              </select>
              <select
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Budget Categories */}
        <div className="space-y-4">
          {filteredCategories.map((category) => (
            <Card key={category.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getStatusIcon(category.status)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{category.category}</h3>
                      {getStatusBadge(category.status)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      {category.department} • {category.period}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Budgeted</p>
                    <p className="text-lg font-bold">₹{category.budgeted.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Spent</p>
                    <p className="text-lg font-bold">₹{category.spent.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Remaining</p>
                    <p className={`text-lg font-bold ${
                      category.remaining < 0 ? 'text-red-600' : 'text-green-600'
                    }`}>
                      ₹{category.remaining.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Utilization</p>
                    <p className="text-lg font-bold">{category.percentage}%</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">Budget Utilization</span>
                  <span className="text-sm font-medium">{category.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      category.percentage > 100 ? 'bg-red-500' :
                      category.percentage > 80 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(category.percentage, 100)}%` }}
                  ></div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Budget Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Budget vs Actual</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Marketing</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                  <span className="text-sm font-medium">75%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Office Supplies</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                  <span className="text-sm font-medium">90%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">IT Infrastructure</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                  <span className="text-sm font-medium">90%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Employee Training</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                  <span className="text-sm font-medium">40%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Travel & Entertainment</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                  </div>
                  <span className="text-sm font-medium">108%</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Budget Alerts</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-800 dark:text-red-200">
                    Travel & Entertainment over budget
                  </p>
                  <p className="text-xs text-red-600 dark:text-red-300">
                    Exceeded by ₹10,000 (108% of budget)
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                    Office Supplies approaching limit
                  </p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-300">
                    90% of budget used (₹5,000 remaining)
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                    IT Infrastructure at 90%
                  </p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-300">
                    ₹20,000 remaining in budget
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
