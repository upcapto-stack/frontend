'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Users,
  UserCheck,
  Target,
  UserPlus,
  Calendar,
  Megaphone,
  Star,
  MessageSquare,
  Gift,
  BarChart3,
  TrendingUp,
  Settings,
  Menu,
  Sun,
  Moon,
  Phone,
  Mail,
  FileText,
  Clock,
  DollarSign,
  PieChart,
  Activity,
  Bell,
  Filter ,
  Briefcase,
  Award,
  ThumbsUp,
  Share2,
  Tag,
  CheckCircleCircle,
  CheckCircle,
  ArrowLeft
} from 'lucide-react'

// Helper function to get shell URL with proper fallback
const getShellUrl = (): string => {
  if (typeof window === 'undefined') {
    // Production: require environment variable
    if (process.env.NODE_ENV === 'production') {
      if (!process.env.NEXT_PUBLIC_SHELL_URL) {
        console.error('❌ NEXT_PUBLIC_SHELL_URL is not set. This is required for production.')
      }
      return process.env.NEXT_PUBLIC_SHELL_URL || ''
    }
    // Development fallback
    return process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
  }

  // Check if env variable is set and valid (not a literal string like $(NEXT_PUBLIC_SHELL_URL))
  const envShellUrl = process.env.NEXT_PUBLIC_SHELL_URL
  if (envShellUrl && !envShellUrl.includes('$(') && !envShellUrl.includes('${')) {
    return envShellUrl
  }

  // Try to get shell URL from document.referrer if available
  if (document.referrer) {
    try {
      const referrerUrl = new URL(document.referrer)
      if (referrerUrl.hostname.includes('shell') || referrerUrl.pathname.includes('tenant-admin')) {
        return referrerUrl.origin
      }
    } catch {
      // Invalid referrer, continue
    }
  }

  // For Azure deployments, try to construct shell URL from current hostname
  const currentHost = window.location.hostname
  if (currentHost.includes('azurewebsites.net')) {
    const hostParts = currentHost.split('.')
    if (hostParts.length > 0) {
      const appServiceName = hostParts[0]
      const shellAppServiceName = appServiceName
        .replace(/crm-mfe|crm|financial-mfe|financial|hrms-mfe|hrms|inventory-mfe|inventory|sales-mfe|sales|admin-mfe|admin/, 'shell')
        .replace(/-mfe-appservice/, '-appservice')
        .replace(/-appservice-appservice/, '-appservice')
      
      if (shellAppServiceName !== appServiceName) {
        const region = hostParts.length > 1 ? hostParts[1] : 'centralindia-01'
        return `https://${shellAppServiceName}.${region}.azurewebsites.net`
      }
    }
  }

  if (currentHost.includes('localhost') || currentHost.includes('127.0.0.1')) {
    return window.location.origin.replace(/:\d+$/, ':3000')
  }

  return window.location.origin
}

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
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'} transition-colors duration-200`}>
      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-80 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg z-50 transform transition-all duration-300 ease-in-out ${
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
              <span className="text-sm">Today&apos;s Schedule</span>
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

            <button onClick={() => handleModuleClick('/analytics')} className={`flex items-center space-x-3 p-2 rounded-lg transition-colors w-full text-left ${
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
      <div className={`lg:ml-80 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-200`}>
        {/* Header */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40 transition-colors duration-200`}>
          <div className="px-6 py-4">
            {/* Back Button */}
            <div className="mb-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => {
                  // Check sessionStorage for stored referrer
                  const storedReferrer = sessionStorage.getItem('crm_referrer')
                  if (storedReferrer) {
                    sessionStorage.removeItem('crm_referrer')
                    window.location.href = storedReferrer
                    return
                  }
                  
                  // Check document.referrer
                  if (document.referrer) {
                    try {
                      const referrerUrl = new URL(document.referrer)
                      if (referrerUrl.hostname.includes('shell') || referrerUrl.pathname.includes('tenant-admin')) {
                        window.location.href = document.referrer
                        return
                      }
                    } catch {
                      // Invalid referrer, continue
                    }
                  }
                  
                  // Fallback to tenant-admin dashboard
                  try {
                    const SHELL_URL = getShellUrl()
                    if (SHELL_URL && !SHELL_URL.includes('$(') && !SHELL_URL.includes('${')) {
                      const shellUrlObj = new URL(SHELL_URL)
                      window.location.href = `${shellUrlObj.origin}/tenant-admin`
                      return
                    }
                  } catch (error) {
                    console.error('Error constructing shell URL:', error)
                  }

                  // Last resort
                  try {
                    window.location.href = '/tenant-admin'
                  } catch (error) {
                    console.error('Error navigating back to dashboard:', error)
                  }
                }}
                className={`${darkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'}`}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Tenant Admin
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={toggleSidebar}
                  className={`lg:hidden ${darkMode ? 'text-white hover:text-gray-300' : 'text-gray-900 hover:text-gray-700'} transition-colors`}
                >
                  <Menu className="h-6 w-6" />
                </button>
                <div>
                  <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                    CRM Dashboard
                  </h1>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                    Customer Relationship Management System
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleDarkMode}
                  className={`${darkMode ? 'border-gray-600 bg-gray-700 text-yellow-300 hover:bg-gray-600 hover:text-yellow-200' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900'} transition-colors`}
                >
                  {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-6">
          {/* Primary Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Stats Cards */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm hover:shadow-md`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                  Total Customers
                </h3>
                <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'} transition-colors`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>5,250</div>
              <p className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'} mt-2 transition-colors`}>+15% from last month</p>
            </div>

            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm hover:shadow-md`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                  Active Customers
                </h3>
                <UserCheck className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'} transition-colors`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>4,800</div>
              <p className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'} mt-2 transition-colors`}>+8% from last month</p>
            </div>

            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm hover:shadow-md`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                  New This Month
                </h3>
                <UserPlus className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'} transition-colors`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>150</div>
              <p className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'} mt-2 transition-colors`}>+12% from last month</p>
            </div>

            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm hover:shadow-md`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                  VIP Customers
                </h3>
                <Award className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'} transition-colors`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>125</div>
              <p className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'} mt-2 transition-colors`}>+5% from last month</p>
            </div>
          </div>

          {/* Analytics Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Total Revenue */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm hover:shadow-md`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                  Total Revenue
                </h3>
                <DollarSign className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'} transition-colors`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>₹1.25Cr</div>
              <p className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'} mt-2 transition-colors`}>+18.2% from last month</p>
            </div>

            {/* Conversion Rate */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm hover:shadow-md`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                  Conversion Rate
                </h3>
                <Target className={`h-5 w-5 ${darkMode ? 'text-orange-400' : 'text-orange-600'} transition-colors`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>23.5%</div>
              <p className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'} mt-2 transition-colors`}>+2.1% from last month</p>
            </div>

            {/* Active Leads */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm hover:shadow-md`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                  Active Leads
                </h3>
                <Target className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'} transition-colors`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>342</div>
              <p className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'} mt-2 transition-colors`}>+25% from last month</p>
            </div>

            {/* Active Campaigns */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm hover:shadow-md`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                  Active Campaigns
                </h3>
                <Megaphone className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'} transition-colors`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>12</div>
              <p className={`text-xs ${darkMode ? 'text-blue-400' : 'text-blue-600'} mt-2 transition-colors`}>Running campaigns</p>
            </div>
          </div>

          {/* Secondary Analytics Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Opportunities */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm hover:shadow-md`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                  Opportunities
                </h3>
                <Briefcase className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'} transition-colors`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>89</div>
              <p className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'} mt-2 transition-colors`}>+15% from last month</p>
            </div>

            {/* Appointments Today */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm hover:shadow-md`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                  Today&apos;s Appointments
                </h3>
                <Calendar className={`h-5 w-5 ${darkMode ? 'text-pink-400' : 'text-pink-600'} transition-colors`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>24</div>
              <p className={`text-xs ${darkMode ? 'text-blue-400' : 'text-blue-600'} mt-2 transition-colors`}>Scheduled today</p>
            </div>

            {/* Loyalty Members */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm hover:shadow-md`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                  Loyalty Members
                </h3>
                <Star className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'} transition-colors`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>1,892</div>
              <p className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'} mt-2 transition-colors`}>+8.2% from last month</p>
            </div>

            {/* Customer Satisfaction */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm hover:shadow-md`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                  Satisfaction Score
                </h3>
                <ThumbsUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'} transition-colors`} />
              </div>
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>4.7/5</div>
              <p className={`text-xs ${darkMode ? 'text-yellow-400' : 'text-yellow-600'} mt-2 transition-colors`}>Excellent rating</p>
            </div>
          </div>

          {/* Analytics Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Sales Pipeline Chart */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                  Sales Pipeline
                </h3>
                <Activity className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'} transition-colors`} />
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} transition-colors`}>Qualified</span>
                    <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>142 leads</span>
                  </div>
                  <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} transition-colors`}>Proposal</span>
                    <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>89 leads</span>
                  </div>
                  <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} transition-colors`}>Negotiation</span>
                    <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>56 leads</span>
                  </div>
                  <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                    <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} transition-colors`}>Closed Won</span>
                    <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>34 deals</span>
                  </div>
                  <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                    <div className="bg-emerald-600 h-2 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Segmentation */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                  Customer Segments
                </h3>
                <PieChart className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'} transition-colors`} />
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-amber-500 rounded-full mr-3"></div>
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} transition-colors`}>Bronze</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>1,200 (48.8%)</span>
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-gray-400 rounded-full mr-3"></div>
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} transition-colors`}>Silver</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>800 (32.5%)</span>
                    <span className="text-sm text-gray-500">—</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-yellow-500 rounded-full mr-3"></div>
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} transition-colors`}>Gold</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>350 (14.2%)</span>
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-purple-500 rounded-full mr-3"></div>
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} transition-colors`}>Platinum</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>106 (4.3%)</span>
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity & Performance Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Recent Activities */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                  Recent Activities
                </h3>
                <Activity className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'} transition-colors`} />
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <UserPlus className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>New Customer Registration</p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>John Doe registered as new customer</p>
                    <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'} mt-1 transition-colors`}>2 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Star className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>Loyalty Points Earned</p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>Sarah Wilson earned 150 loyalty points</p>
                    <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'} mt-1 transition-colors`}>5 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <Calendar className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>Appointment Scheduled</p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>Emma Davis scheduled eye examination</p>
                    <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'} mt-1 transition-colors`}>15 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <MessageSquare className="h-4 w-4 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>Message Sent</p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>Birthday message sent to 25 customers</p>
                    <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'} mt-1 transition-colors`}>12 minutes ago</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Campaign Performance */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                  Campaign Performance
                </h3>
                <Megaphone className={`h-5 w-5 ${darkMode ? 'text-orange-400' : 'text-orange-600'} transition-colors`} />
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} transition-colors`}>Summer Sale Campaign</span>
                    <span className={`text-sm font-bold ${darkMode ? 'text-green-400' : 'text-green-600'} transition-colors`}>24.5%</span>
                  </div>
                  <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} transition-colors`}>Email Newsletter</span>
                    <span className={`text-sm font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'} transition-colors`}>18.2%</span>
                  </div>
                  <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '55%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} transition-colors`}>SMS Campaign</span>
                    <span className={`text-sm font-bold ${darkMode ? 'text-purple-400' : 'text-purple-600'} transition-colors`}>12.8%</span>
                  </div>
                  <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} transition-colors`}>Social Media</span>
                    <span className={`text-sm font-bold ${darkMode ? 'text-pink-400' : 'text-pink-600'} transition-colors`}>8.5%</span>
                  </div>
                  <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                    <div className="bg-pink-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 transition-colors duration-200 shadow-sm`}>
            <h2 className={`text-lg font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <button
                onClick={() => handleModuleClick('/customers')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-all duration-200 ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700 hover:border-gray-600' : 'border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                <Users className={`h-6 w-6 mb-2 ${darkMode ? 'text-blue-400' : 'text-blue-600'} transition-colors`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                  Customers
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/leads')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-all duration-200 ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700 hover:border-gray-600' : 'border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                <Target className={`h-6 w-6 mb-2 ${darkMode ? 'text-green-400' : 'text-green-600'} transition-colors`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                  Leads
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/appointments')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-all duration-200 ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700 hover:border-gray-600' : 'border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                <Calendar className={`h-6 w-6 mb-2 ${darkMode ? 'text-purple-400' : 'text-purple-600'} transition-colors`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                  Appointments
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/campaigns')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-all duration-200 ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700 hover:border-gray-600' : 'border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                <Megaphone className={`h-6 w-6 mb-2 ${darkMode ? 'text-orange-400' : 'text-orange-600'} transition-colors`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                  Campaigns
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/loyalty')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-all duration-200 ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700 hover:border-gray-600' : 'border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                <Star className={`h-6 w-6 mb-2 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'} transition-colors`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                  Loyalty
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/opportunities')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-all duration-200 ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700 hover:border-gray-600' : 'border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                <Briefcase className={`h-6 w-6 mb-2 ${darkMode ? 'text-blue-400' : 'text-blue-600'} transition-colors`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                  Opportunities
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/pipeline')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-all duration-200 ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700 hover:border-gray-600' : 'border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                <Activity className={`h-6 w-6 mb-2 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'} transition-colors`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                  Pipeline
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/scoring')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-all duration-200 ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700 hover:border-gray-600' : 'border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                <Target className={`h-6 w-6 mb-2 ${darkMode ? 'text-red-400' : 'text-red-600'} transition-colors`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                  Scoring
                </span>
              </button>

              <button
                onClick={() => handleModuleClick('/analytics')}
                className={`flex flex-col items-center p-4 rounded-lg border transition-all duration-200 ${
                  darkMode ? 'border-gray-700 hover:bg-gray-700 hover:border-gray-600' : 'border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                <BarChart3 className={`h-6 w-6 mb-2 ${darkMode ? 'text-purple-400' : 'text-purple-600'} transition-colors`} />
                <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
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
