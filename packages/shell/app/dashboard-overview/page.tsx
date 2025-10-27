'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Crown,
  Building2,
  Users,
  DollarSign,
  TrendingUp,
  Store,
  Briefcase,
  UserCheck,
  BarChart3,
  Settings,
  Shield,
  Zap,
  Star,
  ArrowRight,
  Eye,
  Lock,
  CheckCircle,
  Globe,
  Database,
  FileText,
  Calendar,
  Target,
  PieChart,
  LineChart,
  Activity,
  Layers,
  Grid3X3,
  Menu,
  Search,
  Filter,
  User,
  X,
  Check,
  Building} from 'lucide-react'

export default function DashboardOverview() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('all')

  const allDashboards = [
    // Super Admin Dashboards
    {
      id: 'super-admin',
      title: 'Super Admin Dashboard',
      description: 'Complete system overview with all modules and global analytics',
      role: 'super-admin',
      icon: Crown,
      color: 'purple',
      path: '/admin/super-admin',
      features: ['System Analytics', 'Global Settings', 'All Companies', 'Security Center'],
      access: 'God Mode',
      status: 'active'
    },
    {
      id: 'god-dashboard',
      title: 'God Dashboard',
      description: 'Ultimate system control and monitoring',
      role: 'super-admin',
      icon: Shield,
      color: 'purple',
      path: '/admin/god-dashboard',
      features: ['System Control', 'Global Analytics', 'Security Center'],
      access: 'God Mode',
      status: 'active'
    },

    // Admin Dashboards
    {
      id: 'tenant-admin',
      title: 'Tenant Admin Dashboard',
      description: 'Complete company management and oversight',
      role: 'admin',
      icon: Building2,
      color: 'blue',
      path: '/tenant-admin',
      features: ['Company Overview', 'User Management', 'Module Control', 'Analytics'],
      access: 'Admin',
      status: 'active'
    },
    {
      id: 'admin-dashboard',
      title: 'Admin Dashboard',
      description: 'Administrative control panel',
      role: 'admin',
      icon: Settings,
      color: 'blue',
      path: '/dashboard/admin',
      features: ['Employee Management', 'System Settings', 'Reports'],
      access: 'Admin',
      status: 'active'
    },

    // HR Dashboards
    {
      id: 'hr-dashboard',
      title: 'HR Dashboard',
      description: 'Human resources management center',
      role: 'hr',
      icon: Users,
      color: 'green',
      path: '/dashboard/hr',
      features: ['Employee Records', 'Attendance', 'Leave Management', 'Payroll'],
      access: 'HR Manager',
      status: 'active'
    },
    {
      id: 'hr-analytics',
      title: 'HR Analytics',
      description: 'HR performance metrics and analytics',
      role: 'hr',
      icon: BarChart3,
      color: 'green',
      path: '/hr/analytics',
      features: ['Performance Metrics', 'Employee Analytics', 'Reports'],
      access: 'HR Manager',
      status: 'active'
    },

    // Finance Dashboards
    {
      id: 'finance-dashboard',
      title: 'Finance Dashboard',
      description: 'Financial management and accounting',
      role: 'finance',
      icon: DollarSign,
      color: 'emerald',
      path: '/financial/dashboard',
      features: ['Financial Overview', 'Invoice Management', 'Payment Tracking'],
      access: 'Finance Manager',
      status: 'active'
    },
    {
      id: 'accounting-dashboard',
      title: 'Accounting Dashboard',
      description: 'Accounting and bookkeeping management',
      role: 'accountant',
      icon: BarChart3,
      color: 'cyan',
      path: '/financial/accounting',
      features: ['Books Management', 'Financial Reports', 'Tax Management'],
      access: 'Accountant',
      status: 'active'
    },

    // Sales Dashboards
    {
      id: 'sales-dashboard',
      title: 'Sales Dashboard',
      description: 'Sales performance and management',
      role: 'sales',
      icon: TrendingUp,
      color: 'orange',
      path: '/sales/dashboard',
      features: ['Sales Analytics', 'Customer Management', 'POS Terminal'],
      access: 'Sales Manager',
      status: 'active'
    },
    {
      id: 'pos-dashboard',
      title: 'POS Dashboard',
      description: 'Point of sale operations',
      role: 'sales',
      icon: Store,
      color: 'orange',
      path: '/pos',
      features: ['POS Terminal', 'Sales Processing', 'Inventory Check'],
      access: 'Sales Manager',
      status: 'active'
    },

    // Store Dashboards
    {
      id: 'store-dashboard',
      title: 'Store Dashboard',
      description: 'Store operations and management',
      role: 'store',
      icon: Store,
      color: 'teal',
      path: '/store-dashboard',
      features: ['Store Operations', 'Inventory Management', 'Staff Management'],
      access: 'Store Manager',
      status: 'active'
    },
    {
      id: 'inventory-dashboard',
      title: 'Inventory Dashboard',
      description: 'Inventory and warehouse management',
      role: 'store',
      icon: Database,
      color: 'teal',
      path: '/inventory/dashboard',
      features: ['Stock Management', 'Warehouse Operations', 'Supplier Management'],
      access: 'Store Manager',
      status: 'active'
    },

    // Manager Dashboards
    {
      id: 'manager-dashboard',
      title: 'Manager Dashboard',
      description: 'Department and team management',
      role: 'manager',
      icon: Briefcase,
      color: 'indigo',
      path: '/dashboard/manager',
      features: ['Team Management', 'Performance Tracking', 'Project Oversight'],
      access: 'Manager',
      status: 'active'
    },
    {
      id: 'team-dashboard',
      title: 'Team Dashboard',
      description: 'Team performance and collaboration',
      role: 'manager',
      icon: Users,
      color: 'indigo',
      path: '/dashboard/team',
      features: ['Team Analytics', 'Collaboration Tools', 'Performance Reviews'],
      access: 'Manager',
      status: 'active'
    },

    // Employee Dashboards
    {
      id: 'employee-dashboard',
      title: 'Employee Dashboard',
      description: 'Personal employee portal',
      role: 'employee',
      icon: UserCheck,
      color: 'slate',
      path: '/employee-dashboard',
      features: ['Personal Info', 'Attendance', 'Leave Requests', 'Payslips'],
      access: 'Employee',
      status: 'active'
    },
    {
      id: 'personal-dashboard',
      title: 'Personal Dashboard',
      description: 'Individual performance and tasks',
      role: 'employee',
      icon: Target,
      color: 'slate',
      path: '/dashboard/personal',
      features: ['Task Management', 'Performance Tracking', 'Personal Analytics'],
      access: 'Employee',
      status: 'active'
    },

    // Analytics Dashboards
    {
      id: 'analytics-dashboard',
      title: 'Analytics Dashboard',
      description: 'Business intelligence and analytics',
      role: 'all',
      icon: BarChart3,
      color: 'blue',
      path: '/analytics',
      features: ['Business Intelligence', 'KPI Tracking', 'Custom Reports'],
      access: 'All Roles',
      status: 'active'
    },
    {
      id: 'reports-dashboard',
      title: 'Reports Dashboard',
      description: 'Comprehensive reporting system',
      role: 'all',
      icon: FileText,
      color: 'blue',
      path: '/reports',
      features: ['Custom Reports', 'Data Export', 'Scheduled Reports'],
      access: 'All Roles',
      status: 'active'
    }
  ]

  const filteredDashboards = allDashboards.filter(dashboard => {
    const matchesSearch = dashboard.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dashboard.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === 'all' || dashboard.role === filterRole || dashboard.role === 'all'
    return matchesSearch && matchesRole
  })

  const getRoleColor = (role: string) => {
    const colors = {
      'super-admin': 'bg-purple-100 text-purple-800 border-purple-200',
      'admin': 'bg-blue-100 text-blue-800 border-blue-200',
      'hr': 'bg-green-100 text-green-800 border-green-200',
      'finance': 'bg-emerald-100 text-emerald-800 border-emerald-200',
      'accountant': 'bg-cyan-100 text-cyan-800 border-cyan-200',
      'sales': 'bg-orange-100 text-orange-800 border-orange-200',
      'store': 'bg-teal-100 text-teal-800 border-teal-200',
      'manager': 'bg-indigo-100 text-indigo-800 border-indigo-200',
      'employee': 'bg-slate-100 text-slate-800 border-slate-200',
      'all': 'bg-gray-100 text-gray-800 border-gray-200'
    }
    return colors[role as keyof typeof colors] || colors.all
  }

  const getStatusColor = (status: string) => {
    return status === 'active' 
      ? 'bg-green-100 text-green-800 border-green-200' 
      : 'bg-red-100 text-red-800 border-red-200'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <Grid3X3 className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            🚀 ALL DASHBOARDS OVERVIEW
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Access All Available Dashboards & Modules
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search dashboards..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Roles</option>
                <option value="super-admin">Super Admin</option>
                <option value="admin">Admin</option>
                <option value="hr">HR</option>
                <option value="finance">Finance</option>
                <option value="sales">Sales</option>
                <option value="store">Store</option>
                <option value="manager">Manager</option>
                <option value="employee">Employee</option>
              </select>
              <Button
                onClick={() => router.push('/login')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Lock className="h-4 w-4 mr-2" />
                Login
              </Button>
            </div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDashboards.map((dashboard) => {
            const IconComponent = dashboard.icon
            return (
              <Card 
                key={dashboard.id}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r from-${dashboard.color}-500 to-${dashboard.color}-600 flex items-center justify-center shadow-lg`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex gap-2">
                      <Badge className={`${getRoleColor(dashboard.role)} border`}>
                        {dashboard.access}
                      </Badge>
                      <Badge className={`${getStatusColor(dashboard.status)} border`}>
                        {dashboard.status}
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {dashboard.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-300">
                    {dashboard.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                      Key Features:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {dashboard.features.map((feature, index) => (
                        <Badge 
                          key={index}
                          variant="outline"
                          className="text-xs bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600"
                        >
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      onClick={() => router.push(dashboard.path)}
                      className={`flex-1 bg-gradient-to-r from-${dashboard.color}-500 to-${dashboard.color}-600 hover:from-${dashboard.color}-600 hover:to-${dashboard.color}-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Dashboard
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => router.push(dashboard.path)}
                      className="px-3 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Quick Access Section */}
        <div className="mt-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-6">
            🚀 QUICK ACCESS TO ALL DASHBOARDS
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {allDashboards.slice(0, 12).map((dashboard) => {
              const IconComponent = dashboard.icon
              return (
                <Button
                  key={dashboard.id}
                  onClick={() => router.push(dashboard.path)}
                  className={`flex flex-col items-center p-4 h-auto bg-gradient-to-r from-${dashboard.color}-500 to-${dashboard.color}-600 hover:from-${dashboard.color}-600 hover:to-${dashboard.color}-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                >
                  <IconComponent className="h-6 w-6 mb-2" />
                  <span className="text-xs font-semibold text-center">{dashboard.title.split(' ')[0]}</span>
                  <span className="text-xs opacity-90 text-center">{dashboard.access}</span>
                </Button>
              )
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            🔐 Secure Access | 🚀 All Dashboards | 📊 Complete ERP System
          </p>
        </div>
      </div>
    </div>
  )
}

