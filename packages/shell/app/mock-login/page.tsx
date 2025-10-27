'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Shield,
  Crown,
  Building2,
  Users,
  DollarSign,
  TrendingUp,
  Store,
  Briefcase,
  UserCheck,
  BarChart3,
  ArrowRight,
  Eye,
  Lock,
  Zap,
  Star,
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
  Key,
  Settings,
  Bell,
  Mail,
  Phone,
  MapPin,
  Clock,
  Award,
  BookOpen,
  Lightbulb,
  Rocket,
  Sparkles,
  User,
  X,
  Check,
  Building} from 'lucide-react'

export default function MockLoginPage() {
  const router = useRouter()

  const dashboardCategories = [
    {
      title: '👑 Super Admin',
      description: 'Complete system control and monitoring',
      color: 'purple',
      icon: Crown,
      dashboards: [
        { name: 'Super Admin Dashboard', path: '/admin/super-admin', description: 'God mode access' },
        { name: 'God Dashboard', path: '/admin/god-dashboard', description: 'Ultimate control' }
      ]
    },
    {
      title: '🏢 Admin',
      description: 'Company and system management',
      color: 'blue',
      icon: Building2,
      dashboards: [
        { name: 'Tenant Admin', path: '/tenant-admin', description: 'Company management' },
        { name: 'Admin Dashboard', path: '/dashboard/admin', description: 'System control' }
      ]
    },
    {
      title: '👥 HR Management',
      description: 'Human resources and employee management',
      color: 'green',
      icon: Users,
      dashboards: [
        { name: 'HR Dashboard', path: '/dashboard/hr', description: 'HR management' },
        { name: 'HR Analytics', path: '/hr/analytics', description: 'HR analytics' }
      ]
    },
    {
      title: '💰 Finance',
      description: 'Financial management and accounting',
      color: 'emerald',
      icon: DollarSign,
      dashboards: [
        { name: 'Finance Dashboard', path: '/financial/dashboard', description: 'Financial overview' },
        { name: 'Accounting Dashboard', path: '/financial/accounting', description: 'Bookkeeping' }
      ]
    },
    {
      title: '📈 Sales',
      description: 'Sales performance and management',
      color: 'orange',
      icon: TrendingUp,
      dashboards: [
        { name: 'Sales Dashboard', path: '/sales/dashboard', description: 'Sales analytics' },
        { name: 'POS Dashboard', path: '/pos', description: 'Point of sale' }
      ]
    },
    {
      title: '🏪 Store',
      description: 'Store operations and inventory',
      color: 'teal',
      icon: Store,
      dashboards: [
        { name: 'Store Dashboard', path: '/store-dashboard', description: 'Store operations' },
        { name: 'Inventory Dashboard', path: '/inventory/dashboard', description: 'Stock management' }
      ]
    },
    {
      title: '👔 Manager',
      description: 'Team and department management',
      color: 'indigo',
      icon: Briefcase,
      dashboards: [
        { name: 'Manager Dashboard', path: '/dashboard/manager', description: 'Team management' },
        { name: 'Team Dashboard', path: '/dashboard/team', description: 'Team collaboration' }
      ]
    },
    {
      title: '👤 Employee',
      description: 'Personal employee portal',
      color: 'slate',
      icon: UserCheck,
      dashboards: [
        { name: 'Employee Dashboard', path: '/employee-dashboard', description: 'Personal portal' },
        { name: 'Personal Dashboard', path: '/dashboard/personal', description: 'Individual tasks' }
      ]
    }
  ]

  const quickCredentials = [
    { role: 'Super Admin', email: 'superadmin@etelios.com', password: 'SuperAdmin@2024!', color: 'purple', icon: Crown },
    { role: 'Admin', email: 'admin@etelios.com', password: 'Admin@2024!', color: 'blue', icon: Building2 },
    { role: 'HR Manager', email: 'hr@etelios.com', password: 'HR@2024!', color: 'green', icon: Users },
    { role: 'Finance Manager', email: 'finance@etelios.com', password: 'Finance@2024!', color: 'emerald', icon: DollarSign },
    { role: 'Sales Manager', email: 'sales@etelios.com', password: 'Sales@2024!', color: 'orange', icon: TrendingUp },
    { role: 'Store Manager', email: 'store@etelios.com', password: 'Store@2024!', color: 'teal', icon: Store },
    { role: 'Manager', email: 'manager@etelios.com', password: 'Manager@2024!', color: 'indigo', icon: Briefcase },
    { role: 'Employee', email: 'employee@etelios.com', password: 'Employee@2024!', color: 'slate', icon: UserCheck }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl">
              <Shield className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            🔐 MOCK LOGIN SYSTEM
          </h1>
          <p className="text-2xl text-gray-600 dark:text-gray-300 mb-6">
            Access All Dashboards & Modules
          </p>
          <div className="flex justify-center gap-4">
            <Button
              onClick={() => router.push('/login')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <Lock className="h-5 w-5 mr-2" />
              GO TO LOGIN
            </Button>
            <Button
              onClick={() => router.push('/dashboard-overview')}
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <Eye className="h-5 w-5 mr-2" />
              VIEW ALL DASHBOARDS
            </Button>
          </div>
        </div>

        {/* Quick Credentials */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
            🧪 DEMO CREDENTIALS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickCredentials.map((cred, index) => {
              const IconComponent = cred.icon
              return (
                <Card 
                  key={index}
                  className={`bg-gradient-to-r from-${cred.color}-500 to-${cred.color}-600 hover:from-${cred.color}-600 hover:to-${cred.color}-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer`}
                  onClick={() => router.push('/login')}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <IconComponent className="h-8 w-8 mr-3" />
                      <div>
                        <h3 className="text-lg font-bold">{cred.role}</h3>
                        <p className="text-sm opacity-90">Click to login</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 mr-2" />
                        <span className="font-mono text-xs">{cred.email}</span>
                      </div>
                      <div className="flex items-center">
                        <Key className="h-4 w-4 mr-2" />
                        <span className="font-mono text-xs">{cred.password}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Dashboard Categories */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
            📊 DASHBOARD CATEGORIES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dashboardCategories.map((category, index) => {
              const IconComponent = category.icon
              return (
                <Card 
                  key={index}
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                >
                  <CardHeader>
                    <div className="flex items-center mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r from-${category.color}-500 to-${category.color}-600 flex items-center justify-center shadow-lg mr-4`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                          {category.title}
                        </CardTitle>
                      </div>
                    </div>
                    <CardDescription className="text-gray-600 dark:text-gray-300">
                      {category.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {category.dashboards.map((dashboard, dashIndex) => (
                        <Button
                          key={dashIndex}
                          onClick={() => router.push(dashboard.path)}
                          className={`w-full justify-start bg-gradient-to-r from-${category.color}-500 to-${category.color}-600 hover:from-${category.color}-600 hover:to-${category.color}-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                        >
                          <ArrowRight className="h-4 w-4 mr-2" />
                          {dashboard.name}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Quick Access Grid */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
            🚀 QUICK ACCESS TO ALL DASHBOARDS
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'Super Admin', path: '/admin/super-admin', icon: Crown, color: 'purple' },
              { name: 'Tenant Admin', path: '/tenant-admin', icon: Building2, color: 'blue' },
              { name: 'HR Dashboard', path: '/dashboard/hr', icon: Users, color: 'green' },
              { name: 'Finance', path: '/financial/dashboard', icon: DollarSign, color: 'emerald' },
              { name: 'Sales', path: '/sales/dashboard', icon: TrendingUp, color: 'orange' },
              { name: 'Store', path: '/store-dashboard', icon: Store, color: 'teal' },
              { name: 'Manager', path: '/dashboard/manager', icon: Briefcase, color: 'indigo' },
              { name: 'Employee', path: '/employee-dashboard', icon: UserCheck, color: 'slate' },
              { name: 'Analytics', path: '/analytics', icon: BarChart3, color: 'blue' },
              { name: 'Reports', path: '/reports', icon: FileText, color: 'blue' },
              { name: 'POS', path: '/pos', icon: Store, color: 'orange' },
              { name: 'Inventory', path: '/inventory/dashboard', icon: Database, color: 'teal' }
            ].map((dashboard, index) => {
              const IconComponent = dashboard.icon
              return (
                <Button
                  key={index}
                  onClick={() => router.push(dashboard.path)}
                  className={`flex flex-col items-center p-4 h-auto bg-gradient-to-r from-${dashboard.color}-500 to-${dashboard.color}-600 hover:from-${dashboard.color}-600 hover:to-${dashboard.color}-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                >
                  <IconComponent className="h-6 w-6 mb-2" />
                  <span className="text-xs font-semibold text-center">{dashboard.name}</span>
                </Button>
              )
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
            🔐 Secure Mock Login System | 🚀 Access All Dashboards | 📊 Complete ERP System
          </p>
          <div className="flex justify-center gap-4">
            <Button
              onClick={() => router.push('/login')}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Lock className="h-4 w-4 mr-2" />
              Login Now
            </Button>
            <Button
              onClick={() => router.push('/dashboard-overview')}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Eye className="h-4 w-4 mr-2" />
              View Dashboards
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

