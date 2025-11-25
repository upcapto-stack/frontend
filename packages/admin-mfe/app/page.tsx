'use client'

import { useEffect, useState } from 'react'

export default function AdminDashboard() {
  const [userRole, setUserRole] = useState('super-admin')
  // Initialize with environment variable or safe default - this ensures server and client match
  const getDefaultShellUrl = () => {
    if (process.env.NODE_ENV === 'production') {
      if (!process.env.NEXT_PUBLIC_SHELL_URL) {
        console.error('❌ NEXT_PUBLIC_SHELL_URL is not set. This is required for production.')
      }
      return process.env.NEXT_PUBLIC_SHELL_URL || ''
    }
    return process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
  }
  const defaultShellUrl = getDefaultShellUrl()
  const [dashboardUrl, setDashboardUrl] = useState(`${defaultShellUrl}/admin/super-admin`)

  useEffect(() => {
    // Get Shell URL - use window.location.origin only on client side if env var not set
    // This ensures we use the correct origin when env var is not set
    let SHELL_URL = process.env.NEXT_PUBLIC_SHELL_URL
    if (!SHELL_URL) {
      if (process.env.NODE_ENV === 'production') {
        console.error('❌ NEXT_PUBLIC_SHELL_URL is not set. This is required for production.')
        SHELL_URL = typeof window !== 'undefined' ? window.location.origin : ''
      } else {
        SHELL_URL = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'
      }
    }
    
    // Get user role from localStorage or session
    const role = localStorage.getItem('userRole') || 'super-admin'
    setUserRole(role)
    
    // Build the dashboard URL
    let newDashboardUrl: string
    switch (role) {
      case 'super-admin':
        newDashboardUrl = `${SHELL_URL}/admin/super-admin`
        break
      case 'admin':
        newDashboardUrl = `${SHELL_URL}/admin/dashboard`
        break
      case 'hr-manager':
        newDashboardUrl = `${SHELL_URL}/hr/dashboard`
        break
      case 'employee':
        newDashboardUrl = `${SHELL_URL}/employee/dashboard`
        break
      default:
        newDashboardUrl = `${SHELL_URL}/admin/super-admin`
    }
    
    // Only update if the URL actually changed (to avoid unnecessary re-renders)
    setDashboardUrl(prevUrl => {
      if (prevUrl !== newDashboardUrl) {
        return newDashboardUrl
      }
      return prevUrl
    })
  }, []) // Empty dependency array - only run once on mount

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-zinc-50 font-inter">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">⚙️</span>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-gray-600">ADMIN</span>
                  <div className="w-2 h-2 bg-slate-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium">System Administration</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  // Check sessionStorage for stored referrer
                  const storedReferrer = sessionStorage.getItem('admin_referrer')
                  if (storedReferrer) {
                    sessionStorage.removeItem('admin_referrer')
                    window.location.href = storedReferrer
                    return
                  }
                  
                  // Check document.referrer
                  const SHELL_URL = process.env.NEXT_PUBLIC_SHELL_URL || (typeof window !== 'undefined' ? window.location.origin.replace(/:\d+$/, ':3000') : 'http://localhost:3000')
                  if (document.referrer && (document.referrer.includes(SHELL_URL) || document.referrer.includes('shell'))) {
                    window.location.href = document.referrer
                    return
                  }
                  
                  // Fallback to Shell tenant-admin dashboard
                  const shellUrl = process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
                  window.location.href = `${shellUrl}/tenant-admin`
                }}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold no-underline transition-all duration-300 shadow-lg hover:bg-blue-700 hover:scale-105"
              >
                ← Back
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-lg text-gray-600">
            Complete System Administration Panel
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Total Users</h3>
              <span className="text-lg text-gray-600">👥</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-1">1,247</div>
              <p className="text-xs text-gray-600">+12% from last month</p>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Active Sessions</h3>
              <span className="text-lg text-gray-600">🟢</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-1">89</div>
              <p className="text-xs text-gray-600">Currently online</p>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">System Health</h3>
              <span className="text-lg text-gray-600">💚</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-1">99.9%</div>
              <p className="text-xs text-gray-600">Uptime this month</p>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-900">Storage Used</h3>
              <span className="text-lg text-gray-600">💾</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-1">67%</div>
              <p className="text-xs text-gray-600">2.1TB of 3.2TB</p>
            </div>
          </div>
        </div>

        {/* Quick Access */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">User Management</h3>
              <p className="text-sm text-gray-600">Manage users and permissions</p>
            </div>
            <div className="flex flex-col gap-3">
              <a href="/users" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                👥 User Management
              </a>
              <a href="/roles" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                🛡️ Role Management
              </a>
              <a href="/permissions" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                🔐 Permissions
              </a>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">System Settings</h3>
              <p className="text-sm text-gray-600">Configure system settings</p>
            </div>
            <div className="flex flex-col gap-3">
              <a href="/settings" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                ⚙️ System Settings
              </a>
              <a href="/security" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                🔒 Security
              </a>
              <a href="/integrations" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                🔗 Integrations
              </a>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Monitoring & Logs</h3>
              <p className="text-sm text-gray-600">System monitoring and logs</p>
            </div>
            <div className="flex flex-col gap-3">
              <a href="/monitoring" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                📊 System Monitoring
              </a>
              <a href="/logs" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                📋 System Logs
              </a>
              <a href="/alerts" className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md text-sm font-medium text-gray-700 flex items-center gap-2 transition-all duration-300 hover:bg-gray-50 hover:border-gray-400 no-underline">
                🚨 Alerts
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}