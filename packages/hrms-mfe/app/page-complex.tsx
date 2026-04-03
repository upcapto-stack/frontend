'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  Building2, 
  Clock, 
  ArrowRightLeft, 
  Package,
  FileText,
  Shield,
  BarChart3,
  ArrowLeft,
  Home,
  Plus,
  TrendingUp,
  TrendingDown,
  Activity,
  Calendar,
  DollarSign,
  Target,
  Star,
  AlertCircle,
  CheckCircle,
  UserPlus,
  Download,
  Settings,
  Bell,
  Search,
  Filter,
  RefreshCw,
  Eye,
  MoreHorizontal,
  ChevronRight,
  PieChart,
  LineChart,
  Zap,
  Globe,
  Award,
  Heart,
  Brain,
  Handshake,
  ClipboardList,
  MapPin,
  Phone,
  Mail,
  Calculator,
  Edit,
  Trash2,
  UserCheck,
  GraduationCap,
  Briefcase,
  UserMinus,
  Info,
  UserX,
  BookOpen,
  Building,
  ArrowRight,
  XCircle,
  AlertTriangle
} from 'lucide-react'

export default function HRDashboard() {
  const [isLoading, setIsLoading] = useState(true)
  const [selectedTimeRange, setSelectedTimeRange] = useState('30d')
  
  // Combined statistics from both dashboards
  const hrStats = [
    {
      title: 'Total Employees',
      value: '1,250',
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-100 dark:bg-blue-900',
      action: 'View All',
      actionColor: 'text-blue-600 hover:text-blue-700',
      route: '/employees',
      change: '+12% from last month'
    },
    {
      title: 'Active Today',
      value: '1,180',
      icon: UserCheck,
      color: 'text-green-500',
      bgColor: 'bg-green-100 dark:bg-green-900',
      action: 'View List',
      actionColor: 'text-green-600 hover:text-green-700',
      route: '/employees',
      change: '94.4% attendance rate'
    },
    {
      title: 'On Leave',
      value: '45',
      icon: UserX,
      color: 'text-orange-500',
      bgColor: 'bg-orange-100 dark:bg-orange-900',
      action: 'View Details',
      actionColor: 'text-orange-600 hover:text-orange-700',
      route: '/employees',
      change: '3.6% of total workforce'
    },
    {
      title: 'New This Month',
      value: '25',
      icon: UserPlus,
      color: 'text-purple-500',
      bgColor: 'bg-purple-100 dark:bg-purple-900',
      action: 'View New',
      actionColor: 'text-purple-600 hover:text-purple-700',
      route: '/employees/onboarding',
      change: '+25% from last month'
    },
    {
      title: 'Pending Transfers',
      value: '12',
      icon: ArrowRightLeft,
      color: 'text-indigo-500',
      bgColor: 'bg-indigo-100 dark:bg-indigo-900',
      action: 'View All',
      actionColor: 'text-indigo-600 hover:text-indigo-700',
      route: '/transfers',
      change: 'Awaiting approval'
    },
    {
      title: 'Pending Approvals',
      value: '8',
      icon: CheckCircle,
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-100 dark:bg-cyan-900',
      action: 'View All',
      actionColor: 'text-cyan-600 hover:text-cyan-700',
      route: '/performance',
      change: 'Require attention'
    },
    {
      title: 'Training Due',
      value: '15',
      icon: Clock,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900',
      action: 'View List',
      actionColor: 'text-yellow-600 hover:text-yellow-700',
      route: '/hr/training',
      change: 'Programs scheduled'
    },
    {
      title: 'Performance Reviews',
      value: '30',
      icon: Star,
      color: 'text-pink-500',
      bgColor: 'bg-pink-100 dark:bg-pink-900',
      action: 'View All',
      actionColor: 'text-pink-600 hover:text-pink-700',
      route: '/performance',
      change: 'Due this quarter'
    }
  ]

  // Quick Actions
  const quickActions = [
    {
      title: 'Add Employee',
      icon: Plus,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/50 dark:hover:bg-blue-900',
      action: '/employees/onboarding'
    },
    {
      title: 'Bulk Import',
      icon: FileText,
      color: 'text-green-600',
      bgColor: 'bg-green-50 hover:bg-green-100 dark:bg-green-900/50 dark:hover:bg-green-900',
      action: '/employees/import'
    },
    {
      title: 'Generate Report',
      icon: BarChart3,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/50 dark:hover:bg-purple-900',
      action: '/hr/reports'
    },
    {
      title: 'Send Email',
      icon: Mail,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/50 dark:hover:bg-orange-900',
      action: '/hr/communications'
    },
    {
      title: 'Attendance Management',
      icon: Clock,
      color: 'text-teal-600',
      bgColor: 'bg-teal-50 hover:bg-teal-100 dark:bg-teal-900/50 dark:hover:bg-teal-900',
      action: '/attendance'
    },
    {
      title: 'Payroll Management',
      icon: Calculator,
      color: 'text-green-600',
      bgColor: 'bg-green-50 hover:bg-green-100 dark:bg-green-900/50 dark:hover:bg-green-900',
      action: '/payroll'
    }
  ]

  const recentActivities = [
    {
      time: 'Today, 10:30 AM',
      action: 'New employee Rajesh Kumar added by Priya Sharma',
      type: 'success',
      icon: UserPlus
    },
    {
      time: 'Today, 09:15 AM',
      action: 'Transfer request approved for Anjali Patel',
      type: 'success',
      icon: CheckCircle
    },
    {
      time: 'Today, 08:45 AM',
      action: 'Performance review completed for Vikram Singh',
      type: 'info',
      icon: Star
    },
    {
      time: 'Yesterday, 16:20 PM',
      action: 'Training assigned to Amit Kumar',
      type: 'info',
      icon: Clock
    },
    {
      time: 'Yesterday, 14:30 PM',
      action: 'Leave application submitted by Sneha Reddy',
      type: 'warning',
      icon: Calendar
    }
  ]

  const departments = [
    { name: 'Optometry', employees: 456, growth: 12.5, color: 'bg-blue-500' },
    { name: 'Sales', employees: 324, growth: 8.3, color: 'bg-green-500' },
    { name: 'Technology', employees: 198, growth: 15.2, color: 'bg-purple-500' },
    { name: 'Finance', employees: 89, growth: 5.7, color: 'bg-orange-500' },
    { name: 'HR', employees: 67, growth: 3.2, color: 'bg-pink-500' },
    { name: 'Operations', employees: 113, growth: 9.8, color: 'bg-cyan-500' }
  ]

  const hrModules = [
    {
      id: 'employees',
      title: 'Employee Management',
      description: 'Manage employee records, profiles, and lifecycle',
      icon: Users,
      color: 'bg-blue-500',
      href: '/employees',
      stats: { total: 1247, new: 47 }
    },
    {
      id: 'attendance',
      title: 'Attendance & Geofencing',
      description: 'Track attendance, location-based check-ins, and time management',
      icon: Clock,
      color: 'bg-teal-500',
      href: '/attendance',
      stats: { present: 1156, late: 23 }
    },
    {
      id: 'performance',
      title: 'Performance Management',
      description: 'Reviews, goals, and performance tracking',
      icon: Target,
      color: 'bg-purple-500',
      href: '/performance',
      stats: { rating: 4.3, reviews: 89 }
    },
    {
      id: 'recruitment',
      title: 'Recruitment',
      description: 'Hiring pipeline and candidate management',
      icon: UserPlus,
      color: 'bg-orange-500',
      href: '/hr/recruitment',
      stats: { open: 12, hired: 23 }
    },
    {
      id: 'training',
      title: 'Training & Development',
      description: 'Learning programs and skill development',
      icon: GraduationCap,
      color: 'bg-indigo-500',
      href: '/hr/training',
      stats: { programs: 15, completed: 94 }
    },
    {
      id: 'payroll',
      title: 'Payroll Management',
      description: 'Salary processing and compensation',
      icon: DollarSign,
      color: 'bg-emerald-500',
      href: '/hr/payroll',
      stats: { processed: 1247, pending: 3 }
    },
    {
      id: 'benefits',
      title: 'Benefits & Wellness',
      description: 'Employee benefits and wellness programs',
      icon: Heart,
      color: 'bg-pink-500',
      href: '/hr/benefits',
      stats: { enrolled: 1189, programs: 8 }
    },
    {
      id: 'compliance',
      title: 'Compliance & Legal',
      description: 'Legal compliance and policy management',
      icon: Shield,
      color: 'bg-red-500',
      href: '/hr/compliance',
      stats: { compliant: 98, alerts: 2 }
    }
  ]


  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Activity className="h-4 w-4 text-blue-500" />
    }
  }

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading HR Dashboard...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-6">
        <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            👥 HR Management Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Comprehensive human resources management and employee oversight
          </p>
        </div>

        {/* HR Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {hrStats.map((stat, index) => (
            <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{stat.value}</div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  {stat.change}
                </p>
                <Link href={stat.route}>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className={`text-xs ${stat.actionColor} border-current hover:bg-current/10 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95`}
                  >
                    {stat.action}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-8 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              🚀 Quick Actions
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Common HR tasks and operations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <Link key={index} href={action.action}>
                  <Button className={`w-full h-12 ${action.bgColor} ${action.color} shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95`}>
                    <action.icon className="h-5 w-5 mr-2" />
                    {action.title}
                  </Button>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* HR Module Navigation */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-8 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              🗂️ HR Module Navigation
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Access all HR management features and modules
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Employee Management */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                  <Users className="h-5 w-5 mr-2 text-blue-600" />
                  Employee Management
                </h3>
                <div className="space-y-2">
                  <Link href="/employees">
                    <Button variant="outline" className="w-full justify-start text-left h-12 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                      <Users className="h-4 w-4 mr-3" />
                      <div className="flex-1 text-left">
                        <div className="font-medium">Employee List</div>
                        <div className="text-xs text-blue-600 dark:text-blue-400">View and manage all employees</div>
                      </div>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/employees/onboarding">
                    <Button variant="outline" className="w-full justify-start text-left h-12 bg-green-50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/30 text-green-700 dark:text-green-300 border-green-200 dark:border-green-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                      <UserPlus className="h-4 w-4 mr-3" />
                      <div className="flex-1 text-left">
                        <div className="font-medium">Add Employee</div>
                        <div className="text-xs text-green-600 dark:text-green-400">Create new employee record</div>
                      </div>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* HR Operations */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                  <ArrowRightLeft className="h-5 w-5 mr-2 text-purple-600" />
                  HR Operations
                </h3>
                <div className="space-y-2">
                  <Link href="/transfers">
                    <Button variant="outline" className="w-full justify-start text-left h-12 bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/20 dark:hover:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                      <ArrowRightLeft className="h-4 w-4 mr-3" />
                      <div className="flex-1 text-left">
                        <div className="font-medium">Transfer Management</div>
                        <div className="text-xs text-purple-600 dark:text-purple-400">Manage employee transfers</div>
                      </div>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/hr/letters">
                    <Button variant="outline" className="w-full justify-start text-left h-12 bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/20 dark:hover:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                      <FileText className="h-4 w-4 mr-3" />
                      <div className="flex-1 text-left">
                        <div className="font-medium">HR Letters</div>
                        <div className="text-xs text-orange-600 dark:text-orange-400">Generate HR letters and certificates</div>
                      </div>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Performance & Development */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                  <Star className="h-5 w-5 mr-2 text-yellow-600" />
                  Performance & Development
                </h3>
                <div className="space-y-2">
                  <Link href="/performance">
                    <Button variant="outline" className="w-full justify-start text-left h-12 bg-yellow-50 hover:bg-yellow-100 dark:bg-yellow-900/20 dark:hover:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 border-yellow-200 dark:border-yellow-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                      <Star className="h-4 w-4 mr-3" />
                      <div className="flex-1 text-left">
                        <div className="font-medium">Performance Reviews</div>
                        <div className="text-xs text-yellow-600 dark:text-yellow-400">Manage performance evaluations</div>
                      </div>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/hr/training">
                    <Button variant="outline" className="w-full justify-start text-left h-12 bg-teal-50 hover:bg-teal-100 dark:bg-teal-900/20 dark:hover:bg-teal-900/30 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                      <BookOpen className="h-4 w-4 mr-3" />
                      <div className="flex-1 text-left">
                        <div className="font-medium">Training Management</div>
                        <div className="text-xs text-teal-600 dark:text-teal-400">Organize training programs</div>
                      </div>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Store & Reports */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                  <Building className="h-5 w-5 mr-2 text-indigo-600" />
                  Store & Reports
                </h3>
                <div className="space-y-2">
                  <Link href="/hr/stores">
                    <Button variant="outline" className="w-full justify-start text-left h-12 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-900/20 dark:hover:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                      <Building className="h-4 w-4 mr-3" />
                      <div className="flex-1 text-left">
                        <div className="font-medium">Store Management</div>
                        <div className="text-xs text-indigo-600 dark:text-indigo-400">Manage store locations</div>
                      </div>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/hr/reports">
                    <Button variant="outline" className="w-full justify-start text-left h-12 bg-pink-50 hover:bg-pink-100 dark:bg-pink-900/20 dark:hover:bg-pink-900/30 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                      <BarChart3 className="h-4 w-4 mr-3" />
                      <div className="flex-1 text-left">
                        <div className="font-medium">HR Reports</div>
                        <div className="text-xs text-pink-600 dark:text-pink-400">Generate analytics and reports</div>
                      </div>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              📅 Recent Activities
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Latest HR activities and updates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                  <div className="flex-shrink-0">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900 dark:text-white">
                      <span className="font-medium">{activity.time}</span> - {activity.action}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 text-center">
              <Button variant="outline" className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                View All Activities
              </Button>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </AdminLayout>
  )
}