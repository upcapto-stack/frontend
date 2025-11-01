'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users,
  UserCheck,
  Clock,
  Calendar,
  DollarSign,
  TrendingUp,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  FileText,
  Target,
  Award,
  BookOpen,
  Shield,
  Briefcase,
  Store,
  Zap,
  Star,
  CheckCircle,
  AlertCircle,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  Filter,
  MoreHorizontal,
  UserPlus,
  UserMinus,
  Building,
  PieChart,
  LineChart,
  BarChart,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Activity,
  Database,
  Server,
  Globe,
  Lock,
  GraduationCap,
  Heart,
  Briefcase as BriefcaseIcon,
  Calendar as CalendarIcon,
  CreditCard,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon
} from 'lucide-react';

export default function HRHeadDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock data - in real app, this would come from API
  const hrStats = {
    totalEmployees: 247,
    activeEmployees: 235,
    onLeave: 12,
    newHires: 8,
    departures: 3,
    pendingLeaves: 15,
    pendingExpenses: 7,
    performanceReviews: 23,
    trainingPrograms: 5
  };

  const recentActivities = [
    {
      id: 1,
      type: 'employee_added',
      message: 'New employee "Sarah Johnson" onboarded successfully',
      time: '15 minutes ago',
      user: 'HR System',
      icon: UserPlus,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'leave_request',
      message: 'Leave request from John Smith needs approval',
      time: '30 minutes ago',
      user: 'John Smith',
      icon: Calendar,
      color: 'text-yellow-600'
    },
    {
      id: 3,
      type: 'performance_review',
      message: 'Performance review completed for Lisa Brown',
      time: '1 hour ago',
      user: 'HR Manager',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      id: 4,
      type: 'expense_claim',
      message: 'Expense claim from Mike Wilson needs approval',
      time: '2 hours ago',
      user: 'Mike Wilson',
      icon: CreditCard,
      color: 'text-purple-600'
    }
  ];

  const departmentMetrics = [
    { name: 'Total Employees', value: 247, change: '+8', trend: 'up' },
    { name: 'Active Employees', value: 235, change: '+5', trend: 'up' },
    { name: 'On Leave', value: 12, change: '+2', trend: 'up' },
    { name: 'New Hires', value: 8, change: '+3', trend: 'up' }
  ];

  const leaveRequests = [
    { id: 1, employee: 'John Smith', department: 'Sales', type: 'Sick Leave', days: 3, startDate: '2024-01-15', status: 'pending' },
    { id: 2, employee: 'Sarah Johnson', department: 'HR', type: 'Vacation', days: 5, startDate: '2024-01-20', status: 'pending' },
    { id: 3, employee: 'Mike Wilson', department: 'IT', type: 'Personal', days: 2, startDate: '2024-01-18', status: 'pending' },
    { id: 4, employee: 'Lisa Brown', department: 'Finance', type: 'Emergency', days: 1, startDate: '2024-01-16', status: 'pending' }
  ];

  const expenseClaims = [
    { id: 1, employee: 'John Smith', department: 'Sales', amount: 2500, description: 'Client meeting expenses', status: 'pending' },
    { id: 2, employee: 'Sarah Johnson', department: 'HR', amount: 1800, description: 'Training materials', status: 'pending' },
    { id: 3, employee: 'Mike Wilson', department: 'IT', amount: 3200, description: 'Software licenses', status: 'pending' }
  ];

  const performanceData = [
    { name: 'Excellent', count: 45, percentage: 19 },
    { name: 'Good', count: 89, percentage: 38 },
    { name: 'Satisfactory', count: 67, percentage: 28 },
    { name: 'Needs Improvement', count: 34, percentage: 15 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Title */}
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden mr-2"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg flex items-center justify-center mr-3">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    👥 HR HEAD DASHBOARD
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Human Resources Management
                  </p>
                </div>
              </div>
            </div>

            {/* Search and Actions */}
            <div className="flex items-center space-x-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search employees, departments, policies..."
                  className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users,
  UserCheck,
  Clock,
  Calendar,
  DollarSign,
  TrendingUp,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  FileText,
  Target,
  Award,
  BookOpen,
  Shield,
  Briefcase,
  Store,
  Zap,
  Star,
  CheckCircle,
  AlertCircle,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  Filter,
  MoreHorizontal,
  UserPlus,
  UserMinus,
  Building,
  PieChart,
  LineChart,
  BarChart,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Activity,
  Database,
  Server,
  Globe,
  Lock,
  GraduationCap,
  Heart,
  Briefcase as BriefcaseIcon,
  Calendar as CalendarIcon,
  CreditCard,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon
} from 'lucide-react';

export default function HRHeadDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock data - in real app, this would come from API
  const hrStats = {
    totalEmployees: 247,
    activeEmployees: 235,
    onLeave: 12,
    newHires: 8,
    departures: 3,
    pendingLeaves: 15,
    pendingExpenses: 7,
    performanceReviews: 23,
    trainingPrograms: 5
  };

  const recentActivities = [
    {
      id: 1,
      type: 'employee_added',
      message: 'New employee "Sarah Johnson" onboarded successfully',
      time: '15 minutes ago',
      user: 'HR System',
      icon: UserPlus,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'leave_request',
      message: 'Leave request from John Smith needs approval',
      time: '30 minutes ago',
      user: 'John Smith',
      icon: Calendar,
      color: 'text-yellow-600'
    },
    {
      id: 3,
      type: 'performance_review',
      message: 'Performance review completed for Lisa Brown',
      time: '1 hour ago',
      user: 'HR Manager',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      id: 4,
      type: 'expense_claim',
      message: 'Expense claim from Mike Wilson needs approval',
      time: '2 hours ago',
      user: 'Mike Wilson',
      icon: CreditCard,
      color: 'text-purple-600'
    }
  ];

  const departmentMetrics = [
    { name: 'Total Employees', value: 247, change: '+8', trend: 'up' },
    { name: 'Active Employees', value: 235, change: '+5', trend: 'up' },
    { name: 'On Leave', value: 12, change: '+2', trend: 'up' },
    { name: 'New Hires', value: 8, change: '+3', trend: 'up' }
  ];

  const leaveRequests = [
    { id: 1, employee: 'John Smith', department: 'Sales', type: 'Sick Leave', days: 3, startDate: '2024-01-15', status: 'pending' },
    { id: 2, employee: 'Sarah Johnson', department: 'HR', type: 'Vacation', days: 5, startDate: '2024-01-20', status: 'pending' },
    { id: 3, employee: 'Mike Wilson', department: 'IT', type: 'Personal', days: 2, startDate: '2024-01-18', status: 'pending' },
    { id: 4, employee: 'Lisa Brown', department: 'Finance', type: 'Emergency', days: 1, startDate: '2024-01-16', status: 'pending' }
  ];

  const expenseClaims = [
    { id: 1, employee: 'John Smith', department: 'Sales', amount: 2500, description: 'Client meeting expenses', status: 'pending' },
    { id: 2, employee: 'Sarah Johnson', department: 'HR', amount: 1800, description: 'Training materials', status: 'pending' },
    { id: 3, employee: 'Mike Wilson', department: 'IT', amount: 3200, description: 'Software licenses', status: 'pending' }
  ];

  const performanceData = [
    { name: 'Excellent', count: 45, percentage: 19 },
    { name: 'Good', count: 89, percentage: 38 },
    { name: 'Satisfactory', count: 67, percentage: 28 },
    { name: 'Needs Improvement', count: 34, percentage: 15 }
  ];

  
  const handleBellclassNameh5w5spanclassNameabsolutetop1right1h4w4bgred500textwhitetextxsroundedfullflexitemscenterjustifycenterhrStatspendingLeaveshrStatspendingExpensesspan = () => {
    console.log('<Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {hrStats.pendingLeaves + hrStats.pendingExpenses}
                </span> clicked');
    // TODO: Implement <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {hrStats.pendingLeaves + hrStats.pendingExpenses}
                </span> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Title */}
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden mr-2"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg flex items-center justify-center mr-3">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    👥 HR HEAD DASHBOARD
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Human Resources Management
                  </p>
                </div>
              </div>
            </div>

            {/* Search and Actions */}
            <div className="flex items-center space-x-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search employees, departments, policies..."
                  className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <Buttonvariant="ghost" size="sm" className="relative" onClick={handleBellclassNameh5w5spanclassNameabsolutetop1right1h4w4bgred500textwhitetextxsroundedfullflexitemscenterjustifycenterhrStatspendingLeaveshrStatspendingExpensesspan}>
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {hrStats.pendingLeaves + hrStats.pendingExpenses}
                </span>
              </Button>

              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center">
                  <Users className="h-4 w-4 text-white" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">HR Head</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Human Resources</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-0`}>
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">HR MODULES</h2>
            <nav className="space-y-2">
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Users className="h-4 w-4 mr-2" />
                Employee Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Clock className="h-4 w-4 mr-2" />
                Attendance
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Calendar className="h-4 w-4 mr-2" />
                Leave Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <DollarSign className="h-4 w-4 mr-2" />
                Payroll
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Target className="h-4 w-4 mr-2" />
                Performance
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <GraduationCap className="h-4 w-4 mr-2" />
                Training
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <UserPlus className="h-4 w-4 mr-2" />
                Recruitment
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Heart className="h-4 w-4 mr-2" />
                Benefits
              </a>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="employees">Employees</TabsTrigger>
              <TabsTrigger value="approvals">Approvals</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {departmentMetrics.map((metric, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {metric.name}
                      </CardTitle>
                      <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900">
                        <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {metric.value}
                      </div>
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {metric.trend === 'up' ? (
                          <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3 mr-1 text-red-500" />
                        )}
                        {metric.change}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-green-500">
                        <UserPlus className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400">
                          Add Employee
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Onboard new employee
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-blue-500">
                        <Calendar className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          Manage Leaves
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Approve leave requests
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-purple-500">
                        <DollarSign className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400">
                          Process Payroll
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Run monthly payroll
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-orange-500">
                        <BarChart3 className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400">
                          HR Analytics
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          View insights
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Pending Approvals */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Calendar className="h-5 w-5 mr-2" />
                      Pending Leave Requests ({hrStats.pendingLeaves})
                    </CardTitle>
                    <CardDescription>
                      Leave requests awaiting approval
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {leaveRequests.map((request) => (
                        <div key={request.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-yellow-100 dark:bg-yellow-900">
                              <Calendar className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {request.employee}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {request.department} • {request.type} • {request.days} days
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button size="sm">
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CreditCard className="h-5 w-5 mr-2" />
                      Pending Expense Claims ({hrStats.pendingExpenses})
                    </CardTitle>
                    <CardDescription>
                      Expense claims awaiting approval
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {expenseClaims.map((claim) => (
                        <div key={claim.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900">
                              <CreditCard className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {claim.employee}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {claim.department} • ₹{claim.amount.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button size="sm">
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Performance Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Performance Overview
                  </CardTitle>
                  <CardDescription>
                    Employee performance distribution
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {performanceData.map((item, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {item.count}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {item.name}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-500">
                          {item.percentage}%
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="h-5 w-5 mr-2" />
                    Recent Activities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className={`p-1 rounded-full ${activity.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                          <activity.icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {activity.message}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {activity.time} • {activity.user}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="employees">
              <Card>
                <CardHeader>
                  <CardTitle>Employee Management</CardTitle>
                  <CardDescription>
                    Manage all employees and their information
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Employee management interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="approvals">
              <Card>
                <CardHeader>
                  <CardTitle>Approval Center</CardTitle>
                  <CardDescription>
                    Manage all pending approvals
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Approval center interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports">
              <Card>
                <CardHeader>
                  <CardTitle>HR Reports</CardTitle>
                  <CardDescription>
                    Generate and view HR reports
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">HR reports interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}


              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center">
                  <Users className="h-4 w-4 text-white" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">HR Head</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Human Resources</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-0`}>
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">HR MODULES</h2>
            <nav className="space-y-2">
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Users className="h-4 w-4 mr-2" />
                Employee Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Clock className="h-4 w-4 mr-2" />
                Attendance
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Calendar className="h-4 w-4 mr-2" />
                Leave Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <DollarSign className="h-4 w-4 mr-2" />
                Payroll
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Target className="h-4 w-4 mr-2" />
                Performance
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <GraduationCap className="h-4 w-4 mr-2" />
                Training
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <UserPlus className="h-4 w-4 mr-2" />
                Recruitment
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Heart className="h-4 w-4 mr-2" />
                Benefits
              </a>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="employees">Employees</TabsTrigger>
              <TabsTrigger value="approvals">Approvals</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {departmentMetrics.map((metric, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {metric.name}
                      </CardTitle>
                      <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900">
                        <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {metric.value}
                      </div>
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {metric.trend === 'up' ? (
                          <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3 mr-1 text-red-500" />
                        )}
                        {metric.change}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-green-500">
                        <UserPlus className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400">
                          Add Employee
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Onboard new employee
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-blue-500">
                        <Calendar className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          Manage Leaves
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Approve leave requests
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-purple-500">
                        <DollarSign className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400">
                          Process Payroll
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Run monthly payroll
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-orange-500">
                        <BarChart3 className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400">
                          HR Analytics
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          View insights
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Pending Approvals */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Calendar className="h-5 w-5 mr-2" />
                      Pending Leave Requests ({hrStats.pendingLeaves})
                    </CardTitle>
                    <CardDescription>
                      Leave requests awaiting approval
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {leaveRequests.map((request) => (
                        <div key={request.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-yellow-100 dark:bg-yellow-900">
                              <Calendar className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {request.employee}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {request.department} • {request.type} • {request.days} days
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users,
  UserCheck,
  Clock,
  Calendar,
  DollarSign,
  TrendingUp,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  FileText,
  Target,
  Award,
  BookOpen,
  Shield,
  Briefcase,
  Store,
  Zap,
  Star,
  CheckCircle,
  AlertCircle,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  Filter,
  MoreHorizontal,
  UserPlus,
  UserMinus,
  Building,
  PieChart,
  LineChart,
  BarChart,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Activity,
  Database,
  Server,
  Globe,
  Lock,
  GraduationCap,
  Heart,
  Briefcase as BriefcaseIcon,
  Calendar as CalendarIcon,
  CreditCard,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon
} from 'lucide-react';

export default function HRHeadDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock data - in real app, this would come from API
  const hrStats = {
    totalEmployees: 247,
    activeEmployees: 235,
    onLeave: 12,
    newHires: 8,
    departures: 3,
    pendingLeaves: 15,
    pendingExpenses: 7,
    performanceReviews: 23,
    trainingPrograms: 5
  };

  const recentActivities = [
    {
      id: 1,
      type: 'employee_added',
      message: 'New employee "Sarah Johnson" onboarded successfully',
      time: '15 minutes ago',
      user: 'HR System',
      icon: UserPlus,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'leave_request',
      message: 'Leave request from John Smith needs approval',
      time: '30 minutes ago',
      user: 'John Smith',
      icon: Calendar,
      color: 'text-yellow-600'
    },
    {
      id: 3,
      type: 'performance_review',
      message: 'Performance review completed for Lisa Brown',
      time: '1 hour ago',
      user: 'HR Manager',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      id: 4,
      type: 'expense_claim',
      message: 'Expense claim from Mike Wilson needs approval',
      time: '2 hours ago',
      user: 'Mike Wilson',
      icon: CreditCard,
      color: 'text-purple-600'
    }
  ];

  const departmentMetrics = [
    { name: 'Total Employees', value: 247, change: '+8', trend: 'up' },
    { name: 'Active Employees', value: 235, change: '+5', trend: 'up' },
    { name: 'On Leave', value: 12, change: '+2', trend: 'up' },
    { name: 'New Hires', value: 8, change: '+3', trend: 'up' }
  ];

  const leaveRequests = [
    { id: 1, employee: 'John Smith', department: 'Sales', type: 'Sick Leave', days: 3, startDate: '2024-01-15', status: 'pending' },
    { id: 2, employee: 'Sarah Johnson', department: 'HR', type: 'Vacation', days: 5, startDate: '2024-01-20', status: 'pending' },
    { id: 3, employee: 'Mike Wilson', department: 'IT', type: 'Personal', days: 2, startDate: '2024-01-18', status: 'pending' },
    { id: 4, employee: 'Lisa Brown', department: 'Finance', type: 'Emergency', days: 1, startDate: '2024-01-16', status: 'pending' }
  ];

  const expenseClaims = [
    { id: 1, employee: 'John Smith', department: 'Sales', amount: 2500, description: 'Client meeting expenses', status: 'pending' },
    { id: 2, employee: 'Sarah Johnson', department: 'HR', amount: 1800, description: 'Training materials', status: 'pending' },
    { id: 3, employee: 'Mike Wilson', department: 'IT', amount: 3200, description: 'Software licenses', status: 'pending' }
  ];

  const performanceData = [
    { name: 'Excellent', count: 45, percentage: 19 },
    { name: 'Good', count: 89, percentage: 38 },
    { name: 'Satisfactory', count: 67, percentage: 28 },
    { name: 'Needs Improvement', count: 34, percentage: 15 }
  ];

  
  const handleEyeclassNameh4w4mr1View = () => {
    console.log('<Eye className="h-4 w-4 mr-1" />
                              View clicked');
    // TODO: Implement <Eye className="h-4 w-4 mr-1" />
                              View functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Title */}
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden mr-2"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg flex items-center justify-center mr-3">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    👥 HR HEAD DASHBOARD
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Human Resources Management
                  </p>
                </div>
              </div>
            </div>

            {/* Search and Actions */}
            <div className="flex items-center space-x-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search employees, departments, policies..."
                  className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {hrStats.pendingLeaves + hrStats.pendingExpenses}
                </span>
              </Button>

              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center">
                  <Users className="h-4 w-4 text-white" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">HR Head</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Human Resources</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-0`}>
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">HR MODULES</h2>
            <nav className="space-y-2">
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Users className="h-4 w-4 mr-2" />
                Employee Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Clock className="h-4 w-4 mr-2" />
                Attendance
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Calendar className="h-4 w-4 mr-2" />
                Leave Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <DollarSign className="h-4 w-4 mr-2" />
                Payroll
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Target className="h-4 w-4 mr-2" />
                Performance
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <GraduationCap className="h-4 w-4 mr-2" />
                Training
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <UserPlus className="h-4 w-4 mr-2" />
                Recruitment
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Heart className="h-4 w-4 mr-2" />
                Benefits
              </a>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="employees">Employees</TabsTrigger>
              <TabsTrigger value="approvals">Approvals</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {departmentMetrics.map((metric, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {metric.name}
                      </CardTitle>
                      <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900">
                        <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {metric.value}
                      </div>
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {metric.trend === 'up' ? (
                          <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3 mr-1 text-red-500" />
                        )}
                        {metric.change}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-green-500">
                        <UserPlus className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400">
                          Add Employee
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Onboard new employee
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-blue-500">
                        <Calendar className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          Manage Leaves
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Approve leave requests
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-purple-500">
                        <DollarSign className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400">
                          Process Payroll
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Run monthly payroll
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-orange-500">
                        <BarChart3 className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400">
                          HR Analytics
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          View insights
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Pending Approvals */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Calendar className="h-5 w-5 mr-2" />
                      Pending Leave Requests ({hrStats.pendingLeaves})
                    </CardTitle>
                    <CardDescription>
                      Leave requests awaiting approval
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {leaveRequests.map((request) => (
                        <div key={request.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-yellow-100 dark:bg-yellow-900">
                              <Calendar className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {request.employee}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {request.department} • {request.type} • {request.days} days
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Buttonsize="sm" variant="outline" onClick={handleEyeclassNameh4w4mr1View}>
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button size="sm">
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CreditCard className="h-5 w-5 mr-2" />
                      Pending Expense Claims ({hrStats.pendingExpenses})
                    </CardTitle>
                    <CardDescription>
                      Expense claims awaiting approval
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {expenseClaims.map((claim) => (
                        <div key={claim.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900">
                              <CreditCard className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {claim.employee}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {claim.department} • ₹{claim.amount.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button size="sm">
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Performance Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Performance Overview
                  </CardTitle>
                  <CardDescription>
                    Employee performance distribution
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {performanceData.map((item, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {item.count}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {item.name}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-500">
                          {item.percentage}%
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="h-5 w-5 mr-2" />
                    Recent Activities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className={`p-1 rounded-full ${activity.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                          <activity.icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {activity.message}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {activity.time} • {activity.user}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="employees">
              <Card>
                <CardHeader>
                  <CardTitle>Employee Management</CardTitle>
                  <CardDescription>
                    Manage all employees and their information
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Employee management interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="approvals">
              <Card>
                <CardHeader>
                  <CardTitle>Approval Center</CardTitle>
                  <CardDescription>
                    Manage all pending approvals
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Approval center interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports">
              <Card>
                <CardHeader>
                  <CardTitle>HR Reports</CardTitle>
                  <CardDescription>
                    Generate and view HR reports
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">HR reports interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}

                            'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users,
  UserCheck,
  Clock,
  Calendar,
  DollarSign,
  TrendingUp,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  FileText,
  Target,
  Award,
  BookOpen,
  Shield,
  Briefcase,
  Store,
  Zap,
  Star,
  CheckCircle,
  AlertCircle,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  Filter,
  MoreHorizontal,
  UserPlus,
  UserMinus,
  Building,
  PieChart,
  LineChart,
  BarChart,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Activity,
  Database,
  Server,
  Globe,
  Lock,
  GraduationCap,
  Heart,
  Briefcase as BriefcaseIcon,
  Calendar as CalendarIcon,
  CreditCard,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon
} from 'lucide-react';

export default function HRHeadDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock data - in real app, this would come from API
  const hrStats = {
    totalEmployees: 247,
    activeEmployees: 235,
    onLeave: 12,
    newHires: 8,
    departures: 3,
    pendingLeaves: 15,
    pendingExpenses: 7,
    performanceReviews: 23,
    trainingPrograms: 5
  };

  const recentActivities = [
    {
      id: 1,
      type: 'employee_added',
      message: 'New employee "Sarah Johnson" onboarded successfully',
      time: '15 minutes ago',
      user: 'HR System',
      icon: UserPlus,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'leave_request',
      message: 'Leave request from John Smith needs approval',
      time: '30 minutes ago',
      user: 'John Smith',
      icon: Calendar,
      color: 'text-yellow-600'
    },
    {
      id: 3,
      type: 'performance_review',
      message: 'Performance review completed for Lisa Brown',
      time: '1 hour ago',
      user: 'HR Manager',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      id: 4,
      type: 'expense_claim',
      message: 'Expense claim from Mike Wilson needs approval',
      time: '2 hours ago',
      user: 'Mike Wilson',
      icon: CreditCard,
      color: 'text-purple-600'
    }
  ];

  const departmentMetrics = [
    { name: 'Total Employees', value: 247, change: '+8', trend: 'up' },
    { name: 'Active Employees', value: 235, change: '+5', trend: 'up' },
    { name: 'On Leave', value: 12, change: '+2', trend: 'up' },
    { name: 'New Hires', value: 8, change: '+3', trend: 'up' }
  ];

  const leaveRequests = [
    { id: 1, employee: 'John Smith', department: 'Sales', type: 'Sick Leave', days: 3, startDate: '2024-01-15', status: 'pending' },
    { id: 2, employee: 'Sarah Johnson', department: 'HR', type: 'Vacation', days: 5, startDate: '2024-01-20', status: 'pending' },
    { id: 3, employee: 'Mike Wilson', department: 'IT', type: 'Personal', days: 2, startDate: '2024-01-18', status: 'pending' },
    { id: 4, employee: 'Lisa Brown', department: 'Finance', type: 'Emergency', days: 1, startDate: '2024-01-16', status: 'pending' }
  ];

  const expenseClaims = [
    { id: 1, employee: 'John Smith', department: 'Sales', amount: 2500, description: 'Client meeting expenses', status: 'pending' },
    { id: 2, employee: 'Sarah Johnson', department: 'HR', amount: 1800, description: 'Training materials', status: 'pending' },
    { id: 3, employee: 'Mike Wilson', department: 'IT', amount: 3200, description: 'Software licenses', status: 'pending' }
  ];

  const performanceData = [
    { name: 'Excellent', count: 45, percentage: 19 },
    { name: 'Good', count: 89, percentage: 38 },
    { name: 'Satisfactory', count: 67, percentage: 28 },
    { name: 'Needs Improvement', count: 34, percentage: 15 }
  ];

  
  const handleCheckCircleclassNameh4w4mr1Approve = () => {
    console.log('<CheckCircle className="h-4 w-4 mr-1" />
                              Approve clicked');
    // TODO: Implement <CheckCircle className="h-4 w-4 mr-1" />
                              Approve functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Title */}
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden mr-2"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg flex items-center justify-center mr-3">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    👥 HR HEAD DASHBOARD
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Human Resources Management
                  </p>
                </div>
              </div>
            </div>

            {/* Search and Actions */}
            <div className="flex items-center space-x-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search employees, departments, policies..."
                  className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {hrStats.pendingLeaves + hrStats.pendingExpenses}
                </span>
              </Button>

              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center">
                  <Users className="h-4 w-4 text-white" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">HR Head</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Human Resources</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-0`}>
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">HR MODULES</h2>
            <nav className="space-y-2">
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Users className="h-4 w-4 mr-2" />
                Employee Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Clock className="h-4 w-4 mr-2" />
                Attendance
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Calendar className="h-4 w-4 mr-2" />
                Leave Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <DollarSign className="h-4 w-4 mr-2" />
                Payroll
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Target className="h-4 w-4 mr-2" />
                Performance
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <GraduationCap className="h-4 w-4 mr-2" />
                Training
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <UserPlus className="h-4 w-4 mr-2" />
                Recruitment
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Heart className="h-4 w-4 mr-2" />
                Benefits
              </a>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="employees">Employees</TabsTrigger>
              <TabsTrigger value="approvals">Approvals</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {departmentMetrics.map((metric, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {metric.name}
                      </CardTitle>
                      <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900">
                        <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {metric.value}
                      </div>
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {metric.trend === 'up' ? (
                          <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3 mr-1 text-red-500" />
                        )}
                        {metric.change}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-green-500">
                        <UserPlus className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400">
                          Add Employee
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Onboard new employee
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-blue-500">
                        <Calendar className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          Manage Leaves
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Approve leave requests
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-purple-500">
                        <DollarSign className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400">
                          Process Payroll
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Run monthly payroll
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-orange-500">
                        <BarChart3 className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400">
                          HR Analytics
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          View insights
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Pending Approvals */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Calendar className="h-5 w-5 mr-2" />
                      Pending Leave Requests ({hrStats.pendingLeaves})
                    </CardTitle>
                    <CardDescription>
                      Leave requests awaiting approval
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {leaveRequests.map((request) => (
                        <div key={request.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-yellow-100 dark:bg-yellow-900">
                              <Calendar className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {request.employee}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {request.department} • {request.type} • {request.days} days
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Buttonsize="sm" onClick={handleCheckCircleclassNameh4w4mr1Approve}>
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CreditCard className="h-5 w-5 mr-2" />
                      Pending Expense Claims ({hrStats.pendingExpenses})
                    </CardTitle>
                    <CardDescription>
                      Expense claims awaiting approval
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {expenseClaims.map((claim) => (
                        <div key={claim.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900">
                              <CreditCard className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {claim.employee}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {claim.department} • ₹{claim.amount.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button size="sm">
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Performance Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Performance Overview
                  </CardTitle>
                  <CardDescription>
                    Employee performance distribution
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {performanceData.map((item, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {item.count}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {item.name}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-500">
                          {item.percentage}%
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="h-5 w-5 mr-2" />
                    Recent Activities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className={`p-1 rounded-full ${activity.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                          <activity.icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {activity.message}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {activity.time} • {activity.user}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="employees">
              <Card>
                <CardHeader>
                  <CardTitle>Employee Management</CardTitle>
                  <CardDescription>
                    Manage all employees and their information
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Employee management interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="approvals">
              <Card>
                <CardHeader>
                  <CardTitle>Approval Center</CardTitle>
                  <CardDescription>
                    Manage all pending approvals
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Approval center interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports">
              <Card>
                <CardHeader>
                  <CardTitle>HR Reports</CardTitle>
                  <CardDescription>
                    Generate and view HR reports
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">HR reports interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}

                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CreditCard className="h-5 w-5 mr-2" />
                      Pending Expense Claims ({hrStats.pendingExpenses})
                    </CardTitle>
                    <CardDescription>
                      Expense claims awaiting approval
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {expenseClaims.map((claim) => (
                        <div key={claim.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900">
                              <CreditCard className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {claim.employee}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {claim.department} • ₹{claim.amount.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users,
  UserCheck,
  Clock,
  Calendar,
  DollarSign,
  TrendingUp,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  FileText,
  Target,
  Award,
  BookOpen,
  Shield,
  Briefcase,
  Store,
  Zap,
  Star,
  CheckCircle,
  AlertCircle,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  Filter,
  MoreHorizontal,
  UserPlus,
  UserMinus,
  Building,
  PieChart,
  LineChart,
  BarChart,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Activity,
  Database,
  Server,
  Globe,
  Lock,
  GraduationCap,
  Heart,
  Briefcase as BriefcaseIcon,
  Calendar as CalendarIcon,
  CreditCard,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon
} from 'lucide-react';

export default function HRHeadDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock data - in real app, this would come from API
  const hrStats = {
    totalEmployees: 247,
    activeEmployees: 235,
    onLeave: 12,
    newHires: 8,
    departures: 3,
    pendingLeaves: 15,
    pendingExpenses: 7,
    performanceReviews: 23,
    trainingPrograms: 5
  };

  const recentActivities = [
    {
      id: 1,
      type: 'employee_added',
      message: 'New employee "Sarah Johnson" onboarded successfully',
      time: '15 minutes ago',
      user: 'HR System',
      icon: UserPlus,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'leave_request',
      message: 'Leave request from John Smith needs approval',
      time: '30 minutes ago',
      user: 'John Smith',
      icon: Calendar,
      color: 'text-yellow-600'
    },
    {
      id: 3,
      type: 'performance_review',
      message: 'Performance review completed for Lisa Brown',
      time: '1 hour ago',
      user: 'HR Manager',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      id: 4,
      type: 'expense_claim',
      message: 'Expense claim from Mike Wilson needs approval',
      time: '2 hours ago',
      user: 'Mike Wilson',
      icon: CreditCard,
      color: 'text-purple-600'
    }
  ];

  const departmentMetrics = [
    { name: 'Total Employees', value: 247, change: '+8', trend: 'up' },
    { name: 'Active Employees', value: 235, change: '+5', trend: 'up' },
    { name: 'On Leave', value: 12, change: '+2', trend: 'up' },
    { name: 'New Hires', value: 8, change: '+3', trend: 'up' }
  ];

  const leaveRequests = [
    { id: 1, employee: 'John Smith', department: 'Sales', type: 'Sick Leave', days: 3, startDate: '2024-01-15', status: 'pending' },
    { id: 2, employee: 'Sarah Johnson', department: 'HR', type: 'Vacation', days: 5, startDate: '2024-01-20', status: 'pending' },
    { id: 3, employee: 'Mike Wilson', department: 'IT', type: 'Personal', days: 2, startDate: '2024-01-18', status: 'pending' },
    { id: 4, employee: 'Lisa Brown', department: 'Finance', type: 'Emergency', days: 1, startDate: '2024-01-16', status: 'pending' }
  ];

  const expenseClaims = [
    { id: 1, employee: 'John Smith', department: 'Sales', amount: 2500, description: 'Client meeting expenses', status: 'pending' },
    { id: 2, employee: 'Sarah Johnson', department: 'HR', amount: 1800, description: 'Training materials', status: 'pending' },
    { id: 3, employee: 'Mike Wilson', department: 'IT', amount: 3200, description: 'Software licenses', status: 'pending' }
  ];

  const performanceData = [
    { name: 'Excellent', count: 45, percentage: 19 },
    { name: 'Good', count: 89, percentage: 38 },
    { name: 'Satisfactory', count: 67, percentage: 28 },
    { name: 'Needs Improvement', count: 34, percentage: 15 }
  ];

  
  const handleEyeclassNameh4w4mr1View = () => {
    console.log('<Eye className="h-4 w-4 mr-1" />
                              View clicked');
    // TODO: Implement <Eye className="h-4 w-4 mr-1" />
                              View functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Title */}
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden mr-2"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg flex items-center justify-center mr-3">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    👥 HR HEAD DASHBOARD
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Human Resources Management
                  </p>
                </div>
              </div>
            </div>

            {/* Search and Actions */}
            <div className="flex items-center space-x-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search employees, departments, policies..."
                  className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {hrStats.pendingLeaves + hrStats.pendingExpenses}
                </span>
              </Button>

              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center">
                  <Users className="h-4 w-4 text-white" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">HR Head</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Human Resources</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-0`}>
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">HR MODULES</h2>
            <nav className="space-y-2">
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Users className="h-4 w-4 mr-2" />
                Employee Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Clock className="h-4 w-4 mr-2" />
                Attendance
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Calendar className="h-4 w-4 mr-2" />
                Leave Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <DollarSign className="h-4 w-4 mr-2" />
                Payroll
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Target className="h-4 w-4 mr-2" />
                Performance
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <GraduationCap className="h-4 w-4 mr-2" />
                Training
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <UserPlus className="h-4 w-4 mr-2" />
                Recruitment
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Heart className="h-4 w-4 mr-2" />
                Benefits
              </a>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="employees">Employees</TabsTrigger>
              <TabsTrigger value="approvals">Approvals</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {departmentMetrics.map((metric, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {metric.name}
                      </CardTitle>
                      <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900">
                        <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {metric.value}
                      </div>
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {metric.trend === 'up' ? (
                          <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3 mr-1 text-red-500" />
                        )}
                        {metric.change}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-green-500">
                        <UserPlus className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400">
                          Add Employee
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Onboard new employee
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-blue-500">
                        <Calendar className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          Manage Leaves
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Approve leave requests
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-purple-500">
                        <DollarSign className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400">
                          Process Payroll
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Run monthly payroll
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-orange-500">
                        <BarChart3 className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400">
                          HR Analytics
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          View insights
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Pending Approvals */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Calendar className="h-5 w-5 mr-2" />
                      Pending Leave Requests ({hrStats.pendingLeaves})
                    </CardTitle>
                    <CardDescription>
                      Leave requests awaiting approval
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {leaveRequests.map((request) => (
                        <div key={request.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-yellow-100 dark:bg-yellow-900">
                              <Calendar className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {request.employee}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {request.department} • {request.type} • {request.days} days
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Buttonsize="sm" variant="outline" onClick={handleEyeclassNameh4w4mr1View}>
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button size="sm">
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CreditCard className="h-5 w-5 mr-2" />
                      Pending Expense Claims ({hrStats.pendingExpenses})
                    </CardTitle>
                    <CardDescription>
                      Expense claims awaiting approval
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {expenseClaims.map((claim) => (
                        <div key={claim.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900">
                              <CreditCard className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {claim.employee}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {claim.department} • ₹{claim.amount.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button size="sm">
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Performance Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Performance Overview
                  </CardTitle>
                  <CardDescription>
                    Employee performance distribution
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {performanceData.map((item, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {item.count}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {item.name}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-500">
                          {item.percentage}%
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="h-5 w-5 mr-2" />
                    Recent Activities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className={`p-1 rounded-full ${activity.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                          <activity.icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {activity.message}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {activity.time} • {activity.user}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="employees">
              <Card>
                <CardHeader>
                  <CardTitle>Employee Management</CardTitle>
                  <CardDescription>
                    Manage all employees and their information
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Employee management interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="approvals">
              <Card>
                <CardHeader>
                  <CardTitle>Approval Center</CardTitle>
                  <CardDescription>
                    Manage all pending approvals
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Approval center interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports">
              <Card>
                <CardHeader>
                  <CardTitle>HR Reports</CardTitle>
                  <CardDescription>
                    Generate and view HR reports
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">HR reports interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}

                            'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users,
  UserCheck,
  Clock,
  Calendar,
  DollarSign,
  TrendingUp,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  FileText,
  Target,
  Award,
  BookOpen,
  Shield,
  Briefcase,
  Store,
  Zap,
  Star,
  CheckCircle,
  AlertCircle,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  Filter,
  MoreHorizontal,
  UserPlus,
  UserMinus,
  Building,
  PieChart,
  LineChart,
  BarChart,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Activity,
  Database,
  Server,
  Globe,
  Lock,
  GraduationCap,
  Heart,
  Briefcase as BriefcaseIcon,
  Calendar as CalendarIcon,
  CreditCard,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon
} from 'lucide-react';

export default function HRHeadDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock data - in real app, this would come from API
  const hrStats = {
    totalEmployees: 247,
    activeEmployees: 235,
    onLeave: 12,
    newHires: 8,
    departures: 3,
    pendingLeaves: 15,
    pendingExpenses: 7,
    performanceReviews: 23,
    trainingPrograms: 5
  };

  const recentActivities = [
    {
      id: 1,
      type: 'employee_added',
      message: 'New employee "Sarah Johnson" onboarded successfully',
      time: '15 minutes ago',
      user: 'HR System',
      icon: UserPlus,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'leave_request',
      message: 'Leave request from John Smith needs approval',
      time: '30 minutes ago',
      user: 'John Smith',
      icon: Calendar,
      color: 'text-yellow-600'
    },
    {
      id: 3,
      type: 'performance_review',
      message: 'Performance review completed for Lisa Brown',
      time: '1 hour ago',
      user: 'HR Manager',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      id: 4,
      type: 'expense_claim',
      message: 'Expense claim from Mike Wilson needs approval',
      time: '2 hours ago',
      user: 'Mike Wilson',
      icon: CreditCard,
      color: 'text-purple-600'
    }
  ];

  const departmentMetrics = [
    { name: 'Total Employees', value: 247, change: '+8', trend: 'up' },
    { name: 'Active Employees', value: 235, change: '+5', trend: 'up' },
    { name: 'On Leave', value: 12, change: '+2', trend: 'up' },
    { name: 'New Hires', value: 8, change: '+3', trend: 'up' }
  ];

  const leaveRequests = [
    { id: 1, employee: 'John Smith', department: 'Sales', type: 'Sick Leave', days: 3, startDate: '2024-01-15', status: 'pending' },
    { id: 2, employee: 'Sarah Johnson', department: 'HR', type: 'Vacation', days: 5, startDate: '2024-01-20', status: 'pending' },
    { id: 3, employee: 'Mike Wilson', department: 'IT', type: 'Personal', days: 2, startDate: '2024-01-18', status: 'pending' },
    { id: 4, employee: 'Lisa Brown', department: 'Finance', type: 'Emergency', days: 1, startDate: '2024-01-16', status: 'pending' }
  ];

  const expenseClaims = [
    { id: 1, employee: 'John Smith', department: 'Sales', amount: 2500, description: 'Client meeting expenses', status: 'pending' },
    { id: 2, employee: 'Sarah Johnson', department: 'HR', amount: 1800, description: 'Training materials', status: 'pending' },
    { id: 3, employee: 'Mike Wilson', department: 'IT', amount: 3200, description: 'Software licenses', status: 'pending' }
  ];

  const performanceData = [
    { name: 'Excellent', count: 45, percentage: 19 },
    { name: 'Good', count: 89, percentage: 38 },
    { name: 'Satisfactory', count: 67, percentage: 28 },
    { name: 'Needs Improvement', count: 34, percentage: 15 }
  ];

  
  const handleCheckCircleclassNameh4w4mr1Approve = () => {
    console.log('<CheckCircle className="h-4 w-4 mr-1" />
                              Approve clicked');
    // TODO: Implement <CheckCircle className="h-4 w-4 mr-1" />
                              Approve functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Title */}
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden mr-2"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg flex items-center justify-center mr-3">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    👥 HR HEAD DASHBOARD
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Human Resources Management
                  </p>
                </div>
              </div>
            </div>

            {/* Search and Actions */}
            <div className="flex items-center space-x-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search employees, departments, policies..."
                  className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {hrStats.pendingLeaves + hrStats.pendingExpenses}
                </span>
              </Button>

              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center">
                  <Users className="h-4 w-4 text-white" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">HR Head</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Human Resources</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-0`}>
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">HR MODULES</h2>
            <nav className="space-y-2">
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Users className="h-4 w-4 mr-2" />
                Employee Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Clock className="h-4 w-4 mr-2" />
                Attendance
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Calendar className="h-4 w-4 mr-2" />
                Leave Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <DollarSign className="h-4 w-4 mr-2" />
                Payroll
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Target className="h-4 w-4 mr-2" />
                Performance
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <GraduationCap className="h-4 w-4 mr-2" />
                Training
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <UserPlus className="h-4 w-4 mr-2" />
                Recruitment
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Heart className="h-4 w-4 mr-2" />
                Benefits
              </a>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="employees">Employees</TabsTrigger>
              <TabsTrigger value="approvals">Approvals</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {departmentMetrics.map((metric, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {metric.name}
                      </CardTitle>
                      <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900">
                        <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {metric.value}
                      </div>
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {metric.trend === 'up' ? (
                          <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3 mr-1 text-red-500" />
                        )}
                        {metric.change}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-green-500">
                        <UserPlus className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400">
                          Add Employee
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Onboard new employee
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-blue-500">
                        <Calendar className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          Manage Leaves
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Approve leave requests
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-purple-500">
                        <DollarSign className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400">
                          Process Payroll
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Run monthly payroll
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-orange-500">
                        <BarChart3 className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400">
                          HR Analytics
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          View insights
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Pending Approvals */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Calendar className="h-5 w-5 mr-2" />
                      Pending Leave Requests ({hrStats.pendingLeaves})
                    </CardTitle>
                    <CardDescription>
                      Leave requests awaiting approval
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {leaveRequests.map((request) => (
                        <div key={request.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-yellow-100 dark:bg-yellow-900">
                              <Calendar className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {request.employee}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {request.department} • {request.type} • {request.days} days
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Buttonsize="sm" onClick={handleCheckCircleclassNameh4w4mr1Approve}>
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CreditCard className="h-5 w-5 mr-2" />
                      Pending Expense Claims ({hrStats.pendingExpenses})
                    </CardTitle>
                    <CardDescription>
                      Expense claims awaiting approval
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {expenseClaims.map((claim) => (
                        <div key={claim.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900">
                              <CreditCard className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {claim.employee}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {claim.department} • ₹{claim.amount.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button size="sm">
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Performance Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Performance Overview
                  </CardTitle>
                  <CardDescription>
                    Employee performance distribution
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {performanceData.map((item, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {item.count}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {item.name}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-500">
                          {item.percentage}%
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="h-5 w-5 mr-2" />
                    Recent Activities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className={`p-1 rounded-full ${activity.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                          <activity.icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {activity.message}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {activity.time} • {activity.user}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="employees">
              <Card>
                <CardHeader>
                  <CardTitle>Employee Management</CardTitle>
                  <CardDescription>
                    Manage all employees and their information
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Employee management interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="approvals">
              <Card>
                <CardHeader>
                  <CardTitle>Approval Center</CardTitle>
                  <CardDescription>
                    Manage all pending approvals
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Approval center interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports">
              <Card>
                <CardHeader>
                  <CardTitle>HR Reports</CardTitle>
                  <CardDescription>
                    Generate and view HR reports
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">HR reports interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}

                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Performance Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Performance Overview
                  </CardTitle>
                  <CardDescription>
                    Employee performance distribution
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {performanceData.map((item, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {item.count}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {item.name}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-500">
                          {item.percentage}%
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="h-5 w-5 mr-2" />
                    Recent Activities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className={`p-1 rounded-full ${activity.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                          <activity.icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {activity.message}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {activity.time} • {activity.user}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="employees">
              <Card>
                <CardHeader>
                  <CardTitle>Employee Management</CardTitle>
                  <CardDescription>
                    Manage all employees and their information
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Employee management interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="approvals">
              <Card>
                <CardHeader>
                  <CardTitle>Approval Center</CardTitle>
                  <CardDescription>
                    Manage all pending approvals
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Approval center interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports">
              <Card>
                <CardHeader>
                  <CardTitle>HR Reports</CardTitle>
                  <CardDescription>
                    Generate and view HR reports
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">HR reports interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
