'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Users,
  UserCheck,
  UserPlus,
  Target,
  Calendar,
  Megaphone,
  Star,
  MessageSquare,
  Gift,
  BarChart3,
  TrendingUp,
  Settings,
  Menu,
  X,
  Sun,
  Moon,
  Phone,
  Mail,
  Building2,
  FileText,
  Clock,
  DollarSign,
  PieChart,
  Activity,
  Bell,
  Search,
  Filter,
  Download,
  Upload,
  Edit,
  Trash2,
  Eye,
  Plus,
  ChevronRight,
  Package,
  ShoppingCart,
  CreditCard,
  Receipt,
  Briefcase,
  Award,
  Heart,
  ThumbsUp,
  Share2,
  Tag,
  BookOpen,
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingDown,
  RefreshCw
} from 'lucide-react'

export default function CRMDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleModuleClick = (path: string) => {
    router.push(path)
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-80 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 border-r ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="p-6 overflow-y-auto h-full">
          {/* Logo */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Users className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>CRM Microservice</h2>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>All CRM Modules</p>
            </div>
          </div>

          {/* All CRM Modules */}
          <div className="space-y-1">
            
            {/* 👥 CUSTOMER MANAGEMENT */}
            <h3 className={`text-sm font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>👥 Customer Management</h3>
            
            <button onClick={() => handleModuleClick('/customers')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Users className="h-4 w-4" />
              <span className="text-sm">Customer Dashboard</span>
            </button>

            <button onClick={() => handleModuleClick('/customers/all')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Users className="h-4 w-4" />
              <span className="text-sm">All Customers</span>
            </button>

            <button onClick={() => handleModuleClick('/customers/active')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <UserCheck className="h-4 w-4" />
              <span className="text-sm">Active Customers</span>
            </button>

            <button onClick={() => handleModuleClick('/customers/new')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <UserPlus className="h-4 w-4" />
              <span className="text-sm">New Customers</span>
            </button>

            <button onClick={() => handleModuleClick('/customers/vip')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Award className="h-4 w-4" />
              <span className="text-sm">VIP Customers</span>
            </button>

            <button onClick={() => handleModuleClick('/customers/segments')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Filter className="h-4 w-4" />
              <span className="text-sm">Customer Segments</span>
            </button>

            <button onClick={() => handleModuleClick('/customers/analytics')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <BarChart3 className="h-4 w-4" />
              <span className="text-sm">Customer Analytics</span>
            </button>

            <button onClick={() => handleModuleClick('/customers/settings')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Settings className="h-4 w-4" />
              <span className="text-sm">Customer Settings</span>
            </button>

            {/* 🎯 LEADS & OPPORTUNITIES */}
            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>🎯 Leads & Opportunities</h3>

            <button onClick={() => handleModuleClick('/leads')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Target className="h-4 w-4" />
              <span className="text-sm">All Leads</span>
            </button>

            <button onClick={() => handleModuleClick('/leads/hot')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">Hot Leads</span>
            </button>

            <button onClick={() => handleModuleClick('/opportunities')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Briefcase className="h-4 w-4" />
              <span className="text-sm">Opportunities</span>
            </button>

            <button onClick={() => handleModuleClick('/pipeline')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Activity className="h-4 w-4" />
              <span className="text-sm">Sales Pipeline</span>
            </button>

            <button onClick={() => handleModuleClick('/conversion')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <CheckCircle className="h-4 w-4" />
              <span className="text-sm">Lead Conversion</span>
            </button>

            <button onClick={() => handleModuleClick('/scoring')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Star className="h-4 w-4" />
              <span className="text-sm">Lead Scoring</span>
            </button>

            <button onClick={() => handleModuleClick('/analytics')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <BarChart3 className="h-4 w-4" />
              <span className="text-sm">Lead Analytics</span>
            </button>

            {/* 📅 APPOINTMENTS & MEETINGS */}
            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>📅 Appointments & Meetings</h3>

            <button onClick={() => handleModuleClick('/appointments')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Calendar className="h-4 w-4" />
              <span className="text-sm">All Appointments</span>
            </button>

            <button onClick={() => handleModuleClick('/appointments/today')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Clock className="h-4 w-4" />
              <span className="text-sm">Today's Schedule</span>
            </button>

            <button onClick={() => handleModuleClick('/meetings')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Users className="h-4 w-4" />
              <span className="text-sm">Meetings</span>
            </button>

            <button onClick={() => handleModuleClick('/calendar')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Calendar className="h-4 w-4" />
              <span className="text-sm">Calendar View</span>
            </button>

            {/* 📢 CAMPAIGNS & MARKETING */}
            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>📢 Campaigns & Marketing</h3>

            <button onClick={() => handleModuleClick('/campaigns')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Megaphone className="h-4 w-4" />
              <span className="text-sm">All Campaigns</span>
            </button>

            <button onClick={() => handleModuleClick('/campaigns/all')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Megaphone className="h-4 w-4" />
              <span className="text-sm">Campaign List</span>
            </button>

            <button onClick={() => handleModuleClick('/campaigns/email')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Mail className="h-4 w-4" />
              <span className="text-sm">Email Campaigns</span>
            </button>

            <button onClick={() => handleModuleClick('/campaigns/sms')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Phone className="h-4 w-4" />
              <span className="text-sm">SMS Campaigns</span>
            </button>

            <button onClick={() => handleModuleClick('/campaigns/social')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Share2 className="h-4 w-4" />
              <span className="text-sm">Social Media</span>
            </button>

            <button onClick={() => handleModuleClick('/campaigns/analytics')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <BarChart3 className="h-4 w-4" />
              <span className="text-sm">Campaign Analytics</span>
            </button>

            {/* ⭐ LOYALTY & REWARDS */}
            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>⭐ Loyalty & Rewards</h3>

            <button onClick={() => handleModuleClick('/loyalty')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Star className="h-4 w-4" />
              <span className="text-sm">Loyalty Dashboard</span>
            </button>

            <button onClick={() => handleModuleClick('/loyalty/program')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Star className="h-4 w-4" />
              <span className="text-sm">Loyalty Program</span>
            </button>

            <button onClick={() => handleModuleClick('/loyalty/rewards')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Gift className="h-4 w-4" />
              <span className="text-sm">Rewards & Points</span>
            </button>

            <button onClick={() => handleModuleClick('/loyalty/offers')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Tag className="h-4 w-4" />
              <span className="text-sm">Special Offers</span>
            </button>

            <button onClick={() => handleModuleClick('/loyalty/referral')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Share2 className="h-4 w-4" />
              <span className="text-sm">Referral Program</span>
            </button>

            <button onClick={() => handleModuleClick('/loyalty/analytics')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <BarChart3 className="h-4 w-4" />
              <span className="text-sm">Loyalty Analytics</span>
            </button>

            <button onClick={() => handleModuleClick('/loyalty/members')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Users className="h-4 w-4" />
              <span className="text-sm">Member Management</span>
            </button>

            <button onClick={() => handleModuleClick('/loyalty/settings')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Settings className="h-4 w-4" />
              <span className="text-sm">Loyalty Settings</span>
            </button>

            {/* 💬 COMMUNICATION */}
            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>💬 Communication</h3>

            <button onClick={() => handleModuleClick('/communications')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <MessageSquare className="h-4 w-4" />
              <span className="text-sm">Messages</span>
            </button>

            <button onClick={() => handleModuleClick('/communication')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Mail className="h-4 w-4" />
              <span className="text-sm">Email Inbox</span>
            </button>

            <button onClick={() => handleModuleClick('/communication')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Phone className="h-4 w-4" />
              <span className="text-sm">Call Logs</span>
            </button>

            <button onClick={() => handleModuleClick('/communication')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Bell className="h-4 w-4" />
              <span className="text-sm">Notifications</span>
            </button>

            {/* 📊 REPORTS & ANALYTICS */}
            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>📊 Reports & Analytics</h3>

            <button onClick={() => handleModuleClick('/dashboard')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <BarChart3 className="h-4 w-4" />
              <span className="text-sm">Analytics Dashboard</span>
            </button>

            <button onClick={() => handleModuleClick('/reports')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <FileText className="h-4 w-4" />
              <span className="text-sm">Custom Reports</span>
            </button>

            <button onClick={() => handleModuleClick('/reports/performance')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">Performance Metrics</span>
            </button>

            <button onClick={() => handleModuleClick('/reports/forecasting')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <PieChart className="h-4 w-4" />
              <span className="text-sm">Sales Forecasting</span>
            </button>

            {/* ⚙️ SETTINGS */}
            <h3 className={`text-sm font-semibold mb-3 mt-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>⚙️ Settings</h3>

            <button onClick={() => handleModuleClick('/settings')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
              darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}>
              <Settings className="h-4 w-4" />
              <span className="text-sm">CRM Settings</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`lg:ml-80 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        {/* Header */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleSidebar}
                className={`lg:hidden ${darkMode ? 'text-white' : 'text-gray-900'}`}
              >
                <Menu className="h-6 w-6" />
              </button>
              <div>
                <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  🎯 CRM Dashboard
                </h1>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Customer Relationship Management System
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleDarkMode}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Stats Cards */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Total Customers
                </h3>
                <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>5,250</div>
              <p className="text-xs text-green-600 mt-2">+15% from last month</p>
            </div>

            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Active Customers
                </h3>
                <UserCheck className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>4,800</div>
              <p className="text-xs text-green-600 mt-2">+8% from last month</p>
            </div>

            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  New This Month
                </h3>
                <UserPlus className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>150</div>
              <p className="text-xs text-green-600 mt-2">+12% from last month</p>
            </div>

            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  VIP Customers
                </h3>
                <Award className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>125</div>
              <p className="text-xs text-green-600 mt-2">+5% from last month</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
            <h2 className={`text-lg font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <button
                onClick={() => handleModuleClick('/customers')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-colors ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Users className={`h-6 w-6 mb-2 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Customers
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/leads')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-colors ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Target className={`h-6 w-6 mb-2 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Leads
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/appointments')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-colors ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Calendar className={`h-6 w-6 mb-2 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Appointments
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/campaigns')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-colors ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Megaphone className={`h-6 w-6 mb-2 ${darkMode ? 'text-orange-400' : 'text-orange-600'}`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Campaigns
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/loyalty')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-colors ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Star className={`h-6 w-6 mb-2 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Loyalty
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/opportunities')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-colors ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Briefcase className={`h-6 w-6 mb-2 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Opportunities
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/pipeline')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-colors ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Activity className={`h-6 w-6 mb-2 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Pipeline
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/scoring')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-colors ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Target className={`h-6 w-6 mb-2 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Scoring
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/analytics')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-colors ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <BarChart3 className={`h-6 w-6 mb-2 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Analytics
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}
    </div>
  )
}
